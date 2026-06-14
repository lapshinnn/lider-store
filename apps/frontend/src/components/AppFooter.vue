<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <!-- Колонка 1: Лого + описание -->
        <div class="footer-col footer-brand">
          <div class="footer-logo">
            <img src="/images/logo.png" alt="Лидер" class="footer-logo-img" />
          </div>
          <p class="footer-desc">Строительные материалы во Владимире. Более 5000 наименований от ведущих производителей. Доставка по всей России.</p>
          <div class="footer-social">
            <a href="https://t.me/lider_vladimir" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Telegram" aria-label="Telegram">
              <svg width="20" height="20" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M33.662 14.948C33.424 16.006 31.86 23.024 31.09 26.228L30.56 28.466C30.118 30.082 29.716 30.31 29.26 30.118C28.33 29.73 27.23 29.026 26.12 28.18C25.474 27.698 23.58 26.314 23.784 25.59C23.914 25.118 24.26 24.898 24.96 24.234C25.594 23.634 29.768 19.822 29.948 19.542C30.008 19.462 30.058 19.286 29.84 19.286C29.622 19.286 29.44 19.394 27.918 20.398C25.618 21.898 22.546 23.966 21.096 24.634C20.456 24.91 19.512 25.254 19.142 25.298C18.322 25.386 17.14 25.106 16.266 24.682C15.154 24.134 13.846 23.486 13.552 23.106C13.168 22.602 13.618 22.17 14.44 21.702C19.168 18.938 24.246 16.802 29.452 14.97C31.162 14.258 33.162 13.702 33.662 14.948Z"/>
              </svg>
            </a>
            <a href="https://vk.com/lider_vladimir" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="ВКонтакте" aria-label="ВКонтакте">
              <svg width="20" height="20" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M25.5 34C17 34 12 27.8 11.8 18H15.3C15.5 25 18.8 28.2 21.5 28.9V18H24.8V24.2C27.4 23.9 30.1 20.9 31 18H34.3C33.6 21.6 30.7 24.6 28.6 25.8C30.7 26.8 34 29.4 34.5 34H30.9C30.5 30.8 28 28.3 25.5 27.9V34H25.5Z"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/@lider_vladimir" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="YouTube" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M36 17.5C36 15.5 34.5 14 32.5 14H15.5C13.5 14 12 15.5 12 17.5V30.5C12 32.5 13.5 34 15.5 34H32.5C34.5 34 36 32.5 36 30.5V17.5ZM21 28V20L28 24L21 28Z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Колонка 2: Меню -->
        <div class="footer-col">
          <h4 class="footer-col-title">Навигация</h4>
          <ul class="footer-menu">
            <li><router-link to="/">Главная</router-link></li>
            <li><router-link to="/about">О компании</router-link></li>
            <li><router-link to="/services">Услуги</router-link></li>
            <li><router-link to="/contacts">Контакты</router-link></li>
            <li><a href="/login">Вход</a></li>
          </ul>
        </div>

        <!-- Колонка 3: Контакты -->
        <div class="footer-col">
          <h4 class="footer-col-title">Контакты</h4>
          <ul class="footer-contacts">
            <li>
              <span class="footer-icon">📍</span>
              <router-link to="/contacts">{{ contacts.address }}</router-link>
            </li>
            <li>
              <span class="footer-icon">📞</span>
              <a :href="'tel:' + contacts.phone1.replace(/[^\d\+]/g, '')">{{ contacts.phone1 }}</a>
            </li>
            <li v-if="contacts.phone2">
              <span class="footer-icon">📞</span>
              <a :href="'tel:' + contacts.phone2.replace(/[^\d\+]/g, '')">{{ contacts.phone2 }}</a>
            </li>
            <li>
              <span class="footer-icon">✉️</span>
              <a :href="'mailto:' + contacts.email1">{{ contacts.email1 }}</a>
            </li>
          </ul>
        </div>

        <!-- Колонка 4: Режим работы + CTA -->
        <div class="footer-col">
          <h4 class="footer-col-title">Режим работы</h4>
          <div class="footer-hours" v-html="contacts.workHoursFormatted"></div>
          <button class="footer-cta" @click="showFooterForm = true">Связаться с нами</button>
        </div>
      </div>

      <!-- Нижняя полоса -->
      <div class="footer-bottom">
        <p class="footer-copy">&copy; 2026 ООО "Лидер". Все права защищены.</p>
        <button class="footer-privacy-link" @click="showPrivacyModal = true">Конфиденциальность пользователя</button>
      </div>
    </div>

    <!-- Модальное окно с формой -->
    <Teleport to="body">
      <div class="footer-modal-overlay" v-if="showFooterForm" @click="showFooterForm = false">
        <div class="footer-modal" @click.stop>
          <div class="footer-modal-header">
            <h3>Связаться с нами</h3>
            <button class="footer-modal-close" @click="showFooterForm = false">&times;</button>
          </div>
          <form @submit.prevent="sendFooterMessage">
            <div class="footer-form-group">
              <label>Ваше имя <span class="required">*</span></label>
              <input type="text" v-model="footerForm.name" required placeholder="Иван Иванов" @input="footerForm.name = footerForm.name.replace(/[^А-Яа-яЁё\s-]/g, '')">
            </div>
            <div class="footer-form-group">
              <label>Телефон</label>
              <PhoneInput
                ref="phoneRef"
                v-model="footerForm.phone"
                placeholder="+7 (999) 123-45-67"
                @valid="onPhoneValid"
              />
            </div>
            <div class="footer-form-group">
              <label>Email <span class="required">*</span></label>
              <input type="email" v-model="footerForm.email" required placeholder="mail@example.com">
            </div>
            <div class="footer-form-group">
              <label>Сообщение</label>
              <textarea v-model="footerForm.message" rows="4" placeholder="Ваше сообщение..."></textarea>
            </div>
            <button type="submit" class="footer-modal-submit">Отправить</button>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Модальное окно "Конфиденциальность пользователя" -->
    <Teleport to="body">
      <div class="footer-modal-overlay" v-if="showPrivacyModal" @click="showPrivacyModal = false">
        <div class="footer-modal footer-modal-privacy" @click.stop>
          <div class="footer-modal-header">
            <h3>Конфиденциальность пользователя</h3>
            <button class="footer-modal-close" @click="showPrivacyModal = false">&times;</button>
          </div>
          <div class="privacy-content">
            <p>ООО "Лидер" (далее — Оператор) уделяет особое внимание защите персональных данных пользователей.</p>

            <h4>1. Общие положения</h4>
            <p>Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта lider-vladimir.ru (далее — Сайт).</p>

            <h4>2. Какие данные мы собираем</h4>
            <p>При заполнении форм на Сайте пользователь предоставляет: имя, номер телефона, адрес электронной почты. Также автоматически собираются технические данные: IP-адрес, тип браузера, файлы cookie.</p>

            <h4>3. Цели обработки данных</h4>
            <p>Персональные данные обрабатываются для: обработки заявок и обращений, информирования об услугах и акциях (с согласия пользователя), улучшения качества обслуживания, анализа посещаемости сайта.</p>

            <h4>4. Правовые основания</h4>
            <p>Обработка осуществляется в соответствии с Федеральным законом № 152-ФЗ "О персональных данных" и согласием пользователя на обработку персональных данных.</p>

            <h4>5. Сроки хранения</h4>
            <p>Персональные данные хранятся не дольше, чем этого требуют цели их обработки, после чего подлежат удалению или обезличиванию.</p>

            <h4>6. Передача данных третьим лицам</h4>
            <p>Оператор не передает персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ.</p>

            <h4>7. Защита данных</h4>
            <p>Оператор принимает необходимые организационные и технические меры для защиты персональных данных от неправомерного доступа, уничтожения, изменения, блокирования и иных неправомерных действий.</p>

            <h4>8. Права пользователя</h4>
            <p>Пользователь имеет право: получить информацию об обработке своих персональных данных; требовать уточнения, блокирования или уничтожения своих данных; отозвать согласие на обработку персональных данных в любой момент.</p>

            <h4>9. Контактная информация</h4>
            <p>По вопросам, связанным с обработкой персональных данных, обращайтесь по адресу: г. Владимир, Мещёрская ул., д. 1, офис 4, или по email: info@lider-vladimir.ru.</p>

            <h4>10. Изменение Политики</h4>
            <p>Оператор оставляет за собой право вносить изменения в настоящую Политику конфиденциальности. Новая редакция вступает в силу с момента её размещения на Сайте.</p>
          </div>
        </div>
      </div>
    </Teleport>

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
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { store } from '../stores'
import PhoneInput from './ui/PhoneInput.vue'
import { validatePhone } from '../composables/usePhoneValidation'

