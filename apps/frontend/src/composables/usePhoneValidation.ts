/**
 * Композируемая функция для валидации российских номеров телефонов
 * с маской ввода +7 (___) _______
 */

// Номер маски: +7 (___) _______
const MASK_TEMPLATE = '+7 (___) _______'

// Разрешённые символы для ввода
const DIGITS_ONLY_RE = /\d/g

// Запрещённые паттерны: повторяющиеся цифры
const REPEATING_DIGITS = /^(\d)\1{9}$/

// Запрещённые последовательности
const BAD_SEQUENCES = [
  '1234567890',
  '9876543210',
  '0123456789',
  '0987654321',
]

// Первая цифра после кода 7 должна быть от 3 до 9
const VALID_FIRST_DIGIT = /^[3-9]/

export interface PhoneValidationResult {
  /** Маскированное значение для отображения */
  maskedValue: string
  /** "Чистые" цифры (10 штук после +7) */
  rawDigits: string
  /** Валиден ли номер */
  isValid: boolean
  /** Сообщение об ошибке */
  errorMessage: string
  /** Заполнена ли маска полностью (10 цифр) */
  isComplete: boolean
}

/**
 * Применяет маску +7 (___) _______ к строке цифр
 */
export function applyPhoneMask(input: string): string {
  // Берём только цифры
  const digits = input.replace(/\D/g, '')

  let result = ''
  let digitIndex = 0

  for (let i = 0; i < MASK_TEMPLATE.length; i++) {
    const char = MASK_TEMPLATE[i]
    if (char === '_') {
      if (digitIndex < digits.length) {
        result += digits[digitIndex]
        digitIndex++
      } else {
        result += '_'
      }
    } else {
      result += char
    }
  }

  return result
}

/**
 * Извлекает "чистые" цифры из маскированного значения
 * Пропускает первую цифру (8 или 7), возвращает следующие 10 цифр
 */
export function extractRawDigits(masked: string): string {
  const allDigits = masked.replace(/\D/g, '')
  // Если начинается с 8, отбрасываем её, оставляем 10 цифр
  if (allDigits.length >= 11 && allDigits[0] === '8') {
    return allDigits.slice(1, 11)
  }
  // Если начинается с 7, отбрасываем её, оставляем 10 цифр
  if (allDigits.length >= 11 && allDigits[0] === '7') {
    return allDigits.slice(1, 11)
  }
  // Если 7 уже нет (добавлена маской), берём 10 цифр
  if (allDigits.length >= 10) {
    return allDigits.slice(0, 10)
  }
  return allDigits
}

/**
 * Проверяет, является ли номер сотовым (после кода первая цифра 3-9)
 */
function isValidFirstDigit(raw: string): boolean {
  if (raw.length === 0) return false
  return VALID_FIRST_DIGIT.test(raw[0])
}

/**
 * Проверка на повторяющиеся цифры
 */
function hasRepeatingDigits(raw: string): boolean {
  return REPEATING_DIGITS.test(raw)
}

/**
 * Проверка на последовательности
 */
function hasBadSequence(raw: string): boolean {
  return BAD_SEQUENCES.includes(raw)
}

/**
 * Основная функция валидации
 */
export function validatePhone(input: string): PhoneValidationResult {
  const maskedValue = applyPhoneMask(input)
  const rawDigits = extractRawDigits(maskedValue)
  const isComplete = !maskedValue.includes('_')

  // Проверки
  if (!isComplete) {
    return {
      maskedValue,
      rawDigits,
      isValid: false,
      errorMessage: 'Введите полный номер (10 цифр)',
      isComplete,
    }
  }

  if (rawDigits.length < 10) {
    return {
      maskedValue,
      rawDigits,
      isValid: false,
      errorMessage: 'Введите полный номер (10 цифр)',
      isComplete,
    }
  }

  if (!isValidFirstDigit(rawDigits)) {
    return {
      maskedValue,
      rawDigits,
      isValid: false,
      errorMessage: 'Некорректный код оператора',
      isComplete,
    }
  }

  if (hasRepeatingDigits(rawDigits)) {
    return {
      maskedValue,
      rawDigits,
      isValid: false,
      errorMessage: 'Проверьте правильность номера',
      isComplete,
    }
  }

  if (hasBadSequence(rawDigits)) {
    return {
      maskedValue,
      rawDigits,
      isValid: false,
      errorMessage: 'Проверьте правильность номера',
      isComplete,
    }
  }

  return {
    maskedValue,
    rawDigits,
    isValid: true,
    errorMessage: '',
    isComplete,
  }
}

/**
 * Форматирует номер для отправки на сервер (+7XXXXXXXXXX)
 */
export function formatForServer(rawDigits: string): string {
  if (rawDigits.length === 10) {
    return `+7${rawDigits}`
  }
  return rawDigits
}

/**
 * Проверяет номер на сервере (дублирующая валидация)
 */
export function validatePhoneServer(phone: string): { valid: boolean; error?: string } {
  // Ожидаем формат +7XXXXXXXXXX
  if (!/^\+7\d{10}$/.test(phone)) {
    return { valid: false, error: 'Неверный формат номера. Используйте +7XXXXXXXXXX' }
  }

  const raw = phone.slice(2) // 10 цифр после +7

  if (!isValidFirstDigit(raw)) {
    return { valid: false, error: 'Некорректный код оператора' }
  }

  if (hasRepeatingDigits(raw)) {
    return { valid: false, error: 'Номер не может состоять из повторяющихся цифр' }
  }

  if (hasBadSequence(raw)) {
    return { valid: false, error: 'Проверьте правильность номера' }
  }

  return { valid: true }
}