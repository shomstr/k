<!-- components/BottomNav.vue -->
<template>
  <div class="nav-panel" :class="{ light: isLight }">
    <!-- Профиль -->
    <NuxtLink
      to="/"
      class="nav-item"
      :class="{ active: isProfileActive }"
    >
      <div class="nav-icon-container">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          class="nav-icon"
        >
          <path
            d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
            fill="#CFCFCF"
          />
          <path
            d="M12 14C7.58172 14 4 17.5817 4 22H20C20 17.5817 16.4183 14 12 14Z"
            fill="#CFCFCF"
          />
        </svg>
      </div>
    </NuxtLink>

    <!-- Поиск -->
    <NuxtLink
      to="/search"
      class="nav-item"
      :class="{ active: isSearchActive }"
    >
      <div class="nav-icon-container">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          class="nav-icon"
        >
          <path
            d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
            fill="#373737"
          />
        </svg>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'   // или просто useRoute() в Nuxt 3

defineProps({
  isLight: {
    type: Boolean,
    default: false
  }
})

const route = useRoute()

const isProfileActive = computed(() => route.path === '/' || route.path === '/profile')
const isSearchActive  = computed(() => route.path === '/search')
</script>

<style scoped>
.nav-panel {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  max-width: 300px;
  height: 64px;
  background: #1A1A1D;
  border-radius: 32px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  box-sizing: border-box;
  z-index: 100;
  border: 1px solid #2A2A2F;
  backdrop-filter: blur(10px);
  overflow: hidden; /* ← Добавьте эту строку */
}

.nav-panel.light {
  background: rgba(255,255,255,0.82);
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(229,229,234,0.8);
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
}

/* Общий стиль для пунктов меню */
.nav-item {
  width: 50%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
}

/* Активное состояние — оранжевый фон + оранжевые иконки/текст */
.nav-item.active {
  background: rgba(255, 107, 53, 0.18);   /* лёгкий оранжевый фон */
}

.nav-item.active .nav-text {
  color: #FF6B35 !important;
}

.nav-item.active .nav-icon path {
  fill: #FF6B35 !important;
  
}

/* Светлая тема — активный пункт */
.nav-panel.light .nav-item.active {
  background: rgba(241, 76, 16, 0.12);
}

.nav-icon-container {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.nav-icon {
  width: 30px;
  height: 30px;
}

.nav-text {
  font-size: 11px;
  font-weight: 600;
  color: #A0A0A8;
}

/* Светлая тема — обычное состояние */
.nav-panel.light .nav-text {
  color: #6E6E73;
}

.nav-panel.light .nav-item:not(.active) .nav-icon path {
  fill: #6E6E73 !important;
}

/* Медиа-запросы */
@media screen and (max-width: 360px) {
  .nav-panel {
    width: 95%;
    height: 60px;
    bottom: 15px;
  }
}

@media screen and (min-width: 769px) {
  .nav-panel {
    width: 240px;
  }
  .nav-icon-container {
    width: 48px;
    height: 48px;
  }
}
</style>