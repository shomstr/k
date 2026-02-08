<template>
  <div class="container" :class="{ light: isLightTheme }">
    <AppHeader :is-light="isLightTheme" :toggle-theme="toggleTheme" />

    <div class="leaderboard-card">
      <div class="card-header">
        <button class="back-btn" @click="goBack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="title">Топ лидеров</div>
      </div>

      <div class="leader-list">
        <div
          v-for="(user, index) in topUsers"
          :key="user.id"
          class="leader-item"
          :class="{ 'you': user.isYou, 'top3': index < 3 }"
        >
          <div class="rank">
            <span v-if="index === 0" class="medal gold">🥇</span>
            <span v-else-if="index === 1" class="medal silver">🥈</span>
            <span v-else-if="index === 2" class="medal bronze">🥉</span>
            <span v-else class="number">{{ index + 1 }}</span>
          </div>

          

          <div class="info">
            <div class="name">{{ user.name }}</div>
            <div class="points">{{ user.points }} ₽</div>
          </div>

          <div v-if="user.isYou" class="you-badge">Вы</div>
        </div>
      </div>

      <!-- Если вы не в топ-10 -->
      <div v-if="!isInTop" class="you-outside">
        <div class="you-rank">Ваше место: <strong>{{ yourRank }}</strong></div>
        <div class="you-points">Баланс: <strong>{{ yourPoints }} ₽</strong></div>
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

// Пример данных — замените на API или store
const yourId = 'user_123'
const yourRank = 99
const yourPoints = 1240

// Мок-данные топа
const topUsers = ref([
  { id: 'user_1', name: 'Александр', points: 5420, avatar: null, isYou: false },
  { id: 'user_2', name: 'Мария', points: 4870, avatar: null, isYou: false },
  { id: 'user_3', name: 'Дмитрий', points: 4100, avatar: null, isYou: false },
  { id: 'user_4', name: 'Екатерина', points: 3650, avatar: null, isYou: false },
  { id: 'user_5', name: 'Иван', points: 3210, avatar: null, isYou: false },
  { id: 'user_6', name: 'София', points: 2980, avatar: null, isYou: false },
  { id: 'user_7', name: 'Артём', points: 2750, avatar: null, isYou: false },
  { id: 'user_8', name: 'Полина', points: 2410, avatar: null, isYou: false },
  { id: 'user_9', name: 'Максим', points: 2100, avatar: null, isYou: false },
  { id: yourId, name: 'Шамиль', points: yourPoints, avatar: null, isYou: true }
])

const isInTop = topUsers.value.some(u => u.isYou)

const goBack = () => {
  // Например, через Nuxt: navigateTo('/')
  history.back()
}
</script>

<style scoped>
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

.leaderboard-card {
  width: 100%;
  max-width: 420px;
  background: #1a1a1d;
  border: 1px solid #2a2a2f;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  padding: 20px;
  box-sizing: border-box;
  overflow: hidden;
}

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

.leader-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.leader-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  background: #222226;
  border-radius: 16px;
  border: 1px solid #2a2a2f;
  position: relative;
  transition: all 0.2s;
}

.leader-item.you {
  border-color: #ff6b35;
  background: rgba(255, 107, 53, 0.08);
}

.rank {
  width: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 600;
  font-size: 18px;
  color: #a0a0a8;
  margin-right: 12px;
}

.rank .medal {
  font-size: 20px;
}

.rank .number {
  opacity: 0.8;
}

.avatar img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #333;
  object-fit: cover;
  border: 2px solid transparent;
}

.leader-item.top3 .avatar img {
  border-color: #ffd700;
}

.leader-item:nth-child(2) .avatar img {
  border-color: #c0c0c0;
}

.leader-item:nth-child(3) .avatar img {
  border-color: #cd7f32;
}

.info {
  flex: 1;
  margin-left: 12px;
}

.name {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.points {
  font-size: 14px;
  color: #a0a0a8;
}

.you-badge {
  background: linear-gradient(135deg, #ff6b35, #ff2d7e);
  color: white;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  letter-spacing: 0.5px;
}

/* ВНЕ ТОПА */
.you-outside {
  margin-top: 24px;
  padding: 16px;
  background: #222226;
  border-radius: 16px;
  border: 1px dashed #ff6b35;
  text-align: center;
  font-size: 15px;
  color: #a0a0a8;
}

.you-outside strong {
  color: #ff6b35;
  font-weight: 600;
}

/* === СВЕТЛАЯ ТЕМА === */
.container.light {
  background: #F2F2F7;
  color: #1C1C1E;
}

.container.light .leaderboard-card {
  background: #FFFFFF;
  border: 1px solid #E5E5EA;
  box-shadow: 0 4px 16px rgba(0,0,0,0.07);
}

.container.light .title {
  color: #1C1C1E;
}

.container.light .back-btn {
  background: #f0f0f5;
  border-color: #d1d1d6;
  color: #1c1c1e;
}

.container.light .back-btn:hover {
  background: #e5e5ea;
}

.container.light .leader-item {
  background: #f9f9fb;
  border-color: #e5e5ea;
  color: #1c1c1e;
}

.container.light .leader-item.you {
  border-color: #ff6b35;
  background: rgba(255, 107, 53, 0.06);
}

.container.light .name {
  color: #1c1c1e;
}

.container.light .points,
.container.light .rank .number {
  color: #6e6e73;
}

.container.light .you-outside {
  background: #f9f9fb;
  border-color: #ff6b35;
  color: #6e6e73;
}

.container.light .you-outside strong {
  color: #ff6b35;
}

/* === АДАПТИВ === */
@media screen and (max-width: 360px) {
  .container {
    padding: 16px 12px 90px;
  }

  .leaderboard-card {
    padding: 16px;
    max-width: 340px;
  }

  .title {
    font-size: 24px;
  }

  .leader-item {
    padding: 12px;
  }

  .avatar img {
    width: 40px;
    height: 40px;
  }

  .name {
    font-size: 15px;
  }

  .points {
    font-size: 13px;
  }
}
</style>