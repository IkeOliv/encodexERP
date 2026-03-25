import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(localStorage.getItem('encodex_token') || null)
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const userName = computed(() => user.value?.name || 'Usuario')
  const userRole = computed(() => user.value?.role || 'admin')

  // Actions
  async function login(credentials) {
    isLoading.value = true
    error.value = null

    try {
      // TODO: Connect to real API via authService
      const response = await authService.login(credentials)
      //console.log(response)

      token.value = response.data.access_token
      //user.value = response.data.user

      // Mock login (remove when API is ready)
      //await new Promise(resolve => setTimeout(resolve, 1200))

      if (credentials.email && credentials.password) {
        const mockUser = {
          id: 1,
          name: 'Admin Encodex',
          email: credentials.email,
          role: 'superadmin',
          avatar: null
        }
        //const mockToken = 'mock_jwt_token_' + Date.now()

        //token.value = mockToken
        user.value = mockUser
        localStorage.setItem('encodex_token', token.value)
        localStorage.setItem('encodex_user', JSON.stringify(mockUser))

        return { success: true }
      } else {
        throw new Error('Credenciales inválidas')
      } 
    } catch (err) {
      error.value = err.message || 'Error al iniciar sesión'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      // TODO: Call logout API
      // await authService.logout()
    } catch (err) {
      console.warn('Logout API error:', err)
    } finally {
      token.value = null
      user.value = null
      localStorage.removeItem('encodex_token')
      localStorage.removeItem('encodex_user')
    }
  }

  async function fetchProfile() {
    if (!token.value) return

    try {
      // TODO: Fetch user profile from API
      // const response = await authService.getProfile()
      // user.value = response.data

      // Mock: restore from localStorage
      const stored = localStorage.getItem('encodex_user')
      if (stored) {
        user.value = JSON.parse(stored)
      }
    } catch (err) {
      console.error('Error fetching profile:', err)
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    user,
    token,
    isLoading,
    error,
    // Getters
    isAuthenticated,
    userName,
    userRole,
    // Actions
    login,
    logout,
    fetchProfile,
    clearError
  }
})
