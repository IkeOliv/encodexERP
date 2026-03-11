<template>
  <div class="space-y-8 animate-fade-up">

    <!-- Welcome header -->
    <div class="flex items-start justify-between">
      <div>
        <h1 class="font-display text-3xl font-bold mb-1" :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
          Bienvenido, {{ authStore.userName.split(' ')[0] }} 👋
        </h1>
        <p class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
          {{ formattedDate }} · Todo en orden en el panel
        </p>
      </div>

      <!-- Quick action -->
      <!-- <button class="btn-primary hidden sm:flex items-center gap-2 text-sm">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Nuevo proyecto
      </button> -->
    </div>

    <!-- Stats Grid -->
    <!-- <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div v-for="(stat, i) in stats" :key="stat.label" class="stat-card" :class="[
        themeStore.isDark
          ? 'bg-dark-700/60 border-primary-900/30 hover:border-primary-700/50'
          : 'bg-white border-primary-100 shadow-sm hover:shadow-md hover:border-primary-200',
        `animation-delay-${i}`
      ]" style="animation: fadeUp 0.6s ease-out forwards;" :style="{ animationDelay: `${i * 0.1}s`, opacity: 0 }"> -->
        <!-- Icon -->
        <!-- <div class="flex items-center justify-between mb-4">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="stat.iconBg">
            <span v-html="stat.iconSvg" class="w-5 h-5" :class="stat.iconColor" />
          </div>
          <span class="text-xs font-display font-semibold px-2 py-1 rounded-lg" :class="stat.trend > 0
            ? 'text-emerald-400 bg-emerald-400/10'
            : 'text-red-400 bg-red-400/10'">
            {{ stat.trend > 0 ? '+' : '' }}{{ stat.trend }}%
          </span>
        </div> -->

        <!-- Value -->
