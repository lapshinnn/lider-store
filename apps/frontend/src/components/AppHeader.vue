<template>
  <header class="header" :class="{ 'header-hidden': isHidden }">
    <div class="container">
      <div class="header-row">
        <a href="/" class="nav-brand">
          <img src="/images/logo.png" alt="Лидер" class="logo-img" />
        </a>
        <ul class="nav-menu">
          <li><router-link to="/" exact-active-class="active-link">Главная</router-link></li>
          <li><router-link to="/about" active-class="active-link">О компании</router-link></li>
          <li><router-link to="/services" active-class="active-link">Услуги</router-link></li>
          <li><router-link to="/contacts" active-class="active-link">Контакты</router-link></li>
          <li v-if="appStore.isAdmin()"><a href="/admin">Админ панель</a></li>
        </ul>
        <div class="header-right">
          <a v-if="!appStore.user" href="/login" class="header-login-btn">Вход</a>
          <div v-else class="header-user-wrap">
            <span class="header-user">{{ appStore.user.name || appStore.user.login }}</span>
            <div class="header-user-dropdown">
              <a href="#" @click.prevent="handleLogout">Выйти</a>
            </div>
          </div>
          <a href="tel:+74922223360" class="header-phone">+7 (4922) 22-33-60</a>
        </div>
        <button class="burger" @click="menuOpen = !menuOpen" :class="{ active: menuOpen }">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <!-- Mobile overlay -->
      <div class="mobile-overlay" :class="{ 'overlay-open': menuOpen }" @click="menuOpen = false"></div>
      <ul class="nav-menu-mobile" :class="{ open: menuOpen }">
        <li><router-link to="/" @click="menuOpen = false" exact-active-class="active-link">Главная</router-link></li>
        <li><router-link to="/about" @click="menuOpen = false" active-class="active-link">О компании</router-link></li>
        <li><router-link to="/services" @click="menuOpen = false" active-class="active-link">Услуги</router-link></li>
        <li><router-link to="/contacts" @click="menuOpen = false" active-class="active-link">Контакты</router-link></li>
        <li v-if="!appStore.user"><a href="/login" @click="menuOpen = false">Вход</a></li>
        <li v-else-if="appStore.isAdmin()"><a href="/admin" @click="menuOpen = false">Админ панель</a></li>
        <li v-else>
          <span class="mobile-user">{{ appStore.user.name || appStore.user.login }}</span>
          <a href="#" @click.prevent="handleLogoutMobile">Выйти</a>
        </li>
        <li class="mobile-contacts"><a href="tel:+74922223360" class="header-phone">+7 (4922) 22-33-60</a></li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { store } from '../stores'

import { useRouter } from 'vue-router'

const router = useRouter()
const appStore = store()
const menuOpen = ref(false)
const isHidden = ref(false)
let lastScrollY = 0

function handleLogout() {
  appStore.logout()
  router.push('/')
}

function handleLogoutMobile() {
  appStore.logout()
  menuOpen.value = false
  router.push('/')
}

function handleScroll() {
  const currentScrollY = window.scrollY
  if (currentScrollY < 70) {
    isHidden.value = false
  } else if (currentScrollY > lastScrollY) {
    isHidden.value = true
  } else {
    isHidden.value = false
  }
  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 1rem 0;
  background: #111;
  transform: translateY(0);
  transition: transform 0.35s ease, box-shadow 0.3s ease;
}

