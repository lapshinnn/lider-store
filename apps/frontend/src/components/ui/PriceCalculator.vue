<template>
  <div class="price-calculator reveal">
    <h2 class="section-title">Калькулятор стоимости</h2>
    <p class="section-subtitle">Выберите услугу и укажите количество</p>

    <!-- Сетка услуг с картинками -->
    <div class="services-grid">
      <div
        v-for="service in servicesWithImages"
        :key="service.name"
        class="service-card"
        :class="{ selected: selectedService === service.name }"
        @click="selectService(service.name)"
      >
        <div class="service-card-image">
          <img :src="service.image" :alt="service.name" loading="lazy" />
          <div class="service-card-overlay" v-if="selectedService === service.name">
            <span class="service-card-check">✓</span>
          </div>
        </div>
        <div class="service-card-body">
          <h3 class="service-card-name">{{ service.name }}</h3>
          <p class="service-card-desc">{{ service.shortDescription || '' }}</p>
          <div class="service-card-price" v-if="priceMap[service.name]">
            от {{ formatPrice(priceMap[service.name].pricePerUnit) }} / {{ priceMap[service.name].unit }}
          </div>
        </div>
        <div class="service-card-select-hint" v-if="selectedService === service.name">
          Выбрано
        </div>
      </div>
    </div>

    <!-- Блок расчёта -->
    <transition name="calc-fade">
      <div class="calculator-block" v-if="selectedService">
        <div class="calc-header">
          <span class="calc-header-name">{{ selectedService }}</span>
        </div>

        <div class="calc-controls">
          <div class="calc-row">
            <div class="form-group calc-field">
              <label>Количество ({{ priceMap[selectedService]?.unit || 'шт' }})</label>
              <div class="quantity-wrap">
                <button class="qty-btn" @click="decrement" :disabled="quantity <= 0">−</button>
                <input
                  type="number"
                  v-model.number="quantity"
                  min="0"
                  class="calc-input"
                  @input="onQuantityInput"
                />
                <button class="qty-btn" @click="increment">+</button>
              </div>
            </div>
            <div class="form-group calc-field">
              <label>Цена за {{ priceMap[selectedService]?.unit || 'шт' }}</label>
              <div class="calc-unit-price">
                {{ formatPrice(priceMap[selectedService]?.pricePerUnit || 0) }}
              </div>
            </div>
          </div>

          <div class="calc-options">
            <label class="calc-checkbox">
              <input type="checkbox" v-model="withInstallation" />
              <span class="checkmark"></span>
              <span>С установкой / работами</span>
            </label>
            <label class="calc-checkbox">
              <input type="checkbox" v-model="urgent" />
              <span class="checkmark"></span>
              <span>Срочный заказ (+20%)</span>
            </label>
          </div>

          <div class="calc-result" v-if="quantity > 0">
            <div class="calc-result-header">Детализация расчёта</div>
            <div class="calc-result-item">
              <span class="calc-result-label">Стоимость материалов</span>
              <span class="calc-result-value">{{ formatPrice(result?.subtotal || 0) }}</span>
            </div>
            <div class="calc-result-item" v-if="result && result.installation > 0">
              <span class="calc-result-label">Установка / работы</span>
              <span class="calc-result-value">{{ formatPrice(result.installation) }}</span>
            </div>
            <div class="calc-result-item" v-if="urgent">
              <span class="calc-result-label">Срочная наценка (20%)</span>
              <span class="calc-result-value">{{ formatPrice((result?.total || 0) - (result?.subtotal || 0) - (result?.installation || 0)) }}</span>
            </div>
            <div class="calc-result-divider"></div>
            <div class="calc-result-item calc-result-total">
              <span class="calc-result-label">Итого</span>
              <span class="calc-result-value">{{ formatPrice(result?.total || 0) }}</span>
            </div>
          </div>

          <button
            class="calc-order-btn"
            :disabled="!canOrder"
            @click="handleOrder"
          >
            Заказать
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { PRICE_LIST, calculate, formatPrice as fp } from '../../composables/usePriceCalculator'

