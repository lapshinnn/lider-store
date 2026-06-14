<template>
  <div class="login">
    <main class="main">
      <section class="hero">
        <h1 class="hero-title">Вход в систему</h1>
      </section>

      <section class="login-content">
        <div class="container">
          <div class="login-form">
            <div class="tabs">
              <button :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">Вход</button>
              <button :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">Регистрация</button>
            </div>

            <!-- ВХОД -->
            <div v-if="activeTab === 'login'">
              <div class="form-group">
                <label>Логин</label>
                <input v-model="loginValue" type="text" placeholder="Введите логин" @keyup.enter="handleLogin">
              </div>
              <div class="form-group">
                <label>Пароль</label>
                <input v-model="password" type="password" placeholder="Введите пароль" @keyup.enter="handleLogin">
              </div>
              <button @click="handleLogin" class="btn-primary" :disabled="loading">
                {{ loading ? 'Вход...' : 'Войти' }}
              </button>
            </div>

            <!-- РЕГИСТРАЦИЯ -->
            <div v-if="activeTab === 'register'">
              <div class="form-group">
                <label>Имя <span class="required">*</span></label>
                <input v-model="registerName" type="text" placeholder="Введите ваше имя" @input="registerName = registerName.replace(/[^А-Яа-яЁё\s-]/g, '')">
              </div>
              <div class="form-group">
                <label>Email <span class="required">*</span></label>
                <input v-model="registerEmail" type="email" placeholder="Введите email для подтверждения">
              </div>
              <div class="form-group">
                <label>Телефон</label>
                <PhoneInput v-model="registerPhone" placeholder="9991234567" @valid="(r) => registerPhoneValid = r.isValid" />
              </div>
              <div class="form-group">
                <label>Логин <span class="required">*</span></label>
                <input v-model="registerLogin" type="text" placeholder="Придумайте логин">
              </div>
              <div class="form-group">
                <label>Пароль <span class="required">*</span></label>
                <input v-model="registerPassword" type="password" placeholder="Придумайте пароль">
              </div>
              <div class="form-group">
                <label>Повторите пароль <span class="required">*</span></label>
                <input v-model="registerPasswordConfirm" type="password" placeholder="Повторите пароль">
              </div>

              <div class="privacy-checkbox">
                <label>
                  <input type="checkbox" v-model="privacyAccepted" />
                  <span>Я принимаю условия <a href="#" @click.prevent="showPrivacy = !showPrivacy">Политики конфиденциальности</a></span>
                </label>
              </div>

              <button v-if="!codeSent" @click="sendCode" class="btn-primary" :disabled="sendingCode || !registerEmail || !privacyAccepted">
                {{ sendingCode ? 'Отправка...' : 'Отправить код на почту' }}
              </button>

              <div v-if="codeSent" class="code-section">
                <div class="form-group">
                  <label>Код подтверждения <span class="required">*</span></label>
                  <input v-model="verificationCode" type="text" maxlength="4" placeholder="Введите 4-значный код" @keyup.enter="handleRegister">
                </div>
                <button @click="handleRegister" class="btn-primary" :disabled="loading || !verificationCode">
                  {{ loading ? 'Регистрация...' : 'Подтвердить и зарегистрироваться' }}
                </button>
                <p class="resend">
                  Не пришёл код?
                  <a href="#" @click.prevent="resendCode" :class="{ disabled: resendTimer > 0 }">
                    {{ resendTimer > 0 ? `Отправить снова (${resendTimer}с)` : 'Отправить снова' }}
                  </a>
                </p>
              </div>
            </div>

            <div v-if="showPrivacy" class="privacy-policy" id="privacy">
              <h3>Политика конфиденциальности</h3>
              <p>Настоящая Политика конфиденциальности регулирует порядок обработки и использования персональных данных пользователей сервиса.</p>
              <h4>1. Сбор и использование информации</h4>
              <p>Мы собираем только те персональные данные, которые вы добровольно предоставляете при регистрации: имя, адрес электронной почты, номер телефона и логин.</p>
              <h4>2. Цели обработки данных</h4>
              <p>Ваши данные используются исключительно для создания учётной записи, обеспечения работы сервиса и связи с вами.</p>
              <h4>3. Защита данных</h4>
              <p>Мы принимаем все необходимые меры для защиты ваших персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.</p>
              <h4>4. Передача данных третьим лицам</h4>
              <p>Мы не передаём ваши персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ.</p>
              <h4>5. Хранение данных</h4>
              <p>Ваши данные хранятся на протяжении всего времени использования вами сервиса. Вы можете в любой момент запросить удаление вашей учётной записи и всех связанных с ней данных.</p>
              <h4>6. Контактная информация</h4>
              <p>По всем вопросам, связанным с обработкой персональных данных, вы можете обратиться к нам через форму обратной связи на сайте.</p>
            </div>

            <div v-if="error" class="error">{{ error }}</div>
            <div v-if="success" class="success">{{ success }}</div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '@/stores'
