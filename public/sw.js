/// <reference no-default-lib="true"/>
/// <reference lib="es2020" />
/// <reference lib="webworker" />

/**
 * Omugwo Academy Service Worker
 * Provides offline support, caching, and background sync
 * @version 1.0.0
 */

const SW_VERSION = '1.0.0';
const CACHE_PREFIX = 'omugwo-academy';
const STATIC_CACHE = `${CACHE_PREFIX}-static-v${SW_VERSION}`;
const DYNAMIC_CACHE = `${CACHE_PREFIX}-dynamic-v${SW_VERSION}`;
const IMAGE_CACHE = `${CACHE_PREFIX}-images-v${SW_VERSION}`;
const API_CACHE = `${CACHE_PREFIX}-api-v${SW_VERSION}`;

// Assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/logo.svg',
  '/offline.html', // Fallback page
];

// Cache strategies
const CacheStrategy = {
  CACHE_FIRST: 'cache-first',
  NETWORK_FIRST: 'network-first',
  STALE_WHILE_REVALIDATE: 'stale-while-revalidate',
  NETWORK_ONLY: 'network-only',
  CACHE_ONLY: 'cache-only',
};

// Route configurations
const ROUTE_CONFIGS = [
  // Static assets - cache first
  {
    pattern: /\.(js|css|woff2?)$/,
    strategy: CacheStrategy.CACHE_FIRST,
    cacheName: STATIC_CACHE,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  // Images - stale while revalidate
  {
    pattern: /\.(png|jpg|jpeg|gif|svg|webp|ico)$/,
    strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
    cacheName: IMAGE_CACHE,
    maxAge: 7 * 24 * 60 * 60, // 7 days
    maxEntries: 100,
  },
  // API calls - network first with cache fallback
  {
    pattern: /\/api\//,
    strategy: CacheStrategy.NETWORK_FIRST,
    cacheName: API_CACHE,
    maxAge: 5 * 60, // 5 minutes
    maxEntries: 50,
  },
  // Supabase API - network first
  {
    pattern: /supabase\.co/,
    strategy: CacheStrategy.NETWORK_FIRST,
    cacheName: API_CACHE,
    maxAge: 60, // 1 minute
    maxEntries: 30,
  },
  // Pages - stale while revalidate
  {
    pattern: /^\/[^.]*$/,
    strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
    cacheName: DYNAMIC_CACHE,
    maxAge: 24 * 60 * 60, // 1 day
    maxEntries: 50,
  },
];
  {
    pattern: /\.(png|jpg|jpeg|gif|svg|webp|ico)$/,
    strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
    cacheName: IMAGE_CACHE,
    maxAge: 7 * 24 * 60 * 60, // 7 days
    maxEntries: 100,
  },
  // API calls - network first with cache fallback
  {
    pattern: /\/api\//,
    strategy: CacheStrategy.NETWORK_FIRST,
    cacheName: API_CACHE,
    maxAge: 5 * 60, // 5 minutes
    maxEntries: 50,
  },
  // Supabase API - network first
  {
    pattern: /supabase\.co/,
    strategy: CacheStrategy.NETWORK_FIRST,
    cacheName: API_CACHE,
    maxAge: 60, // 1 minute
    maxEntries: 30,
  },
  // Pages - stale while revalidate
  {
    pattern: /^\/[^.]*$/,
    strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
    cacheName: DYNAMIC_CACHE,
    maxAge: 24 * 60 * 60, // 1 day
    maxEntries: 50,
  },
];

// Background sync queue key
const SYNC_QUEUE_KEY = 'background-sync-queue';

// ============================================================
// INSTALL EVENT
// ============================================================
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker v' + SW_VERSION);

  event.waitUntil(
    (async () => {
      // Cache static assets
      const cache = await caches.open(STATIC_CACHE);
      await cache.addAll(STATIC_ASSETS);
      console.log('[SW] Static assets cached');

      // Skip waiting to activate immediately
      await self.skipWaiting();
    })()
  );
});

