// Моковая аутентификация без бэкенда
import emailjs from '@emailjs/browser'

const MOCK_USERS_KEY = 'mock_users'
const SESSION_KEY = 'mock_session'
const VERIFICATION_KEY = 'email_verification'

// EmailJS конфигурация
const EMAILJS_SERVICE_ID = 'service_d5ge3db'
const EMAILJS_TEMPLATE_ID = 'template_djkx2tl'
const EMAILJS_PUBLIC_KEY = 'Gy0flm-zLh4HsqZfE'

interface MockUser {
  id: number
  name: string
  email: string
  login: string
  password: string
  phone: string
  address: string
  role: 'admin' | 'user'
}

function getUsers(): MockUser[] {
  try {
    const data = localStorage.getItem(MOCK_USERS_KEY)
    if (data) return JSON.parse(data)
  } catch {}
  // Создаём тестовых пользователей при первом запуске
  const defaultUsers: MockUser[] = [
    { id: 1, name: 'Администратор', email: 'admin@lider.ru', login: 'admin', password: 'admin', phone: '+7 (900) 123-45-67', address: 'г. Владимир', role: 'admin' },
    { id: 2, name: 'Пользователь', email: 'user@lider.ru', login: 'user', password: 'user', phone: '+7 (900) 765-43-21', address: 'г. Владимир', role: 'user' }
  ]
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(defaultUsers))
  return defaultUsers
}

function saveUsers(users: MockUser[]) {
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
}

// Генерация 4-значного кода
function generateCode(): string {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

export const authService = {
  async login(loginValue: string, password: string) {
    await new Promise(r => setTimeout(r, 300)) // имитация задержки
    const users = getUsers()
    const user = users.find(u => u.login === loginValue && u.password === password)
    if (!user) {
      throw new Error('Неверный логин или пароль')
    }
    const session = {
      user: { id: user.id, name: user.name, email: user.email, login: user.login, phone: user.phone, address: user.address, role: user.role },
      token: 'mock_token_' + user.id + '_' + Date.now()
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return session
  },

  // Отправка кода подтверждения на email
  async sendVerificationCode(email: string): Promise<void> {
    const code = generateCode()
    
    // Сохраняем код в localStorage (с привязкой к email)
    localStorage.setItem(VERIFICATION_KEY, JSON.stringify({ email, code, expires: Date.now() + 5 * 60 * 1000 }))

    // Отправляем через EmailJS
    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: email,
          code: code,
          name: '',
          time: new Date().toLocaleString('ru-RU')
        },
        EMAILJS_PUBLIC_KEY
      )
      console.log('EmailJS success:', response)
    } catch (err: any) {
      // Показываем подробную ошибку EmailJS
      const errorMsg = err?.text || err?.message || 'Неизвестная ошибка'
      console.error('EmailJS error:', err)
      throw new Error(`Ошибка отправки: ${errorMsg}. Код: ${code}`)
    }
  },

  // Проверка кода подтверждения
  async verifyCode(email: string, code: string): Promise<boolean> {
    const stored = localStorage.getItem(VERIFICATION_KEY)
    if (!stored) return false

    const data = JSON.parse(stored)
    if (data.email !== email) return false
    if (data.code !== code) return false
    if (Date.now() > data.expires) {
      localStorage.removeItem(VERIFICATION_KEY)
      return false // код истёк
    }

    // Код верный — удаляем из хранилища
    localStorage.removeItem(VERIFICATION_KEY)
    return true
  },

  async register(data: { name: string; email: string; login: string; password: string; phone?: string }) {
    await new Promise(r => setTimeout(r, 300))
    const users = getUsers()
    
    // Проверяем, что email не занят
    if (users.find(u => u.email === data.email)) {
      throw new Error('Email уже зарегистрирован')
    }
    
    if (users.find(u => u.login === data.login)) {
      throw new Error('Логин уже занят')
    }

    const newUser: MockUser = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      login: data.login,
      password: data.password,
      phone: data.phone || '',
      address: '',
      role: 'user'
    }
    users.push(newUser)
    saveUsers(users)
    const session = {
      user: { id: newUser.id, name: newUser.name, email: newUser.email, login: newUser.login, phone: newUser.phone, address: newUser.address, role: newUser.role },
      token: 'mock_token_' + newUser.id + '_' + Date.now()
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return session
  },

  async getMe() {
    await new Promise(r => setTimeout(r, 100))
    try {
      const data = localStorage.getItem(SESSION_KEY)
      if (data) return JSON.parse(data)
    } catch {}
    return null
  },

  logout() {
    localStorage.removeItem(SESSION_KEY)
  }
}