import { authService } from '@/services/auth'
import PhoneInput from '../ui/PhoneInput.vue'
import { validatePhone } from '../../composables/usePhoneValidation'

const router = useRouter()
const appStore = store()

if (appStore.user?.role === 'admin') {
  router.push('/admin')
}

const activeTab = ref('login')
const loginValue = ref('')
const password = ref('')
const error = ref('')
const success = ref('')
const loading = ref(false)

watch(activeTab, () => {
  error.value = ''
  success.value = ''
})

const registerName = ref('')
const registerEmail = ref('')
const registerPhone = ref('')
const registerPhoneValid = ref(false)
const registerLogin = ref('')
const registerPassword = ref('')
const registerPasswordConfirm = ref('')

const codeSent = ref(false)
const sendingCode = ref(false)
const verificationCode = ref('')
const resendTimer = ref(0)
const privacyAccepted = ref(false)
const showPrivacy = ref(false)
let resendInterval: ReturnType<typeof setInterval> | null = null

const handleLogin = async () => {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    const data = await authService.login(loginValue.value, password.value)
    appStore.login(data.user, data.token)
    router.push(data.user.role === 'admin' ? '/admin' : '/')
  } catch (err: any) {
    error.value = 'Неверный логин или пароль'
  } finally {
    loading.value = false
  }
}

const sendCode = async () => {
  error.value = ''
  success.value = ''

  if (!registerName.value || !registerEmail.value || !registerLogin.value || !registerPassword.value) {
    error.value = 'Заполните все обязательные поля'
    return
  }
  if (!/^[А-Яа-яЁё\s-]+$/.test(registerName.value.trim())) {
    error.value = 'Имя должно содержать только русские буквы'
    return
  }
  if (registerPassword.value.length < 3) {
    error.value = 'Пароль должен быть минимум 3 символа'
    return
  }
  if (registerPassword.value !== registerPasswordConfirm.value) {
    error.value = 'Пароли не совпадают'
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(registerEmail.value)) {
    error.value = 'Введите корректный email'
    return
  }

  if (registerPhone.value) {
    const phoneCheck = validatePhone(registerPhone.value)
    if (!phoneCheck.isValid) {
      error.value = phoneCheck.errorMessage || 'Введите корректный номер телефона'
      return
    }
  }

  sendingCode.value = true
  try {
    await authService.sendVerificationCode(registerEmail.value)
    // Если дошли сюда — ошибки нет, показываем поле ввода кода
    codeSent.value = true
    success.value = '✅ Код отправлен на указанную почту'
    startResendTimer()
  } catch (err: any) {
    error.value = 'Ошибка отправки кода. Проверьте правильность email'
    codeSent.value = false
  } finally {
    sendingCode.value = false
  }
}

const resendCode = async () => {
  if (resendTimer.value > 0) return
  error.value = ''
  success.value = ''
  sendingCode.value = true
  try {
    await authService.sendVerificationCode(registerEmail.value)
    success.value = '✅ Код повторно отправлен на почту'
    startResendTimer()
  } catch (err: any) {
    error.value = 'Ошибка отправки кода. Проверьте правильность email'
  } finally {
    sendingCode.value = false
  }
}

const startResendTimer = () => {
  resendTimer.value = 60
  if (resendInterval) clearInterval(resendInterval)
  resendInterval = setInterval(() => {
    resendTimer.value--
    if (resendTimer.value <= 0) {
      if (resendInterval) clearInterval(resendInterval)
      resendInterval = null
    }
  }, 1000)
}

