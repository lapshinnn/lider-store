import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/pages/Home.vue'
import AboutPage from '@/components/pages/AboutPage.vue'
import ServicesPage from '@/components/pages/ServicesPage.vue'
import ContactsPage from '@/components/pages/ContactsPage.vue'
import Admin from '@/components/pages/Admin.vue'
import Login from '@/components/pages/Login.vue'
import { store } from '../stores'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: AboutPage
  },
  {
    path: '/services',
    name: 'Services',
    component: ServicesPage
  },
  {
    path: '/contacts',
    name: 'Contacts',
    component: ContactsPage
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const appStore = store()
  
  if (to.path === '/admin') {
    // Проверяем роль синхронно из sessionStorage в дополнение к user из store
    const isAdminFromSession = appStore.user?.role === 'admin'
    if (!isAdminFromSession) {
      // Пробуем восстановить сессию
      try {
        const sessionData = localStorage.getItem('mock_session')
        if (sessionData) {
          const parsed = JSON.parse(sessionData)
          if (parsed?.user?.role === 'admin') {
            appStore.user = parsed.user
            appStore.token = parsed.token || localStorage.getItem('jwt_token')
            next()
            return
          }
        }
      } catch (e) {}
      next('/login')
      return
    }
  }
  
  next()
})

export default router
