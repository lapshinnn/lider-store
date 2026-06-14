<template>
  <div class="admin">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>ADMIN</h2>
        <p>Управление сайтом</p>
      </div>
      <nav class="sidebar-nav">
        <a v-for="tab in tabs" :key="tab.id" :class="{ active: activeTab === tab.id }" @click="activeTab = tab.id">
          <span class="nav-label">{{ tab.label }}</span>
          <span v-if="tab.id === 'orders' && newOrdersCount > 0" class="badge-orders">{{ newOrdersCount }}</span>
        </a>
      </nav>
      
    </aside>

    <main class="main-content">
      <header class="topbar">
        <h1 class="page-title">{{ currentTab.label }}</h1>
        <div class="topbar-actions">
          <button @click="saveAllSettings" class="topbar-btn primary">Сохранить все изменения</button>
          <button @click="resetSettings" class="topbar-btn danger">Сбросить настройки</button>
          <button @click="previewSite" class="topbar-btn">Просмотр сайта</button>
          <button @click="logout" class="topbar-btn">Выйти</button>
        </div>
      </header>

      <div class="content-body">
        <!-- 1. ГЛАВНАЯ -->
        <section v-if="activeTab === 'home'" class="admin-section">
          <div class="section-card">
            <h3 class="section-title">Заголовки</h3>
            <div class="form-group">
              <label>Заголовок главной (hero)</label>
              <input v-model="settings.homepageTitle" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Подзаголовок главной</label>
              <input v-model="settings.homepageSubtitle" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Текст под героем</label>
              <textarea v-model="settings.heroTagline" class="form-input" rows="2"></textarea>
            </div>
          </div>
          <div class="section-card">
            <h3 class="section-title">Изображение Hero</h3>
            <div class="form-group">
              <input type="file" accept="image/*" @change="onHeroImageUpload" class="form-file" />
              <div v-if="heroPreview" class="image-preview">
                <img :src="heroPreview" alt="Hero" />
                <button @click="heroPreview = null; settings.heroImage = null" class="btn-remove">✕ Удалить</button>
              </div>
            </div>
          </div>
          <div class="section-card">
            <h3 class="section-title">Слайдер (фото в шапке)</h3>
            <p class="form-hint">Загрузите изображения для слайдера (рекомендуется 4 шт.)</p>
            <div class="slider-images-grid">
              <div v-for="(img, i) in sliderImages" :key="i" class="slider-image-item">
                <img :src="img" :alt="'Слайд ' + (i + 1)" />
                <button @click="removeSlideImage(i)" class="btn-remove-small">✕</button>
              </div>
            </div>
            <input type="file" accept="image/*" multiple @change="onSliderImagesUpload" class="form-file" />
          </div>
        </section>

        <!-- 2. О КОМПАНИИ -->
        <section v-if="activeTab === 'about'" class="admin-section">
          <div class="section-card">
            <h3 class="section-title">О компании</h3>
            <div class="form-group">
              <label>Заголовок</label>
              <input v-model="settings.aboutPage.title" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Подзаголовок</label>
              <input v-model="settings.aboutPage.subtitle" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Текст истории</label>
              <textarea v-model="settings.aboutPage.historyText" class="form-input" rows="6"></textarea>
            </div>
          </div>
          <div class="section-card">
            <h3 class="section-title">Преимущества (карусель)</h3>
            <p class="form-hint">Редактирование карточек в карусели преимуществ</p>
            <div v-for="(adv, i) in advantages" :key="i" class="inline-edit-item">
              <div class="inline-edit-header">
                <strong>{{ i + 1 }}. {{ adv.title || 'Новое преимущество' }}</strong>
                <button @click="removeAdvantage(i)" class="btn-remove-small">✕</button>
              </div>
              <div class="inline-edit-row">
                <input v-model="adv.title" placeholder="Заголовок" class="form-input" />
                <input v-model="adv.text" placeholder="Описание" class="form-input" />
                <input type="file" accept="image/*" @change="onAdvImageUpload($event, i)" class="form-file-small" />
              </div>
              <div v-if="adv.image" class="image-preview-small">
                <img :src="adv.image" alt="" />
              </div>
            </div>
            <button @click="addAdvantage" class="btn-add">+ Добавить преимущество</button>
          </div>
        </section>

        <!-- 3. УСЛУГИ -->
        <section v-if="activeTab === 'services'" class="admin-section">
          <div class="section-card">
            <h3 class="section-title">Страница услуг</h3>
            <div class="form-group">
              <label>Заголовок</label>
              <input v-model="settings.servicesPage.title" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Подзаголовок</label>
              <input v-model="settings.servicesPage.subtitle" type="text" class="form-input" />
            </div>
          </div>
          <div class="section-card">
            <h3 class="section-title">Список услуг</h3>
            <div v-for="(service, i) in settings.services" :key="i" class="inline-edit-item">
              <div class="inline-edit-header">
                <strong>{{ i + 1 }}. {{ service.name || 'Новая услуга' }}</strong>
                <button @click="removeService(i)" class="btn-remove-small">✕</button>
              </div>
              <div class="inline-edit-row">
                <input v-model="service.name" placeholder="Название" class="form-input" />
                <input v-model="service.description" placeholder="Краткое описание" class="form-input" />
                <input v-model="service.icon" placeholder="Иконка (emoji)" class="form-input-small" maxlength="2" />
                <input type="file" accept="image/*" @change="onServiceImageUpload($event, i)" class="form-file-small" />
              </div>
              <div class="inline-edit-row" style="margin-top: 0.6rem;">
                <textarea v-model="service.detailedDescription" placeholder="Расширенное описание (детальный текст)" class="form-input" rows="3" style="width: 100%;"></textarea>
              </div>
              <div class="inline-edit-row" style="margin-top: 0.6rem;">
                <textarea v-model="service.featuresText" placeholder="Характеристики (каждая с новой строки)" class="form-input" rows="4" style="width: 100%;"></textarea>
              </div>
              <div v-if="service.image" class="image-preview-small">
                <img :src="service.image" alt="" />
                <button @click="service.image = null" class="btn-remove-tiny">✕</button>
              </div>
            </div>
            <button @click="addService" class="btn-add">+ Добавить услугу</button>
          </div>
        </section>

        <!-- 4. КОНТАКТЫ -->
        <section v-if="activeTab === 'contacts'" class="admin-section">
          <div class="section-card">
            <h3 class="section-title">Контакты</h3>
            <div class="form-group">
              <label>Заголовок страницы</label>
              <input v-model="settings.contactsPage.title" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Подзаголовок</label>
              <input v-model="settings.contactsPage.subtitle" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label>Адрес</label>
              <input v-model="settings.contactsPage.address" type="text" class="form-input" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Телефон 1</label>
                <input v-model="settings.contactsPage.phone1" type="text" class="form-input" />
              </div>
              <div class="form-group">
                <label>Телефон 2</label>
                <input v-model="settings.contactsPage.phone2" type="text" class="form-input" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Email 1</label>
                <input v-model="settings.contactsPage.email1" type="email" class="form-input" />
              </div>
              <div class="form-group">
                <label>Email 2</label>
                <input v-model="settings.contactsPage.email2" type="email" class="form-input" />
              </div>
            </div>
            <div class="form-group">
              <label>Режим работы</label>
              <textarea v-model="settings.contactsPage.workHours" class="form-input" rows="4"></textarea>
            </div>
          </div>
        </section>

        <!-- 5. ЗАЯВКИ -->
        <section v-if="activeTab === 'orders'" class="admin-section">
          <div class="section-card">
            <h3 class="section-title">Заявки от пользователей</h3>
            <p class="form-hint">Всего: {{ filteredOrders.length }} из {{ appStore.orders.length }}</p>
            
            <!-- Фильтры -->
            <div class="orders-filters">
              <div class="filter-group">
                <label>Тип:</label>
                <select v-model="orderTypeFilter" class="form-input filter-select">
                  <option value="all">Все типы</option>
                  <option value="order">Заказ товара</option>
                  <option value="service">Заказ услуги</option>
                  <option value="callback">Обратный звонок</option>
                  <option value="message">Сообщение</option>
                </select>
              </div>
              <div class="filter-group">
                <label>Статус:</label>
                <select v-model="orderStatusFilter" class="form-input filter-select">
                  <option value="all">Все статусы</option>
                  <option value="new">Новые</option>
                  <option value="processed">Обработанные</option>
                </select>
              </div>
              <div class="filter-group filter-search">
                <label>Поиск:</label>
                <input v-model="orderSearch" type="text" class="form-input" placeholder="Имя или телефон..." />
              </div>
            </div>

            <div v-if="filteredOrders.length === 0" class="empty-state">
              <p>Нет заявок по выбранным фильтрам</p>
            </div>
            <div v-for="order in filteredOrders" :key="order.id" class="order-item" :class="{ 'order-new': order.status === 'new' }">
              <div class="order-header">
                <div>
                  <span class="order-type-badge" :class="'type-' + (order.type || 'order')">{{ typeLabel(order.type || 'order') }}</span>
                  <strong>{{ order.name || order.customerName }}</strong>
                  <span v-if="order.status === 'new'" class="badge-new">НОВАЯ</span>
                </div>
                <div class="order-meta">
                  <span class="order-date">{{ order.createdAt }}</span>
                  <button v-if="order.status === 'new'" @click="markProcessed(order.id)" class="btn-process">✓ Обработано</button>
                  <button v-if="order.status === 'processed'" @click="markNew(order.id)" class="btn-unprocess">↩ Вернуть</button>
                </div>
              </div>
              <div class="order-details">
                <p>📞 {{ order.phone }}</p>
                <p v-if="order.email">📧 {{ order.email }}</p>
                <p v-if="order.message">💬 {{ order.message }}</p>
                <p v-if="order.service" class="order-service">🔧 {{ order.service }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Success toast -->
        <transition name="fade">
          <div v-if="saved" class="toast-success">✅ Изменения сохранены</div>
        </transition>
        <!-- Toast новой заявки -->
        <transition name="fade">
          <div v-if="newOrderAlert" class="toast-success toast-new-order">🆕 Поступила новая заявка!</div>
        </transition>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '@/stores'

const router = useRouter()
const appStore = store()
const saved = ref(false)
const newOrderAlert = ref(false)

// Количество новых заявок (счётчик в сайдбаре)
const newOrdersCount = computed(() => {
  return appStore.orders.filter(o => (o.status || 'new') === 'new').length
})

// Фильтры заявок
const orderTypeFilter = ref('all')
const orderStatusFilter = ref('all')
const orderSearch = ref('')

const filteredOrders = computed(() => {
  let orders = [...appStore.orders]
  
  // Фильтр по типу
  if (orderTypeFilter.value !== 'all') {
    orders = orders.filter(o => (o.type || 'order') === orderTypeFilter.value)
  }
  
  // Фильтр по статусу
  if (orderStatusFilter.value !== 'all') {
    orders = orders.filter(o => (o.status || 'new') === orderStatusFilter.value)
  }
  
  // Поиск по имени или телефону
  if (orderSearch.value.trim()) {
    const q = orderSearch.value.trim().toLowerCase()
    orders = orders.filter(o => {
      const name = (o.name || o.customerName || '').toLowerCase()
      const phone = (o.phone || '').toLowerCase()
      return name.includes(q) || phone.includes(q)
    })
  }
  
  // Сортировка: новые сверху, потом по дате
  orders.sort((a, b) => {
    if (a.status === 'new' && b.status !== 'new') return -1
    if (a.status !== 'new' && b.status === 'new') return 1
    return (b.id || 0) - (a.id || 0)
  })
  
  return orders
})

function typeLabel(type) {
  const labels = {
    order: 'Заказ',
    service: 'Услуга',
    callback: 'Звонок',
    message: 'Сообщение'
  }
  return labels[type] || type
}

const tabs = [
  { id: 'home', label: 'Главная' },
  { id: 'about', label: 'О компании' },
  { id: 'services', label: 'Услуги' },
  { id: 'contacts', label: 'Контакты' },
  { id: 'orders', label: 'Заявки' }
]

const activeTab = ref('home')
const currentTab = computed(() => tabs.find(t => t.id === activeTab.value) || tabs[0])

const settings = ref({})
const heroPreview = ref(null)
const sliderImages = ref([])
const advantages = ref([])

function initData() {
  const s = appStore.siteSettings
  settings.value = JSON.parse(JSON.stringify(s))
  heroPreview.value = s.heroImage
  sliderImages.value = [...(s.sliderImages || ['/images/slide1.jpg','/images/slide2.jpg','/images/slide3.jpg','/images/slide4.jpg'])]
  advantages.value = JSON.parse(JSON.stringify(s.advantages || []))
  // Конвертируем массив features в текст (каждая характеристика с новой строки)
  if (settings.value.services) {
    settings.value.services.forEach(service => {
      if (service.features && Array.isArray(service.features)) {
        service.featuresText = service.features.join('\n')
      } else {
        service.featuresText = ''
      }
    })
  }
  appStore.loadOrders()
}

// Polling — проверка новых заявок из localStorage каждые 15 секунд
let pollTimer = null
function startOrderPolling() {
  pollTimer = setInterval(() => {
    const oldLength = appStore.orders.length
    appStore.loadOrders()
    if (appStore.orders.length > oldLength) {
      newOrderAlert.value = true
      setTimeout(() => newOrderAlert.value = false, 5000)
    }
  }, 15000)
}

onMounted(() => {
  initData()
  startOrderPolling()
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})

function onHeroImageUpload(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    heroPreview.value = ev.target.result
    settings.value.heroImage = ev.target.result
  }
  reader.readAsDataURL(file)
}