<!--         <div>
          <p class="font-display font-bold text-2xl mb-1"
            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
            {{ stat.value }}
          </p>
          <p class="text-sm" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-500'">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div> -->

    <!-- Middle grid: Activity + Quick stats -->
    <!-- <div class="grid grid-cols-1 lg:grid-cols-3 gap-6"> -->

      <!-- Recent activity -->
      <!-- <div class="lg:col-span-2 rounded-2xl border p-6" :class="themeStore.isDark
        ? 'bg-dark-700/40 border-primary-900/30'
        : 'bg-white border-primary-100 shadow-sm'">

        <div class="flex items-center justify-between mb-6">
          <h2 class="font-display font-semibold text-base"
            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
            Actividad reciente
          </h2>
          <button class="text-xs font-display text-primary-400 hover:text-primary-300 transition-colors">
            Ver todo →
          </button>
        </div>

        <div class="space-y-4">
          <div v-for="(activity, i) in recentActivity" :key="i"
            class="flex items-start gap-4 pb-4 last:pb-0 border-b last:border-b-0"
            :class="themeStore.isDark ? 'border-primary-900/20' : 'border-primary-50'"> -->
            <!-- Avatar/Icon -->
            <!-- <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
              :class="activity.iconBg">
              {{ activity.emoji }}
            </div>

            <div class="flex-1 min-w-0">
              <p class="font-display font-medium text-sm"
                :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
                {{ activity.title }}
              </p>
              <p class="text-xs mt-0.5 truncate" :class="themeStore.isDark ? 'text-gray-500' : 'text-gray-400'">
                {{ activity.description }}
              </p>
            </div>

            <span class="text-xs flex-shrink-0" :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-400'">
              {{ activity.time }}
            </span>
          </div>
        </div>
      </div> -->

      <!-- Sidebar stats -->
      <!-- <div class="space-y-4"> -->

        <!-- Tech stack card -->
        <!-- <div class="rounded-2xl border p-6" :class="themeStore.isDark
          ? 'bg-dark-700/40 border-primary-900/30'
          : 'bg-white border-primary-100 shadow-sm'">
          <h2 class="font-display font-semibold text-base mb-4"
            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
            Stack del mes
          </h2>
          <div class="space-y-3">
            <div v-for="tech in techStack" :key="tech.name">
              <div class="flex justify-between items-center mb-1">
                <span class="text-xs font-display font-medium"
                  :class="themeStore.isDark ? 'text-gray-300' : 'text-gray-700'">
                  {{ tech.name }}
                </span>
                <span class="text-xs" :class="themeStore.isDark ? 'text-primary-400' : 'text-primary-500'">
                  {{ tech.pct }}%
                </span>
              </div>
              <div class="h-1.5 rounded-full overflow-hidden"
                :class="themeStore.isDark ? 'bg-dark-600' : 'bg-primary-50'">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-1000"
                  :style="{ width: tech.pct + '%' }" />
              </div>
            </div>
          </div>
        </div> -->

        <!-- Status card -->
        <!-- <div class="rounded-2xl border p-6" :class="themeStore.isDark
          ? 'bg-dark-700/40 border-primary-900/30'
          : 'bg-white border-primary-100 shadow-sm'">
          <h2 class="font-display font-semibold text-base mb-4"
            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
            Estado del sistema
          </h2>
          <div class="space-y-3">
            <div v-for="status in systemStatus" :key="status.name" class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full" :class="status.ok ? 'bg-emerald-400' : 'bg-red-400'" />
                <span class="text-xs" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-600'">
                  {{ status.name }}
                </span>
              </div>
              <span class="text-xs font-display font-medium" :class="status.ok ? 'text-emerald-400' : 'text-red-400'">
                {{ status.ok ? 'Operativo' : 'Error' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div> -->

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'

const authStore = useAuthStore()
const themeStore = useThemeStore()

const formattedDate = computed(() => {
  return new Date().toLocaleDateString('es-MX', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })
})

const stats = [
  {
    label: 'Proyectos activos',
    value: '24',
    trend: 12,
    iconBg: 'bg-primary-500/15',
    iconColor: 'text-primary-400',
    iconSvg: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>`
  },
  {
    label: 'Clientes totales',
    value: '138',
    trend: 8,
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
    iconSvg: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
  },
  {
    label: 'Tickets abiertos',
    value: '7',
    trend: -3,
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
    iconSvg: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`
  },
  {
    label: 'Ingresos del mes',
    value: '$84k',
    trend: 21,
    iconBg: 'bg-violet-500/15',
    iconColor: 'text-violet-400',
    iconSvg: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  }
]

const recentActivity = [
  { emoji: '🚀', iconBg: 'bg-primary-500/15', title: 'Proyecto "Portal Corporativo" iniciado', description: 'Cliente: Grupo Nexus SA de CV', time: 'hace 2h' },
  { emoji: '✅', iconBg: 'bg-emerald-500/15', title: 'Deploy exitoso en producción', description: 'App móvil v2.3.1 — servidor AWS', time: 'hace 4h' },
  { emoji: '👤', iconBg: 'bg-violet-500/15', title: 'Nuevo cliente registrado', description: 'Tecnología Avanzada del Norte', time: 'hace 6h' },
  { emoji: '📋', iconBg: 'bg-amber-500/15', title: 'Propuesta enviada', description: 'Desarrollo ERP personalizado — $45,000 MXN', time: 'ayer' },
  { emoji: '🔧', iconBg: 'bg-blue-500/15', title: 'Ticket #147 resuelto', description: 'Error de autenticación en API REST', time: 'ayer' },
]

const techStack = [
  { name: 'Vue.js / Nuxt', pct: 72 },
  { name: 'Node.js / Express', pct: 58 },
  { name: 'Laravel / PHP', pct: 45 },
  { name: 'React Native', pct: 30 },
  { name: 'PostgreSQL', pct: 65 },
]

const systemStatus = [
  { name: 'API Principal', ok: true },
  { name: 'Base de datos', ok: true },
  { name: 'CDN / Storage', ok: true },
  { name: 'Correo SMTP', ok: false },
  { name: 'Servidor web', ok: true },
]
</script>
