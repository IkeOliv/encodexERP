<template>

  <Notivue v-slot="item">
    <Notification :item="item" :theme="notivueTheme">
        <NotificationProgress :item="item" />
    </Notification>
  </Notivue>

  <RouterView />
</template>

<script setup>
import { darkTheme, lightTheme, Notification, NotificationProgress, Notivue } from 'notivue';
import { computed } from 'vue';
import { RouterView } from 'vue-router'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore();

const notivueTheme = computed(() =>
  themeStore.isDark ? darkTheme : lightTheme
)
</script>
