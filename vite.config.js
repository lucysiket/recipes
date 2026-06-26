import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    watch: {
      // Use polling instead of native fs.watch. On Windows the native
      // watcher throws EBUSY when an image is still being copied in, which
      // crashes the dev server. Polling avoids that AND still picks up
      // newly added files (images, recipes) live.
      usePolling: true,
      interval: 300,
      // Wait until a file finishes being written before reacting, so a
      // half-copied image doesn't trigger a reload.
      awaitWriteFinish: { stabilityThreshold: 400, pollInterval: 100 },
    },
  },
})
