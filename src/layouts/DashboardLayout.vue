<template>
  <div class="min-h-screen flex" :class="themeStore.isDark ? 'bg-dark-900' : 'bg-gray-50'">

    <!-- Overlay for mobile -->
    <div v-if="sidebarOpen && isMobile" @click="sidebarOpen = false"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden" />

    <!-- Sidebar -->
    <aside class="fixed top-0 left-0 h-full z-30 flex flex-col transition-all duration-300 ease-in-out" :class="[
      sidebarCollapsed && !isMobile ? 'w-20' : 'w-64',
      themeStore.isDark
        ? 'bg-dark-800 border-r border-primary-900/40'
        : 'bg-white border-r border-primary-100 shadow-xl shadow-primary-100/50',
      isMobile ? (sidebarOpen ? 'translate-x-0' : '-translate-x-full') : 'translate-x-0'
    ]">
      <!-- Logo -->
      <div class="flex items-center h-16 px-4 border-b">
        <transition name="fade-text">
          <Encodex v-show="!sidebarCollapsed || isMobile"
            class="text-xl md:text-2xl lg:text-3xl whitespace-nowrap overflow-hidden" />
        </transition>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p v-show="!sidebarCollapsed || isMobile"
          class="text-xs font-display font-semibold uppercase tracking-widest mb-3 px-3"
          :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-400'">
          Navegación
        </p>

        <RouterLink v-for="item in navItems" :key="item.name" :to="item.to" class="nav-item gruoup"
          :class="isActive(item.to) ? 'nav-item-active' : 'nav-item-inactive'"
          :title="sidebarCollapsed && !isMobile ? item.label : ''">
          <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
          <span v-show="!sidebarCollapsed || isMobile" class="font-display font-medium text-sm whitespace-nowrap">
            {{ item.label }}
          </span>

          <!-- Active indicator dot -->
          <span v-if="isActive(item.to)" class="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0"
            v-show="!sidebarCollapsed || isMobile" />
        </RouterLink>

        <!-- Separator -->
        <div class="border-t my-4 mx-2" :class="themeStore.isDark ? 'border-primary-900/40' : 'border-primary-100'" />

        <p v-show="!sidebarCollapsed || isMobile"
          class="text-xs font-display font-semibold uppercase tracking-widest mb-3 px-3"
          :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-400'">
          Sistema
        </p>

        <button @click="handleLogout" class="nav-item nav-item-inactive w-full text-left"
          :title="sidebarCollapsed && !isMobile ? 'Cerrar sesión' : ''">
          <LogOut class="w-5 h-5 flex-shrink-0" />
          <span v-show="!sidebarCollapsed || isMobile" class="font-display font-medium text-sm whitespace-nowrap">
            Cerrar sesión
          </span>
        </button>
      </nav>

      <!-- User profile -->
      <div class="p-3 border-t flex-shrink-0"
        :class="themeStore.isDark ? 'border-primary-900/40' : 'border-primary-100'">
        <div class="flex items-center gap-3 px-2 py-2 rounded-xl"
          :class="themeStore.isDark ? 'bg-dark-700/50' : 'bg-primary-50'">
          <!-- Avatar -->
          <div
            class="w-8 h-8 rounded-lg bg-primary-500/30 border border-primary-500/40 flex items-center justify-center flex-shrink-0">
            <span class="font-display font-bold text-xs text-primary-400">
              {{ authStore.userName.charAt(0).toUpperCase() }}
            </span>
          </div>
          <div v-show="!sidebarCollapsed || isMobile" class="min-w-0">
            <p class="font-display font-semibold text-xs truncate"
              :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
              {{ authStore.userName }}
            </p>
            <p class="text-xs truncate" :class="themeStore.isDark ? 'text-primary-400' : 'text-primary-500'">
              {{ authStore.userRole }}
            </p>
          </div>
        </div>
      </div>

      <!-- Collapse button (desktop only) -->
      <!-- <button v-if="!isMobile" @click="sidebarCollapsed = !sidebarCollapsed"
        class="absolute -right-3 top-20 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 z-10"
        :class="themeStore.isDark
          ? 'bg-dark-800 border-primary-800/50 text-gray-400 hover:text-primary-400 hover:border-primary-500/50'
          : 'bg-white border-primary-200 text-gray-400 hover:text-primary-500 shadow-sm'">
        <svg class="w-3 h-3 transition-transform duration-200" :class="sidebarCollapsed ? 'rotate-180' : ''" fill="none"
          stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button> -->
    </aside>

    <!-- Main content -->
    <div class="flex-1 flex flex-col min-h-screen transition-all duration-300"
      :class="isMobile ? 'ml-0' : (sidebarCollapsed ? 'ml-20' : 'ml-64')">
      <!-- Top bar -->
      <header
        class="h-16 flex items-center justify-between px-6 border-b flex-shrink-0 sticky top-0 z-10 backdrop-blur-md"
        :class="themeStore.isDark
          ? 'bg-dark-900/80 border-primary-900/40'
          : 'bg-white/80 border-primary-100'">

        <!-- Mobile menu toggle -->
        <button v-if="isMobile" @click="sidebarOpen = !sidebarOpen" class="p-2 rounded-lg transition-colors"
          :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500 '">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <!-- Page title -->
        <div class="flex items-center gap-2">
          <span class="font-display font-semibold text-sm"
            :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
            Panel
          </span>
          <span :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-300'">/</span>
          <span class="font-display font-semibold text-sm"
            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
            {{ currentPageTitle }}
          </span>
        </div>

        <!-- Right actions -->
        <div class="flex items-center gap-3">
          <!-- Notifications -->
          <button class="relative p-2 rounded-lg transition-colors"
            :class="themeStore.isDark ? 'text-gray-400 hover:text-white hover:bg-dark-700' : 'text-gray-500 hover:text-primary-700 hover:bg-primary-50'">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
          </button>

          <!-- Theme toggle -->
          <ThemeToggle />
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-6">
        <!-- Grid lines background -->
        <div class="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'
