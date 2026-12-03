import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { routePaths } from './src/core/navigation/routes.js'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/devtools/',
  devtools: { apply: 'serve' },
  plugins: [react(), tailwindcss(), {name: 'static-route-entries', apply: 'build', closeBundle() { const html=readFileSync('dist/index.html','utf8'); for(const path of routePaths) { const relative=path.slice('/devtools/'.length); if(!relative) continue; const dir=resolve('dist',relative); mkdirSync(dir,{recursive:true}); writeFileSync(resolve(dir,'index.html'),html) } writeFileSync('dist/404.html',html) }}, VitePWA({
    strategies: 'generateSW',
    registerType: 'autoUpdate',
    injectRegister: 'auto',
    includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
    manifest: {
      id: './', name: 'DevTools', short_name: 'DevTools',
      description: 'Local developer utilities', lang: 'en',
      start_url: './', scope: './', display: 'standalone',
      theme_color: '#0f172a', background_color: '#0f172a',
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,svg,png,woff,woff2,ico}'],
      navigateFallback: '/devtools/index.html',
      cleanupOutdatedCaches: true,
    },
  })],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
