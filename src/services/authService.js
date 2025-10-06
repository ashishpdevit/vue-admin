import { httpRequest } from './httpClient'

export const authService = {
  async login(credentials) {
    const { email, password, deviceToken, preferences } = credentials
    
    const response = await httpRequest('/api/admin/auth/login', {
      method: 'POST',
      body: {
        email,
        password,
        deviceToken,
        preferences
      }
    })
    
    return response
  },

  async logout() {
    await httpRequest('/api/admin/auth/logout', {
      method: 'POST'
    })
  },

  async refreshToken() {
    // If you have a refresh token endpoint
    const response = await httpRequest('/api/admin/auth/refresh', {
      method: 'POST'
    })
    
    return response
  },

  async forgotPassword(email) {
    const response = await httpRequest('/api/admin/auth/forgot-password', {
      method: 'POST',
      body: { email }
    })
    
    return response
  },

  async resetPassword(token, password) {
    const response = await httpRequest('/api/admin/auth/reset-password', {
      method: 'POST',
      body: { token, password }
    })
    
    return response
  },

  async register(adminData) {
    const response = await httpRequest('/api/admin/auth/register', {
      method: 'POST',
      body: adminData
    })
    
    return response
  }
}
