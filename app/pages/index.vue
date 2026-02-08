<template>
  <div class="container" :class="{ light: isLightTheme }">
    <AppHeader :is-light="isLightTheme" :toggle-theme="toggleTheme" />

    <!-- ЛИДЕРБОРД -->
    <NuxtLink to="/top" class="lider-board">
      <div class="text-group">
        <div class="top">Топ лидеров</div>
        <div class="you">Вы: 99</div>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" width="158" height="138" viewBox="0 0 158 138" fill="none" class="ticon">
        <g filter="url(#filter0_dd_49_33)">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M88.3896 15.0019C98.5306 14.956 108.658 15.7357 118.668 17.331C132.065 23.9939 142.615 35.5227 148.01 49.6035C146.429 48.9123 144.286 48.2 141.038 47.1269L140.943 47.0996C140.459 57.3236 139.284 68.6242 136.369 79.1845L143.64 75.2099C146.295 73.7504 147.961 72.8352 149.162 72.0146C150.268 71.2548 150.63 70.804 150.828 70.4677C151.033 70.1314 151.251 69.6064 151.388 68.288C151.498 67.1815 151.527 65.8166 151.535 63.8847C151.815 66.2328 151.96 68.6225 151.96 71.0459C151.96 75.0794 151.56 79.0197 150.801 82.83C150.162 83.185 149.497 83.5504 148.808 83.9267L130.784 93.7949C127.098 100.931 122.046 107.295 115.083 111.895C109.028 115.898 101.756 118.406 93.1475 119.079C93.3791 119.674 93.5021 120.305 93.5098 120.942V130.98C93.0099 130.993 92.5086 131 92.0059 131H83.2695V120.942C83.2772 120.305 83.3992 119.674 83.6309 119.079C75.0222 118.413 67.7517 115.898 61.6963 111.889C54.7397 107.295 49.6807 100.932 45.9941 93.7949L27.9707 83.9267C25.568 82.6152 23.4517 81.4519 21.7793 80.3086C19.9633 79.0709 18.3382 77.6308 17.1162 75.5927C15.9079 73.5614 15.4235 71.4559 15.2051 69.2968C15.0003 67.2991 15 64.9109 15 62.207V61.2324C15 57.9432 15.0004 55.0707 15.2734 52.6963C15.5738 50.1335 16.2356 47.6581 17.9014 45.3779C19.5671 43.0976 21.7453 41.699 24.1211 40.6093C26.3125 39.6004 29.0911 38.6852 32.252 37.6494L35.6104 36.5459C35.822 32.342 36.7578 28.569 39.625 25.0781C44.1103 19.6431 49.845 18.6943 56.7402 17.5576L57.6543 17.4033C65.594 16.0849 75.91 15.0019 88.3896 15.0019ZM88.3896 25.0908C78.6667 25.0472 68.9567 25.8039 59.3613 27.3515C51.1216 28.7236 49.394 29.2344 47.5781 31.4404C45.7827 33.6063 45.6187 35.665 45.9873 44.7724C46.6017 59.974 48.6296 76.3661 54.9307 88.83C58.0369 94.9847 62.1056 100.017 67.4033 103.515C72.6669 106.992 79.4533 109.171 88.3896 109.171C97.3257 109.171 104.118 106.992 109.382 103.515C114.673 100.017 118.741 94.9848 121.854 88.8369C128.149 76.3661 130.183 59.9674 130.798 44.7793C131.167 35.665 130.996 33.6063 129.207 31.4404C127.384 29.2345 125.656 28.7236 117.417 27.3515C110.01 26.1206 100.268 25.0908 88.3896 25.0908ZM35.7402 47.1406C32.2586 48.2908 30.0467 49.0169 28.4355 49.7568C26.9541 50.4362 26.4762 50.9074 26.21 51.2773C25.9369 51.6405 25.6364 52.2391 25.4453 53.8398C25.2473 55.5752 25.2402 57.8688 25.2402 61.4941V61.9853C25.1992 64.0896 25.2495 66.1948 25.3906 68.2949C25.5272 69.6132 25.7454 70.1383 25.9502 70.4746C26.1482 70.8109 26.5105 71.2615 27.6162 72.0214C28.8177 72.842 30.4834 73.7564 33.1387 75.2158L40.417 79.1914C37.4951 68.6309 36.3275 57.3305 35.8359 47.1064L35.7402 47.1406Z" fill="url(#paint0_radial_49_33)"/>
        </g>
        <defs>
          <filter id="filter0_dd_49_33" x="0" y="0" width="157.96" height="138" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dx="-5" dy="-5"/>
            <feGaussianBlur stdDeviation="5"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0.875 0 0 0 0 0.875 0 0 0 0 0.875 0 0 0 1 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_49_33"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dx="2" dy="3"/>
            <feGaussianBlur stdDeviation="2"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
            <feBlend mode="normal" in2="effect1_dropShadow_49_33" result="effect2_dropShadow_49_33"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_49_33" result="shape"/>
          </filter>
          <radialGradient id="paint0_radial_49_33" cx="0" cy="0" r="1" gradientTransform="matrix(-0.500278 115.304 -132.579 -0.54865 89.7681 18.42)" gradientUnits="userSpaceOnUse">
            <stop offset="0.205797" stop-color="#FF865E"/>
            <stop offset="0.900353" stop-color="#CACACF"/>
          </radialGradient>
        </defs>
      </svg>
    </NuxtLink>

    <!-- ВАШИ ЗАДАЧИ -->
    <div class="tasks">
      <div class="tasks-header">
        <div class="text-task">Ваши задачи</div>
        <div class="roundd">
          <div class="rtext">2</div>
        </div>
      </div>
      <!-- Здесь можно добавить список задач в будущем -->
    </div>
    <!-- ДВЕ КНОПКИ НА ОДНОЙ ЛИНИИ -->
    <div class="buttons-row">
      <!-- РЕЗЮМЕ -->
      <NuxtLink to="/resume" class="summary-card">
        <div class="summary-content">
          <svg xmlns="http://www.w3.org/2000/svg" width="126" height="146" viewBox="0 0 126 146" fill="none" class="nicon">
            <g filter="url(#filter0_di_49_61)">
              <path d="M109.053 45.7998V64.7002H96.4209V52.0996H64.8428V20.5996H20.6318V121.4H58.5264V134H20.6318C17.1582 134 14.1854 132.767 11.7139 130.302C9.24247 127.836 8.0043 124.869 8 121.4V20.5996C8.00009 17.1348 9.23817 14.1694 11.7139 11.7041C14.1896 9.23877 17.1624 8.00421 20.6318 8H71.1582L109.053 45.7998ZM112.685 77.2998C112.872 77.2998 113.058 77.3069 113.243 77.3174V111.393L90.5791 134H71.1582V114.628L106.053 79.9775C107 79.0325 108.053 78.3497 109.211 77.9297C110.369 77.5097 111.527 77.2998 112.685 77.2998ZM80.6318 118.565V124.55H86.6318L105.737 105.335L99.8945 99.5078L80.6318 118.565Z" fill="url(#paint0_linear_49_61)"/>
            </g>
            <defs>
              <filter id="filter0_di_49_61" x="0" y="0" width="125.243" height="146" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dx="2" dy="2"/>
                <feGaussianBlur stdDeviation="5"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_49_61"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_49_61" result="shape"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dx="2" dy="2"/>
                <feGaussianBlur stdDeviation="5"/>
                <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0.938568 0 0 0 0 0.938568 0 0 0 0 0.938568 0 0 0 0.5 0"/>
                <feBlend mode="normal" in2="shape" result="effect2_innerShadow_49_61"/>
              </filter>
              <linearGradient id="paint0_linear_49_61" x1="54.8075" y1="18.7999" x2="54.8075" y2="140" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FF865E"/>
                <stop offset="0.893134" stop-color="#CACACF"/>
              </linearGradient>
            </defs>
          </svg>
          <div class="summary-text">Резюме</div>
        </div>
      </NuxtLink>
      
      <!-- СОЗДАТЬ ЗАДАЧУ -->
      <NuxtLink to="/create-task" class="create-task-card">
        <div class="create-task-content">
          <svg xmlns="http://www.w3.org/2000/svg" width="143" height="165" viewBox="0 0 143 165" fill="none" class="cicon">
            <g filter="url(#filter0_di_49_67)">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M11.5596 129.429C12.5684 129.424 13.4115 129.767 14.0889 130.457C14.7662 131.148 15.1055 131.995 15.1055 133V146.464C15.1055 147.745 15.5155 148.797 16.335 149.621C17.1544 150.445 18.2035 150.857 19.4824 150.857H32.8682C33.877 150.857 34.7201 151.2 35.3975 151.886C35.6035 152.094 35.7781 152.319 35.9219 152.558H9.72852C8.58129 150.757 8.00338 148.726 8 146.464V133C8 131.986 8.34134 131.138 9.02344 130.457C9.70547 129.776 10.5508 129.434 11.5596 129.429ZM110.209 29.4287C113.477 29.4287 116.208 30.5308 118.401 32.7354C120.595 34.9401 121.689 37.686 121.685 40.9717V125.036C121.684 128.322 120.59 131.067 118.401 133.271C116.213 135.476 113.48 136.576 110.202 136.571H40.7979C37.5247 136.571 34.7939 135.471 32.6055 133.271C30.4171 131.072 29.3202 128.324 29.3154 125.028V40.9717C29.3154 37.6812 30.4123 34.9354 32.6055 32.7354C34.7986 30.5355 37.5295 29.4335 40.7979 29.4287H110.209ZM40.7979 36.5713C39.7037 36.5713 38.6994 37.0291 37.7852 37.9434C36.8711 38.8576 36.4162 39.8671 36.4209 40.9717V125.028C36.4209 126.128 36.8757 127.139 37.7852 128.058C38.6946 128.977 39.6969 129.433 40.791 129.429H110.209C111.298 129.429 112.301 128.972 113.215 128.058C114.129 127.143 114.584 126.133 114.579 125.028V40.9717C114.579 39.8718 114.124 38.8623 113.215 37.9434C112.305 37.0243 111.301 36.5666 110.202 36.5713H40.7979ZM89.7109 100.857C90.7102 100.858 91.5535 101.198 92.2402 101.879C92.9269 102.56 93.2674 103.408 93.2627 104.422C93.2579 105.436 92.9175 106.286 92.2402 106.972C91.563 107.657 90.7197 108 89.7109 108H61.2891C60.2898 108 59.4465 107.659 58.7598 106.979C58.073 106.298 57.7326 105.45 57.7373 104.436C57.7421 103.421 58.0825 102.571 58.7598 101.886C59.437 101.2 60.2803 100.858 61.2891 100.857H89.7109ZM89.7109 79.4287C90.7102 79.4288 91.5535 79.7693 92.2402 80.4502C92.9269 81.1311 93.2674 81.979 93.2627 82.9932C93.2579 84.0073 92.9175 84.8573 92.2402 85.543C91.563 86.2286 90.7197 86.5712 89.7109 86.5713H61.2891C60.2898 86.5712 59.4465 86.2307 58.7598 85.5498C58.0731 84.8689 57.7326 84.021 57.7373 83.0069C57.7421 81.9927 58.0825 81.1427 58.7598 80.457C59.437 79.7714 60.2803 79.4288 61.2891 79.4287H89.7109ZM89.7109 58C90.7102 58.0001 91.5535 58.3406 92.2402 59.0215C92.927 59.7024 93.2674 60.5503 93.2627 61.5645C93.2579 62.5786 92.9175 63.4286 92.2402 64.1143C91.563 64.7999 90.7197 65.1425 89.7109 65.1426H61.2891C60.2898 65.1425 59.4465 64.802 58.7598 64.1211C58.0731 63.4402 57.7326 62.5923 57.7373 61.5781C57.7421 60.5641 58.0825 59.7139 58.7598 59.0283C59.437 58.3427 60.2803 58.0001 61.2891 58H89.7109ZM32.8682 8.00001C33.8769 8.00001 34.7202 8.34286 35.3975 9.02833C36.0747 9.71394 36.4161 10.5641 36.4209 11.5781C36.4256 12.5924 36.0843 13.4402 35.3975 14.1211C34.7106 14.802 33.8676 15.1426 32.8682 15.1426H19.4824C18.2035 15.1426 17.1544 15.5552 16.335 16.3789C15.5155 17.2027 15.1055 18.2573 15.1055 19.543V33C15.1055 34.0143 14.7641 34.862 14.082 35.543C13.4 36.2238 12.5546 36.5665 11.5459 36.5713C10.537 36.5761 9.69299 36.2335 9.01562 35.543C8.33837 34.8525 8 34.0047 8 33V19.543C8 16.3668 9.125 13.6477 11.375 11.3858C13.6249 9.12395 16.3248 7.99535 19.4746 8.00001H32.8682ZM131 15.1426H118.132C117.123 15.1426 116.28 14.7999 115.603 14.1143C114.925 13.4286 114.584 12.5787 114.579 11.5645C114.574 10.5502 114.916 9.70245 115.603 9.0215C116.289 8.34068 117.132 8.00001 118.132 8.00001H131V15.1426Z" fill="url(#paint0_linear_49_67)"/>
            </g>
            <defs>
              <filter id="filter0_di_49_67" x="0" y="0" width="143" height="164.558" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dx="2" dy="2"/>
                <feGaussianBlur stdDeviation="5"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_49_67"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_49_67" result="shape"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dx="2" dy="2"/>
                <feGaussianBlur stdDeviation="2.5"/>
                <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"/>
                <feBlend mode="normal" in2="shape" result="effect2_innerShadow_49_67"/>
              </filter>
              <linearGradient id="paint0_linear_49_67" x1="69.5" y1="8" x2="69.5" y2="152.558" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FF865E"/>
                <stop offset="1" stop-color="#CACACF"/>
              </linearGradient>
            </defs>
          </svg>
          <div class="create-task-text">Создать<br>задачу</div>
        </div>
      </NuxtLink>
    </div>

    <!-- НАВИГАЦИОННАЯ ПАНЕЛЬ -->
    <BottomNav :is-light="isLightTheme" />
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useTheme } from '../../composables/useTheme'
import AppHeader from '../../components/AppHeader.vue';
import BottomNav from '../../components/BottomNav.vue';

const { isLightTheme, toggleTheme } = useTheme()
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

/* --- HEADER --- */
.header {
  width: 100%;
  max-width: 420px;
  height: 112px;
  border-radius: 20px;
  background: #1A1A1D;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #2A2A2F;
}

.header-top {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
  box-sizing: border-box;
}

.logo {
  color: #FFFFFF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.5px;
  text-transform: uppercase;
}

.container.light .logo {
  color: #1C1C1E;
}
.moon-back {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF6B35, #FF2D7E);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 12px rgba(255, 45, 126, 0.4);
  cursor: pointer;
  transition: transform 0.3s ease;
}

.moon-back:hover {
  transform: scale(1.1);
}

.theme-icon {
  width: 24px; /* уменьшил размер, чтобы поместилось в круг */
  height: 24px;
}

.header-bottom {
  height: 40px;
  background: rgba(30, 30, 35, 0.6);
  display: flex;
  justify-content: space-around;
  align-items: center;
  font-size: 14px;
  font-weight: 600;
  backdrop-filter: blur(8px);
  border-top: 1px solid #2A2A2F;
}

.header-bottom strong {
  color: #FFD166;
}

/* --- LEADERBOARD --- */
.lider-board {
  width: 100%;
  max-width: 420px;
  height: 123px;
  border-radius: 20px;
  background: #1A1A1D;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-sizing: border-box;
  border: 1px solid #2A2A2F;
  position: relative;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  text-decoration: none;
}

.lider-board::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, #FF2D7E, transparent);
}

