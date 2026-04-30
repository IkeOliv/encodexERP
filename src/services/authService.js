import api from './api'

export const authService = {

  /**
   * Login con email y password
   * @param {{ email: string, password: string }} credentials
   */
  login(credentials) {
    return api.post('/auth/login', credentials)
  },

  /**
   * Logout del usuario actual
   */
  logout() {
    return api.post('/logout')
  },

  /**
   * Obtener perfil del usuario autenticado
   */
  getProfile() {
    return api.get('/me')
  },

  /**
   * Refrescar token JWT
   */
  refreshToken() {
    return api.post('/refresh')
  },

  /**
   * Solicitar recuperación de contraseña
   * @param {{ email: string }} data
   */
  forgotPassword(data) {
    return api.post('/forgot-password', data)
  },

  /**
   * Resetear contraseña con token
   * @param {{ token: string, password: string }} data
   */
  resetPassword(data) {
    return api.post('/reset-password', data)
  }
}
