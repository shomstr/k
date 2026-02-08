<template>
  <div class="container" :class="{ light: isLightTheme }">
    <AppHeader :is-light="isLightTheme" :toggle-theme="toggleTheme" />

    <div class="resume-card">
      <!-- === НОВЫЙ ХЕДЕР СО СТРЕЛКОЙ === -->
      <div class="card-header">
        <button class="back-btn" @click="goBack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="title">РЕЗЮМЕ</div>
      </div>

      <!-- Иконка теперь внутри, как декор -->
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="68"
        height="82"
        viewBox="0 0 126 146"
        fill="none"
        class="resume-icon"
      >
        <g filter="url(#filter0_di_49_61)">
          <path
            d="M109.053 45.7998V64.7002H96.4209V52.0996H64.8428V20.5996H20.6318V121.4H58.5264V134H20.6318C17.1582 134 14.1854 132.767 11.7139 130.302C9.24247 127.836 8.0043 124.869 8 121.4V20.5996C8.00009 17.1348 9.23817 14.1694 11.7139 11.7041C14.1896 9.23877 17.1624 8.00421 20.6318 8H71.1582L109.053 45.7998ZM112.685 77.2998C112.872 77.2998 113.058 77.3069 113.243 77.3174V111.393L90.5791 134H71.1582V114.628L106.053 79.9775C107 79.0325 108.053 78.3497 109.211 77.9297C110.369 77.5097 111.527 77.2998 112.685 77.2998ZM80.6318 118.565V124.55H86.6318L105.737 105.335L99.8945 99.5078L80.6318 118.565Z"
            fill="url(#paint0_linear_49_61)"
          />
        </g>
        <defs>
          <filter
            id="filter0_di_49_61"
            x="0"
            y="0"
            width="125.243"
            height="146"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dx="2" dy="2" />
            <feGaussianBlur stdDeviation="5" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_49_61"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_dropShadow_49_61"
              result="shape"
            />
          </filter>
          <linearGradient
            id="paint0_linear_49_61"
            x1="54.8075"
            y1="18.7999"
            x2="54.8075"
            y2="140"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#FF865E" />
            <stop offset="0.893134" stop-color="#CACACF" />
          </linearGradient>
        </defs>
      </svg>

      <div class="form-group">
        <label>Имя / ФИО</label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Иван Иванов"
          class="input-field"
        />
      </div>

      <div class="form-group">
        <label>Telegram username</label>
        <div class="input-with-prefix">
          <span>@</span>
          <input
            v-model="form.telegram"
            type="text"
            placeholder="ivan_dev"
            class="input-field"
          />
        </div>
      </div>

      <div class="form-group">
        <label>Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="ivan@example.com"
          class="input-field"
        />
      </div>

      <div class="form-group textarea-group">
        <label>Резюме / О себе</label>
        <textarea
          v-model="form.resume"
          placeholder="Кратко о навыках, опыте, проектах..."
          rows="12"
          class="textarea-field"
        ></textarea>
      </div>

      <div class="action-buttons">
        <button class="btn secondary" @click="goBack">Назад</button>
        <button class="btn primary" @click="saveResume">Сохранить</button>
      </div>
    </div>

    <BottomNav :is-light="isLightTheme" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTheme } from '~~/composables/useTheme'
import AppHeader from '~~/components/AppHeader.vue'
import BottomNav from '~~/components/BottomNav.vue'

const { isLightTheme, toggleTheme } = useTheme()

const form = ref({
  name: '',
  telegram: '',
  email: '',
  resume: ''
})

const goBack = () => {
  window.history.back() // лучше, чем window.location.href
}

const saveResume = () => {
  console.log('Сохраняем резюме:', form.value)
  // Здесь можно вызвать API или сохранить в localStorage
}
</script>

<style scoped>
/* === Основной контейнер === */
.container.light :deep(.header .logo) {
  color: #1c1c1e !important;
}

.container.light :deep(.header) {
  color: #1c1c1e !important;
  background: #fff !important;
  border-color: #e5e5ea !important;
}
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 20px 16px;
  gap: 24px;
  position: relative;
  padding-bottom: 100px;
  box-sizing: border-box;
  min-height: 100vh;
  background: #121214;
  color: #E2E2E5;
  font-family: 'Inter', sans-serif;
}