function onSliderImagesUpload(e) {
  const files = Array.from(e.target.files)
  files.forEach(file => {
    const reader = new FileReader()
    reader.onload = (ev) => { sliderImages.value.push(ev.target.result) }
    reader.readAsDataURL(file)
  })
}

function removeSlideImage(index) { sliderImages.value.splice(index, 1) }

function onAdvImageUpload(e, index) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => { advantages.value[index].image = ev.target.result }
  reader.readAsDataURL(file)
}

function addAdvantage() { advantages.value.push({ title: '', text: '', image: null }) }
function removeAdvantage(index) { advantages.value.splice(index, 1) }

function onServiceImageUpload(e, index) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => { settings.value.services[index].image = ev.target.result }
  reader.readAsDataURL(file)
}

function addService() { settings.value.services.push({ name: 'Новая услуга', description: 'Описание', icon: '✅', image: null }) }
function removeService(index) { settings.value.services.splice(index, 1) }

function markProcessed(id) { appStore.updateOrderStatus(id, 'processed') }
function markNew(id) { appStore.updateOrderStatus(id, 'new') }

function saveAllSettings() {
  // Конвертируем featuresText в массив features перед сохранением
  const services = settings.value.services.map(service => {
    const s = { ...service }
    if (s.featuresText) {
      s.features = s.featuresText.split('\n').filter(line => line.trim() !== '')
    } else {
      s.features = []
    }
    delete s.featuresText
    return s
  })
  
  const fullSettings = {
    homepageTitle: settings.value.homepageTitle,
    homepageSubtitle: settings.value.homepageSubtitle,
    heroTagline: settings.value.heroTagline,
    heroImage: heroPreview.value,
    sliderImages: sliderImages.value,
    advantages: advantages.value,
    services: services,
    aboutPage: settings.value.aboutPage,
    servicesPage: settings.value.servicesPage,
    contactsPage: settings.value.contactsPage
  }
  
  // Сохраняем через единый метод store, который пишет и в store, и в localStorage
  appStore.updateSiteSettings(fullSettings)
  
  saved.value = true
  setTimeout(() => saved.value = false, 3000)
}