import ThemeToggle from '@/components/ThemeToggle.vue'
import Encodex from '../components/ui/encodex.vue'
import { Home, Folder, Users, Settings, BarChart2, LogOut } from 'lucide-vue-next'

// Icons as inline SVG components
const IconHome = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>`
}
const IconFolder = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
      d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
  </svg>`
}
const IconUsers = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>`
}
const IconSettings = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>`
}
const IconChart = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>`
}

const navItems = [
  { name: 'home', to: '/', label: 'Dashboard', icon: IconHome },
  /* { name: 'projects', to: '/proyectos', label: 'Proyectos', icon: IconFolder },
  { name: 'clients', to: '/clientes', label: 'Clientes', icon: IconUsers },
  { name: 'services', to: '/servicios', label: 'Servicios', icon: IconSettings },
  { name: 'reports', to: '/reportes', label: 'Reportes', icon: IconChart }, */
]

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()

const sidebarCollapsed = ref(false)
const sidebarOpen = ref(false)
const windowWidth = ref(window.innerWidth)
const isMobile = computed(() => windowWidth.value < 1024)

const currentPageTitle = computed(() => {
  const matched = navItems.find(item => item.to === route.path)
  return matched?.label || 'Panel'
})

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function handleResize() {
  windowWidth.value = window.innerWidth
  if (!isMobile.value) sidebarOpen.value = false
}

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}

onMounted(() => window.addEventListener('resize', handleResize))
onUnmounted(() => window.removeEventListener('resize', handleResize))
</script>

<style scoped>
.fade-text-enter-active,
.fade-text-leave-active {
  transition: opacity 0.2s ease;
}

.fade-text-enter-from,
.fade-text-leave-to {
  opacity: 0;
}
</style>
