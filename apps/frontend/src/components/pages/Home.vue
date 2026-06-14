<template>
  <div class="home">
    <!-- Hero -->
    <section id="hero" class="hero hero-parallax">
      <div class="hero-overlay"></div>
      <div class="hero-slider">
        <div class="slider-wrapper">
          <div class="slider-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
            <div v-for="(img, i) in slideImages" :key="i" class="slider-slide">
              <img :src="img" :alt="`Фото ${i + 1}`" loading="lazy" />
            </div>
          </div>
        </div>а
        <div class="slider-dots">
          <span v-for="(_, i) in slideImages" :key="i" class="slider-dot" :class="{ active: currentSlide === i }" @click="goToSlide(i)"></span>
        </div>
      </div>
      <button class="slider-btn slider-btn--prev" @click="prevSlide">&#8249;</button>
      <button class="slider-btn slider-btn--next" @click="nextSlide">&#8250;</button>
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-big">ЛИДЕР</h1>
          <div class="hero-divider"><span>✦</span></div>
          <p class="hero-sub">{{ appStore.siteSettings?.homepageTitle || 'Строительные материалы во Владимире' }}</p>
          <p class="hero-tagline" v-html="(appStore.siteSettings?.heroTagline || 'Загородная жизнь с комфортом от 500 000 ₽ с доставкой по всей России').replace(/\n/g, '<br>')"></p>
          <p class="hero-features">Более 5000 наименований от ведущих производителей</p>
          <p class="hero-quality">Качество, проверенное временем</p>
          <div class="hero-buttons">
            <button class="hero-button" @click="showOrderForm = true">Связаться с нами</button>
            <router-link to="/services" class="hero-button hero-button--outline">Наши услуги</router-link>
          </div>
        </div>
        <div class="hero-form-wrapper">
          <form class="hero-form" @submit.prevent="sendCallback">
            <h3 class="hero-form-title">Обратный звонок</h3>
            <input type="text" v-model="callbackForm.name" placeholder="Ваше ФИО" class="hero-form-input" @input="callbackForm.name = callbackForm.name.replace(/[^А-Яа-яЁё\s-]/g, '')" required>
            <PhoneInput
              v-model="callbackForm.phone"
              placeholder="9991234567"
              @valid="(r) => callbackPhoneValid = r.isValid"
            />
            <button type="submit" class="hero-form-btn">Отправить</button>
            <p class="hero-form-note">Наш менеджер свяжется с вами в ближайшее время</p>
          </form>
        </div>
      </div>
      <a href="#about-section" class="scroll-down">&#8595;</a>
    </section>

    <section id="about-section" class="section section-about reveal">
      <div class="section-inner">
        <h2 class="section-title">Лидер — ваш надёжный партнёр</h2>
        <div class="about-preview">
          <router-link to="/about#materials" class="about-preview-item reveal reveal-delay-1">
            <div class="about-preview-image" style="background-image: url('/images/строит-матер.jpg')">
              <div class="about-preview-overlay"></div>
            </div>
            <h3>Строительные материалы</h3>
            <p>Более 5000 наименований от ведущих производителей России и мира</p>
          </router-link>
          <router-link to="/about#construction" class="about-preview-item reveal reveal-delay-2">
            <div class="about-preview-image" style="background-image: url('/images/малоэтажное-строит.jpg')">
              <div class="about-preview-overlay"></div>
            </div>
            <h3>Малоэтажное строительство</h3>
            <p>Проектирование и строительство домов «под ключ» любой сложности</p>
          </router-link>
          <router-link to="/about#delivery" class="about-preview-item reveal reveal-delay-3">
            <div class="about-preview-image" style="background-image: url('/images/доставка-по-рф.jpg')">
              <div class="about-preview-overlay"></div>
            </div>
            <h3>Доставка по РФ</h3>
            <p>Оперативная доставка по Владимиру и всей России</p>
          </router-link>
          <router-link to="/about#guarantee" class="about-preview-item reveal reveal-delay-4">
            <div class="about-preview-image" style="background-image: url('/images/garantia.jpg')">
              <div class="about-preview-overlay"></div>
            </div>
            <h3>Гарантия качества</h3>
            <p>Работаем с 2010 года — опыт, проверенный временем</p>
          </router-link>
        </div>
        <div class="about-preview-cta">
          <router-link to="/about#history" class="hero-button hero-button--outline-dark">Подробнее о компании</router-link>
        </div>
      </div>
    </section>

    <section class="section section-services-preview">
      <div class="section-inner">
        <h2 class="section-title">Наши услуги</h2>
        <p class="section-subtitle">{{ appStore.siteSettings?.servicesPage?.subtitle || 'Полный спектр услуг для строительства и ремонта' }}</p>
        <div class="cards-grid">
          <div class="card" v-for="(service, index) in previewServices" :key="index" @click="openServiceModal(service)">
            <div class="card-image-wrap">
              <div class="card-img" v-if="service.image">
                <img :src="service.image" :alt="service.name" loading="lazy" />
              </div>
              <div class="card-icon-wrap" v-else>
                <span class="card-icon">{{ service.icon || '&#9670;' }}</span>
              </div>
              <div class="card-overlay-effect">
                <span class="card-overlay-text">Подробнее</span>
              </div>
            </div>
            <div class="card-body">
              <h3>{{ service.name }}</h3>
              <p>{{ service.description }}</p>
              <span class="card-link">Подробнее →</span>
            </div>
          </div>
        </div>
        <div class="about-preview-cta" style="margin-top: 2rem;">
          <router-link to="/services" class="hero-button hero-button--outline-dark">Все услуги</router-link>
        </div>
      </div>
    </section>

    <section class="section-cta reveal">
      <div class="section-inner">
        <h2>Готовы сделать заказ?</h2>
        <p>Свяжитесь с нами — мы подберём лучшие материалы для вашего проекта</p>
        <button class="cta-button" @click="showOrderForm = true">Оставить заявку</button>
      </div>
    </section>

    <Teleport to="body">
      <div class="toast-container">
        <transition-group name="toast">
          <div v-for="toast in toasts" :key="toast.id" class="toast" :class="'toast-' + toast.type">
            <span class="toast-icon">{{ toast.icon }}</span>
            <span class="toast-text">{{ toast.message }}</span>
          </div>
        </transition-group>
      </div>
    </Teleport>

    <Teleport to="body">
      <div class="modal-overlay service-modal-overlay" v-if="selectedService" @click="closeServiceModal">
        <div class="modal service-modal" @click.stop>
          <div class="modal-header">
            <h3>{{ selectedService.name }}</h3>
            <button class="modal-close" @click="closeServiceModal">&times;</button>
          </div>
          <div class="service-modal-top">
            <div class="service-modal-image" v-if="selectedService.image">
              <img :src="selectedService.image" :alt="selectedService.name" />
            </div>
            <div class="service-modal-info">
              <div class="service-modal-detailed" v-if="selectedService.detailedDescription">
                <p class="service-modal-description">{{ selectedService.detailedDescription }}</p>
              </div>
              <p class="service-modal-description" v-else>{{ selectedService.description }}</p>
              <div class="service-modal-features" v-if="selectedService.features && selectedService.features.length">
                <h4 class="service-modal-features-title">Что мы предлагаем:</h4>
                <ul class="service-modal-features-list">
                  <li v-for="(feature, fi) in selectedService.features" :key="fi">
                    <span class="feature-bullet">✓</span>
                    {{ feature }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <form @submit.prevent="sendServiceOrder" class="service-modal-bottom-form">
            <h4>Заказать услугу</h4>
            <div class="service-modal-bottom-grid">
              <div class="form-group">
                <label>Ваше имя <span class="required">*</span></label>
                <input type="text" v-model="serviceForm.name" required @input="serviceForm.name = serviceForm.name.replace(/[^А-Яа-яЁё\s-]/g, '')">
              </div>
              <div class="form-group">
                <label>Телефон <span class="required">*</span></label>
                <PhoneInput v-model="serviceForm.phone" required @valid="(r) => servicePhoneValid = r.isValid" />
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" v-model="serviceForm.email">
              </div>
              <div class="form-group">
                <label>Комментарий</label>
                <textarea v-model="serviceForm.message" rows="3" :placeholder="'Хочу заказать: ' + (selectedService?.name || '')"></textarea>
              </div>
            </div>
            <button type="submit" class="modal-submit" :disabled="!servicePhoneValid">Отправить заявку на услугу</button>
          </form>
        </div>
      </div>
    </Teleport>

    <Teleport to="body">
      <div class="modal-overlay" v-if="showOrderForm" @click="showOrderForm = false">
        <div class="modal" @click.stop>
          <div class="modal-header">
            <h3>Оставить заявку</h3>
            <button class="modal-close" @click="showOrderForm = false">&times;</button>
          </div>
          <form @submit.prevent="sendOrder">
            <div class="form-group">
              <label>Ваше имя <span class="required">*</span></label>
              <input type="text" v-model="orderForm.name" required @input="orderForm.name = orderForm.name.replace(/[^А-Яа-яЁё\s-]/g, '')">
            </div>
            <div class="form-group">
              <label>Телефон <span class="required">*</span></label>
              <PhoneInput v-model="orderForm.phone" required @valid="(r) => orderPhoneValid = r.isValid" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" v-model="orderForm.email">
            </div>
            <div class="form-group">
              <label>Комментарий</label>
              <textarea v-model="orderForm.message" rows="4"></textarea>
            </div>
            <button type="submit" class="modal-submit" :disabled="!orderPhoneValid">Отправить заявку</button>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../../stores'
import PhoneInput from '../ui/PhoneInput.vue'
import { validatePhone } from '../../composables/usePhoneValidation'

const router = useRouter()
const appStore = store()

const showOrderForm = ref(false)
const orderForm = ref({ name: '', phone: '', email: '', message: '' })
const orderPhoneValid = ref(false)
const callbackForm = ref({ name: '', phone: '' })
const callbackPhoneValid = ref(false)
const toasts = ref([])
let toastId = 0

const selectedService = ref(null)
const serviceForm = ref({ name: '', phone: '', email: '', message: '' })
const servicePhoneValid = ref(false)

function addToast(message, type = 'success') {
  const id = ++toastId
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'
  toasts.value.push({ id, message, type, icon })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 4000)
}

