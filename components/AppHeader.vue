<!-- components/AppHeader.vue -->
<template>
  <div class="header" :class="{ light: isLight }">
    <div class="header-top">
      <div class="logo">Busy Work</div>
      <div class="moon-back" @click="toggleTheme">
        <svg
          v-if="isLight"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="theme-icon"
        >
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>

        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="41"
          viewBox="0 0 40 41"
          fill="none"
          class="theme-icon"
        >
          <g filter="url(#filter0_ii_49_29)">
            <path
              d="M2 30.2941C18.8395 33.5632 30.9756 13.6364 18.9412 2C29.5309 2.26564 38 10.3093 38 20.189C38 30.2365 29.781 38.3781 18.9412 38.3781C12.1035 38.3781 5.51398 35.2089 2 30.2941Z"
              stroke="#CACACF"
              stroke-width="4"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <filter
              id="filter0_ii_49_29"
              x="-2"
              y="-2"
              width="44"
              height="44.3782"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dx="2" dy="2"/>
              <feGaussianBlur stdDeviation="1.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.938568 0 0 0 0 0.938568 0 0 0 0 0.938568 0 0 0 1 0"
              />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow_49_29"/>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dx="-2" dy="-2"/>
              <feGaussianBlur stdDeviation="2"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.938568 0 0 0 0 0.938568 0 0 0 0 0.938568 0 0 0 1 0"
              />
              <feBlend mode="normal" in2="effect1_innerShadow_49_29" result="effect2_innerShadow_49_29"/>
            </filter>
          </defs>
        </svg>
      </div>
    </div>

    <div class="header-bottom">
      <div class="points">Очки: <strong>1 240</strong></div>
      <div class="balance">Баланс: <strong>52 ₽</strong></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isLight: {
    type: Boolean,
    default: false
  },
  toggleTheme: {
    type: Function,
    required: true
  }
})
</script>

<style scoped>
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

.header.light {
  background: #FFFFFF;
  border: 1px solid #E5E5EA;
  box-shadow: 0 4px 16px rgba(0,0,0,0.07);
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

.header.light .logo {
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
  width: 24px;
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

.header.light .header-bottom {
  background: #F9F9FB;
  border-top: 1px solid #E5E5EA;
}

.header-bottom strong {
  color: #FFD166;
}

.header.light .header-bottom strong {
  color: #E07A3E;
}
</style>