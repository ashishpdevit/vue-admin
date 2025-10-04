import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: { id: 1, name: 'Admin User', email: 'admin@example.com' },
    token: 'demo-token',
  }),
  actions: {
    login(payload) {
      // Example only
      this.user = { id: 1, name: 'Admin User', email: payload?.email || 'admin@example.com' }
      this.token = 'demo-token'
    },
    logout() {
      this.user = null
      this.token = null
    },
  },
})
