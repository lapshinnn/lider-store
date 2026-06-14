<template>
  <div class="phone-input-wrapper">
    <label v-if="label" class="phone-label">
      {{ label }} <span v-if="required" class="required">*</span>
    </label>
    <div class="phone-input-container" :class="statusClass">
      <div class="phone-input-inner">
        <span class="phone-prefix">+7</span>
        <input
          type="tel"
          inputmode="numeric"
          autocomplete="tel-national"
          :value="localDigits"
          placeholder="9991234567"
          :disabled="disabled"
          :required="required"
          class="phone-input-field"
          maxlength="10"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
        />
        <span class="phone-status-icon">{{ statusIcon }}</span>
      </div>
      <transition name="fade">
        <p v-if="errorText && touched" class="phone-error">{{ errorText }}</p>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { PhoneValidationResult } from '../../composables/usePhoneValidation'

const props = defineProps<{
  modelValue: string
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'valid', result: PhoneValidationResult): void
}>()

const touched = ref(false)
const localDigits = ref('')

// Если modelValue пришёл извне — загружаем цифры
watch(() => props.modelValue, (val) => {
  if (val) {
    const digits = val.replace(/\D/g, '')
    // Убираем 7/8 в начале если есть
    let clean = digits
    if (clean.startsWith('7') || clean.startsWith('8')) clean = clean.slice(1)
    localDigits.value = clean.slice(0, 10)
  } else {
    localDigits.value = ''
  }
  emitValidation()
}, { immediate: true })

const statusClass = computed(() => {
  if (!touched.value || localDigits.value.length < 10) return ''
  // Простая проверка: не повторяющиеся и не последовательности
  const d = localDigits.value
  if (/^(\d)\1{9}$/.test(d) || ['1234567890','9876543210','0123456789','0987654321'].includes(d)) return 'is-invalid'
  if (!/^[3-9]/.test(d)) return 'is-invalid'
  return 'is-valid'
})

const statusIcon = computed(() => {
  if (!touched.value || localDigits.value.length < 10) return ''
  if (statusClass.value === 'is-valid') return '✅'
  return '❌'
})

const errorText = computed(() => {
  if (!touched.value) return ''
  if (localDigits.value.length < 10) return 'Введите 10 цифр после +7'
  if (statusClass.value === 'is-invalid') return 'Проверьте правильность номера'
  return ''
})

function onInput(e: Event) {
  const input = e.target as HTMLInputElement
  let val = input.value.replace(/\D/g, '').slice(0, 10)
  localDigits.value = val
  // Сбрасываем позицию курсора в конец
  requestAnimationFrame(() => {
    input.setSelectionRange(val.length, val.length)
  })
  emitValidation()
}

function onFocus() {
  touched.value = true
}

function onBlur() {
  if (localDigits.value.length < 10) touched.value = true
}

function emitValidation() {
  const raw = localDigits.value
  const isComplete = raw.length === 10
  const isValid = isComplete && /^[3-9]/.test(raw)
    && !/^(\d)\1{9}$/.test(raw)
    && !['1234567890','9876543210','0123456789','0987654321'].includes(raw)

  const serverValue = raw.length === 10 ? `+7${raw}` : raw
  emit('update:modelValue', serverValue)
  emit('valid', {
    maskedValue: `+7${raw}`,
    rawDigits: raw,
    isValid,
    errorMessage: isValid ? '' : (raw.length < 10 ? 'Введите 10 цифр' : 'Проверьте правильность номера'),
    isComplete
  })
}

defineExpose({ validation: { value: { isValid: statusClass.value === 'is-valid', isComplete: localDigits.value.length === 10 } } })
</script>

<style scoped>
.phone-input-wrapper {
  width: 100%;
}

.phone-label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: 400;
  color: #555;
  font-size: 0.85rem;
}

.phone-label .required {
  color: #c0392b;
}

.phone-input-container {
  transition: all 0.3s ease;
}

.phone-input-inner {
  position: relative;
  display: flex;
  align-items: center;
}

.phone-prefix {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #888;
  font-size: 0.9rem;
  pointer-events: none;
  z-index: 1;
  font-weight: 500;
}

.phone-input-field {
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 2.6rem;
  border: 1px solid #ddd;
  font-size: 0.9rem;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  transition: all 0.3s;
  background: #fafafa;
  border-radius: 0;
  box-sizing: border-box;
  outline: none;
  letter-spacing: 1.5px;
}

.phone-input-field:focus {
  border-color: #111;
  background: white;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
}

.phone-input-container.is-valid .phone-input-field {
  border-color: #555;
  background: #fafafa;
  box-shadow: none;
}

.phone-input-container.is-invalid .phone-input-field {
  border-color: #888;
  background: #fafafa;
  box-shadow: none;
}

.phone-input-container.is-invalid .phone-input-field:focus {
  border-color: #888;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
}

.phone-input-container.is-valid .phone-input-field:focus {
  border-color: #555;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
}

.phone-status-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  pointer-events: none;
  line-height: 1;
}

.phone-error {
  margin: 0.3rem 0 0 0;
  font-size: 0.78rem;
  color: #888;
  line-height: 1.4;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>