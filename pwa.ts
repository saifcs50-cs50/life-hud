// Offline support for Vite projects. In vite.config.ts:
//   import { webApp } from './pwa'
//   export default defineConfig(({ mode }) => ({ base: './', plugins: [react(), webApp(manifest, 'my-app', mode === 'app')] }))
// `vite build --mode app` is the build that goes inside the Tauri and Capacitor apps.
import { VitePWA, type ManifestOptions } from 'vite-plugin-pwa'

export function webApp(manifest: Partial<ManifestOptions>, appName: string, isShell: boolean) {
  return VitePWA({
    registerType: 'autoUpdate',
    // Tauri and Capacitor serve the files themselves; a service worker there only causes stale screens.
    disable: isShell,
    injectRegister: 'auto',
    includeAssets: ['icons/*.png'],
    manifest,
    workbox: {
      // All GitHub Pages sites share one address, so every cache name carries the app's name.
      cacheId: appName,
      cleanupOutdatedCaches: true,
      globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2,json}'],
    },
  })
}