const props = defineProps({
  servicesWithImages: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['order'])

// Индекс цен по имени услуги
const priceMap = computed(() => {
  const map = {}
  for (const item of PRICE_LIST) {
    map[item.serviceName] = item
  }
  return map
})

const selectedService = ref('')
const quantity = ref(1)
const withInstallation = ref(true)
const urgent = ref(false)

const result = computed(() => {
  if (!selectedService.value || quantity.value <= 0) return null
  return calculate(selectedService.value, quantity.value, {
    withInstallation: withInstallation.value,
    urgent: urgent.value
  })
})

const canOrder = computed(() => {
  return selectedService.value && quantity.value > 0 && result.value && result.value.total > 0
})

function selectService(name) {
  if (selectedService.value === name) {
    selectedService.value = ''
  } else {
    selectedService.value = name
    quantity.value = 1
  }
}

function increment() {
  quantity.value++
}

function decrement() {
  if (quantity.value > 0) quantity.value--
}

function onQuantityInput(e) {
  const val = parseInt(e.target.value)
  if (!isNaN(val) && val >= 0) {
    quantity.value = val
  }
}

function formatPrice(price) {
  return fp(price)
}

// Публичный метод для выбора услуги снаружи
defineExpose({ selectService })

function handleOrder() {
  if (!canOrder.value) return
  emit('order', {
    serviceName: selectedService.value,
    quantity: quantity.value,
    total: result.value.total,
    details: result.value
  })
}
</script>

<style scoped>
.price-calculator {
  padding: 5rem 2rem;
  background: #fff;
}
.section-title {
  text-align: center;
  font-size: 2.2rem;
  font-weight: 300;
  color: #111;
  margin-bottom: 1rem;
  letter-spacing: 3px;
  text-transform: uppercase;
}
.section-subtitle {
  text-align: center;
  font-size: 1rem;
  color: #888;
  margin-bottom: 3rem;
  letter-spacing: 0.5px;
}

/* Services grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto 3rem;
}
.service-card {
  background: #fff;
  border: 1px solid #eee;
  cursor: pointer;
  transition: all 0.3s;
  overflow: hidden;
  position: relative;
}
.service-card:hover {
  border-color: #111;
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}
.service-card.selected {
  border-color: #111;
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
}
.service-card-image {
  position: relative;
  height: 140px;
  overflow: hidden;
  background: #f8f8f8;
}
.service-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.service-card:hover .service-card-image img {
  transform: scale(1.08);
}
.service-card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}
.service-card.selected .service-card-overlay {
  opacity: 1;
}
.service-card-check {
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
  background: #111;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.service-card-body {
  padding: 1rem;
}
.service-card-name {
  font-size: 0.95rem;
  font-weight: 500;
  color: #111;
  margin-bottom: 0.3rem;
  letter-spacing: 0.5px;
}
.service-card-desc {
  font-size: 0.8rem;
  color: #999;
  line-height: 1.4;
  margin-bottom: 0.4rem;
}
.service-card-price {
  font-size: 0.85rem;
  color: #555;
  font-weight: 500;
}
.service-card-select-hint {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: #111;
  color: #fff;
  font-size: 0.7rem;
  padding: 0.2rem 0.6rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}

/* Calculator block */
.calculator-block {
  max-width: 580px;
  margin: 0 auto;
  border: 1px solid #eee;
  background: #fafafa;
  padding: 2rem;
}
.calc-fade-enter-active,
.calc-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.calc-fade-enter-from,
.calc-fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
.calc-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #111;
}
.calc-header-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #111;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.calc-controls {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}
.calc-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.calc-field label {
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
  background: #f8f8f8;
  border: 1px solid #eee;
  padding: 1.5rem;
}
.calc-result-header {
  font-size: 0.85rem;
  font-weight: 600;
  color: #111;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #111;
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
.calc-order-btn {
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
  border-radius: 4px;
}
.calc-order-btn:hover:not(:disabled) {
  background: #333;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}
.calc-order-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .price-calculator { padding: 3rem 1.5rem; }
  .services-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 1rem; }
  .service-card-image { height: 100px; }
  .calc-row { grid-template-columns: 1fr; gap: 1rem; }
  .calc-options { flex-direction: column; gap: 0.75rem; }
}
</style>