import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { store } from './stores'

const app = createApp(App)
app.use(router)
app.use(createPinia())

// Восстанавливаем сессию ДО монтирования — синхронно из localStorage
const piniaStore = store()
try {
  const sessionData = localStorage.getItem('mock_session')
  if (sessionData) {
    const parsed = JSON.parse(sessionData)
    if (parsed && parsed.user) {
      piniaStore.user = parsed.user
      piniaStore.token = parsed.token || localStorage.getItem('jwt_token')
    }
  }
} catch (e) {
  // ignore
}

// Монтируем приложение — user уже будет в store
app.mount('#app')