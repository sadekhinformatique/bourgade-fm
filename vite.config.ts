import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const geminiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || '';

export default defineConfig({
  plugins: [react()],
  define: {
    // Clé Gemini OPTIONNELLE : vide = faits locaux, aucune requête, aucune erreur.
    'process.env.API_KEY': JSON.stringify(geminiKey),
    'process.env.GEMINI_API_KEY': JSON.stringify(geminiKey),
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
  },
  server: {
    port: 5173,
  },
});