// ============================================================
// ACTIVATE EVENT
// ============================================================
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker v' + SW_VERSION);

  event.waitUntil(
    (async () => {
      // Clean up old caches
      const cacheNames = await caches.keys();
      const oldCaches = cacheNames.filter(
        (name) => name.startsWith(CACHE_PREFIX) && !name.includes(SW_VERSION)
      );

      await Promise.all(oldCaches.map((name) => caches.delete(name)));
      console.log('[SW] Old caches cleaned:', oldCaches.length);

      // Claim all clients immediately
      await self.clients.claim();
    })()
  );
});

// ============================================================
// FETCH EVENT
// ============================================================
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests (except for background sync)
  if (request.method !== 'GET') {
    // Handle POST requests for background sync
    if (request.method === 'POST') {
      event.respondWith(
        handleNetworkRequest(request).catch(() => {
          // Queue for background sync
          queueRequest(request);
          return new Response(
            JSON.stringify({ queued: true, message: 'Request queued for sync' }),
            { headers: { 'Content-Type': 'application/json' } }
          );
        })
      );
    }
    return;
  }

  // Find matching route config
  const routeConfig = ROUTE_CONFIGS.find((config) => config.pattern.test(url.pathname + url.search));

  if (routeConfig) {
    event.respondWith(
      handleRequestWithStrategy(request, routeConfig.strategy, routeConfig.cacheName)
    );
  }
  // Let other requests pass through to the network
});

// ============================================================
// MESSAGE EVENT (from main thread)
// ============================================================
self.addEventListener('message', (event) => {
  const { type, payload } = event.data;

  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;

    case 'CACHE_ASSETS':
      cacheAssets(payload.assets);
      break;

    case 'CLEAR_CACHE':
      clearCache(payload.cacheName);
      break;

    case 'GET_CACHE_SIZE':
      getCacheSize().then((size) => {
        event.ports[0]?.postMessage({ size });
      });
      break;

    case 'SYNC_NOW':
      processSyncQueue();
      break;

    default:
      console.log('[SW] Unknown message type:', type);
  }
});

// ============================================================
// SYNC EVENT (background sync)
// ============================================================
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(processSyncQueue());
  }
});

// ============================================================
// PUSH EVENT (push notifications)
// ============================================================
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body,
    icon: '/logo.svg',
    badge: '/logo.svg',
    tag: data.tag || 'default',
    requireInteraction: data.requireInteraction || false,
    actions: data.actions || [],
    data: data.data || {},
  };

  event.waitUntil(
    self.registration.showNotification(
      data.title || 'Omugwo Academy',
      options
    )
  );
});

// ============================================================
// NOTIFICATION CLICK
// ============================================================
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const urlToOpen = event.notification.data?.url || '/';

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clients) => {
        // Focus existing window if available
        for (const client of clients) {
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus();
          }
        }
        // Open new window
        if (self.clients.openWindow) {
          return self.clients.openWindow(urlToOpen);
        }
      })
  );
});

// ============================================================
// CACHE HANDLERS
// ============================================================

async function handleRequestWithStrategy(request, strategy, cacheName = DYNAMIC_CACHE) {
  switch (strategy) {
    case CacheStrategy.CACHE_FIRST:
      return cacheFirst(request, cacheName);
    case CacheStrategy.NETWORK_FIRST:
      return networkFirst(request, cacheName);
    case CacheStrategy.STALE_WHILE_REVALIDATE:
      return staleWhileRevalidate(request, cacheName);
    case CacheStrategy.CACHE_ONLY:
      return cacheOnly(request, cacheName);
    case CacheStrategy.NETWORK_ONLY:
    default:
      return handleNetworkRequest(request);
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return createOfflineResponse(request);
  }
}

