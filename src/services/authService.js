import api from './api'

export const authService = {



  /**
   * Login con email y password
   * @param {{ email: string, password: string }} credentials
   */
  login(credentials) {
    return api.post('/Login', credentials)
  },

  /**
   * Logout del usuario actual
   */
  logout() {
    return api.post('/api/logout')
  },

  /**
   * Obtener perfil del usuario autenticado
   */
  getProfile() {
    return api.get('/api/me')
  },

  /**
   * Refrescar token JWT
   */
  refreshToken() {
    return api.post('/api/refresh')
  },

  /**
   * Solicitar recuperación de contraseña
   * @param {{ email: string }} data
   */
  forgotPassword(data) {
    return api.post('/api/forgot-password', data)
  },

  /**
   * Resetear contraseña con token
   * @param {{ token: string, password: string }} data
   */
  resetPassword(data) {
    return api.post('/api/reset-password', data)
  }
}
