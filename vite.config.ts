import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { webApp } from './pwa.ts'
import manifest from './manifest.json' with { type: 'json' }

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), webApp(manifest as Parameters<typeof webApp>[0], 'life-hud', mode === 'app')],
  optimizeDeps: {
    include: [
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      'tunnel-rat',
    ],
  },
}))