.header-hidden {
  transform: translateY(-100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.header-row {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-brand {
  display: flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
  position: relative;
}

.logo-img {
  height: 40px;
  width: auto;
  transition: transform 0.3s ease, filter 0.3s ease;
  filter: brightness(0) invert(1);
}

.nav-brand:hover .logo-img {
  transform: scale(1.08);
}

.nav-brand::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #fff;
  transition: width 0.3s ease;
}

.nav-brand:hover::after {
  width: 100%;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 0.1rem;
  align-items: center;
  flex: 1;
}

.nav-menu a,
.nav-menu .router-link-active {
  text-decoration: none;
  color: rgba(255,255,255,0.85);
  font-weight: 400;
  padding: 0.4rem 0.9rem;
  font-size: 0.9rem;
  transition: all 0.2s;
  letter-spacing: 0.5px;
  position: relative;
}

.nav-menu a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0.9rem;
  right: 0.9rem;
  height: 2px;
  background: #fff;
  transform: scaleX(0);
  transition: transform 0.25s ease;
  transform-origin: left;
}

.nav-menu a:hover::after,
.nav-menu a.active-link::after {
  transform: scaleX(1);
}

.nav-menu a:hover,
.nav-menu .router-link-active:hover {
  color: white;
  opacity: 1;
}

.nav-menu .router-link-active,
.nav-menu a.active-link {
  color: #fff;
  opacity: 1;
}

.header-right {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-login-btn {
  color: white;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  white-space: nowrap;
  letter-spacing: 0.5px;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 0.5rem 1.2rem;
  border-radius: 4px;
  transition: all 0.25s;
}

.header-login-btn:hover {
  border-color: white;
  background: rgba(255,255,255,0.1);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(255,255,255,0.15);
}

.header-user-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.header-user {
  color: rgba(255,255,255,0.9);
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
  padding: 0.3rem 0.8rem;
  border-right: 1px solid rgba(255,255,255,0.2);
  cursor: pointer;
  transition: color 0.2s;
}

.header-user:hover {
  color: #fff;
}

.header-user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: #222;
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 4px;
  padding: 0.4rem 0;
  min-width: 120px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s, visibility 0.2s, transform 0.2s;
  transform: translateY(-5px);
  z-index: 120;
}

.header-user-wrap:hover .header-user-dropdown {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.header-user-dropdown a {
  display: block;
  padding: 0.5rem 1rem;
  color: rgba(255,255,255,0.8);
  text-decoration: none;
  font-size: 0.85rem;
  transition: background 0.2s, color 0.2s;
  white-space: nowrap;
}

.header-user-dropdown a:hover {
  background: rgba(255,255,255,0.1);
  color: #fff;
}

.header-phone {
  color: white;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  white-space: nowrap;
  letter-spacing: 0.5px;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 0.5rem 1.2rem;
  border-radius: 4px;
  transition: all 0.25s;
}

.header-phone:hover {
  border-color: white;
  background: rgba(255,255,255,0.1);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(255,255,255,0.15);
}

.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: -2;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.35s ease, visibility 0.35s ease;
}

.mobile-overlay.overlay-open {
  opacity: 1;
  visibility: visible;
}

.nav-menu-mobile {
  display: none;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  background: none;
  border: none;
  padding: 5px;
  margin-left: auto;
  z-index: 10;
}

.burger span {
  display: block;
  width: 24px;
  height: 2px;
  background: white;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.burger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.burger.active span:nth-child(2) {
  opacity: 0;
}

.burger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

@media (max-width: 900px) {
  .nav-menu,
  .header-right {
    display: none;
  }

  .burger {
    display: flex;
  }

  .mobile-overlay {
    display: block;
  }

  .nav-menu-mobile {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    right: -100%;
    width: 280px;
    height: 100vh;
    background: #222;
    padding: 5rem 2rem 2rem;
    gap: 0;
    transition: right 0.35s ease;
    z-index: -1;
    list-style: none;
  }

  .nav-menu-mobile.open {
    right: 0;
  }

  .nav-menu-mobile a,
  .nav-menu-mobile .router-link-active {
    display: block;
    padding: 0.9rem 0;
    font-size: 1rem;
    color: rgba(255,255,255,0.85);
    text-decoration: none;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    transition: color 0.2s, padding-left 0.2s;
  }

  .nav-menu-mobile a:hover,
  .nav-menu-mobile a.active-link {
    padding-left: 0.5rem;
    color: #fff;
  }

  .mobile-user {
    display: block;
    padding: 0.9rem 0;
    color: rgba(255,255,255,0.5);
    font-size: 0.95rem;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }

  .mobile-contacts {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(255,255,255,0.15);
  }

  .logo-img {
    height: 32px;
  }
}
</style>