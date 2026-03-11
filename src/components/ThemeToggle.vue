<template>
  <button
    @click="themeStore.toggle()"
    class="relative w-14 h-7 rounded-full border transition-all duration-300 flex items-center px-1"
    :class="themeStore.isDark
      ? 'bg-dark-700 border-primary-800/50 hover:border-primary-600/50'
      : 'bg-primary-100 border-primary-200 hover:border-primary-300'"
    :title="themeStore.isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
  >
    <!-- Track -->
    <div
      class="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 shadow-md"
      :class="themeStore.isDark
        ? 'translate-x-0 bg-dark-600 text-primary-400'
        : 'translate-x-7 bg-white text-amber-500'"
    >
      <!-- Moon icon (dark mode) -->
      <svg v-if="themeStore.isDark" class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
      </svg>
      <!-- Sun icon (light mode) -->
      <svg v-else class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/>
      </svg>
    </div>
  </button>
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore'
const themeStore = useThemeStore()
</script>
