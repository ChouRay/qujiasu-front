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
  server: {
    proxy: {
      // 匹配所有以 /api 开头的请求
      '/api': {
        target: 'https://api.qujiasu.com', // 真实的后端接口地址
        changeOrigin: true, // 核心必配：将请求头中的 Host 修改为目标地址
        secure: false, // 忽略 HTTPS 证书校验        
      }
    },
    port: 3000,
    host: true
  }
})