const appStore = store()

const showFooterForm = ref(false)
const showPrivacyModal = ref(false)
const footerForm = ref({ name: '', phone: '', email: '', message: '' })
const toasts = ref([])
const phoneValid = ref(false)
const phoneRef = ref(null)
let toastId = 0

function addToast(message, type = 'success') {
  const id = ++toastId
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'
  toasts.value.push({ id, message, type, icon })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 4000)
}

function onPhoneValid(result) {
  phoneValid.value = result.isValid
}

function sendFooterMessage() {
  if (!footerForm.value.name.trim() || !footerForm.value.email.trim()) {
    addToast('Пожалуйста, заполните обязательные поля', 'error')
    return
  }
  // Валидация: имя только русские буквы
  if (!/^[А-Яа-яЁё\s-]+$/.test(footerForm.value.name.trim())) {
    addToast('Имя должно содержать только русские буквы', 'error')
    return
  }
  // Прямая валидация телефона
  if (footerForm.value.phone) {
    const phoneCheck = validatePhone(footerForm.value.phone)
    if (!phoneCheck.isValid) {
      addToast(phoneCheck.errorMessage || 'Введите корректный номер телефона', 'error')
      return
    }
  }
  const orderData = {
    ...footerForm.value,
    type: 'message',
    service: 'Сообщение из подвала'
  }
  const saved = appStore.addOrder(orderData)
  if (!saved) {
    addToast('Номер телефона некорректен. Введите полный номер в формате +7 (999) 123-45-67', 'error')
    return
  }
  addToast('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.')
  footerForm.value = { name: '', phone: '', email: '', message: '' }
  phoneValid.value = false
  showFooterForm.value = false
}

