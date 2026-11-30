import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => {
    return {
      server: {
        port: Number(process.env.PORT) || 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // NOTE: no `define` for provider credentials. Anything injected here is
      // inlined into the client bundle as plain text and is readable by every
      // visitor. Model/provider calls belong in a serverless function so the
      // key never leaves the server.
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        // Hashed output gets its own folder so it can be cached immutably
        // without also freezing the unhashed media in public/assets.
        assetsDir: '_app',
        minify: 'esbuild',
        cssMinify: true,
        sourcemap: false,
        rollupOptions: {
          output: {
            // Split long-lived vendor code from app code so a copy change does
            // not invalidate the whole bundle in users' caches.
            // Client-only: the SSR (prerender) build externalises these packages.
            manualChunks: isSsrBuild ? undefined : {
              react: ['react', 'react-dom', 'react-router-dom'],
              // Only the plugins the v3 site uses (see lib/gsapV3.ts).
              gsap: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'],
            },
          },
        },
      }
    };
});
