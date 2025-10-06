import { defineStore } from 'pinia'
import { authService } from '@/services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('auth_token'),
    isLoading: false,
    error: null,
  }),
  
  getters: {
    isAuthenticated: (state) => !!state.token && !!state.user,
  },
  
  actions: {
    async login(credentials) {
      this.isLoading = true
      this.error = null
      
      try {
        const response = await authService.login(credentials)
        
        this.user = response.user
        this.token = response.token
        
        // Store token in localStorage
        localStorage.setItem('auth_token', response.token)
        
        return response
      } catch (error) {
        this.error = error.message || 'Login failed'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    async logout() {
      this.isLoading = true
      
      try {
        await authService.logout()
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.user = null
        this.token = null
        localStorage.removeItem('auth_token')
        this.isLoading = false
      }
    },
    
    async forgotPassword(email) {
      this.isLoading = true
      this.error = null
      
      try {
        const response = await authService.forgotPassword(email)
        return response
      } catch (error) {
        this.error = error.message || 'Failed to send reset email'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    async resetPassword(token, password) {
      this.isLoading = true
      this.error = null
      
      try {
        const response = await authService.resetPassword(token, password)
        return response
      } catch (error) {
        this.error = error.message || 'Failed to reset password'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    async register(adminData) {
      this.isLoading = true
      this.error = null
      
      try {
        const response = await authService.register(adminData)
        return response
      } catch (error) {
        this.error = error.message || 'Registration failed'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    clearError() {
      this.error = null
    },
    
    // Initialize auth state from stored token
    async initializeAuth() {
      if (this.token && !this.user) {
        try {
          // You might want to verify the token with the backend
          // or decode it to get user info
          this.user = { email: 'admin@example.com' } // Placeholder
        } catch (error) {
          this.logout()
        }
      }
    }
  },
})
