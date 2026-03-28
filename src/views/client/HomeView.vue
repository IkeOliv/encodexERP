<template>
    <div class="space-y-8 animate-fade-up">
        <!-- Welcome header -->
        <div class="flex items-start justify-between">
            <div>
                <h1 class="font-display text-3xl font-bold mb-1"
                    :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                    Bienvenido, {{ authStore.userName.split(' ')[0] }} 👋
                </h1>
                <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
                    al panel de cliente
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'

const authStore = useAuthStore()
const themeStore = useThemeStore()


</script>