function resetSettings() {
  if (confirm('⚠️ Вы уверены, что хотите сбросить все настройки на значения по умолчанию? Это действие нельзя отменить.')) {
    appStore.resetSiteSettings()
    // Перезагружаем данные в форме
    initData()
    saved.value = true
    setTimeout(() => saved.value = false, 3000)
  }
}

function previewSite() { window.open(window.location.origin, '_blank') }
function logout() { appStore.logout(); router.push('/') }
</script>

<style scoped>
.admin { display: flex; min-height: calc(100vh - 70px); font-family: 'Inter', 'Segoe UI', sans-serif; background: #f5f5f5; color: #111; }
.sidebar { width: 240px; background: #111; color: #fff; display: flex; flex-direction: column; flex-shrink: 0; min-height: 100vh; }
.sidebar-header { padding: 2rem 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); }
.sidebar-header h2 { font-size: 1.2rem; font-weight: 700; letter-spacing: 4px; margin: 0 0 0.3rem; text-transform: uppercase; }
.sidebar-header p { font-size: 0.75rem; color: rgba(255,255,255,0.4); letter-spacing: 1px; margin: 0; }
.sidebar-nav { flex: 1; padding: 1rem 0; }
.sidebar-nav a { display: flex; align-items: center; gap: 0.75rem; padding: 0.85rem 1.5rem; color: rgba(255,255,255,0.6); text-decoration: none; font-size: 0.9rem; cursor: pointer; transition: all 0.2s; border-left: 3px solid transparent; }
.sidebar-nav a:hover { color: #fff; background: rgba(255,255,255,0.05); }
.sidebar-nav a.active { color: #fff; background: rgba(255,255,255,0.08); border-left-color: #fff; }

.main-content { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar { display: flex; align-items: center; justify-content: space-between; padding: 1.5rem 2rem; background: #fff; border-bottom: 1px solid #ddd; }
.page-title { font-size: 1.3rem; font-weight: 500; letter-spacing: 2px; margin: 0; text-transform: uppercase; }
.topbar-actions { display: flex; align-items: center; gap: 12px; }

.topbar-btn { background: transparent; color: #111; border: 1px solid #111; padding: 0.75rem 1.2rem; font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; transition: all 0.2s; }
.topbar-btn:hover { background: #111; color: #fff; }
.topbar-btn.primary { background: #111; color: #fff; }
.topbar-btn.primary:hover { background: #333; border-color: #333; }
.topbar-btn.danger { border-color: #c0392b; color: #c0392b; }
.topbar-btn.danger:hover { background: #c0392b; color: #fff; }

.content-body { flex: 1; overflow-y: auto; padding: 2rem; max-width: 1000px; }
.admin-section { display: flex; flex-direction: column; gap: 1.5rem; }
.section-card { background: #fff; border: 1px solid #ddd; padding: 2rem; }
.section-title { font-size: 1rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; margin: 0 0 1.5rem; padding-bottom: 0.75rem; border-bottom: 1px solid #eee; }
.form-group { margin-bottom: 1.2rem; }
.form-group label { display: block; font-size: 0.8rem; font-weight: 500; color: #555; margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 0.5px; }
.form-input { width: 100%; padding: 0.7rem 0.9rem; border: 1px solid #ccc; font-size: 0.9rem; background: #fafafa; transition: border-color 0.2s; box-sizing: border-box; }
.form-input:focus { outline: none; border-color: #111; background: #fff; }
textarea.form-input { resize: vertical; }
.form-file { font-size: 0.85rem; }
.form-file-small { font-size: 0.8rem; max-width: 180px; }
.form-hint { font-size: 0.8rem; color: #888; margin: -0.5rem 0 1rem; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.inline-edit-item { background: #f9f9f9; border: 1px solid #eee; padding: 1.2rem; margin-bottom: 1rem; }
.inline-edit-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem; font-size: 0.9rem; }
.inline-edit-row { display: flex; gap: 0.6rem; flex-wrap: wrap; }
.inline-edit-row .form-input { flex: 1; min-width: 120px; }
.form-input-small { width: 60px; padding: 0.7rem 0.5rem; border: 1px solid #ccc; font-size: 1.2rem; text-align: center; background: #fafafa; }
.form-input-small:focus { outline: none; border-color: #111; }
.image-preview { margin-top: 1rem; }
.image-preview img { max-width: 100%; max-height: 200px; border: 1px solid #ddd; display: block; margin-bottom: 0.5rem; }
.image-preview-small { margin-top: 0.5rem; }
.image-preview-small img { max-width: 120px; max-height: 80px; border: 1px solid #ddd; object-fit: cover; display: inline-block; vertical-align: middle; }
.btn-remove { background: transparent; border: 1px solid #111; color: #111; padding: 0.4rem 1rem; cursor: pointer; font-size: 0.8rem; transition: all 0.2s; }
.btn-remove:hover { background: #111; color: #fff; }
.btn-remove-small { background: none; border: 1px solid #ccc; color: #999; width: 28px; height: 28px; cursor: pointer; font-size: 0.8rem; display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s; }
.btn-remove-small:hover { border-color: #111; color: #111; }
.btn-remove-tiny { background: none; border: none; color: #999; cursor: pointer; font-size: 0.8rem; vertical-align: middle; margin-left: 0.3rem; }
.btn-remove-tiny:hover { color: #111; }
.slider-images-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.8rem; margin-bottom: 1rem; }
.slider-image-item { position: relative; aspect-ratio: 16 / 9; border: 1px solid #ddd; overflow: hidden; }
.slider-image-item img { width: 100%; height: 100%; object-fit: cover; }
.slider-image-item .btn-remove-small { position: absolute; top: 4px; right: 4px; background: rgba(255,255,255,0.9); border: none; }
.btn-add { width: 100%; background: transparent; border: 1px dashed #ccc; color: #888; padding: 0.8rem; cursor: pointer; font-size: 0.85rem; transition: all 0.2s; letter-spacing: 1px; }
.btn-add:hover { border-color: #111; color: #111; }
.empty-state { text-align: center; padding: 3rem; color: #888; font-size: 0.9rem; }
.orders-filters { display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.filter-group { flex: 1; min-width: 140px; }
.filter-group label { display: block; font-size: 0.75rem; font-weight: 500; color: #555; margin-bottom: 0.3rem; text-transform: uppercase; letter-spacing: 0.5px; }
.filter-select { width: 100%; }
.filter-search { flex: 2; min-width: 200px; }
.order-type-badge { display: inline-block; font-size: 0.65rem; padding: 0.2rem 0.5rem; letter-spacing: 0.5px; margin-right: 0.5rem; text-transform: uppercase; font-weight: 600; }
.type-order { background: #e8e8e8; color: #333; }
.type-service { background: #d4e8d4; color: #1a6b1a; }
.type-callback { background: #d4e4f0; color: #1a4b6b; }
.type-message { background: #f0e8d4; color: #6b5a1a; }
.order-item { border: 1px solid #eee; padding: 1.2rem; margin-bottom: 0.8rem; background: #fafafa; transition: border-color 0.2s; }
.order-item:hover { border-color: #ccc; }
.order-new { border-left: 3px solid #111; background: #fff; }
.order-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem; flex-wrap: wrap; gap: 0.5rem; }
.order-meta { display: flex; align-items: center; gap: 0.8rem; }
.badge-new { display: inline-block; background: #111; color: #fff; font-size: 0.65rem; padding: 0.2rem 0.6rem; letter-spacing: 1px; margin-left: 0.5rem; text-transform: uppercase; }
.order-date { font-size: 0.8rem; color: #888; }
.order-details p { margin: 0.3rem 0; font-size: 0.85rem; color: #555; }
.order-service { color: #111; font-weight: 500; }
.btn-process { background: transparent; border: 1px solid #111; color: #111; padding: 0.35rem 0.8rem; cursor: pointer; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.2s; }
.btn-process:hover { background: #111; color: #fff; }
.btn-unprocess { background: transparent; border: 1px solid #888; color: #888; padding: 0.35rem 0.8rem; cursor: pointer; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.2s; }
.btn-unprocess:hover { background: #888; color: #fff; }
.badge-orders {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #e85d5d;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  min-width: 22px;
  height: 22px;
  border-radius: 11px;
  padding: 0 6px;
  margin-left: auto;
  animation: pulse-badge 2s infinite;
}
@keyframes pulse-badge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.12); }
}
.toast-success { position: fixed; bottom: 2rem; right: 2rem; background: #111; color: #fff; padding: 1rem 1.5rem; font-size: 0.9rem; z-index: 999; box-shadow: 0 4px 20px rgba(0,0,0,0.2); }
.toast-new-order { bottom: 5rem; background: #1a6b1a; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 768px) {
  .admin { flex-direction: column; }
  .sidebar { width: 100%; }
  .sidebar-nav { display: flex; overflow-x: auto; padding: 0; }
  .sidebar-nav a { white-space: nowrap; border-left: none; border-bottom: 3px solid transparent; padding: 0.8rem 1rem; }
  .sidebar-nav a.active { border-bottom-color: #fff; border-left-color: transparent; }
  .form-row { grid-template-columns: 1fr; }
  .slider-images-grid { grid-template-columns: repeat(2, 1fr); }
  .inline-edit-row { flex-direction: column; }
}
</style>