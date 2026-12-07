import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',
        'apple-touch-icon.png',
        'logo.webp',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
      ],
      manifest: {
        id: '/',
        name: 'SARTOR Bespoke Atelier Lahore',
        short_name: 'SARTOR',
        description: 'Bespoke Pakistani women’s tailoring atelier in Moon Tower, Model Town, Lahore. Offline biometric measurement guide & fitting profiles.',
        theme_color: '#0c0a09',
        background_color: '#0c0a09',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        categories: ['lifestyle', 'shopping'],
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        navigateFallback: null,
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: [
          'assets/*.{js,css}',
          'index.html',
        ],
        globIgnores: [
          '**/images/**',
          '**/* *',
          '**/*-640w.webp',
          '**/*-1080w.webp',
          '**/blog/**',
          '**/blog.html',
          '**/services/**',
          '**/services.html',
          '**/custom-bridal/**',
          '**/custom-bridal.html',
        ],
        runtimeCaching: [
          {
            // Cache same-origin images lazily only on HTTP 200 (never opaque/redirected 308 responses)
            urlPattern: ({ url, request }) =>
              url.origin === self.location.origin &&
              request.destination === 'image' &&
              /\.(?:png|jpg|jpeg|svg|webp|avif|ico)$/i.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'sartor-images-cache-v2',
              expiration: {
                maxEntries: 120,
                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
              },
              cacheableResponse: {
                statuses: [200],
              },
            },
          },
          {
            // Network-first page navigation so fresh deployments & canonical URLs never serve stale chunk hashes
            urlPattern: ({ url, request }) =>
              request.mode === 'navigate' &&
              url.origin === self.location.origin &&
              !/\.(?:xml|txt|json|webmanifest|js|css|webp|png|jpe?g|svg|ico)$/i.test(url.pathname) &&
              !url.pathname.startsWith('/api/'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'sartor-pages-cache-v2',
              networkTimeoutSeconds: 4,
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 7 * 24 * 60 * 60, // 7 Days
              },
              cacheableResponse: {
                statuses: [200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  define: {
    'process.env.__NEXT_IMAGE_OPTS': JSON.stringify({
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      path: '/_next/image',
      loader: 'default',
      dangerouslyAllowSVG: false,
      unoptimized: false,
      qualities: [75, 80, 85, 90],
      localPatterns: [
        { pathname: '/images/**' },
        { pathname: '/**' },
      ],
      remotePatterns: [
        { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
        { protocol: 'https', hostname: 'www.sartor.pk', pathname: '/**' },
        { protocol: 'https', hostname: 'sartor.pk', pathname: '/**' },
      ],
    }),
    'process.env.NEXT_RUNTIME': JSON.stringify(''),
    'process.env.NEXT_DEPLOYMENT_ID': JSON.stringify(''),
    'process.env.NEXT_SUPPORTS_IMMUTABLE_ASSETS': JSON.stringify(''),
    'process.platform': JSON.stringify('browser'),
  },
  optimizeDeps: {
    include: ['next/image'],
    rolldownOptions: {
      transform: {
        define: {
          'process.env.__NEXT_IMAGE_OPTS': JSON.stringify({
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            path: '/_next/image',
            loader: 'default',
            dangerouslyAllowSVG: false,
            unoptimized: false,
            qualities: [75, 80, 85, 90],
            localPatterns: [
              { pathname: '/images/**' },
              { pathname: '/**' },
            ],
            remotePatterns: [
              { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
              { protocol: 'https', hostname: 'www.sartor.pk', pathname: '/**' },
              { protocol: 'https', hostname: 'sartor.pk', pathname: '/**' },
            ],
          }),
          'process.env.NEXT_RUNTIME': JSON.stringify(''),
          'process.env.NEXT_DEPLOYMENT_ID': JSON.stringify(''),
          'process.env.NEXT_SUPPORTS_IMMUTABLE_ASSETS': JSON.stringify(''),
          'process.platform': JSON.stringify('browser'),
        },
      },
    },
  },
  server: {
    port: 3000,
    host: true,
    hmr: false,
    ws: false,
  },
  preview: {
    port: 3000,
    host: true,
  },
});
