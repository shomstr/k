<template>
  <div class="container" :class="{ light: isLightTheme }">
    <AppHeader :is-light="isLightTheme" :toggle-theme="toggleTheme" />

    <div class="create-task-card">
      <div class="card-header">
        <button class="back-btn" @click="goBack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="title">Создать задачу</div>
      </div>

      <div class="form-note">
        Отобразится будет указанный в резюме tg username
      </div>

      <!-- Направление (chips / tags) -->
      <div class="form-group">
        <label>Направление</label>
        <div class="category-chips">
          <button
            v-for="cat in categories"
            :key="cat"
            class="chip"
            :class="{ active: form.category === cat }"
            @click="form.category = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="form-group">
        <label>Название</label>
        <input
          v-model="form.title"
          type="text"
          placeholder="До 50 символов"
          maxlength="50"
          class="input-field"
        />
        <div class="char-count">{{ form.title.length }} / 50</div>
      </div>

      <div class="form-group price-group">
        <label>Цена</label>
        <div class="price-input-wrapper">
          <input
            v-model.number="form.price"
            type="number"
            placeholder="0"
            min="0"
            class="input-field price-input"
          />
          <span class="currency">₽</span>
        </div>
      </div>

      <div class="form-group">
        <label>Дедлайн</label>
        <input
          v-model="form.deadline"
          type="date"
          class="input-field date-input"
        />
      </div>

      <div class="form-group">
        <label>Задача</label>
        <textarea
          v-model="form.description"
          placeholder="Введите текст..."
          rows="8"
          class="textarea-field"
        ></textarea>
      </div>

      <div class="action-buttons">
        <button class="btn secondary" @click="goBack">Обратно</button>
        <button class="btn primary" @click="createTask" :disabled="!isFormValid">
          Сохранить
        </button>
      </div>
    </div>

    <BottomNav :is-light="isLightTheme" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '~~/composables/useTheme'
import AppHeader from '~~/components/AppHeader.vue'
import BottomNav from '~~/components/BottomNav.vue'

const { isLightTheme, toggleTheme } = useTheme()

const categories = [
  'Frontend', 'TG bots', 'Design', 'Backend', 'ML', 'Other'
]

const form = ref({
  category: 'Frontend',
  title: '',
  price: null,
  deadline: '',
  description: ''
})
const isFormValid = true
//const isFormValid = computed(() => {
 // return form.value.title.trim().length >= 3 &&
   //      form.value.price != null && form.value.price > 0 &&
     //    form.value.description.trim().length >= 10
//})

const goBack = () => {
  navigateTo('/') // или router.back()
}

const createTask = () => {
  // здесь будет отправка на сервер / сохранение
  console.log('Создаём задачу:', form.value)
  // после успеха → navigateTo('/')
}
</script>
<style scoped>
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

.create-task-card {
  width: 100%;
  max-width: 420px;
  background: #1a1a1d;
  border: 1px solid #2a2a2f;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  padding: 20px;
  box-sizing: border-box;
  /* Гарантируем, что контент не выходит за границы */
  overflow: hidden;
}

/* ХЕДЕР КАРТОЧКИ */
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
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

/* ПОДСКАЗКА */
.form-note {
  color: #a0a0a8;
  font-size: 13px;
  margin-bottom: 24px;
  line-height: 1.4;
  text-align: left;
}

/* ГРУППЫ ПОЛЕЙ */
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

/* ПОЛЯ ВВОДА */
.input-field,
.textarea-field,
.date-input {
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
.textarea-field:focus,
.date-input:focus {
  outline: none;
  border-color: #ff6b35;
  box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.18);
}

.textarea-field {
  resize: vertical;
  min-height: 120px;
}

/* СЧЁТЧИК СИМВОЛОВ */
.char-count {
  text-align: right;
  color: #6e6e73;
  font-size: 12px;
  margin-top: 4px;
}

/* ЦЕНА */
.price-group .price-input-wrapper {
  position: relative;
  width: 100%;
}

.price-input {
  padding-right: 50px;
}

.currency {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #a0a0a8;
  font-size: 16px;
  pointer-events: none;
}

/* ЧИПСЫ */
.category-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
  justify-content: flex-start;
}

.chip {
  padding: 10px 16px;
  background: #2a2a2f;
  border: 1px solid #3a3a42;
  border-radius: 999px;
  color: #c0c0c8;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.chip:hover {
  background: #33333a;
  color: #ffffff;
}

.chip.active {
  background: linear-gradient(135deg, #ff6b35, #ff2d7e);
  color: white;
  border: none;
  box-shadow: 0 0 12px rgba(255, 45, 126, 0.4);
}

/* КНОПКИ */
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

.btn.primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* === СВЕТЛАЯ ТЕМА === */
.container.light .create-task-card {
  background: #ffffff;
  border: 1px solid #e5e5ea;
  box-shadow: 0 4px 16px rgba(0,0,0,0.07);
}

.container.light .title {
  color: #1c1c1e;
}

.container.light .form-note,
.container.light .form-group label,
.container.light .char-count,
.container.light .currency {
  color: #6e6e73;
}

.container.light .input-field,
.container.light .textarea-field,
.container.light .date-input {
  background: #f9f9fb;
  border-color: #d1d1d6;
  color: #1c1c1e;
}

.container.light .input-field:focus,
.container.light .textarea-field:focus {
  border-color: #ff6b35;
  box-shadow: 0 0 0 3px rgba(255,107,53,0.15);
}

.container.light .back-btn {
  background: #f0f0f5;
  border-color: #d1d1d6;
  color: #1c1c1e;
}

.container.light .back-btn:hover {
  background: #e5e5ea;
}

.container.light .chip {
  background: #f0f0f5;
  border-color: #d1d1d6;
  color: #4a4a50;
}

.container.light .chip:hover {
  background: #e5e5ea;
}

.container.light .chip.active {
  background: linear-gradient(135deg, #ff8a4a, #ff4a8a);
  color: white;
}

.container.light .btn.secondary {
  background: #e5e5ea;
  border-color: #d1d1d6;
  color: #4a4a50;
}

.container.light .btn.secondary:hover {
  background: #d1d1d6;
}

/* === АДАПТИВ ДЛЯ МОБИЛЬНЫХ === */
@media screen and (max-width: 360px) {
  .container {
    padding: 16px 12px 90px;
  }

  .create-task-card {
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

@media screen and (min-width: 361px) and (max-width: 480px) {
  .create-task-card {
    max-width: 380px;
  }
}

@media screen and (min-width: 481px) {
  .create-task-card {
    max-width: 420px;
  }
}
</style>