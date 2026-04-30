<template>
  <div class="min-h-screen flex" :class="themeStore.isDark ? 'bg-dark-900' : 'bg-gray-50'">


    <!-- Overlay for mobile -->
    <div v-if="sidebarOpen && isMobile" @click="sidebarOpen = false"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden" />

    <!-- Sidebar -->
    <aside class="fixed top-0 left-0 h-full z-30 flex flex-col transition-all duration-300 ease-in-out" :class="[
      sidebarCollapsed && !isMobile ? 'w-20' : 'w-56',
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
        <transition name="fade-text">
          <p class="font-display font-bold text-base md:text-lg lg:text-xl whitespace-nowrap overflow-hidden"
            v-show="sidebarCollapsed">
            <span class="text-orange-400">&lt;</span>
            <span class="text-sky-500">E</span>
            <span class="text-red-400">/&gt;</span>
          </p>
        </transition>

      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        <p v-show="!sidebarCollapsed || isMobile"
          class="text-xs font-display font-semibold uppercase tracking-widest mb-3 px-3"
          :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-400'">
          Navegación
        </p>

        <template v-for="item in menuAdmin" :key="item.name">
          <!-- Ítem con hijos → accordion -->
          <template v-if="item.children">
            <button @click="toggleMenu(item.name)" class="nav-item w-full"
              :class="isParentActive(item) ? 'nav-item-active' : 'nav-item-inactive'">
              <Icon :name="item.icon" />
              <span v-show="!sidebarCollapsed || isMobile" class="font-display font-medium text-sm whitespace-nowrap">
                {{ item.label }}
              </span>
              <Icon name="SeparatorHorizontal" v-show="!sidebarCollapsed || isMobile" class="ml-auto w-5 h-5 transition-transform"
                :class="openMenus.includes(item.name) ? 'rotate-90' : ''"/>
            </button>

            <!-- Hijos -->
            <div v-show="openMenus.includes(item.name) && (!sidebarCollapsed || isMobile)" class="pl-2">
              <RouterLink v-for="child in item.children" :key="child.to" :to="child.to" class="nav-item nav-item-child"
                :class="isActive(child.to) ? 'nav-item-active' : 'nav-item-inactive'">
                <span class="w-1 h-1 rounded-full bg-current opacity-40 flex-shrink-0 ml-1" />
                <span class="text-xs">{{ child.label }}</span>
              </RouterLink>
            </div>
          </template>

          <!-- Ítem sin hijos → RouterLink normal -->
          <RouterLink v-else :to="item.to" class="nav-item"
            :class="isActive(item.to) ? 'nav-item-active' : 'nav-item-inactive'">
            <Icon :name="item.icon" />
            <span v-show="!sidebarCollapsed || isMobile" class="font-display font-medium text-sm whitespace-nowrap">
              {{ item.label }}
            </span>
            <span v-if="isActive(item.to)" class="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0"
              v-show="!sidebarCollapsed || isMobile" />
          </RouterLink>
        </template>

        <button @click="handleLogout" class="nav-item nav-item-inactive w-full text-left btn-ghost"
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
        <div class="flex items-center justify-center gap-3 px-2 py-2 rounded-xl"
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
      <button v-if="!isMobile" @click="sidebarCollapsed = !sidebarCollapsed"
        class="absolute -right-3 top-20 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 z-10"
        :class="themeStore.isDark
          ? 'bg-dark-800 border-primary-800/50 text-gray-400 hover:text-primary-400 hover:border-primary-500/50'
          : 'bg-white border-primary-200 text-gray-400 hover:text-primary-500 shadow-sm'">
        <Icon name="ChevronRight" class="w-3 h-3 transition-transform duration-200"
          :class="sidebarCollapsed ? 'rotate-180' : ''" />
      </button>
    </aside>

    <!-- Main content -->
    <div class="flex-1 flex flex-col min-h-screen transition-all duration-300"
      :class="isMobile ? 'ml-0' : (sidebarCollapsed ? 'ml-20' : 'ml-56')">
      <!-- Top bar -->
      <header
        class="h-16 flex items-center justify-between px-6 border-b flex-shrink-0 sticky top-0 z-10 backdrop-blur-md"
        :class="themeStore.isDark
          ? 'bg-dark-900/80 border-primary-900/40'
          : 'bg-white/80 border-primary-100'">

        <!-- Mobile menu toggle -->
        <button v-if="isMobile" @click="sidebarOpen = !sidebarOpen" class="p-2 rounded-lg transition-colors"
          :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500 '">
          <Icon name="Menu" class="w-5 h-5" />
        </button>

        <!-- Page title -->
        <div class="flex items-center gap-2">
          <span class="font-display font-semibold text-sm flex "
            :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
            <Icon name="House" class="h-4 w-4 mr-1.5" />
            Panel
          </span>
          <template v-if="route.meta.father">
            <span :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-300'">/</span>
            <span @click.stop="router.push({name: route.meta.father.to})" class="font-display font-semibold text-sm flex cursor-pointer" 
            :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-500'">
              <Icon :name="route.meta.father.icon" class="h-4 w-4 mr-1.5" />
              {{ route.meta.father.name }}
            </span>
          </template>
          <span :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-300'">/</span>
          <span class="font-display font-semibold text-sm flex"
            :class="themeStore.isDark ? 'text-white' : 'text-primary-900'">
            <Icon :name="route.meta.icon" class="h-4 w-4 mr-1.5" />
            {{ route.meta.title }}
          </span>
        </div>

        <!-- Right actions -->
        <div class="flex items-center gap-3">
          <!-- Notifications -->
          <button class="relative p-2 rounded-lg transition-colors"
            :class="themeStore.isDark ? 'text-gray-400 hover:text-white hover:bg-dark-700' : 'text-gray-500 hover:text-primary-700 hover:bg-primary-50'">
            <Icon name="Bell" class="w-5 h-5" />
            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
          </button>

          <!-- Theme toggle -->
          <ThemeToggle />
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 px-3 py-1">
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
import { LogOut } from 'lucide-vue-next'
import Icon from '../components/Icon.vue'
import { menuAdmin } from '../router/menu'



const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()

const sidebarCollapsed = ref(false)
const sidebarOpen = ref(false)
const windowWidth = ref(window.innerWidth)
const isMobile = computed(() => windowWidth.value < 1024)

const openMenus = ref([])

function toggleMenu(name) {
  const idx = openMenus.value.indexOf(name)
  idx === -1 ? openMenus.value.push(name) : openMenus.value.splice(idx, 1)
}

function isActive(path) {
  if (path === '/admin/') return route.path === '/admin/'
  return route.path.startsWith(path)
}
function isParentActive(item) {
  return item.children?.some(child => isActive(child.to))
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