const previewServices = computed(() => (appStore.siteSettings?.services || []).slice(0, 3))

const slideImages = computed(() => appStore.siteSettings?.sliderImages || [
  '/images/slide1.jpg',
  '/images/slide2.jpg',
  '/images/slide3.jpg',
  '/images/slide4.jpg'
])

const currentSlide = ref(0)
let slideInterval = null

function startSlider() {
  if (!slideImages.value.length) return
  slideInterval = setInterval(() => {
    if (!slideImages.value.length) return
    currentSlide.value = (currentSlide.value + 1) % slideImages.value.length
  }, 5000)
}

function stopSlider() {
  if (slideInterval) {
    clearInterval(slideInterval)
    slideInterval = null
  }
}

onMounted(() => { startSlider() })
onBeforeUnmount(() => { stopSlider() })

function nextSlide() {
  if (!slideImages.value.length) return
  stopSlider()
  currentSlide.value = (currentSlide.value + 1) % slideImages.value.length
  startSlider()
}

function prevSlide() {
  if (!slideImages.value.length) return
  stopSlider()
  currentSlide.value = (currentSlide.value - 1 + slideImages.value.length) % slideImages.value.length
  startSlider()
}

function goToSlide(index) {
  if (!slideImages.value.length) return
  stopSlider()
  currentSlide.value = index
  startSlider()
}

