<template>
  <RouterView />
</template>

<script setup>
import { RouterView } from 'vue-router'
import { useThemeStore } from '@/stores/themeStore'

// Initialize theme on app mount
const themeStore = useThemeStore()
</script>
