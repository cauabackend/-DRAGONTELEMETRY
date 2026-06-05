import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite — "npm start" é alias de "vite" (atende o requisito do enunciado)
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5180,
        // Se a 5180 estiver ocupada, o Vite escolhe a próxima livre automaticamente
        strictPort: false,
        open: true
    },
    build: {
        outDir: 'dist',
        sourcemap: false
    }
})