async function networkFirst(request, cacheName) {
  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      const cache = await caches.open(cacheName);
      await cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch (error) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    if (cached) {
      return cached;
    }

    return createOfflineResponse(request);
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  // Return cached version immediately
  const fetchPromise = fetch(request)
    .then((networkResponse) => {
      if (networkResponse.ok) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => {
      // Silently fail on network error
    });

  // If we have a cached version, return it and update in background
  if (cached) {
    // Update cache in background
    fetchPromise;
    return cached;
  }

  // Otherwise, wait for network
  try {
    return await fetchPromise;
  } catch {
    return createOfflineResponse(request);
  }
}

async function cacheOnly(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  if (cached) {
    return cached;
  }

  return new Response('Not found in cache', {
    status: 404,
    statusText: 'Not Found',
  });
}

async function handleNetworkRequest(request) {
  return fetch(request);
}

function createOfflineResponse(request) {
  // Return offline page for navigation requests
  if (request.mode === 'navigate') {
    return caches.match('/offline.html').then((response) => {
      return (
        response ||
        new Response(
          `
          <html>
            <head><title>Offline - Omugwo Academy</title></head>
            <body>
              <h1>You are offline</h1>
              <p>Please check your internet connection and try again.</p>
              <button onclick="location.reload()">Retry</button>
            </body>
          </html>
        `,
          {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/html' },
          }
        )
      );
    });
  }

  // Return JSON error for API requests
  return new Response(
    JSON.stringify({
      error: 'offline',
      message: 'You are currently offline. Please check your connection.',
    }),
    {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'application/json' },
    }
  );
}

// ============================================================
// BACKGROUND SYNC
// ============================================================

interface QueuedRequest {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string;
  timestamp: number;
}

function queueRequest(request: Request): void {
  const queuedRequest: QueuedRequest = {
    url: request.url,
    method: request.method,
    headers: {},
    body: '',
    timestamp: Date.now(),
  };

  request.headers.forEach((value, key) => {
    queuedRequest.headers[key] = value;
  });

  if (request.body) {
    request
      .clone()
      .text()
      .then((body) => {
        queuedRequest.body = body;
        saveToSyncQueue(queuedRequest);
      });
  } else {
    saveToSyncQueue(queuedRequest);
  }
}

async function saveToSyncQueue(request) {
  const queue = await getSyncQueue();
  queue.push(request);
  await setSyncQueue(queue);

  // Register for background sync if available
  if ('sync' in self.registration) {
    await self.registration.sync.register(
      'background-sync'
    );
  }
}

async function getSyncQueue() {
  // Use IndexedDB in a real implementation
  // For now, return empty array
  return [];
}

async function setSyncQueue(queue) {
  // Store in IndexedDB
  console.log('[SW] Sync queue updated:', queue.length, 'items');
}

async function processSyncQueue() {
  const queue = await getSyncQueue();
  const failed = [];

  for (const request of queue) {
    try {
      const response = await fetch(request.url, {
        method: request.method,
        headers: request.headers,
        body: request.body,
      });

      if (!response.ok) {
        failed.push(request);
      }
    } catch (error) {
      failed.push(request);
    }
  }

  await setSyncQueue(failed);

  // Notify clients about sync completion
  const clients = await (self as unknown as ServiceWorkerGlobalScope).clients.matchAll();
  clients.forEach((client) => {
    client.postMessage({
      type: 'SYNC_COMPLETE',
      synced: queue.length - failed.length,
      failed: failed.length,
    });
  });
}

// ============================================================
// CACHE MANAGEMENT
// ============================================================

async function cacheAssets(assets) {
  const cache = await caches.open(STATIC_CACHE);
  await cache.addAll(assets);
  console.log('[SW] Assets cached:', assets.length);
}

async function clearCache(cacheName) {
  if (cacheName) {
    await caches.delete(cacheName);
    console.log('[SW] Cache cleared:', cacheName);
  } else {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((name) => caches.delete(name)));
    console.log('[SW] All caches cleared');
  }
}

async function getCacheSize() {
  const cacheNames = await caches.keys();
  let totalSize = 0;

  for (const name of cacheNames) {
    const cache = await caches.open(name);
    const requests = await cache.keys();
    totalSize += requests.length;
  }

  return totalSize;
}

// ============================================================
// PERIODIC SYNC (for updates)
// ============================================================
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'content-update') {
    event.waitUntil(
      (async () => {
        // Check for new content and notify user
        const clients = await self.clients.matchAll();
        clients.forEach((client) => {
          client.postMessage({
            type: 'CONTENT_UPDATE_AVAILABLE',
          });
        });
      })()
    );
  }
});

export {};
