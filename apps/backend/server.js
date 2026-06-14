import express from 'express'
import cors from 'cors'
import { readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 3001
const ALLOWLIST_PATH = resolve(__dirname, './allowlist.json')

// --- Вспомогательные функции ---

function loadAllowlist() {
  if (!existsSync(ALLOWLIST_PATH)) {
    console.error(`❌ allowlist.json не найден по пути: ${ALLOWLIST_PATH}`)
    process.exit(1)
  }
  const raw = readFileSync(ALLOWLIST_PATH, 'utf-8')
  return JSON.parse(raw)
}

let allowlist = loadAllowlist()

// Нормализация телефона: удаляем всё кроме цифр и лидирующего +
function normalizePhone(phone) {
  let cleaned = phone.replace(/[\s\-\(\)]/g, '')
  if (cleaned.startsWith('+')) {
    const digits = cleaned.slice(1).replace(/\D/g, '')
    return '+' + digits
  }
  return cleaned.replace(/\D/g, '')
}

// Нормализация email: trim + lowercase
function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

// Нормализация ФИО: trim, схлопывание пробелов, правильный регистр
function normalizeFio(fio) {
  return fio.trim().replace(/\s+/g, ' ')
}

// --- Regex — совпадают с клиентскими ---
const REGEX = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^(\+7|8)\d{10}$/,
  fio: /^[А-ЯЁа-яёA-Za-z\s\-]{3,}$/
}

// --- Rate limiter (in-memory) ---
const attempts = new Map()
const MAX_ATTEMPTS = 5
const BLOCK_MINUTES = 5

function checkRateLimit(ip) {
  const now = Date.now()
  if (!attempts.has(ip)) {
    attempts.set(ip, { count: 0, blockedUntil: 0 })
  }
  const entry = attempts.get(ip)
  if (entry.blockedUntil > now) {
    const remaining = Math.ceil((entry.blockedUntil - now) / 1000)
    return { blocked: true, remaining }
  }
  return { blocked: false }
}

function recordAttempt(ip, success) {
  if (success) {
    attempts.delete(ip)
    return
  }
  const entry = attempts.get(ip)
  entry.count++
  if (entry.count >= MAX_ATTEMPTS) {
    entry.blockedUntil = Date.now() + BLOCK_MINUTES * 60 * 1000
    entry.count = 0
  }
}

// --- Express app ---
const app = express()

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173'],
  credentials: true
}))
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', allowlistSize: {
    emails: allowlist.emails.length,
    phones: allowlist.phones.length,
    fio: allowlist.fio.length
  }})
})

// Основной эндпоинт валидации
app.post('/api/validate', (req, res) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown'

  // 1. Rate limit check
  const rateCheck = checkRateLimit(ip)
  if (rateCheck.blocked) {
    return res.status(429).json({
      success: false,
      errors: { _form: `Слишком много попыток. Повторите через ${rateCheck.remaining} сек.` }
    })
  }

  const { email, phone, fio } = req.body
  const errors = {}

  // 2. Валидация email
  if (!email || typeof email !== 'string') {
    errors.email = 'Email обязателен'
  } else if (!REGEX.email.test(email)) {
    errors.email = 'Некорректный формат email'
  } else {
    const normalized = normalizeEmail(email)
    if (!allowlist.emails.some(e => normalizeEmail(e) === normalized)) {
      errors.email = 'Email не найден в списке разрешённых'
    }
  }

  // 3. Валидация телефона
  if (!phone || typeof phone !== 'string') {
    errors.phone = 'Телефон обязателен'
  } else {
    const normalized = normalizePhone(phone)
    if (!REGEX.phone.test(normalized)) {
      errors.phone = 'Некорректный формат телефона (+7XXXXXXXXXX или 8XXXXXXXXXX)'
    } else if (!allowlist.phones.some(p => normalizePhone(p) === normalized)) {
      errors.phone = 'Телефон не найден в списке разрешённых'
    }
  }

  // 4. Валидация ФИО
  if (!fio || typeof fio !== 'string') {
    errors.fio = 'ФИО обязательно'
  } else if (!REGEX.fio.test(fio)) {
    errors.fio = 'ФИО должно содержать минимум 2 слова, только буквы и дефис'
  } else {
    const normalized = normalizeFio(fio)
    if (!allowlist.fio.some(f => normalizeFio(f).toLowerCase() === normalized.toLowerCase())) {
      errors.fio = 'ФИО не найдено в списке разрешённых'
    }
  }

  // 5. Итог
  const success = Object.keys(errors).length === 0
  recordAttempt(ip, success)

  if (success) {
    res.json({ success: true })
  } else {
    res.json({ success: false, errors })
  }
})

app.listen(PORT, () => {
  console.log(`✅ Allowlist server запущен на http://localhost:${PORT}`)
  console.log(`📋 Разрешённых email: ${allowlist.emails.length}, телефонов: ${allowlist.phones.length}, ФИО: ${allowlist.fio.length}`)
  console.log(`🔒 Rate limit: ${MAX_ATTEMPTS} попыток, блокировка ${BLOCK_MINUTES} мин`)
})