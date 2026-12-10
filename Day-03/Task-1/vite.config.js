import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  // 1. Compile configuration: values come from .env.development / .env.production
  const env = loadEnv(mode, process.cwd(), '')
  const isProd = mode === 'production'

  return {
    // 2. Absolute imports: import { x } from '@/config.js'  ('@' = project root)
    resolve: { alias: { '@': fileURLToPath(new URL('./', import.meta.url)) } },

    server: { port: Number(env.VITE_PORT) || 5173 },

    // 3. Build optimization
    build: {
      minify: isProd ? 'esbuild' : false,   // minify only in production
      sourcemap: !isProd,                   // sourcemaps only in development
      target: 'es2020',

      // 4. Assets processing
      assetsInlineLimit: 4096,              // files under 4 KB become inline data URIs
      rollupOptions: {
        output: {
          assetFileNames: 'assets/[name]-[hash][extname]',
          entryFileNames: 'assets/[name]-[hash].js',
        },
      },
    },
  }
})