const sendOrder = () => {
  if (!orderForm.value.name.trim() || !orderForm.value.phone.trim()) {
    addToast('Пожалуйста, заполните обязательные поля', 'error')
    return
  }
  const phoneCheck = validatePhone(orderForm.value.phone)
  if (!phoneCheck.isValid) {
    addToast(phoneCheck.errorMessage || 'Введите корректный номер телефона', 'error')
    return
  }
  if (!/^[А-Яа-яЁё\s-]+$/.test(orderForm.value.name.trim())) {
    addToast('Имя должно содержать только русские буквы', 'error')
    return
  }
  const saved = appStore.addOrder({ ...orderForm.value, type: 'order' })
  if (!saved) {
    addToast('Номер телефона некорректен. Введите полный номер в формате +7 (999) 123-45-67', 'error')
    return
  }
  addToast('Заявка успешно отправлена! Администратор свяжется с вами.')
  showOrderForm.value = false
  orderForm.value = { name: '', phone: '', email: '', message: '' }
  orderPhoneValid.value = false
}

function openServiceModal(service) {
  selectedService.value = service
  serviceForm.value = { name: '', phone: '', email: '', message: '' }
  servicePhoneValid.value = false
}

function closeServiceModal() {
  selectedService.value = null
  serviceForm.value = { name: '', phone: '', email: '', message: '' }
  servicePhoneValid.value = false
}

