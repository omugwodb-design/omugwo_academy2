import path from 'path';
import fs from 'fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const systemeApiDevPlugin = () => ({
  name: 'systeme-api-dev-plugin',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = req.url ? req.url.split('?')[0] : '';

      if (!url.startsWith('/api/')) {
        next();
        return;
      }

      const relativePath = url.replace(/^\/api\//, '').replace(/\/$/, '');

      // Resolution order:
      // 1) /api/foo/bar  → api/foo/bar.js   (specific handler file)
      // 2) /api/foo      → api/foo.js       (top-level handler)
      // 3) /api/foo      → api/foo/index.js (folder-style handler — e.g. /api/systeme → api/systeme/index.js)
      const candidates = [
        path.resolve(__dirname, 'api', `${relativePath}.js`),
        path.resolve(__dirname, 'api', relativePath, 'index.js'),
      ];
      const handlerPath = candidates.find((p) => fs.existsSync(p));

      if (!handlerPath) {
        next();
        return;
      }

      // Convert absolute handler path back to a vite-importable specifier
      const importable = '/' + path.relative(__dirname, handlerPath).replace(/\\/g, '/');

      try {
        const mod = await server.ssrLoadModule(importable);
        const handler = mod.default;

        if (typeof handler !== 'function') {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: `Invalid API handler for ${url}` }));
          return;
        }

        req.query = Object.fromEntries(new URL(req.url || '', 'http://localhost').searchParams.entries());
        await handler(req, res);
      } catch (error) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          error: error instanceof Error ? error.message : 'Unexpected dev API error.',
        }));
      }
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  // Inject env variables into process.env so they are available to Node.js 
  // processes (like simulated API handlers) during dev.
  Object.assign(process.env, env);

  const isProduction = mode === 'production';

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), systemeApiDevPlugin()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.SYSTEME_IO_API_KEY': JSON.stringify(env.SYSTEME_IO_API_KEY),
      'process.env.SYSTEME_IO_WEBHOOK_SECRET': JSON.stringify(env.SYSTEME_IO_WEBHOOK_SECRET),
      'process.env.SYSTEME_IO_SYNC_CRON_SECRET': JSON.stringify(env.SYSTEME_IO_SYNC_CRON_SECRET),
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // CDN-Optimized Build Configuration
    build: isProduction ? {
      rollupOptions: {
        output: {
          // Manual chunking for optimal CDN caching
          manualChunks: {
            // Vendor chunks - rarely change, heavily cached
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-ui': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu', '@radix-ui/react-tabs', '@radix-ui/react-toast'],
            'vendor-utils': ['zustand', '@tanstack/react-query', 'zod', 'date-fns'],
            'vendor-supabase': ['@supabase/supabase-js'],
            'vendor-payments': ['@stripe/stripe-js', '@paystack/inline-js'],
            'vendor-forms': ['react-hook-form', '@hookform/resolvers'],
            'vendor-icons': ['lucide-react'],
          },
          // Add content hash for cache busting
          entryFileNames: 'assets/[name]-[hash:8].js',
          chunkFileNames: 'assets/[name]-[hash:8].js',
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name || '';
            if (/\.(png|jpe?g|gif|svg|webp|ico)$/i.test(info)) {
              return 'assets/images/[name]-[hash:8][extname]';
            }
            if (/\.css$/i.test(info)) {
              return 'assets/css/[name]-[hash:8][extname]';
            }
            if (/\.woff2?$/i.test(info)) {
              return 'assets/fonts/[name]-[hash:8][extname]';
            }
            return 'assets/[name]-[hash:8][extname]';
          },
        },
      },
      // Optimize chunk size
      chunkSizeWarningLimit: 500,
      // Enable brotli compression for better transfer
      reportCompressedSize: true,
      // Minification settings
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.trace'],
        },
        format: {
          comments: false,
        },
      },
      // Source maps disabled in production to prevent exposing source code
      sourcemap: false,
      // CSS optimization
      cssMinify: true,
      // Assets inline threshold
      assetsInlineLimit: 4096, // 4KB
    } : undefined,
  };
});
