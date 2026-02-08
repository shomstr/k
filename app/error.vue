<template>
  <div class="error-page" :class="{ light: isLightTheme }">
    <!-- Фон с туманом -->
    <div class="fog-background"></div>
    
    <div class="content">
      <div class="error-code">{{ errorCode || '404' }}</div>

      <!-- Анимированный котик ОКАК -->
      <div class="cat-scene" :class="{ visible: showCat }">
        <!-- Сам кот (в капюшоне) -->
        <div class="cat-body">
          <!-- Капюшон / голова -->
          <div class="hood"></div>
          <!-- Ушки -->
          <div class="ears">
            <div class="ear left"></div>
            <div class="ear right"></div>
          </div>
          <!-- Мордочка -->
          <div class="face">
            <div class="eyes">
              <div class="eye left"></div>
              <div class="eye right"></div>
            </div>
            <div class="nose"></div>
            <div class="whiskers">
              <div class="whisker"></div>
              <div class="whisker"></div>
              <div class="whisker"></div>
              <div class="whisker right"></div>
              <div class="whisker right"></div>
              <div class="whisker right"></div>
            </div>
          </div>
          <!-- Лапки с табличкой -->
          <div class="paws">
            <div class="paw left"></div>
            <div class="paw right"></div>
          </div>
        </div>

        <!-- Табличка, появляется сверху -->
        <div class="sign" :class="{ visible: showSign }">
          Ой<br />что-то<br />сломалось 😿
        </div>
      </div>

      <button class="home-btn" @click="goHome">
        На главную
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTheme } from '~~/composables/useTheme'
import BottomNav from '~~/components/BottomNav.vue'

definePageMeta({ layout: false })

const { isLightTheme } = useTheme()

const props = defineProps({
  errorCode: { type: [String, Number], default: '404' },
  message: { type: String, default: '' },
  showNav: { type: Boolean, default: true }
})

const showCat = ref(false)
const showSign = ref(false)

onMounted(() => {
  // 1. Через 300 мс начинаем выезд кота
  setTimeout(() => {
    showCat.value = true
  }, 300)

  // 2. Табличка появляется через ~1.2 секунды после кота
  setTimeout(() => {
    showSign.value = true
  }, 1400)
})

const goHome = () => {
  navigateTo('/')
}
</script>

<style scoped>
.error-page {
  min-height: 100vh;
  background: #0f0f12;
  color: #e2e2e5;
  font-family: 'Inter', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: -10px 16px;
  position: relative;
  overflow: hidden;
}

.error-page.light {
  background: #f0f0f5;
  color: #1c1c1e;
}

.fog-background {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 30%, rgba(255, 45, 126, 0.05), transparent 70%),
              linear-gradient(to bottom, #0a0a0d, #121214);
  z-index: 1;
  pointer-events: none;
}

