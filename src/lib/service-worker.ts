/**
 * Service Worker Registration Utility
 * Handles SW registration, updates, and communication
 */

import { logger } from './logger';

interface SWConfig {
  scope?: string;
  onUpdate?: (registration: ServiceWorkerRegistration) => void;
  onSuccess?: (registration: ServiceWorkerRegistration) => void;
  onOfflineReady?: () => void;
}

/**
 * Register the service worker
 */
export async function registerServiceWorker(config: SWConfig = {}): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) {
    logger.info('Service workers not supported');
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: config.scope || '/',
    });

    logger.info('Service Worker registered', { scope: registration.scope });

    // Handle updates
    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;

      if (newWorker) {
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              // New update available
              logger.info('New service worker available');
              config.onUpdate?.(registration);
            } else {
              // First install
              logger.info('Service Worker installed');
              config.onSuccess?.(registration);
            }
          }
        });
      }
    });

    // Check for updates periodically
    setInterval(() => {
      registration.update();
    }, 60 * 60 * 1000); // Check every hour

    // Listen for messages from SW
    navigator.serviceWorker.addEventListener('message', (event) => {
      handleSWMessage(event.data, config);
    });

    return registration;
  } catch (error) {
    logger.error('Service Worker registration failed', error as Error);
    return null;
  }
}

/**
 * Handle messages from service worker
 */
function handleSWMessage(data: { type: string; [key: string]: unknown }, config: SWConfig): void {
  switch (data.type) {
    case 'CONTENT_UPDATE_AVAILABLE':
      // Show update notification
      showUpdateNotification();
      break;

    case 'SYNC_COMPLETE':
      logger.info('Background sync complete', {
        synced: data.synced,
        failed: data.failed,
      });
      break;

    case 'OFFLINE_READY':
      logger.info('App is ready for offline use');
      config.onOfflineReady?.();
      break;

    default:
      break;
  }
}

/**
 * Show update notification
 */
function showUpdateNotification(): void {
  // Dispatch custom event for UI to handle
  window.dispatchEvent(
    new CustomEvent('sw-update-available', {
      detail: {
        accept: () => {
          // Skip waiting and reload
          navigator.serviceWorker.ready.then((registration) => {
            registration.waiting?.postMessage({ type: 'SKIP_WAITING' });
          });
        },
        dismiss: () => {
          // Dismiss notification
        },
      },
    })
  );
}

/**
 * Unregister all service workers
 */
export async function unregisterServiceWorkers(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) {
    return false;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    await registration.unregister();
    logger.info('Service Worker unregistered');
    return true;
  } catch (error) {
    logger.error('Service Worker unregister failed', error as Error);
    return false;
  }
}

/**
 * Check if app is in offline mode
 */
export function isOffline(): boolean {
  return !navigator.onLine;
}

/**
 * Subscribe to online/offline events
 */
export function subscribeToConnectivity(
  onOnline: () => void,
  onOffline: () => void
): () => void {
  const handleOnline = () => {
    logger.info('Connection restored');
    onOnline();
  };

  const handleOffline = () => {
    logger.warn('Connection lost');
    onOffline();
  };

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  // Return cleanup function
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

/**
 * Request background sync
 */
export async function requestBackgroundSync(tag: string = 'background-sync'): Promise<boolean> {
  if (!('serviceWorker' in navigator) || !('sync' in ServiceWorkerRegistration.prototype)) {
    return false;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    await (registration as any).sync.register(tag);
    return true;
  } catch (error) {
    logger.error('Background sync registration failed', error as Error);
    return false;
  }
}

/**
 * Check if periodic background sync is supported
 */
export async function isPeriodicSyncSupported(): Promise<boolean> {
  return 'periodicSync' in ServiceWorkerRegistration.prototype;
}

/**
 * Request periodic sync for content updates
 */
export async function requestPeriodicSync(
  minInterval: number = 24 * 60 * 60 * 1000 // 24 hours
): Promise<boolean> {
  if (!('serviceWorker' in navigator)) {
    return false;
  }

  try {
    const registration = await navigator.serviceWorker.ready;

    if ('periodicSync' in registration) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const periodicSync = (registration as any).periodicSync;
      await periodicSync.register('content-update', {
        minInterval,
      });
      return true;
    }

    return false;
  } catch (error) {
    logger.error('Periodic sync registration failed', error as Error);
    return false;
  }
}

/**
 * Get service worker status
 */
export async function getServiceWorkerStatus(): Promise<{
  registered: boolean;
  controlling: boolean;
  updateAvailable: boolean;
}> {
  if (!('serviceWorker' in navigator)) {
    return { registered: false, controlling: false, updateAvailable: false };
  }

  const registration = await navigator.serviceWorker.getRegistration();

  return {
    registered: !!registration,
    controlling: !!navigator.serviceWorker.controller,
    updateAvailable: !!registration?.waiting,
  };
}

/**
 * Send message to service worker
 */
export async function sendMessageToSW(message: Record<string, unknown>): Promise<unknown> {
  if (!navigator.serviceWorker.controller) {
    throw new Error('No active service worker');
  }

  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();

    channel.port1.onmessage = (event) => {
      if (event.data.error) {
        reject(event.data.error);
      } else {
        resolve(event.data);
      }
    };

    navigator.serviceWorker.controller.postMessage(message, [channel.port2]);
  });
}

/**
 * React hook for service worker status
 */
export function useServiceWorker() {
  const [status, setStatus] = useState<{
    registered: boolean;
    controlling: boolean;
    updateAvailable: boolean;
    offline: boolean;
  }>({
    registered: false,
    controlling: false,
    updateAvailable: false,
    offline: !navigator.onLine,
  });

  const [updatePrompt, setUpdatePrompt] = useState<{
    show: boolean;
    accept: () => void;
    dismiss: () => void;
  } | null>(null);

  useEffect(() => {
    // Get initial status
    getServiceWorkerStatus().then((swStatus) => {
      setStatus((prev) => ({ ...prev, ...swStatus }));
    });

    // Subscribe to connectivity
    const cleanup = subscribeToConnectivity(
      () => setStatus((prev) => ({ ...prev, offline: false })),
      () => setStatus((prev) => ({ ...prev, offline: true }))
    );

    // Listen for update events
    const handleUpdate = (event: CustomEvent) => {
      setUpdatePrompt({
        show: true,
        accept: event.detail.accept,
        dismiss: event.detail.dismiss,
      });
    };

    window.addEventListener('sw-update-available', handleUpdate as EventListener);

    // Register service worker
    registerServiceWorker({
      onUpdate: () => {
        // Update will be handled by event listener
      },
      onSuccess: () => {
        setStatus((prev) => ({ ...prev, registered: true }));
      },
    });

    return () => {
      cleanup();
      window.removeEventListener('sw-update-available', handleUpdate as EventListener);
    };
  }, []);

  const dismissUpdate = useCallback(() => {
    updatePrompt?.dismiss();
    setUpdatePrompt(null);
  }, [updatePrompt]);

  const acceptUpdate = useCallback(() => {
    updatePrompt?.accept();
    setUpdatePrompt(null);
  }, [updatePrompt]);

  return {
    ...status,
    updateAvailable: updatePrompt?.show || false,
    dismissUpdate,
    acceptUpdate,
  };
}

// Add missing import
import { useState, useEffect, useCallback } from 'react';

export default {
  registerServiceWorker,
  unregisterServiceWorkers,
  isOffline,
  subscribeToConnectivity,
  requestBackgroundSync,
  requestPeriodicSync,
  isPeriodicSyncSupported,
  getServiceWorkerStatus,
  sendMessageToSW,
  useServiceWorker,
};
