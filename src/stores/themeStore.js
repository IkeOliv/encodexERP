import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(localStorage.getItem('encodex_theme') !== 'light')

  function applyTheme(dark) {
    if (dark) {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
    }
  }

  // Apply on init
  applyTheme(isDark.value)

  function toggle() {
    isDark.value = !isDark.value
    localStorage.setItem('encodex_theme', isDark.value ? 'dark' : 'light')
    applyTheme(isDark.value)
  }

  function setDark() {
    isDark.value = true
    localStorage.setItem('encodex_theme', 'dark')
    applyTheme(true)
  }

  function setLight() {
    isDark.value = false
    localStorage.setItem('encodex_theme', 'light')
    applyTheme(false)
  }

  return { isDark, toggle, setDark, setLight }
})