const handleRegister = async () => {
  error.value = ''
  success.value = ''
  loading.value = true

  if (!verificationCode.value) {
    error.value = 'Введите код подтверждения'
    loading.value = false
    return
  }

  try {
    const isValid = await authService.verifyCode(registerEmail.value, verificationCode.value)
    if (!isValid) {
      error.value = 'Неверный или просроченный код подтверждения'
      loading.value = false
      return
    }

    const data = await authService.register({
      name: registerName.value,
      email: registerEmail.value,
      login: registerLogin.value,
      password: registerPassword.value,
      phone: registerPhone.value
    })
    success.value = '✅ Регистрация прошла успешно! Выполняется вход...'
    appStore.login(data.user, data.token)
    router.push('/')
  } catch (err: any) {
    error.value = err.message || 'Ошибка регистрации'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login { font-family: 'Inter', sans-serif; }
.main { background: #f5f5f5; padding-bottom: 2rem; }
.hero { text-align: center; padding: 7rem 2rem 3rem; background: #fff; border-bottom: 1px solid #ddd; }
.hero-title { font-family: 'Inter', sans-serif; font-size: 2rem; font-weight: 300; color: #111; letter-spacing: 3px; text-transform: uppercase; margin: 0; }
.login-content { max-width: 1200px; margin: 0 auto; padding: 4rem 2rem; }
.login-form { max-width: 420px; margin: 0 auto; background: white; padding: 2rem; border: 1px solid #ccc; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.form-group { margin-bottom: 1.5rem; }
.form-group label { display: block; margin-bottom: 0.5rem; color: #000; font-weight: 500; font-size: 0.9rem; }
.required { color: #000; font-weight: bold; }
.form-group input { width: 100%; padding: 0.75rem; border: 1px solid #ccc; border-radius: 0; font-size: 1rem; background: #fff; color: #000; transition: border-color 0.3s; box-sizing: border-box; }
.form-group input:focus { outline: none; border-color: #000; }
.btn-primary { width: 100%; background: #000; color: white; border: none; padding: 1rem; font-size: 1.1rem; border-radius: 0; cursor: pointer; transition: background 0.3s; font-weight: 500; }
.btn-primary:hover { background: #333; }
.btn-primary:disabled { background: #666; cursor: not-allowed; }
.tabs { display: flex; margin-bottom: 2rem; border-bottom: 1px solid #ccc; }
.tabs button { flex: 1; padding: 0.75rem; border: none; background: transparent; border-bottom: 2px solid transparent; cursor: pointer; font-size: 1rem; transition: all 0.3s; color: #666; font-weight: 500; }
.tabs button.active { border-bottom-color: #000; color: #000; font-weight: 600; }
.code-section { margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid #eee; }
.resend { margin-top: 1rem; text-align: center; font-size: 0.9rem; color: #666; }
.resend a { color: #000; font-weight: 600; text-decoration: underline; cursor: pointer; }
.resend a.disabled { color: #999; cursor: not-allowed; text-decoration: none; }
.error { margin-top: 1rem; padding: 0.75rem; background: #f5f5f5; border: 1px solid #000; color: #000; text-align: center; font-size: 0.9rem; }
.success { margin-top: 1rem; padding: 0.75rem; background: #f5f5f5; border: 1px solid #000; color: #000; text-align: center; font-size: 0.9rem; }
.privacy-checkbox { margin-bottom: 1.5rem; }
.privacy-checkbox label { display: flex; align-items: flex-start; gap: 0.5rem; cursor: pointer; font-size: 0.85rem; color: #333; line-height: 1.4; }
.privacy-checkbox input[type="checkbox"] { margin-top: 2px; width: auto; flex-shrink: 0; cursor: pointer; }
.privacy-checkbox a { color: #000; font-weight: 600; text-decoration: underline; }
.privacy-checkbox a:hover { text-decoration: none; }
.privacy-policy { margin-top: 1.5rem; padding: 1.25rem; background: #f9f9f9; border: 1px solid #ddd; font-size: 0.85rem; color: #333; line-height: 1.6; max-height: 300px; overflow-y: auto; }
.privacy-policy h3 { font-size: 1rem; font-weight: 600; color: #000; margin: 0 0 0.75rem 0; }
.privacy-policy h4 { font-size: 0.9rem; font-weight: 600; color: #000; margin: 0.75rem 0 0.25rem 0; }
.privacy-policy p { margin: 0 0 0.5rem 0; }
</style>