import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  base: './',
  plugins: [
    ViteImageOptimizer(),
    {
      name: 'offline-html',
      apply: 'build',
      // Обычный скрипт для локального запуска без сервера.
      transformIndexHtml(html) {
        return html.replace('type="module"', 'defer').replaceAll(' crossorigin', '')
      },
    },
  ],
  build: {
    assetsInlineLimit: 0,
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
})