function sendServiceOrder() {
  if (!serviceForm.value.name.trim() || !serviceForm.value.phone.trim()) {
    addToast('Пожалуйста, заполните обязательные поля', 'error')
    return
  }
  const phoneCheck = validatePhone(serviceForm.value.phone)
  if (!phoneCheck.isValid) {
    addToast(phoneCheck.errorMessage || 'Введите корректный номер телефона', 'error')
    return
  }
  if (!/^[А-Яа-яЁё\s-]+$/.test(serviceForm.value.name.trim())) {
    addToast('Имя должно содержать только русские буквы', 'error')
    return
  }
  const orderData = {
    ...serviceForm.value,
    type: 'service',
    service: selectedService.value?.name || '',
    createdAt: new Date().toLocaleString('ru-RU'),
    status: 'new'
  }
  const saved = appStore.addOrder(orderData)
  if (!saved) {
    addToast('Номер телефона некорректен. Введите полный номер в формате +7 (999) 123-45-67', 'error')
    return
  }
  addToast('Заявка на услугу "' + selectedService.value?.name + '" отправлена!')
  selectedService.value = null
  serviceForm.value = { name: '', phone: '', email: '', message: '' }
  servicePhoneValid.value = false
}

const sendCallback = () => {
  if (!callbackForm.value.name.trim() || !callbackForm.value.phone.trim()) {
    addToast('Пожалуйста, заполните обязательные поля', 'error')
    return
  }
  const phoneCheck = validatePhone(callbackForm.value.phone)
  if (!phoneCheck.isValid) {
    addToast(phoneCheck.errorMessage || 'Введите корректный номер телефона', 'error')
    return
  }
  if (!/^[А-Яа-яЁё\s-]+$/.test(callbackForm.value.name.trim())) {
    addToast('Имя должно содержать только русские буквы', 'error')
    return
  }
  const orderData = {
    ...callbackForm.value,
    type: 'callback',
    service: 'Обратный звонок'
  }
  const saved = appStore.addOrder(orderData)
  if (!saved) {
    addToast('Номер телефона некорректен. Введите полный номер в формате +7 (999) 123-45-67', 'error')
    return
  }
  addToast('Заявка на обратный звонок отправлена! Наш менеджер свяжется с вами.')
  callbackForm.value = { name: '', phone: '' }
  callbackPhoneValid.value = false
}
</script>

<style scoped>
.home { font-family: 'Inter', sans-serif; padding-top: 70px; }