.text-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lider-board .top {
  color: #FFFFFF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 26px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.3px;
}

.lider-board .you {
  color: #A0A0A8;
  font-size: 19px;
  font-weight: 500;
}

.lider-board .ticon {
  width: 90px;
  height: 80px;
  opacity: 0.7;
}

/* --- ВАШИ ЗАДАЧИ --- */
.tasks {
  width: 100%;
  max-width: 420px;
  min-height: 160px;
  border-radius: 20px;
  background: #1A1A1D;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  box-sizing: border-box;
  padding: 18px 20px;
  border: 1px solid #2A2A2F;
}

.tasks-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.text-task {
  color: #FFFFFF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 26px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.3px;
}

.roundd {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF6B35, #FF2D7E);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  font-weight: 600;
  box-shadow: 0 0 8px rgba(255, 45, 126, 0.5);
}

/* --- ДВЕ КНОПКИ НА ОДНОЙ ЛИНИИ --- */
.buttons-row {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 420px;
  gap: 20px;
}

.summary-card,
.create-task-card {
  width: 100%;
  max-width: 195px;
  height: 160px;
  border-radius: 20px;
  background: #1A1A1D;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  border: 1px solid #2A2A2F;
  cursor: pointer;
  transition: all 0.3s ease;
}

.summary-card:hover,
.create-task-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 24px rgba(255, 45, 126, 0.25);
  border-color: #FF2D7E;
}

