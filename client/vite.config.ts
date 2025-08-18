import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { defineConfig } from 'vite'
import solidPlugin from 'vite-plugin-solid'

export default defineConfig({
  plugins: [
    solidPlugin(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://10.0.0.37:16547',
        changeOrigin: true,
        // rewrite:(path)=>path.replace(/^\/api/,'')
      }
    }
  },
  build: {
    target: 'esnext',
  },
})