.hero { position: relative; min-height: calc(100vh - 70px); display: flex; align-items: center; overflow: hidden; background: #111; }
.hero-overlay { position: absolute; inset: 0; z-index: 3; background: rgba(0, 0, 0, 0.45); }
.hero-slider { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; }
.slider-wrapper { width: 100%; height: 100%; overflow: hidden; background: #f0f0f0; }
.slider-track { display: flex; transition: transform 0.6s ease; height: 100%; }
.slider-slide { min-width: 100%; height: 100%; }
.slider-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
.slider-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.15); border: none; font-size: 2.2rem; width: 54px; height: 54px; border-radius: 50%; cursor: pointer; color: rgba(255,255,255,0.85); line-height: 54px; text-align: center; transition: all 0.2s; z-index: 10; backdrop-filter: blur(4px); box-shadow: 0 2px 8px rgba(0,0,0,0.3); }
.slider-btn:hover { background: rgba(255,255,255,0.3); color: #fff; transform: translateY(-50%) scale(1.08); box-shadow: 0 4px 20px rgba(255,255,255,0.25); }
.slider-btn--prev { left: 1.5rem; }
.slider-btn--next { right: 1.5rem; }
.slider-dots { position: absolute; bottom: 1.5rem; left: 50%; transform: translateX(-50%); display: flex; justify-content: center; gap: 10px; z-index: 10; }
.slider-dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,0.4); cursor: pointer; transition: all 0.3s; }
.slider-dot:hover { background: rgba(255,255,255,0.7); transform: scale(1.2); }
.slider-dot.active { background: #fff; transform: scale(1.15); box-shadow: 0 0 8px rgba(255,255,255,0.4); }
.hero-content { position: relative; z-index: 4; width: 100%; max-width: 1200px; margin: 0 auto; padding: 2rem; display: flex; align-items: center; justify-content: space-between; gap: 3rem; pointer-events: none; }
.hero-text { max-width: 520px; pointer-events: auto; }
.hero-form-wrapper { pointer-events: auto; flex-shrink: 0; }
.hero-form { width: 340px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; padding: 2rem; display: flex; flex-direction: column; gap: 1rem; backdrop-filter: blur(8px); transition: transform 0.3s, box-shadow 0.3s; }
.hero-form:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.3); }
.hero-form-title { font-size: 1rem; color: #fff; letter-spacing: 3px; text-transform: uppercase; font-weight: 400; margin: 0 0 0.3rem 0; text-align: center; }
.hero-form-input { width: 100%; padding: 0.85rem 1rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #fff; font-size: 0.9rem; outline: none; transition: all 0.3s; border-radius: 4px; box-sizing: border-box; }
.hero-form-input::placeholder { color: rgba(255,255,255,0.4); }
.hero-form-input:focus { border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.15); box-shadow: 0 0 0 3px rgba(255,255,255,0.08); }

.hero-form :deep(.phone-prefix) { color: rgba(255,255,255,0.5); }
.hero-form :deep(.phone-input-field) {
  width: 100%; padding: 0.85rem 2.5rem 0.85rem 2.6rem;
  background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
  color: #fff; font-size: 0.9rem; outline: none; transition: all 0.3s;
  border-radius: 4px; box-sizing: border-box; letter-spacing: 1.5px;
}
.hero-form :deep(.phone-input-field)::placeholder { color: rgba(255,255,255,0.4); }
.hero-form :deep(.phone-input-field:focus) {
  border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.15);
  box-shadow: 0 0 0 3px rgba(255,255,255,0.08);
}
.hero-form :deep(.phone-status-icon) { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); }
.hero-form :deep(.phone-input-container.is-valid .phone-input-field) {
  border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.15); box-shadow: none;
}
.hero-form :deep(.phone-input-container.is-invalid .phone-input-field) {
  border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.08); box-shadow: none;
}
.hero-form :deep(.phone-error) { color: rgba(255,255,255,0.7); font-size: 0.75rem; }
.hero-form-btn { width: 100%; padding: 0.85rem; background: transparent; color: #fff; border: 1px solid rgba(255,255,255,0.5); font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; border-radius: 4px; }
.hero-form-btn:hover { background: #fff; color: #111; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(255,255,255,0.2); }
.hero-form-note { font-size: 0.8rem; color: rgba(255,255,255,0.4); text-align: center; margin: 0; line-height: 1.5; }
.hero-big { font-size: clamp(3.5rem, 10vw, 7rem); font-weight: 300; letter-spacing: 15px; margin: 0 0 1rem 0; color: #fff; text-transform: uppercase; text-align: left; animation: fadeInUp 0.8s ease; }
.hero-sub { font-size: clamp(1rem, 2vw, 1.2rem); color: rgba(255,255,255,0.7); margin-bottom: 0.8rem; line-height: 1.6; letter-spacing: 1px; text-align: left; }
.hero-divider { display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1.2rem; }
.hero-divider::before, .hero-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.2); }
.hero-divider span { color: rgba(255,255,255,0.5); font-size: 0.7rem; }
.hero-tagline { font-size: clamp(0.95rem, 1.6vw, 1.15rem); color: #fff; line-height: 1.4; letter-spacing: 0.4px; font-weight: 400; text-align: left; }
.hero-features { font-size: clamp(0.85rem, 1.4vw, 1rem); color: rgba(255,255,255,0.65); margin-top: 0.3rem; margin-bottom: 0.3rem; line-height: 1.5; letter-spacing: 0.4px; text-align: left; padding-left: 0.2rem; }
.hero-quality { font-size: clamp(0.85rem, 1.4vw, 1rem); color: rgba(255,255,255,0.5); margin-bottom: 2.5rem; line-height: 1.5; letter-spacing: 0.4px; text-align: left; padding-left: 0.2rem; font-style: italic; }
.hero-buttons { display: flex; gap: 1rem; flex-wrap: wrap; }
.hero-button { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.6); padding: 0.9rem 2.5rem; font-size: 0.9rem; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; display: inline-block; text-decoration: none; border-radius: 4px; position: relative; overflow: hidden; }
.hero-button::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: rgba(255,255,255,0.1); transition: left 0.35s ease; z-index: 0; }
.hero-button:hover::before { left: 0; }
.hero-button:hover { background: #fff; color: #111; border-color: #fff; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(255,255,255,0.2); }
.hero-button--outline-dark { background: transparent; color: #111; border: 2px solid #111; padding: 0.9rem 2.5rem; font-size: 0.9rem; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; display: inline-block; text-decoration: none; border-radius: 4px; position: relative; overflow: hidden; }
.hero-button--outline-dark:hover { background: #111; color: #fff; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.scroll-down { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); color: rgba(255,255,255,0.5); font-size: 1.5rem; text-decoration: none; animation: bounce 2s infinite; z-index: 5; }
@keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(8px); } }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

.section { padding: 5rem 2rem; }
.section-inner { max-width: 1400px; margin: 0 auto; }
.section-title { text-align: center; font-size: 2.2rem; font-weight: 300; color: #111; margin-bottom: 1rem; letter-spacing: 3px; text-transform: uppercase; }
.section-subtitle { text-align: center; font-size: 1rem; color: #888; margin-bottom: 3rem; letter-spacing: 0.5px; }
.section-about { background: #fff; }

.about-preview { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 2rem; margin: 3rem 0 2rem; }
.about-preview-item { text-align: center; padding: 2rem 2rem 0; border: 1px solid #eee; transition: all 0.3s; cursor: pointer; border-radius: 8px; display: flex; flex-direction: column; overflow: hidden; text-decoration: none; color: inherit; }
.about-preview-item:hover { border-color: #111; transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
.about-preview-image { width: 100%; height: 120px; background-size: cover; background-position: center; border-radius: 6px; margin-bottom: 1rem; position: relative; overflow: hidden; transition: transform 0.4s ease; }
.about-preview-item:hover .about-preview-image { transform: scale(1.05); }
.about-preview-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.3), transparent); }
.about-preview-item h3 { font-size: 1rem; font-weight: 500; color: #111; margin-bottom: 0.8rem; letter-spacing: 1px; text-transform: uppercase; }
.about-preview-item p { color: #888; line-height: 1.7; font-size: 0.9rem; padding-bottom: 2rem; }
.about-preview-cta { text-align: center; margin-top: 1rem; }
.section-services-preview { background: #f8f8f8; }

.cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
.card { background: white; border: 1px solid #eee; transition: all 0.3s; cursor: pointer; overflow: hidden; border-radius: 8px; }
.card:hover { border-color: #111; transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
.card-image-wrap { position: relative; height: 180px; display: flex; align-items: center; justify-content: center; background: #f8f8f8; overflow: hidden; }
.card-img { width: 100%; height: 100%; }
.card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.card:hover .card-img img { transform: scale(1.1); }
.card-icon-wrap { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
.card-icon { font-size: 3rem; color: #999; transition: transform 0.3s, color 0.3s; }
.card:hover .card-icon { transform: scale(1.15); color: #111; }
.card-overlay-effect { position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s ease; }
.card:hover .card-overlay-effect { opacity: 1; }
.card-overlay-text { color: #fff; font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase; border: 1px solid rgba(255,255,255,0.6); padding: 0.5rem 1.5rem; }
.card-body { padding: 1.5rem 2rem 2rem; }
.card h3 { font-size: 1.1rem; font-weight: 500; color: #111; margin-bottom: 0.8rem; letter-spacing: 1px; text-transform: uppercase; }
.card p { color: #888; line-height: 1.7; font-size: 0.9rem; margin-bottom: 0.8rem; }
.card-link { font-size: 0.85rem; color: #111; font-weight: 500; letter-spacing: 1px; transition: all 0.3s; }
.card:hover .card-link { color: #e85d5d; letter-spacing: 1.5px; }

.section-cta { background: #111; padding: 5rem 2rem; text-align: center; border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
.section-cta h2 { font-size: 2rem; font-weight: 300; color: white; margin-bottom: 1rem; letter-spacing: 2px; text-transform: uppercase; }
.section-cta p { font-size: 1rem; color: rgba(255,255,255,0.6); margin-bottom: 2rem; line-height: 1.6; }
.cta-button { background: transparent; color: white; border: 2px solid rgba(255,255,255,0.6); padding: 0.9rem 2.8rem; font-size: 0.85rem; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
.cta-button:hover { background: #fff; color: #111; border-color: #fff; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(255,255,255,0.2); }

.toast-container { position: fixed; top: 90px; right: 20px; z-index: 500; display: flex; flex-direction: column; gap: 10px; pointer-events: none; }
.toast { display: flex; align-items: center; gap: 10px; padding: 14px 20px; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.15); font-size: 0.9rem; font-weight: 500; pointer-events: auto; max-width: 400px; animation: toastSlideIn 0.3s ease-out; }

.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 200; animation: fadeIn 0.25s ease-out; backdrop-filter: blur(2px); }
.modal { background: white; padding: 2rem; width: 90%; max-width: 480px; animation: slideUp 0.3s ease-out; max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.modal-header h3 { margin: 0; font-size: 1.3rem; font-weight: 300; color: #111; letter-spacing: 1px; }
.modal-close { background: none; border: none; font-size: 1.8rem; cursor: pointer; color: #999; line-height: 1; transition: all 0.3s; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }
.modal-close:hover { color: #111; background: rgba(0,0,0,0.05); transform: rotate(90deg); }
.form-group { margin-bottom: 1.2rem; }
.form-group label { display: block; margin-bottom: 0.4rem; font-weight: 400; color: #555; font-size: 0.85rem; }
.form-group .required { color: #c0392b; }
.form-group input, .form-group textarea { width: 100%; padding: 0.75rem 1rem; border: 1px solid #ddd; font-size: 0.9rem; transition: all 0.3s; background: #fafafa; border-radius: 0; box-sizing: border-box; }
.form-group input:focus, .form-group textarea:focus { outline: none; border-color: #111; background: white; box-shadow: 0 0 0 3px rgba(0,0,0,0.05); }
.modal-submit { width: 100%; background: #111; color: white; border: none; padding: 1rem; font-size: 0.85rem; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; margin-top: 0.5rem; transition: all 0.3s; border-radius: 4px; }
.modal-submit:hover:not(:disabled) { background: #333; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.modal-submit:disabled { opacity: 0.4; cursor: not-allowed; }

.service-modal-overlay .modal { max-width: 1100px; }
.service-modal-top { display: flex; gap: 1.5rem; align-items: stretch; max-height: 440px; overflow: hidden; }
.service-modal-image { flex: 0 0 58%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.service-modal-image img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
.service-modal:hover .service-modal-image img { transform: scale(1.03); }
.service-modal-info { flex: 1; display: flex; flex-direction: column; gap: 1rem; overflow-y: auto; padding-right: 4px; }
.service-modal-description { font-size: 0.95rem; color: #666; line-height: 1.7; margin: 0; }
.service-modal-bottom-form { margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid #eee; }
.service-modal-bottom-form h4 { font-size: 1rem; font-weight: 600; color: #111; letter-spacing: 1px; text-transform: uppercase; margin: 0 0 1rem 0; }
.service-modal-bottom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.service-modal-detailed { margin-bottom: 0.5rem; }
.service-modal-detailed .service-modal-description { font-size: 0.95rem; color: #555; line-height: 1.8; margin: 0; }
.service-modal-features { background: #f9f9f9; border-left: 3px solid #111; padding: 1rem 1.2rem; margin-bottom: 0.5rem; border-radius: 0 4px 4px 0; }
.service-modal-features-title { font-size: 0.85rem; font-weight: 600; color: #111; letter-spacing: 1px; text-transform: uppercase; margin: 0 0 0.8rem 0; }
.service-modal-features-list { list-style: none; padding: 0; margin: 0; }
.service-modal-features-list li { display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.9rem; color: #555; line-height: 1.6; margin-bottom: 0.4rem; transition: transform 0.2s; }
.service-modal-features-list li:hover { transform: translateX(4px); }
.service-modal-features-list li:last-child { margin-bottom: 0; }
.feature-bullet { color: #2a7a2a; font-weight: bold; flex-shrink: 0; margin-top: 0.1rem; }

.reveal { opacity: 1; transform: translateY(0); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal-visible { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }
.reveal-delay-5 { transition-delay: 0.5s; }

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 768px) {
  .section { padding: 3rem 1.5rem; }
  .hero-content { flex-direction: column; gap: 1.5rem; text-align: center; }
  .hero-text { max-width: 100%; text-align: center; }
  .hero-form-wrapper { width: 100%; display: flex; justify-content: center; }
  .hero-form { width: 280px; }
  .hero-big, .hero-sub, .hero-tagline, .hero-features, .hero-quality { text-align: center; }
  .hero-buttons { justify-content: center; }
  .slider-btn--prev { left: 0.5rem; }
  .slider-btn--next { right: 0.5rem; }
  .slider-btn { width: 40px; height: 40px; font-size: 1.5rem; line-height: 40px; }
  .about-preview { gap: 1rem; }
  .card-image-wrap { height: 140px; }
  .toast-container { right: 10px; left: 10px; }
  .toast { max-width: 100%; }
  .service-modal-top { flex-direction: column; max-height: none; overflow: visible; }
  .service-modal-bottom-grid { grid-template-columns: 1fr; }
  .service-modal-overlay .modal { max-width: 500px; }
  .service-modal-image { height: auto; min-height: 180px; }
}
</style>