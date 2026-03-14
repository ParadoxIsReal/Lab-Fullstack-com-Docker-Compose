import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // Força a verificação de mudanças por intervalo
    },
    host: true, // Necessário para o Docker expor a porta
    strictPort: true,
    port: 5173,
    hmr: {
      clientPort: 8080, // Deve ser a NGINX_PORT que você definiu no .env
    },
  },
})