const contacts = computed(() => {
  const c = appStore.siteSettings?.contactsPage || {}
  const workHoursFormatted = (c.workHours || 'Пн-Пт: 8:00 - 19:00\nСб: 9:00 - 16:00\nВс: выходной')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => `<span>${line}</span>`)
    .join('')
  return {
    address: c.address || 'г. Владимир, Мещёрская ул., д. 1, офис 4',
    phone1: c.phone1 || '+7 (4922) 12-34-56',
    phone2: c.phone2 || '',
    email1: c.email1 || 'info@lider-vladimir.ru',
    workHoursFormatted,
    mapUrl: 'https://yandex.ru/maps/?ll=40.394027%2C56.139968&pt=40.394027%2C56.139968%2Cpm2rdm&z=17' // больше не используется, адрес ведёт на /contacts
  }
})
</script>

<style scoped>
.footer {
  background: #0a0a0a;
  color: rgba(255,255,255,0.85);
  padding: 3.5rem 0 0;
  margin-top: auto;
  font-family: 'Inter', sans-serif;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1.2fr 1.2fr;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-logo-img {
  height: 36px;
  width: auto;
  filter: brightness(0) invert(1);
  transition: transform 0.3s ease;
}

.footer-logo:hover .footer-logo-img {
  transform: scale(1.05);
}

.footer-desc {
  font-size: 0.85rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.55);
  margin: 0;
}

/* Social Icons */
.footer-social {
  display: flex;
  gap: 0.8rem;
  margin-top: 0.3rem;
}

.social-icon-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 50%;
  font-size: 1rem;
  text-decoration: none;
  color: rgba(255,255,255,0.7);
  transition: all 0.3s ease;
}

.social-icon-link:hover {
  border-color: #e85d5d;
  color: #e85d5d;
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(232, 93, 93, 0.25);
  background: rgba(232, 93, 93, 0.05);
}

.footer-col-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0 0 0.3rem;
}

