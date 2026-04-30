import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  /* server: {
    proxy: {
      '/api': {
        target: 'https://localhost:44389',
        changeOrigin: true,
        secure: true
      }
    }
  } */
})
