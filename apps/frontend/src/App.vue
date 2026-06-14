<template>
  <div id="app">
    <AppHeader v-if="showAppHeader" />
    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter v-if="showAppFooter" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed, onMounted, watch, nextTick } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { store } from './stores'

const appStore = store()

const route = useRoute()
const isAdmin = computed(() => route.path.startsWith('/admin'))
const showAppHeader = computed(() => !isAdmin.value)
const showAppFooter = computed(() => !isAdmin.value)

let revealObserver = null

function setupRevealObserver() {
  // Убираем старый наблюдатель
  if (revealObserver) {
    revealObserver.disconnect()
  }
  
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  })

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el))
}

onMounted(() => {
  nextTick(() => {
    setupRevealObserver()
  })
})

// При смене маршрута сбрасываем и заново запускаем reveal-анимацию
watch(() => route.path, () => {
  nextTick(() => {
    setupRevealObserver()
  })
})
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Kurale&family=Oswald&family=Inter:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 70px;
  overflow-x: hidden;
}

/* Page transition animation */
.page-enter-active {
  animation: pageIn 0.4s ease-out;
}
.page-leave-active {
  animation: pageOut 0.3s ease-in;
}
@keyframes pageIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pageOut {
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(-8px); }
}

/* Focus visible for accessibility */
:focus-visible {
  outline: 2px solid #333;
  outline-offset: 2px;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 2px solid #333;
  outline-offset: 2px;
}

#app {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #333;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

a {
  text-decoration: none;
}

button {
  cursor: pointer;
  border: none;
  background: none;
}

ul {
  list-style: none;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Reveal-анимация — элементы видны сразу, анимация появляется при скролле */
.reveal {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Задержки для stagger-эффекта */
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }
.reveal-delay-5 { transition-delay: 0.5s; }

/* Параллакс для hero */
.hero-parallax {
  transform: translateZ(0);
  will-change: transform;
}

/* Разделители секций */
.section-divider {
  height: 1px;
  background: linear-gradient(to right, transparent, #ddd, transparent);
  max-width: 1200px;
  margin: 0 auto;
}

/* Глобальный контейнер для toast */
.toast-container {
  position: fixed;
  top: 90px;
  right: 20px;
  z-index: 500;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
}
.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  font-size: 0.9rem;
  font-weight: 500;
  pointer-events: auto;
  max-width: 400px;
  animation: toastSlideIn 0.3s ease-out;
}
.toast-success {
  background: #2a2a2a;
  color: #f0f0f0;
  border-left: 4px solid #555;
}
.toast-error {
  background: #1a1a1a;
  color: #ccc;
  border-left: 4px solid #888;
}
.toast-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
}
.toast-text {
  line-height: 1.4;
}
.toast-enter-active { animation: toastSlideIn 0.3s ease-out; }
.toast-leave-active { animation: toastSlideOut 0.3s ease-in; }
@keyframes toastSlideIn {
  from { opacity: 0; transform: translateX(100px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes toastSlideOut {
  from { opacity: 1; transform: translateX(0); }
  to { opacity: 0; transform: translateX(100px); }
}

/* Selection style */
::selection {
  background: #111;
  color: #fff;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f1f1;
}
::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>