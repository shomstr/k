<template>
  <div class="app-container" :class="{ light: isLight }">
    <NuxtPage />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const isLight = ref(false)

onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved === 'light') {
    isLight.value = true
  } else {
    isLight.value = false // по умолчанию тёмная
  }
})

watch(isLight, (newVal) => {
  localStorage.setItem('theme', newVal ? 'light' : 'dark')
})
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  font-family: sans-serif;
  background: #121214;
  overflow-x: hidden;
}

.app-container {
  width: 100%;
  min-height: 100vh;
  background: #121214;
  transition: background 0.4s ease;
}

.app-container.light {
  background: #F2F2F7;
}

.app-container.light body {
  background: #F2F2F7;
}

.page-container {
  width: 420px;
  margin: 0 auto;
  padding: 16px 0 90px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 46px;
}
</style>