.error-page.light .fog-background {
  background: radial-gradient(circle at 50% 30%, rgba(255, 107, 53, 0.05), transparent 70%),
              linear-gradient(to bottom, #f9f9fb, #f2f2f7);
}

.content {
  text-align: center;
  max-width: 420px;
  z-index: 10;
  position: relative;
}

.error-code {
  font-family: 'Rajdhani', sans-serif;
  font-size: 120px;
  font-weight: 800;
  margin-bottom: 90px;
  background: linear-gradient(135deg, #ff6b35, #ff2d7e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

.title {
  font-family: 'Rajdhani', sans-serif;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 40px;
}

/* === КОТ С АНИМАЦИЕЙ === */
.cat-scene {
  position: relative;
  height: 300px;
  margin: 30px 0 50px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.cat-body {
  position: relative;
  width: 180px;
  height: 220px;
  transform: translateY(100%) scale(0.8); /* старт — снизу, чуть меньше */
  opacity: 0;
  transition: all 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.4);
}

.cat-scene.visible .cat-body {
  transform: translateY(0) scale(1);
  opacity: 1;
}

/* Лёгкое потряхивание в конце выезда */
@keyframes shake-end {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  20% { transform: translateY(-8px) rotate(-3deg); }
  40% { transform: translateY(4px) rotate(2deg); }
  60% { transform: translateY(-4px) rotate(-1deg); }
  80% { transform: translateY(2px) rotate(1deg); }
}

.cat-scene.visible .cat-body {
  animation: shake-end 0.6s ease-in-out 1.1s forwards;
}

/* Капюшон / тело */
.hood {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 160px;
  height: 160px;
  background: #2d2d35;
  border-radius: 50% 50% 40% 40% / 60% 60% 40% 40%;
  border: 6px solid #ff2d7e;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.error-page.light .hood {
  background: #e0e0e8;
  border-color: #ff6b35;
}

/* Ушки */
.ears .ear {
  position: absolute;
  top: -30px;
  width: 0;
  height: 0;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
  border-bottom: 50px solid #ff2d7e;
}

.ears .left  { left: 30px; transform: rotate(-15deg); }
.ears .right { right: 30px; transform: rotate(15deg); }

.error-page.light .ears .ear { border-bottom-color: #ff6b35; }

/* Мордочка */
.face {
  position: absolute;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 90px;
  background: #fff;
  border-radius: 50%;
  border: 5px solid #2d2d35;
  box-shadow: inset 0 8px 20px rgba(0,0,0,0.1);
}

.error-page.light .face {
  background: #ffe;
  border-color: #333;
}

/* Глаза */
.eyes {
  position: absolute;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 20px;
}

.eye {
  width: 20px;
  height: 26px;
  background: #000;
  border-radius: 50%;
  position: relative;
}

.eye::after {
  content: '';
  position: absolute;
  top: 8px;
  left: 6px;
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
}

/* Носик */
.nose {
  position: absolute;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);
  width: 14px;
  height: 10px;
  background: #ff2d7e;
  border-radius: 50% 50% 40% 40%;
}

/* Усы */
.whiskers {
  position: absolute;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
}

.whisker {
  position: absolute;
  height: 2px;
  background: #333;
  width: 40px;
}

.whisker:nth-child(1) { top: -4px; left: -50px; transform: rotate(-10deg); }
.whisker:nth-child(2) { top: 0;    left: -50px; }
.whisker:nth-child(3) { top: 4px;  left: -50px; transform: rotate(10deg); }
.whisker.right:nth-child(4) { top: -4px; right: -50px; transform: rotate(10deg); }
.whisker.right:nth-child(5) { top: 0;    right: -50px; }
.whisker.right:nth-child(6) { top: 4px;  right: -50px; transform: rotate(-10deg); }

/* Лапки */
.paws {
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 40px;
}

.paw {
  width: 50px;
  height: 60px;
  background: #fff;
  border: 5px solid #2d2d35;
  border-radius: 40% 40% 20% 20%;
  box-shadow: 0 6px 12px rgba(0,0,0,0.3);
}

.error-page.light .paw {
  background: #ffe;
  border-color: #333;
}

/* Табличка */
.sign {
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%) scale(0.6);
  opacity: 0;
  width: 160px;
  padding: 12px 16px;
  background: #fff;
  border: 6px solid #ff2d7e;
  border-radius: 20px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #000;
  text-align: center;
  line-height: 1.2;
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.4) 0.3s;
}

.sign.visible {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}

.error-page.light .sign {
  background: #000;
  color: #fff;
  border-color: #ff6b35;
}

.home-btn {
  padding: 16px 40px;
  background: linear-gradient(135deg, #ff6b35, #ff2d7e);
  border: none;
  border-radius: 20px;
  color: white;
  font-family: 'Rajdhani', sans-serif;
  font-size: 22px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(255, 45, 126, 0.35);
}

.home-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(255, 45, 126, 0.5);
}

/* Адаптив */
@media (max-width: 420px) {
  .error-code { font-size: 90px; }
  .title { font-size: 30px; }
  .cat-body { width: 140px; height: 180px; }
  .sign { width: 140px; font-size: 20px; top: -100px; }
}
</style>