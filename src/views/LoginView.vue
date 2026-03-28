<template>
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden"
    :class="themeStore.isDark ? 'bg-mesh-dark' : 'bg-mesh-light'">
    <!-- Grid lines background -->
    <div class="absolute inset-0 grid-lines opacity-60 pointer-events-none" />

    <!-- Theme toggle top-right -->
    <div class="absolute top-6 right-6 z-10">
      <ThemeToggle />
    </div>

    <!-- Card -->
    <div class="relative z-10 w-full max-w-md mx-4 animate-fade-up"
      :class="themeStore.isDark ? 'glass-card p-8' : 'glass-card-light p-8'">
      <!-- Logo & Header -->
      <div class="text-center mb-10">
        <Encodex class="text-3xl md:text-4xl lg:text-5xl"/>

        <p class="font-display text-sm font-medium tracking-widest uppercase"
          :class="themeStore.isDark ? 'text-primary-400' : 'text-primary-500'">
          Panel Administrativo
        </p>
      </div>

      <!-- Form -->
      <div class="space-y-5">
        <!-- Email -->
        <div class="space-y-2">
          <label class="block text-sm font-display font-medium"
            :class="themeStore.isDark ? 'text-gray-300' : 'text-gray-700'">
            Correo electrónico
          </label>
          <div class="relative">
            <input v-model="form.email" type="email" placeholder="admin@encodex.com.mx" class="input-field"
              :class="{ 'border-red-500 focus:ring-red-500/20': errors.email }" @keyup.enter="handleLogin"
              @input="clearFieldError('email')" />
          </div>
          <p v-if="errors.email" class="text-red-400 text-xs mt-1 flex items-center gap-1">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clip-rule="evenodd" />
            </svg>
            {{ errors.email }}
          </p>
        </div>

        <!-- Password -->
        <div class="space-y-2">
          <label class="block text-sm font-display font-medium"
            :class="themeStore.isDark ? 'text-gray-300' : 'text-gray-700'">
            Contraseña
          </label>
          <div class="relative">
            <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••"
              class="input-field pr-12" :class="{ 'border-red-500 focus:ring-red-500/20': errors.password }"
              @keyup.enter="handleLogin" @input="clearFieldError('password')" />
            <button @click="showPassword = !showPassword" type="button"
              class="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
              :class="themeStore.isDark ? 'text-gray-500 hover:text-primary-400' : 'text-gray-400 hover:text-primary-500'">
              <svg v-if="!showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </button>
          </div>
          <p v-if="errors.password" class="text-red-400 text-xs mt-1 flex items-center gap-1">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clip-rule="evenodd" />
            </svg>
            {{ errors.password }}
          </p>
        </div>

        <!-- Remember me + forgot password -->
        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2 cursor-pointer">
            <div @click="form.remember = !form.remember"
              class="w-4 h-4 rounded border-2 flex items-center justify-center transition-all cursor-pointer" :class="form.remember
                ? 'bg-primary-500 border-primary-500'
                : themeStore.isDark ? 'border-gray-600' : 'border-gray-300'">
              <svg v-if="form.remember" class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clip-rule="evenodd" />
              </svg>
            </div>
            <span class="text-sm" :class="themeStore.isDark ? 'text-gray-400' : 'text-gray-600'">
              Recordarme
            </span>
          </label>
          <button type="button" class="text-sm text-primary-400 hover:text-primary-300 transition-colors font-medium">
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <!-- Global error -->
        <div v-if="authStore.error"
          class="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clip-rule="evenodd" />
          </svg>
          {{ authStore.error }}
        </div>

        <!-- Login Button -->
        <button @click="handleLogin" :disabled="authStore.isLoading"
          class="btn-primary w-full flex items-center justify-center gap-3 text-base"
          :class="{ 'opacity-70 cursor-not-allowed': authStore.isLoading }">
          <svg v-if="authStore.isLoading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          {{ authStore.isLoading ? 'Autenticando...' : 'Ingresar al panel' }}
        </button>
      </div>

      <!-- Footer -->
      <p class="text-center text-xs mt-8" :class="themeStore.isDark ? 'text-gray-600' : 'text-gray-400'">
        © {{ new Date().getFullYear() }} Encodex · Consultora TI ·
        <span class="text-primary-500">v1.0.0</span>
      </p>
    </div>
    
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useThemeStore } from '@/stores/themeStore'
import ThemeToggle from '@/components/ThemeToggle.vue'
import Encodex from '../components/ui/encodex.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const themeStore = useThemeStore()

const showPassword = ref(false)

const form = reactive({
  email: 'ike',
  password: '1234',
  remember: false,
  origin: "web",
})

const errors = reactive({
  email: '',
  password: ''
})

onMounted(() => {
  authStore.clearError()
})

function validate() {
  let valid = true
  errors.email = ''
  errors.password = ''

  if (!form.email) {
    errors.email = 'El correo es requerido'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Ingresa un correo válido'
    valid = false
  }

  if (!form.password) {
    errors.password = 'La contraseña es requerida'
    valid = false
  } else if (form.password.length < 6) {
    errors.password = 'Mínimo 6 caracteres'
    valid = false
  }

  return valid
}

function clearFieldError(field) {
  errors[field] = ''
  authStore.clearError()
}

async function handleLogin() {
  //if (!validate()) return

  const result = await authStore.login({
    email: form.email,
    password: form.password,
    remember: form.remember
  })

  if (result.success) {
    const redirect = authStore.user.typeUser == 1 ? '/admin' : '/client'
    router.push(redirect)
  }
}
</script>
