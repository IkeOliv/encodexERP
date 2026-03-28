<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] space-y-6 animate-fade-up">
    <div class="w-20 h-20 rounded-2xl flex items-center justify-center"
      :class="themeStore.isDark ? 'bg-dark-700 border border-primary-900/30' : 'bg-primary-50 border border-primary-100'">
      <svg class="w-10 h-10" :class="themeStore.isDark ? 'text-primary-600' : 'text-primary-300'" fill="none"
        stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    </div>

    <div class="text-center">
      <h2 class="font-display font-bold text-2xl mb-2" :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
        En construcción
      </h2>
      <p class="text-sm max-w-sm" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-500'">
        Esta sección está siendo desarrollada. Estará disponible próximamente.
      </p>
    </div>

    <RouterLink :to="authStore.user?.typeUser == 1  ? '/admin/' : '/client/'" class="btn-ghost text-sm">
      ← Volver al dashboard
    </RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useThemeStore } from '@/stores/themeStore'
import { useAuthStore } from '../stores/authStore';
const themeStore = useThemeStore()
const authStore = useAuthStore()
</script>