/* === Карточка резюме === */
.resume-card {
  width: 100%;
  max-width: 420px;
  background: #1a1a1d;
  border: 1px solid #2a2a2f;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  padding: 20px;
  box-sizing: border-box;
  overflow: hidden;
  position: relative;
}

/* === ХЕДЕР КАРТОЧКИ (со стрелкой) === */
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #222226;
  border: 1px solid #33333a;
  color: #e2e2e5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.back-btn:hover {
  background: #2a2a2f;
  transform: translateX(-2px);
}

.title {
  color: #ffffff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 28px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.3px;
}

/* === Иконка резюме (декоративная) === */
.resume-icon {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 68px;
  height: 82px;
  opacity: 0.25;
}

/* === Поля формы === */
.form-group {
  margin-bottom: 20px;
  width: 100%;
}

.form-group label {
  display: block;
  color: #a0a0a8;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  text-align: left;
}

.input-field,
.textarea-field {
  width: 100%;
  background: #222226;
  border: 1px solid #33333a;
  border-radius: 12px;
  padding: 14px 16px;
  color: #e2e2e5;
  font-size: 16px;
  font-family: 'Inter', sans-serif;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.input-field:focus,
.textarea-field:focus {
  outline: none;
  border-color: #ff6b35;
  box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.18);
}

.input-with-prefix {
  display: flex;
  align-items: center;
  background: #222226;
  border: 1px solid #33333a;
  border-radius: 12px;
  overflow: hidden;
}

.input-with-prefix span {
  padding: 0 12px;
  color: #a0a0a8;
  font-size: 16px;
  font-weight: 500;
}

.input-with-prefix input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 14px 16px 14px 4px;
  color: #e2e2e5;
}

.input-with-prefix input:focus {
  outline: none;
}

.textarea-field {
  resize: vertical;
  min-height: 160px;
}

/* === КНОПКИ ВНИЗУ === */
.action-buttons {
  display: flex;
  gap: 12px;
  margin-top: 28px;
  width: 100%;
}

.btn {
  flex: 1;
  height: 54px;
  border-radius: 16px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s;
}

.btn.secondary {
  background: #2a2a2f;
  border: 1px solid #3a3a42;
  color: #c0c0c8;
}

.btn.secondary:hover {
  background: #33333a;
  color: white;
}

.btn.primary {
  background: linear-gradient(135deg, #ff6b35, #ff2d7e);
  border: none;
  color: white;
  box-shadow: 0 4px 16px rgba(255, 45, 126, 0.3);
}

.btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(255, 45, 126, 0.45);
}

/* === СВЕТЛАЯ ТЕМА === */
.container.light .resume-card {
  background: #ffffff;
  border: 1px solid #e5e5ea;
  box-shadow: 0 4px 16px rgba(0,0,0,0.07);
}

.container.light .title {
  color: #1c1c1e;
}

.container.light .form-group label {
  color: #6e6e73;
}

.container.light .input-field,
.container.light .textarea-field {
  background: #f9f9fb;
  border-color: #d1d1d6;
  color: #1c1c1e;
}

.container.light .input-field:focus,
.container.light .textarea-field:focus {
  border-color: #ff6b35;
  box-shadow: 0 0 0 3px rgba(255,107,53,0.15);
}

.container.light .input-with-prefix {
  background: #f9f9fb;
  border-color: #d1d1d6;
}

.container.light .input-with-prefix span {
  color: #8e8e93;
}

.container.light .input-with-prefix input {
  color: #1c1c1e;
}

.container.light .resume-icon {
  opacity: 0.4;
}

.container.light .back-btn {
  background: #f0f0f5;
  border-color: #d1d1d6;
  color: #1c1c1e;
}

.container.light .back-btn:hover {
  background: #e5e5ea;
}

.container.light .btn.secondary {
  background: #e5e5ea;
  border-color: #d1d1d6;
  color: #4a4a50;
}

.container.light .btn.secondary:hover {
  background: #d1d1d6;
}

/* === АДАПТИВ === */
@media screen and (max-width: 360px) {
  .container {
    padding: 16px 12px 90px;
  }

  .resume-card {
    padding: 16px;
    max-width: 340px;
  }

  .title {
    font-size: 24px;
  }

  .action-buttons {
    flex-direction: column;
  }

  .btn {
    height: 50px;
    font-size: 17px;
  }
}
</style>