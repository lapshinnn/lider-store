<template>
  <div class="contacts-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content">
        <h1 class="page-hero-title">Контакты</h1>
        <p class="page-hero-subtitle">Свяжитесь с нами любым удобным способом</p>
      </div>
    </section>

    <!-- Контактная информация -->
    <section class="section section-info reveal">
      <div class="section-inner">
        <h2 class="section-title">Контактная информация</h2>
        <div class="contacts-grid">
          <div class="contact-card" v-for="(c, i) in contactItems" :key="i">
            <h3>{{ c.label }}</h3>
            <p v-for="(line, li) in c.lines" :key="li">{{ line }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Форма и карта -->
    <section class="section section-form-map reveal">
      <div class="section-inner">
        <h2 class="section-title">Напишите нам</h2>
        <div class="contacts-bottom">
          <div class="contacts-form-left">
            <form class="contact-form" @submit.prevent="sendMessage">
              <h3 class="form-heading">Отправить сообщение</h3>
              <div class="form-row">
                <input type="text" v-model="form.name" placeholder="Ваше имя" required @input="form.name = form.name.replace(/[^А-Яа-яЁё\s-]/g, '')">
                <input type="email" v-model="form.email" placeholder="Email" required>
              </div>
              <textarea v-model="form.message" placeholder="Сообщение" rows="4" required></textarea>
              <button type="submit" class="submit-btn">Отправить</button>
            </form>
          </div>
          <div class="contacts-map-right">
            <div class="map-wrapper">
              <iframe src="https://yandex.ru/map-widget/v1/?ll=40.394027%2C56.139968&pt=40.394027%2C56.139968%2Cpm2rdm&z=17&l=map&size=600%2C400" width="100%" height="100%" frameborder="0" allowfullscreen="true"></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Реквизиты -->
    <section class="section section-requisites reveal">
      <div class="section-inner">
        <h2 class="section-title">Наши реквизиты</h2>
        <div class="requisites-grid">
          <div class="requisites-item">
            <h3>Юридическая информация</h3>
            <div class="requisites-table">
              <div class="requisites-row">
                <span class="requisites-label">Полное наименование</span>
                <span class="requisites-value">ООО «Лидер»</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">ИНН</span>
                <span class="requisites-value">3329012345</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">КПП</span>
                <span class="requisites-value">332901001</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">ОГРН</span>
                <span class="requisites-value">1123345678901</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">Юридический адрес</span>
                <span class="requisites-value">г. Владимир, ул. Строителей, д. 15</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">Расчётный счёт</span>
                <span class="requisites-value">40702810123450000000</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">Банк</span>
                <span class="requisites-value">ПАО «Сбербанк», г. Владимир</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">БИК</span>
                <span class="requisites-value">041708602</span>
              </div>
              <div class="requisites-row">
                <span class="requisites-label">Корр. счёт</span>
                <span class="requisites-value">30101810000000000602</span>
              </div>
            </div>
          </div>
          <div class="requisites-item">
            <h3>Как нас найти</h3>
            <div class="how-to-find">
              <p>Мы находимся в центре города Владимира, в шаговой доступности от остановок общественного транспорта.</p>
              <div class="find-row">
                <span>Рядом есть бесплатная парковка для клиентов</span>
              </div>
              <div class="find-row">
                <span>Остановка «Улица Строителей» — 2 минуты пешком</span>
              </div>
              <div class="find-row">
                <span>Ж/д вокзал Владимир — 10 минут на такси</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Социальные сети -->
    <section class="section section-social reveal">
      <div class="section-inner">
        <h2 class="section-title">Мы в социальных сетях</h2>
        <p class="section-subtitle">Подписывайтесь, чтобы быть в курсе новостей и акций</p>
        <div class="social-grid">
          <a href="https://t.me/lider_vladimir" target="_blank" rel="noopener noreferrer" class="social-item" aria-label="Telegram">
            <div class="social-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="24" fill="#229ED9"/>
                <path d="M33.662 14.948C33.424 16.006 31.86 23.024 31.09 26.228L30.56 28.466C30.118 30.082 29.716 30.31 29.26 30.118C28.33 29.73 27.23 29.026 26.12 28.18C25.474 27.698 23.58 26.314 23.784 25.59C23.914 25.118 24.26 24.898 24.96 24.234C25.594 23.634 29.768 19.822 29.948 19.542C30.008 19.462 30.058 19.286 29.84 19.286C29.622 19.286 29.44 19.394 27.918 20.398C25.618 21.898 22.546 23.966 21.096 24.634C20.456 24.91 19.512 25.254 19.142 25.298C18.322 25.386 17.14 25.106 16.266 24.682C15.154 24.134 13.846 23.486 13.552 23.106C13.168 22.602 13.618 22.17 14.44 21.702C19.168 18.938 24.246 16.802 29.452 14.97C31.162 14.258 33.162 13.702 33.662 14.948Z" fill="white"/>
              </svg>
            </div>
            <span>Telegram</span>
          </a>
          <a href="https://www.instagram.com/lider_vladimir/" target="_blank" rel="noopener noreferrer" class="social-item" aria-label="Instagram">
            <div class="social-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="12" fill="url(#insta-gradient)"/>
                <rect x="6" y="6" width="36" height="36" rx="12" fill="url(#insta-gradient)"/>
                <rect x="12" y="12" width="24" height="24" rx="6" stroke="white" stroke-width="2" fill="none"/>
                <circle cx="24" cy="24" r="4.5" fill="white"/>
                <circle cx="29.5" cy="18.5" r="1.5" fill="white"/>
                <defs>
                  <linearGradient id="insta-gradient" x1="0" y1="0" x2="48" y2="48">
                    <stop stop-color="#833AB4"/>
                    <stop offset="0.5" stop-color="#E1306C"/>
                    <stop offset="1" stop-color="#F77737"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span>Instagram</span>
          </a>
          <a href="https://vk.com/lider_vladimir" target="_blank" rel="noopener noreferrer" class="social-item" aria-label="ВКонтакте">
            <div class="social-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="12" fill="#4C75A3"/>
                <path d="M25.5 34C17 34 12 27.8 11.8 18H15.3C15.5 25 18.8 28.2 21.5 28.9V18H24.8V24.2C27.4 23.9 30.1 20.9 31 18H34.3C33.6 21.6 30.7 24.6 28.6 25.8C30.7 26.8 34 29.4 34.5 34H30.9C30.5 30.8 28 28.3 25.5 27.9V34H25.5Z" fill="white"/>
              </svg>
            </div>
            <span>ВКонтакте</span>
          </a>
          <a href="https://www.youtube.com/@lider_vladimir" target="_blank" rel="noopener noreferrer" class="social-item" aria-label="YouTube">
            <div class="social-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="12" fill="#FF0000"/>
                <path d="M36 17.5C36 15.5 34.5 14 32.5 14H15.5C13.5 14 12 15.5 12 17.5V30.5C12 32.5 13.5 34 15.5 34H32.5C34.5 34 36 32.5 36 30.5V17.5ZM21 28V20L28 24L21 28Z" fill="white"/>
              </svg>
            </div>
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Toast-уведомления -->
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { store } from '../../stores'

const appStore = store()
const form = ref({ name: '', email: '', message: '' })
const toasts = ref([])
let toastId = 0

function addToast(message, type = 'success') {
  const id = ++toastId
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'
  toasts.value.push({ id, message, type, icon })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 4000)
}

const cp = computed(() => appStore.siteSettings?.contactsPage || {})
const contactItems = computed(() => [
  { label: 'Адрес', lines: [cp.value.address || 'г. Владимир, ул. Строителей, д. 15'] },
  { label: 'Телефон', lines: [cp.value.phone1 || '+7 (4922) 22-33-60', cp.value.phone2 || '+7 (4922) 22-33-61'] },
  { label: 'Email', lines: [cp.value.email1 || 'info@lider33.ru', cp.value.email2 || 'sale@lider33.ru'] },
  { label: 'Режим работы', lines: (cp.value.workHours || 'Пн-Пт: 9:00 – 18:00\nСб: 10:00 – 16:00\nВс: выходной').split('\n') }
])

const sendMessage = () => {
  if (!form.value.name.trim() || !form.value.email.trim() || !form.value.message.trim()) {
    addToast('Пожалуйста, заполните все поля', 'error')
    return
  }
  // Валидация: имя только русские буквы
  if (!/^[А-Яа-яЁё\s-]+$/.test(form.value.name.trim())) {
    addToast('Имя должно содержать только русские буквы', 'error')
    return
  }
  const orderData = {
    ...form.value,
    type: 'message',
    service: 'Сообщение из контактов'
  }
  appStore.addOrder(orderData)
  addToast('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.')
  form.value = { name: '', email: '', message: '' }
}

onMounted(() => {
  // настройки уже загружены в main.ts до монтирования
})
</script>

<style scoped>
.contacts-page {
  padding-top: 70px;
  font-family: 'Inter', sans-serif;
}

/* Page Hero */
.page-hero {
  position: relative;
  min-height: 20vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url('/images/contacts.jpg.png') center/cover no-repeat #222;
}
.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.55);
}
.page-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 2rem;
}
.page-hero-title {
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 300;
  color: #fff;
  letter-spacing: 6px;
  text-transform: uppercase;
  margin-bottom: 0.3rem;
}
.page-hero-subtitle {
  font-size: clamp(0.7rem, 1.2vw, 0.85rem);
  color: rgba(255,255,255,0.7);
  letter-spacing: 1px;
}