.summary-content,
.create-task-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px;
  box-sizing: border-box;
}

.nicon,
.cicon {
  position: absolute;
  top: 12px;
  right: 12px;
  opacity: 0.2;
}

.nicon {
  width: 70px;
  height: 85px;
}

.cicon {
  width: 80px;
  height: 95px;
}

.summary-text,
.create-task-text {
  color: #FFFFFF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 22px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.2px;
}

/* --- НАВИГАЦИОННАЯ ПАНЕЛЬ --- */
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
}

.nav-left {
  width: 50%;
  height: 100%;
  background: rgba(255, 45, 126, 0.15);
  border-radius: 32px 0 0 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.nav-right {
  width: 50%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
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

.nav-left .nav-text {
  color: #FF6B35;
}

.nav-left .nav-icon path {
  fill: #FF6B35 !important;
}

.nav-right .nav-icon path {
  fill: #A0A0A8 !important;
}

/* МЕДИА-ЗАПРОСЫ */

@media screen and (max-width: 360px) {
  .container {
    padding: 16px 12px 90px;
    gap: 20px;
  }

  .header, .lider-board, .tasks {
    max-width: 340px;
  }

  .buttons-row {
    flex-direction: column;
    align-items: center;
  }

  .summary-card, .create-task-card {
    max-width: 100%;
    height: 140px;
  }

  .nav-panel {
    width: 95%;
    height: 60px;
    bottom: 15px;
  }
}

@media screen and (min-width: 361px) and (max-width: 480px) {
  .buttons-row {
    flex-direction: row;
  }
}

@media screen and (min-width: 481px) and (max-width: 768px) {
  .container {
    max-width: 600px;
    margin: 0 auto;
    padding: 24px 20px 110px;
  }

  .header, .lider-board, .tasks, .buttons-row {
    max-width: 500px;
  }
}

@media screen and (min-width: 769px) {
  .container {
    max-width: 420px;
    margin: 0 auto;
    padding: 24px 0 100px;
  }

  .nicon { width: 85px; height: 100px; }
  .cicon { width: 95px; height: 110px; }

  .nav-panel { width: 240px; }
  .nav-icon-container { width: 48px; height: 48px; }
}

/* Светлая тема */
.container.light {
  background: #F2F2F7;
  color: #1C1C1E;
}

.container.light .header,
.container.light .lider-board,
.container.light .tasks,
.container.light .summary-card,
.container.light .create-task-card {
  background: #FFFFFF;
  border: 1px solid #E5E5EA;
  box-shadow: 0 4px 16px rgba(0,0,0,0.07);
}

.container.light .header-bottom {
  background: #F9F9FB;
  border-top: 1px solid #E5E5EA;
}

.container.light .header-bottom strong {
  color: #E07A3E;
}

.container.light .text-group .top,
.container.light .text-task,
.container.light .summary-text,
.container.light .create-task-text {
  color: #1C1C1E;
}

.container.light .text-group .you {
  color: #6E6E73;
}

.container.light .roundd {
  background: linear-gradient(135deg, #FF8A4A, #FF4A8A);
  box-shadow: 0 0 12px rgba(255,74,138,0.3);
}

.container.light .nav-panel {
  background: rgba(255,255,255,0.82);
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(229,229,234,0.8);
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
}

.container.light .nav-left {
  background: rgba(255,107,53,0.12);
}

.container.light .nav-left .nav-text {
  color: #FF6B35;
}

.container.light .nav-left .nav-icon path {
  fill: #FF6B35 !important;
}

.container.light .nav-right .nav-icon path {
  fill: #6E6E73 !important;
}

.container.light .nav-text {
  color: #6E6E73;
}

.container.light .summary-card:hover,
.container.light .create-task-card:hover {
  box-shadow: 0 12px 32px rgba(0,0,0,0.12);
  border-color: #FF2D7E;
}

.container.light .nicon,
.container.light .cicon {
  opacity: 0.35;
}

.container.light .moon-back .theme-icon {
  color: #FFD166; /* цвет солнца в светлой теме */
}
/* Убираем подсветку при нажатии на ссылки (особенно на iOS/Android) */
.lider-board {
  -webkit-tap-highlight-color: transparent;
  outline: none;
}
</style>