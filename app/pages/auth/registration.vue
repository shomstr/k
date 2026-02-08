<template>
  <div class="auth-container" :class="{ light: isLightTheme }">
    <div class="auth-card">
      <div class="auth-header">
        <h1 class="title">Регистрация</h1>
        <p class="subtitle">Создайте аккаунт и начните решать задачи</p>
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label class="form-label">Никнейм</label>
          <input
            v-model="form.nickname"
            type="text"
            placeholder="Как вас будут видеть другие"
            class="form-input"
            :disabled="loading"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="example@domain.com"
            class="form-input"
            :disabled="loading"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Пароль</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Минимум 8 символов"
            class="form-input"
            :disabled="loading"
            required
            minlength="8"
          />
        </div>

        <div class="form-group">
          <label class="form-label">Подтвердите пароль</label>
          <input
            v-model="form.passwordConfirm"
            type="password"
            placeholder="Повторите пароль"
            class="form-input"
            :disabled="loading"
            required
          />
        </div>

        <div v-if="success" class="success-message">
          <div class="success-icon">✓</div>
          <p>Аккаунт успешно создан! Перенаправляем...</p>
        </div>

        <button type="submit" class="submit-btn" :disabled="loading">
          <span v-if="loading">
            <span class="spinner"></span> Создаём аккаунт...
          </span>
          <span v-else>Зарегистрироваться</span>
        </button>

        <p class="switch-link">
          Уже есть аккаунт? <router-link to="/auth/login">Войти</router-link>
        </p>

        <p v-if="error" class="error-message">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTheme } from '../../../composables/useTheme'
import { useRouter } from 'vue-router'

const { isLightTheme } = useTheme()
const router = useRouter()

const form = ref({
  nickname: '', 
  email: '',
  password: '',
  passwordConfirm: ''
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

// Моковые пользователи для демонстрации
const mockUsers = [
  { email: 'admin@example.com', nickname: 'admin' }
]

// Валидация формы
const validateForm = () => {
  if (!form.value.nickname.trim()) {
    return 'Введите никнейм'
  }
  
  if (form.value.nickname.length < 3) {
    return 'Никнейм должен быть минимум 3 символа'
  }
  
  if (!form.value.email.trim()) {
    return 'Введите email'
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.value.email)) {
    return 'Введите корректный email'
  }
  
  // Проверка на существующий email
  const existingUser = mockUsers.find(user => user.email === form.value.email)
  if (existingUser) {
    return 'Пользователь с таким email уже существует'
  }
  
  // Проверка на существующий никнейм
  const existingNickname = mockUsers.find(user => user.nickname === form.value.nickname)
  if (existingNickname) {
    return 'Этот никнейм уже занят'
  }
  
  if (!form.value.password) {
    return 'Введите пароль'
  }
  
  if (form.value.password.length < 8) {
    return 'Пароль должен быть минимум 8 символов'
  }
  
  if (form.value.password !== form.value.passwordConfirm) {
    return 'Пароли не совпадают'
  }
  
  return null
}

// Моковая регистрация
const mockRegister = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 90% шанс успешной регистрации для демонстрации
      if (Math.random() > 0.1) {
        resolve({
          id: Date.now(),
          nickname: form.value.nickname,
          email: form.value.email,
          token: 'mock-jwt-token-' + Date.now(),
          createdAt: new Date().toISOString()
        })
      } else {
        reject(new Error('Сервер временно недоступен. Попробуйте позже'))
      }
    }, 1500) // Имитация задержки сети
  })
}

const handleRegister = async () => {
  // Валидация
  const validationError = validateForm()
  if (validationError) {
    error.value = validationError
    return
  }

  error.value = ''
  loading.value = true
  success.value = false

  try {
    // Моковый запрос на регистрацию
    const userData = await mockRegister()
    
    // Сохраняем моковые данные в localStorage для последующего использования
    localStorage.setItem('mockUser', JSON.stringify(userData))
    localStorage.setItem('mockAuthToken', userData.token)
    
    // Показываем сообщение об успехе
    success.value = true
    
    // Ждем 2 секунды и перенаправляем
    setTimeout(() => {
      // Можно перенаправить на разные страницы в зависимости от логики
      // router.push('/dashboard') // Для реального приложения
      // router.push('/auth/login') // Для перехода на логин
      router.push('/') // На главную страницу
    }, 2000)
    
  } catch (err) {
    error.value = err.message || 'Ошибка при регистрации. Попробуйте еще раз'
    success.value = false
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  background: #121214;
  font-family: 'Inter', sans-serif;
}

.auth-container.light {
  background: #f2f2f7;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: #1a1a1d;
  border-radius: 20px;
  border: 1px solid #2a2a2f;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  padding: 40px 32px;
  box-sizing: border-box;
}

.auth-container.light .auth-card {
  background: #ffffff;
  border: 1px solid #e5e5ea;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.auth-header {
  text-align: center;
  margin-bottom: 36px;
}

.title {
  color: #ffffff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -1px;
  margin: 0 0 8px;
}

.auth-container.light .title {
  color: #1c1c1e;
}

.subtitle {
  color: #a0a0a8;
  font-size: 16px;
  margin: 0;
}

.auth-container.light .subtitle {
  color: #6e6e73;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  color: #e2e2e5;
  font-size: 14px;
  font-weight: 500;
}

.auth-container.light .form-label {
  color: #1c1c1e;
}

.form-input {
  height: 52px;
  padding: 0 16px;
  border-radius: 12px;
  border: 1px solid #2a2a2f;
  background: #222226;
  color: #ffffff;
  font-size: 16px;
  outline: none;
  transition: all 0.2s;
}

.auth-container.light .form-input {
  background: #f9f9fb;
  border: 1px solid #d0d0d5;
  color: #1c1c1e;
}

.form-input:focus {
  border-color: #ff2d7e;
  box-shadow: 0 0 0 3px rgba(255, 45, 126, 0.15);
}

.form-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn {
  height: 56px;
  margin-top: 12px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff6b35, #ff2d7e);
  color: white;
  font-family: 'Rajdhani', sans-serif;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(255, 45, 126, 0.35);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.switch-link {
  text-align: center;
  color: #a0a0a8;
  font-size: 15px;
  margin-top: 20px;
}

.auth-container.light .switch-link {
  color: #6e6e73;
}

.switch-link a {
  color: #ff6b35;
  text-decoration: none;
  font-weight: 600;
}

.switch-link a:hover {
  text-decoration: underline;
}

.error-message {
  color: #ff6b6b;
  text-align: center;
  font-size: 14px;
  margin-top: 8px;
  padding: 12px;
  background: rgba(255, 107, 107, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(255, 107, 107, 0.2);
}

.success-message {
  text-align: center;
  padding: 16px;
  background: rgba(76, 217, 100, 0.1);
  border-radius: 12px;
  border: 1px solid rgba(76, 217, 100, 0.2);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.success-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  background: #4cd964;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
}

.success-message p {
  color: #4cd964;
  font-weight: 500;
  margin: 0;
  font-size: 15px;
}
</style>