/* Sections */
.section { padding: 5rem 2rem; }
.section-inner { max-width: 1200px; margin: 0 auto; }
.section-title { text-align: center; font-size: 2.2rem; font-weight: 300; color: #111; margin-bottom: 1rem; letter-spacing: 3px; text-transform: uppercase; }
.section-subtitle { text-align: center; font-size: 1rem; color: #888; margin-bottom: 3rem; letter-spacing: 0.5px; }
.section-info { background: #fff; }
.section-form-map { background: #f8f8f8; }
.section-requisites { background: #fff; }
.section-social { background: #f8f8f8; }

/* Contacts Grid */
.contacts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}
.contact-card {
  background: white;
  padding: 2.5rem 2rem;
  border: 1px solid #eee;
  transition: all 0.3s;
  text-align: center;
  border-radius: 8px;
}
.contact-card:hover {
  border-color: #111;
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.08);
}
.contact-card h3 {
  font-size: 0.85rem;
  font-weight: 600;
  color: #111;
  margin-bottom: 0.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.contact-card p {
  color: #666;
  line-height: 1.6;
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
}

/* Form & Map */
.contacts-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: stretch;
}
.contacts-form-left { display: flex; }
.contact-form {
  width: 100%;
  background: white;
  padding: 2rem;
  border: 1px solid #eee;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
}
.form-heading {
  font-size: 1rem;
  font-weight: 600;
  color: #111;
  margin: 0 0 1.2rem 0;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}
.form-row input,
.contact-form textarea {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #ddd;
  font-size: 0.9rem;
  transition: all 0.3s;
  background: #fafafa;
  border-radius: 0;
  box-sizing: border-box;
}
.form-row input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: #111;
  background: white;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
}
.contact-form textarea {
  margin-bottom: 1rem;
  resize: vertical;
}
.submit-btn {
  width: 100%;
  background: #111;
  color: white;
  border: none;
  padding: 1rem;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: auto;
  border-radius: 4px;
}
.submit-btn:hover { background: #333; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.contacts-map-right { display: flex; }
.map-wrapper {
  width: 100%;
  border: 1px solid #ddd;
  min-height: 380px;
  border-radius: 8px;
  overflow: hidden;
}
.map-wrapper iframe {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 380px;
}

/* Requisites */
.requisites-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2rem;
}
.requisites-item {
  padding: 2rem;
  border: 1px solid #eee;
  background: white;
  border-radius: 8px;
}
.requisites-item h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #111;
  margin-bottom: 1.5rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.requisites-table {
  display: flex;
  flex-direction: column;
}
.requisites-row {
  display: flex;
  justify-content: space-between;
  padding: 0.6rem 0;
  border-bottom: 1px solid #f0f0f0;
  gap: 1rem;
  transition: background 0.2s;
}
.requisites-row:hover {
  background: #fafafa;
}
.requisites-row:last-child { border-bottom: none; }
.requisites-label {
  font-size: 0.85rem;
  color: #888;
  flex-shrink: 0;
}
.requisites-value {
  font-size: 0.85rem;
  color: #111;
  text-align: right;
  font-weight: 500;
}
.how-to-find p {
  color: #666;
  line-height: 1.7;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}
.find-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1rem;
  color: #555;
  font-size: 0.9rem;
  line-height: 1.5;
  transition: transform 0.2s;
}
.find-row:hover {
  transform: translateX(4px);
}
.find-icon { font-size: 1.2rem; flex-shrink: 0; }

/* Social */
.social-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
  max-width: 900px;
  margin: 0 auto;
}
.social-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  padding: 2rem 1.5rem;
  background: white;
  border: 1px solid #eee;
  text-decoration: none;
  color: #111;
  transition: all 0.3s;
  cursor: pointer;
  border-radius: 8px;
}
.social-item:hover {
  border-color: #111;
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.08);
}
.social-icon {
  font-size: 2.5rem;
  transition: transform 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.social-item:hover .social-icon {
  transform: scale(1.15);
}
.social-item span {
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 1px;
}

/* Toast */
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
  background: #dff0d8;
  color: #3c763d;
  border-left: 4px solid #3c763d;
}
.toast-error {
  background: #f2dede;
  color: #a94442;
  border-left: 4px solid #a94442;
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

/* Reveal — показаны сразу */
.reveal { opacity: 1; transform: translateY(0); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal-visible { opacity: 1; transform: translateY(0); }

@media (max-width: 768px) {
  .section { padding: 3rem 1.5rem; }
  .contacts-bottom { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .requisites-grid { grid-template-columns: 1fr; }
  .page-hero { min-height: 20vh; }
}
</style>