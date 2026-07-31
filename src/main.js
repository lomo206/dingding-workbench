import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './style.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')

// 注册 PWA Service Worker（使用 Vite base 路径）
if ('serviceWorker' in navigator) {
  const swPath = (import.meta.env.BASE_URL || '/') + 'sw.js'
  navigator.serviceWorker.register(swPath).catch(() => {})
}
