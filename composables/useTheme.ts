// composables/useTheme.js
import { ref, onMounted } from 'vue'

export function useTheme() {
  const isLightTheme = ref(false)

  onMounted(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light') {
      isLightTheme.value = true
    } else if (saved === 'dark') {
      isLightTheme.value = false
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      isLightTheme.value = !prefersDark
    }
  })

  const toggleTheme = () => {
    isLightTheme.value = !isLightTheme.value
    localStorage.setItem('theme', isLightTheme.value ? 'light' : 'dark')
  }

  return {
    isLightTheme,
    toggleTheme
  }
}