.footer-menu {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.footer-menu a,
.footer-menu .router-link-active {
  color: rgba(255,255,255,0.6);
  text-decoration: none;
  font-size: 0.9rem;
  padding: 0.25rem 0;
  display: inline-block;
  transition: all 0.2s;
  position: relative;
}

.footer-menu a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background: #e85d5d;
  transition: width 0.25s ease;
}

.footer-menu a:hover::after {
  width: 100%;
}

.footer-menu a:hover,
.footer-menu .router-link-active:hover {
  color: #e85d5d;
  padding-left: 4px;
}

.footer-contacts {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-contacts li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.6);
  line-height: 1.5;
  transition: transform 0.2s ease;
}

.footer-contacts li:hover {
  transform: translateX(3px);
}

.footer-icon {
  flex-shrink: 0;
  font-size: 0.9rem;
  margin-top: 0.1rem;
  transition: transform 0.2s ease;
}

.footer-contacts li:hover .footer-icon {
  transform: scale(1.15);
}

.footer-contacts a {
  color: rgba(255,255,255,0.6);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-contacts a:hover {
  color: #e85d5d;
}

.footer-hours {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.6);
  line-height: 1.6;
}

.footer-cta {
  margin-top: 0.3rem;
  padding: 0.6rem 1.2rem;
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  background: transparent;
  font-size: 0.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: border-color 0.25s;
  text-align: center;
  cursor: pointer;
}

.footer-cta:hover {
  border-color: #fff;
}

/* Модальное окно */
.footer-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 300;
  animation: fadeIn 0.25s ease-out;
  backdrop-filter: blur(2px);
}

.footer-modal {
  background: white;
  padding: 2rem;
  width: 90%;
  max-width: 460px;
  animation: slideUp 0.3s ease-out;
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 0;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}

.footer-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.footer-modal-header h3 {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 300;
  color: #111;
  letter-spacing: 1px;
}

.footer-modal-close {
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: #999;
  line-height: 1;
  transition: all 0.3s;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.footer-modal-close:hover {
  color: #111;
  background: rgba(0,0,0,0.05);
  transform: rotate(90deg);
}

.footer-form-group {
  margin-bottom: 1.2rem;
}

.footer-form-group label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: 400;
  color: #555;
  font-size: 0.85rem;
}

.footer-form-group .required {
  color: #c0392b;
}

.footer-form-group input,
.footer-form-group textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  font-size: 0.9rem;
  transition: border-color 0.3s, box-shadow 0.3s;
  background: #fafafa;
  border-radius: 0;
  box-sizing: border-box;
}

.footer-form-group input:focus,
.footer-form-group textarea:focus {
  outline: none;
  border-color: #111;
  background: white;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
}

.footer-form-group textarea {
  resize: vertical;
}

.footer-modal-submit {
  width: 100%;
  background: #111;
  color: white;
  border: none;
  padding: 1rem;
  font-size: 0.85rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.footer-modal-submit:hover {
  background: #333;
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
}

.footer-modal-submit:active {
  transform: translateY(0);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.footer-bottom {
  padding: 1.5rem 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.footer-copy {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.35);
  margin: 0;
}

.footer-privacy-link {
  background: none;
  border: none;
  color: rgba(255,255,255,0.35);
  font-size: 0.75rem;
  cursor: pointer;
  padding: 0;
  text-decoration: none;
  transition: color 0.2s;
  font-family: inherit;
}

.footer-privacy-link:hover {
  color: rgba(255,255,255,0.7);
  text-decoration: underline;
}

/* Стили для контента модального окна приватности */
.footer-modal-privacy {
  max-width: 640px !important;
  max-height: 80vh;
}

.privacy-content {
  font-size: 0.85rem;
  color: #444;
  line-height: 1.7;
}

.privacy-content h4 {
  font-size: 0.9rem;
  color: #111;
  margin: 1.2rem 0 0.4rem;
  font-weight: 600;
}

.privacy-content p {
  margin: 0 0 0.6rem;
}

.privacy-content p:first-child {
  font-weight: 500;
  color: #111;
}

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

@media (max-width: 600px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer {
    padding-top: 2.5rem;
  }
}
</style>