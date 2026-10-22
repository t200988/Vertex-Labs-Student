import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
<<<<<<< HEAD
  plugins: [react(), tailwindcss()],
=======
  plugins: [
    react(),
    tailwindcss(),
  ],
>>>>>>> e4815128aebeae99fb4b2a0d2af3baac654e7012
})