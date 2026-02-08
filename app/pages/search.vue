<template>
    <div class="container" :class="{ light: isLightTheme }">
    <!-- ДОБАВЬТЕ ЭТО -->
    <AppHeader :is-light="isLightTheme" :toggle-theme="toggleTheme" />

    <!-- Сетка карточек направлений -->
    <div class="directions-grid">
      <div class="direction-card" v-for="direction in directions" :key="direction.id" @click="selectDirection(direction)">
        <div class="card-content">
          <div class="card-icon" v-html="direction.icon"></div>
          <div class="card-title">{{ direction.title }}</div>
          <div class="card-subtitle">{{ direction.subtitle }}</div>
        </div>
        <div class="card-decoration">
          <div class="decoration-circle"></div>
        </div>
      </div>
    </div>

    <BottomNav :is-light="isLightTheme" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppHeader from '../../components/AppHeader.vue';
import BottomNav from '../../components/BottomNav.vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const isLightTheme = ref(false);

// Данные направлений с встроенными SVG иконками
const directions = ref([
  {
    id: 1,
    title: 'Frontend',
    subtitle: 'Интерфейсы и UX',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#grad1)"/>
        <rect x="10" y="10" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.1"/>
        <path d="M14 18H30M14 22H26M14 26H22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <defs>
          <linearGradient id="grad1" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FF6B35"/>
            <stop offset="1" stop-color="#FF2D7E"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    route: '/search/frontend'
  },
  {
    id: 2,
    title: 'Backend',
    subtitle: 'Серверная часть',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#grad2)"/>
        <circle cx="22" cy="22" r="12" fill="currentColor" fill-opacity="0.1"/>
        <path d="M22 14V30M14 22H30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22" cy="22" r="2" fill="currentColor"/>
        <defs>
          <linearGradient id="grad2" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stop-color="#4ECDC4"/>
            <stop offset="1" stop-color="#45B7D1"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    route: '/search/backend'
  },
  {
    id: 3,
    title: 'ML',
    subtitle: 'Машинное обучение',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#grad3)"/>
        <path d="M14 30L18 20L22 26L26 18L30 30" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="22" cy="14" r="2" fill="currentColor"/>
        <defs>
          <linearGradient id="grad3" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FFD166"/>
            <stop offset="1" stop-color="#FF9A6B"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    route: '/search/ml'
  },
  {
    id: 4,
    title: 'Design',
    subtitle: 'UI/UX дизайн',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#grad4)"/>
        <path d="M14 18L22 14L30 18V26L22 30L14 26V18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22" cy="22" r="4" stroke="currentColor" stroke-width="2"/>
        <defs>
          <linearGradient id="grad4" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stop-color="#9562E8"/>
            <stop offset="1" stop-color="#6C8CD5"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    route: '/search/design'
  },
  {
    id: 5,
    title: 'TG Bots',
    subtitle: 'Телеграм боты',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#grad5)"/>
        <path d="M30 22C30 26.4183 26.4183 30 22 30C17.5817 30 14 26.4183 14 22C14 17.5817 17.5817 14 22 14C26.4183 14 30 17.5817 30 22Z" stroke="currentColor" stroke-width="2"/>
        <circle cx="18" cy="22" r="1.5" fill="currentColor"/>
        <circle cx="22" cy="22" r="1.5" fill="currentColor"/>
        <circle cx="26" cy="22" r="1.5" fill="currentColor"/>
        <path d="M20 18L24 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <defs>
          <linearGradient id="grad5" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stop-color="#96CEB4"/>
            <stop offset="1" stop-color="#4ECDC4"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    route: '/search/tg-bots'
  },
  {
    id: 6,
    title: 'Other',
    subtitle: 'Другие проекты',
    icon: `
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#grad6)"/>
        <circle cx="22" cy="22" r="10" stroke="currentColor" stroke-width="2"/>
        <path d="M22 14V30M14 22H30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22" cy="22" r="2" fill="currentColor"/>
        <defs>
          <linearGradient id="grad6" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FFEAA7"/>
            <stop offset="1" stop-color="#FF9A6B"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    route: '/search/other'
  }
]);

onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved === 'light') isLightTheme.value = true
  else if (saved === 'dark') isLightTheme.value = false
  else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    isLightTheme.value = !prefersDark
  }
})

const toggleTheme = () => {
  isLightTheme.value = !isLightTheme.value
  localStorage.setItem('theme', isLightTheme.value ? 'light' : 'dark')
}

const selectDirection = (direction) => {
  router.push(direction.route);
}
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  padding: 20px 16px;
  padding-bottom: 100px;
  box-sizing: border-box;
  background: #121214;
  color: #e2e2e5;
  font-family: 'Inter', sans-serif;
}

.container.light {
  background: #f2f2f7;
  color: #1c1c1e;
}

/* ─── Сетка направлений ─── */
.directions-grid {
  width: 100%;
  max-width: 440px;
  display: grid;
  align-items: center;
  grid-template-columns: repeat(2, 195px);
  gap: 30px;
  justify-content: center;
}

.direction-card {
  width: 195px;
  height: 168px;
  border-radius: 20px;
  background: #1A1A1D;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  border: 1px solid #2A2A2F;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 20px;
  box-sizing: border-box;
}

.container.light .direction-card {
  background: #FFFFFF;
  border: 1px solid #E5E5EA;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.07);
}

.direction-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(255, 45, 126, 0.25);
  border-color: #FF2D7E;
}

.container.light .direction-card:hover {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  border-color: #FF2D7E;
}

.card-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
  z-index: 2;
}

.card-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.card-icon svg {
  width: 100%;
  height: 100%;
  opacity: 0.9;
}

.card-title {
  font-family: 'Rajdhani', sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: -0.3px;
}

.container.light .card-title {
  color: #1C1C1E;
}

.card-subtitle {
  font-size: 14px;
  color: #A0A0A8;
  opacity: 0.8;
}

.container.light .card-subtitle {
  color: #6E6E73;
}

.card-decoration {
  position: absolute;
  bottom: -20px;
  right: -20px;
  width: 80px;
  height: 80px;
  z-index: 1;
}

.decoration-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 45, 126, 0.1), rgba(255, 107, 53, 0.1));
  filter: blur(4px);
}

/* Медиа-запросы для мобильной версии */
@media screen and (max-width: 480px) {
  .container {
    padding: 16px 12px 90px;
  }

  .directions-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    max-width: 100%;
    margin-top: 32px;
    padding: 0 10px;
  }

  .direction-card {
    width: 100%;
    height: 150px;
    padding: 16px;
  }

  .card-title {
    font-size: 20px;
  }

  .card-subtitle {
    font-size: 13px;
  }

  .card-icon {
    width: 40px;
    height: 40px;
  }
}

@media screen and (min-width: 481px) and (max-width: 768px) {
  .directions-grid {
    max-width: 500px;
    grid-template-columns: repeat(2, 240px);
    gap: 20px;
  }

  .direction-card {
    width: 240px;
    height: 180px;
  }
}

@media screen and (min-width: 769px) {
  .container {
    max-width: 440px;
    margin: 0 auto;
    padding: 24px 0 100px;
  }

  .directions-grid {
    margin-top: 32px;
  }
}
</style>