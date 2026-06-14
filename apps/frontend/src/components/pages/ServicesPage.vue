<template>
  <div class="services-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content">
        <h1 class="page-hero-title">Услуги</h1>
        <p class="page-hero-subtitle">Полный спектр строительных услуг и материалов</p>
      </div>
    </section>

    <!-- Услуги -->
    <section class="section section-services reveal">
      <div class="section-inner">
        <h2 class="section-title">{{ appStore.siteSettings?.servicesPage?.title || 'Наши услуги' }}</h2>
        <p class="section-subtitle">{{ appStore.siteSettings?.servicesPage?.subtitle || 'Полный спектр услуг для строительства и ремонта' }}</p>
        <div class="cards-grid" v-if="servicesList.length">
          <div class="card reveal" :class="'reveal-delay-' + ((index % 5) + 1)" v-for="(service, index) in servicesList" :key="index" @click="openServiceModal(service)" style="cursor: pointer;">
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
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Процесс работы -->
    <section class="section section-process reveal">
      <div class="section-inner">
        <h2 class="section-title">Как мы работаем</h2>
        <p class="section-subtitle">От заявки до реализации — прозрачно и понятно</p>
        <div class="process-steps">
          <div class="process-step reveal reveal-delay-1">
            <div class="step-number">01</div>
            <h3>Заявка</h3>
            <p>Вы оставляете заявку на сайте или звоните нам — мы консультируем бесплатно</p>
          </div>
          <div class="process-arrow">→</div>
          <div class="process-step reveal reveal-delay-2">
            <div class="step-number">02</div>
            <h3>Расчёт</h3>
            <p>Рассчитываем смету, подбираем оптимальные материалы под ваш бюджет</p>
          </div>
          <div class="process-arrow">→</div>
          <div class="process-step reveal reveal-delay-3">
            <div class="step-number">03</div>
            <h3>Согласование</h3>
            <p>Согласовываем детали, сроки и стоимость — фиксируем в договоре</p>
          </div>
          <div class="process-arrow">→</div>
          <div class="process-step reveal reveal-delay-4">
            <div class="step-number">04</div>
            <h3>Доставка</h3>
            <p>Оперативно доставляем материалы на ваш объект в удобное время</p>
          </div>
          <div class="process-arrow">→</div>
          <div class="process-step reveal reveal-delay-5">
            <div class="step-number">05</div>
            <h3>Реализация</h3>
            <p>Выполняем работы или осуществляем строительство «под ключ»</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Почему выбирают нас -->
    <section class="section section-why-us reveal">
      <div class="section-inner">
        <h2 class="section-title">Почему выбирают нас</h2>
        <div class="why-us-grid">
          <div class="why-us-item reveal reveal-delay-1" style="background-image: url('/images/consultation.jpg')">
            <div class="why-us-overlay"></div>
            <div class="why-us-content">
              <h3>Бесплатная консультация</h3>
              <p>Поможем подобрать материалы и рассчитать необходимое количество</p>
            </div>
          </div>
          <div class="why-us-item reveal reveal-delay-2" style="background-image: url('/images/best-prices.jpg')">
            <div class="why-us-overlay"></div>
            <div class="why-us-content">
              <h3>Лучшие цены</h3>
              <p>Прямые поставки от производителей — без посредников и наценок</p>
            </div>
          </div>
          <div class="why-us-item reveal reveal-delay-3" style="background-image: url('/images/delivery.jpg')">
            <div class="why-us-overlay"></div>
            <div class="why-us-content">
              <h3>Собственная доставка</h3>
              <p>Доставим заказ точно в срок, в том числе в отдалённые районы</p>
            </div>
          </div>
          <div class="why-us-item reveal reveal-delay-4" style="background-image: url('/images/turnkey.jpg')">
            <div class="why-us-overlay"></div>
            <div class="why-us-content">
              <h3>Работы «под ключ»</h3>
              <p>Полный цикл: от проекта до финальной отделки и сдачи объекта</p>
            </div>
          </div>
          <div class="why-us-item reveal reveal-delay-5" style="background-image: url('/images/support.jpg')">
            <div class="why-us-overlay"></div>
            <div class="why-us-content">
              <h3>Поддержка 24/7</h3>
              <p>Всегда на связи — отвечаем на вопросы в любое время</p>
            </div>
          </div>
          <div class="why-us-item reveal reveal-delay-1" style="background-image: url('/images/guarantee.jpg')">
            <div class="why-us-overlay"></div>
            <div class="why-us-content">
              <h3>Гарантия качества</h3>
              <p>Предоставляем гарантию на все материалы и выполненные работы</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section section-faq reveal">
      <div class="section-inner">
        <h2 class="section-title">Частые вопросы</h2>
        <div class="faq-list">
          <div class="faq-item" v-for="(faq, index) in faqItems" :key="index" :class="{ open: openFaq === index }">
            <button class="faq-question" @click="toggleFaq(index)">
              <span>{{ faq.q }}</span>
              <span class="faq-arrow" :class="{ rotated: openFaq === index }">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1V13M13 7H1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </span>
            </button>
            <div class="faq-answer" :style="{ maxHeight: openFaq === index ? faqAnswerHeight + 'px' : '0', opacity: openFaq === index ? 1 : 0 }">
              <p>{{ faq.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Разделитель -->
    <div class="section-divider"></div>

    <!-- CTA -->
    <section class="section-cta reveal">
      <div class="section-inner">
        <h2>Готовы начать?</h2>
        <p>Оставьте заявку — мы подберём лучшие материалы для вашего проекта</p>
        <button class="cta-button" @click="openOrderFormModal()">Оставить заявку</button>
      </div>
    </section>

    <!-- Modal: Услуга (с калькулятором внутри) -->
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

          <!-- Калькулятор в модале -->
          <div class="modal-calculator" v-if="serviceCalcItem">
            <div class="modal-calculator-header">Калькулятор стоимости</div>
            <div class="modal-calc-row">
              <div class="modal-calc-field">
                <label>Количество ({{ serviceCalcItem.unit }})</label>
                <div class="quantity-wrap">
                  <button class="qty-btn" @click="serviceCalcQty--" :disabled="serviceCalcQty <= 0">−</button>
                  <input type="number" v-model.number="serviceCalcQty" min="0" class="calc-input" @input="onServiceCalcQtyInput" />
                  <button class="qty-btn" @click="serviceCalcQty++">+</button>
                </div>
              </div>
              <div class="modal-calc-field">
                <label>Цена за {{ serviceCalcItem.unit }}</label>
                <div class="calc-unit-price">{{ formatPrice(serviceCalcItem.pricePerUnit) }}</div>
              </div>
            </div>
            <div class="calc-options">
              <label class="calc-checkbox">
                <input type="checkbox" v-model="serviceCalcInstall" />
                <span>С установкой / работами</span>
              </label>
              <label class="calc-checkbox">
                <input type="checkbox" v-model="serviceCalcUrgent" />
                <span>Срочный заказ (+20%)</span>
              </label>
            </div>
            <div class="calc-result" v-if="serviceCalcQty > 0">
              <div class="calc-result-item">
                <span class="calc-result-label">Стоимость материалов</span>
                <span class="calc-result-value">{{ formatPrice(serviceCalcResult.subtotal) }}</span>
              </div>
              <div class="calc-result-item" v-if="serviceCalcResult.installation > 0">
                <span class="calc-result-label">Установка / работы</span>
                <span class="calc-result-value">{{ formatPrice(serviceCalcResult.installation) }}</span>
              </div>
              <div class="calc-result-item" v-if="serviceCalcUrgent">
                <span class="calc-result-label">Срочная наценка (20%)</span>
                <span class="calc-result-value">{{ formatPrice(serviceCalcResult.total - serviceCalcResult.subtotal - serviceCalcResult.installation) }}</span>
              </div>
              <div class="calc-result-divider"></div>
              <div class="calc-result-item calc-result-total">
                <span class="calc-result-label">Итого</span>
                <span class="calc-result-value">{{ formatPrice(serviceCalcResult.total) }}</span>
              </div>
            </div>
          </div>

          <!-- Форма заказа -->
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

    <!-- Modal: Оставить заявку -->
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
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../../stores'
import PhoneInput from '../ui/PhoneInput.vue'
import { validatePhone } from '../../composables/usePhoneValidation'
import { PRICE_LIST, calculate, formatPrice as fp } from '../../composables/usePriceCalculator'

const route = useRoute()
const router = useRouter()

const appStore = store()
const servicesList = computed(() => appStore.safeSettings.services || [])
const selectedService = ref(null)
const serviceForm = ref({ name: '', phone: '', email: '', message: '' })
const servicePhoneValid = ref(false)
const showOrderForm = ref(false)
const orderForm = ref({ name: '', phone: '', email: '', message: '' })
const orderPhoneValid = ref(false)
const openFaq = ref(null)
const faqAnswerHeight = ref(200)
const toasts = ref([])
let toastId = 0

// Калькулятор внутри модала услуги
const serviceCalcQty = ref(1)
const serviceCalcInstall = ref(true)
const serviceCalcUrgent = ref(false)

const serviceCalcItem = computed(() => {
  if (!selectedService.value) return null
  return PRICE_LIST.find(p => p.serviceName === selectedService.value.name) || null
})

const serviceCalcResult = computed(() => {
  if (!serviceCalcItem.value || serviceCalcQty.value <= 0) return { subtotal: 0, installation: 0, total: 0 }
  return calculate(serviceCalcItem.value.serviceName, serviceCalcQty.value, {
    withInstallation: serviceCalcInstall.value,
    urgent: serviceCalcUrgent.value
  })
})

function onServiceCalcQtyInput(e) {
  const val = parseInt(e.target.value)
  if (!isNaN(val) && val >= 0) {
    serviceCalcQty.value = val
  }
}

function formatPrice(price) {
  return fp(price)
}

function addToast(message, type = 'success') {
  const id = ++toastId
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'
  toasts.value.push({ id, message, type, icon })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 4000)
}

const faqItems = [
  { q: 'Как сделать заказ?', a: 'Вы можете оставить заявку на сайте, позвонить нам по телефону или написать на почту. Наш менеджер свяжется с вами в ближайшее время.' },
  { q: 'Какие сроки доставки?', a: 'Сроки доставки зависят от наличия товара на складе и вашего местоположения. В среднем доставка по Владимиру занимает 1-2 дня, по области — 2-5 дней.' },
  { q: 'Есть ли минимальная сумма заказа?', a: 'Минимальная сумма заказа — 5000 рублей. Для оптовых клиентов действуют специальные условия.' },
  { q: 'Можно ли вернуть товар?', a: 'Да, вы можете вернуть товар в течение 14 дней при сохранении товарного вида и упаковки.' },
  { q: 'Работаете ли с юридическими лицами?', a: 'Да, мы работаем как с физическими, так и с юридическими лицами. Предоставляем все закрывающие документы.' },
  { q: 'Нужна ли предоплата?', a: 'Предоплата составляет от 30% до 100% в зависимости от сложности заказа и условий договора.' }
]

function openOrderFormModal() {
  showOrderForm.value = true
  orderForm.value = { name: '', phone: '', email: '', message: '' }
  orderPhoneValid.value = false
}

function toggleFaq(index) {
  openFaq.value = openFaq.value === index ? null : index
}

function openServiceModal(service) {
  selectedService.value = service
  serviceForm.value = { name: '', phone: '', email: '', message: '' }
  servicePhoneValid.value = false
  // Сброс калькулятора в модале
  serviceCalcQty.value = 1
  serviceCalcInstall.value = true
  serviceCalcUrgent.value = false
}

function closeServiceModal() {
  const wasFromHome = route.query.open !== undefined
  selectedService.value = null
  serviceForm.value = { name: '', phone: '', email: '', message: '' }
  servicePhoneValid.value = false
  if (wasFromHome) {
    router.push('/')
  }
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
    quantity: serviceCalcQty.value,
    total: serviceCalcResult.value.total,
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
}

onMounted(() => {
  nextTick(() => {
    const openIndex = route.query.open
    if (openIndex !== undefined && appStore.siteSettings?.services?.length) {
      const index = parseInt(openIndex)
      const service = appStore.siteSettings?.services?.[index]
      if (service) {
        openServiceModal(service)
      }
    }
  })
})
</script>

<style scoped>
.services-page {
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
  background: url('/images/uslugi.jpg.png') center/cover no-repeat #222;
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
.section-services { background: #f8f8f8; }
.section-process { background: #fff; }
.section-why-us { background: #f8f8f8; }
.section-faq { background: #fff; }

/* Cards */
.cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
.card { background: white; border: 1px solid #eee; transition: all 0.3s; cursor: pointer; overflow: hidden; border-radius: 8px; }
.card:hover { border-color: #111; transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
.card-image-wrap { position: relative; height: 180px; overflow: hidden; background: #f8f8f8; display: flex; align-items: center; justify-content: center; }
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
.card p { color: #888; line-height: 1.7; font-size: 0.9rem; }

/* Process Steps */
.process-steps {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  gap: 0;
}
.process-step {
  flex: 1;
  min-width: 160px;
  max-width: 200px;
  text-align: center;
  padding: 2rem 1.5rem;
  border: 1px solid #eee;
  position: relative;
  transition: all 0.3s;
}
.process-step:hover {
  border-color: #111;
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}
.process-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #ccc;
  padding: 0 0.5rem;
  min-width: 40px;
  align-self: center;
  margin-top: 2rem;
}
.step-number {
  font-size: 2.5rem;
  font-weight: 200;
  color: #111;
  margin-bottom: 1rem;
  letter-spacing: 3px;
}
.process-step h3 {
  font-size: 1rem;
  font-weight: 500;
  color: #111;
  margin-bottom: 0.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.process-step p {
  color: #888;
  line-height: 1.7;
  font-size: 0.9rem;
}

/* Why Us */
.why-us-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}
.why-us-item {
  position: relative;
  min-height: 240px;
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  transition: transform 0.3s, box-shadow 0.3s;
}
.why-us-item:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.2);
}
.why-us-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%);
  transition: opacity 0.3s;
}
.why-us-item:hover .why-us-overlay {
  opacity: 0.9;
}
.why-us-content {
  position: relative;
  z-index: 2;
  padding: 2rem;
  width: 100%;
}
.why-us-content h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.6rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.why-us-content p {
  color: rgba(255,255,255,0.85);
  line-height: 1.7;
  font-size: 0.9rem;
  margin: 0;
}

/* FAQ */
.faq-list {
  max-width: 800px;
  margin: 0 auto;
}
.faq-item {
  border: 1px solid #eee;
  margin-bottom: 0.5rem;
  transition: all 0.3s;
  border-radius: 8px;
  overflow: hidden;
}
.faq-item:hover, .faq-item.open { border-color: #111; box-shadow: 0 2px 12px rgba(0,0,0,0.04); }
.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 1.5rem;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 400;
  color: #111;
  cursor: pointer;
  text-align: left;
  transition: color 0.3s;
}
.faq-item.open .faq-question { font-weight: 500; }
.faq-arrow {
  font-size: 1rem;
  color: #999;
  flex-shrink: 0;
  margin-left: 1rem;
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}
.faq-arrow.rotated {
  transform: rotate(45deg);
  color: #111;
}
.faq-answer {
  overflow: hidden;
  transition: max-height 0.35s ease, opacity 0.35s ease;
  padding: 0 1.5rem;
}
.faq-answer p {
  color: #666;
  line-height: 1.7;
  font-size: 0.9rem;
  margin: 0 0 1.2rem;
}

/* CTA */
.section-cta {
  background: #111;
  padding: 5rem 2rem;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.section-cta h2 {
  font-size: 2rem;
  font-weight: 300;
  color: white;
  margin-bottom: 1rem;
  letter-spacing: 2px;
  text-transform: uppercase;
}
.section-cta p {
  font-size: 1rem;
  color: rgba(255,255,255,0.6);
  margin-bottom: 2rem;
  line-height: 1.6;
}
.cta-button {
  display: inline-block;
  background: transparent;
  color: white;
  border: 2px solid rgba(255,255,255,0.6);
  padding: 0.9rem 2.8rem;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}
.cta-button:hover { background: #fff; color: #111; border-color: #fff; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(255,255,255,0.2); }

/* Modal */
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
.service-modal-top { display: flex; gap: 1.5rem; align-items: stretch; max-height: 360px; overflow: hidden; }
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

/* Calculator inside modal */
.modal-calculator {
  background: #f8f8f8;
  border: 1px solid #eee;
  padding: 1.5rem;
  margin-top: 1.5rem;
}
.modal-calculator-header {
  font-size: 0.85rem;
  font-weight: 600;
  color: #111;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #111;
}
.modal-calc-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}
.modal-calc-field label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: 400;
  color: #555;
  font-size: 0.85rem;
}
.quantity-wrap {
  display: flex;
  align-items: stretch;
}
.qty-btn {
  width: 44px;
  background: #f0f0f0;
  border: 1px solid #ddd;
  font-size: 1.3rem;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qty-btn:hover:not(:disabled) {
  background: #ddd;
}
.qty-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.calc-input {
  flex: 1;
  text-align: center;
  padding: 0.75rem 0.5rem;
  border: 1px solid #ddd;
  font-size: 0.9rem;
  background: #fafafa;
  transition: all 0.3s;
  border-radius: 0;
  -moz-appearance: textfield;
}
.calc-input::-webkit-inner-spin-button,
.calc-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.calc-input:focus {
  outline: none;
  border-color: #111;
  background: white;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
}
.calc-unit-price {
  padding: 0.75rem 1rem;
  border: 1px solid #eee;
  background: #fff;
  font-size: 1rem;
  font-weight: 600;
  color: #111;
}
.calc-options {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.calc-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #444;
  user-select: none;
}
.calc-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #111;
  cursor: pointer;
}
.calc-result {
  background: #fff;
  border: 1px solid #eee;
  padding: 1.5rem;
}
.calc-result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.35rem 0;
}
.calc-result-label {
  font-size: 0.9rem;
  color: #666;
}
.calc-result-value {
  font-size: 0.9rem;
  color: #333;
  font-weight: 500;
}
.calc-result-divider {
  height: 1px;
  background: #ddd;
  margin: 0.5rem 0;
}
.calc-result-total .calc-result-label {
  font-size: 1.1rem;
  font-weight: 600;
  color: #111;
}
.calc-result-total .calc-result-value {
  font-size: 1.3rem;
  font-weight: 700;
  color: #111;
}

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

/* Reveal */
.reveal { opacity: 1; transform: translateY(0); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal-visible { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }
.reveal-delay-5 { transition-delay: 0.5s; }

@media (max-width: 768px) {
  .section { padding: 3rem 1.5rem; }
  .service-modal-top { flex-direction: column; max-height: none; overflow: visible; }
  .service-modal-bottom-grid { grid-template-columns: 1fr; }
  .service-modal-overlay .modal { max-width: 500px; }
  .service-modal-image { height: auto; min-height: 180px; }
  .page-hero { min-height: 20vh; }
  .process-steps { flex-direction: column; align-items: center; }
  .process-arrow { transform: rotate(90deg); margin: 0.5rem 0; min-width: auto; padding: 0; }
  .process-step { max-width: 280px; width: 100%; }
  .modal-calc-row { grid-template-columns: 1fr; }
  .calc-options { flex-direction: column; gap: 0.75rem; }
}
</style>