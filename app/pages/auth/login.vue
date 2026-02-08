<template>
  <div class="auth-container" :class="{ light: isLightTheme }">
    <div class="auth-card">
      <div class="auth-header">
        <h1 class="title">Вход</h1>
        <p class="subtitle">Войдите в свой аккаунт</p>
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="example@domain.com"
            class="form-input"
            required
            autofocus
          />
        </div>

        <div class="form-group">
          <label class="form-label">Пароль</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            class="form-input"
            required
          />
        </div>

        <button type="submit" class="submit-btn" :disabled="loading">
          <span v-if="loading">Входим...</span>
          <span v-else>Войти</span>
        </button>

        <p class="switch-link">
          Нет аккаунта? <NuxtLink to="/auth/registration">Зарегистрироваться</NuxtLink>
        </p>

        <p v-if="error" class="error-message">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme } from '../../../composables/useTheme'   // если у тебя есть этот composable

const { isLightTheme } = useTheme() || { isLightTheme: ref(false) }  // fallback если нет useTheme
const router = useRouter()

// ──────────────────────────────────────────────
// Всё моковое состояние внутри компонента
// ──────────────────────────────────────────────

const form = ref({
  email: '',
  password: ''
})

const loading = ref(false)
const error = ref('')

// Моковая функция логина (без бэкенда, без хранения)
const mockLogin = (email, password) => {
  // Самые простые проверки для имитации
  if (!email.includes('@')) {
    throw new Error('Некорректный email')
  }
  if (password.length < 6) {
    throw new Error('Пароль слишком короткий')
  }

  // Имитация успешного входа
  // Здесь можно было бы сохранить что-то в localStorage, но по твоему запросу — ничего не сохраняем
  return {
    success: true,
    user: {
      email,
      nickname: email.split('@')[0] || 'Пользователь',
      id: 'mock-' + Date.now()
    }
  }
}

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const result = mockLogin(form.value.email, form.value.password)

    // Можно вывести в консоль для отладки
    console.log('Моковый логин успешен:', result.user)

    // Переход на главную страницу
    await router.push('/')

  } catch (err) {
    error.value = err.message || 'Ошибка входа. Проверьте данные.'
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
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(255, 45, 126, 0.35);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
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
}
</style>