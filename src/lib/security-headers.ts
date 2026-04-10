/**
 * Security Headers Configuration
 * 
 * This file defines security headers that should be applied at the CDN/edge level
 * or via a server middleware. For Vercel, these can be configured in vercel.json.
 * 
 * Headers are based on OWASP recommendations and security best practices.
 */

export interface SecurityHeader {
  key: string;
  value: string;
}

// Content Security Policy
const CSP_DIRECTIVES = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    "'unsafe-inline'", // Required for some React patterns - consider removing with strict CSP
    "'unsafe-eval'",   // Required for some build tools
    'https://checkout.paystack.com',
    'https://js.stripe.com',
    'https://accounts.google.com',
  ],
  'style-src': [
    "'self'",
    "'unsafe-inline'", // Required for Tailwind and styled-components
    'https://fonts.googleapis.com',
  ],
  'img-src': [
    "'self'",
    'data:',
    'blob:',
    'https://*.supabase.co',
    'https://images.unsplash.com',
    'https://*.googleusercontent.com',
  ],
  'font-src': [
    "'self'",
    'https://fonts.gstatic.com',
    'data:',
  ],
  'connect-src': [
    "'self'",
    'https://*.supabase.co',
    'https://checkout.paystack.com',
    'https://api.stripe.com',
    'https://api.systeme.io',
    'wss://*.supabase.co', // WebSocket connections
  ],
  'frame-src': [
    "'self'",
    'https://checkout.paystack.com',
    'https://js.stripe.com',
    'https://hooks.stripe.com',
    'https://accounts.google.com',
  ],
  'media-src': ["'self'", 'https://*.supabase.co'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"], // Prevent clickjacking
  'upgrade-insecure-requests': [], // Force HTTPS
};

function buildCSP(): string {
  return Object.entries(CSP_DIRECTIVES)
    .map(([directive, sources]) => {
      if (sources.length === 0) return directive;
      return `${directive} ${sources.join(' ')}`;
    })
    .join('; ');
}

// Security headers configuration
export const securityHeaders: SecurityHeader[] = [
  {
    key: 'Content-Security-Policy',
    value: buildCSP(),
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload', // HSTS
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: [
      'accelerometer=()',
      'camera=()',
      'geolocation=()',
      'gyroscope=()',
      'magnetometer=()',
      'microphone=()',
      'payment=(self)', // Allow payment APIs
      'usb=()',
    ].join(', '),
  },
  // COEP removed - it blocks cross-origin resources like Supabase Storage images
  // unless they have CORP headers, which Supabase doesn't provide
  // {
  //   key: 'Cross-Origin-Embedder-Policy',
  //   value: 'require-corp',
  // },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin-allow-popups',
  },
];

// Headers for specific routes
export const routeSpecificHeaders: Record<string, SecurityHeader[]> = {
  '/api/*': [
    {
      key: 'Cache-Control',
      value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
    },
    {
      key: 'Pragma',
      value: 'no-cache',
    },
    {
      key: 'Expires',
      value: '0',
    },
  ],
  '/_next/*': [
    {
      key: 'Cache-Control',
      value: 'public, max-age=31536000, immutable',
    },
  ],
  '/static/*': [
    {
      key: 'Cache-Control',
      value: 'public, max-age=31536000, immutable',
    },
  ],
};

// Vercel configuration object
export const vercelSecurityConfig = {
  async headers() {
    const headers = [
      // Apply security headers to all routes
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      // API routes - no cache
      {
        source: '/api/:path*',
        headers: routeSpecificHeaders['/api/*'],
      },
      // Static assets - long cache
      {
        source: '/:path*.js',
        headers: routeSpecificHeaders['/_next/*'],
      },
      {
        source: '/:path*.css',
        headers: routeSpecificHeaders['/_next/*'],
      },
    ];

    return headers;
  },
};

// Security middleware for Express/Node.js servers
export function applySecurityHeaders(res: { setHeader: (key: string, value: string) => void }): void {
  securityHeaders.forEach(({ key, value }) => {
    res.setHeader(key, value);
  });
}

// Nonce generator for inline scripts (strict CSP)
export function generateNonce(): string {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString('base64');
}

export default securityHeaders;
