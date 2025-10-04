import { defineStore } from 'pinia'
import { fetchAppSettings, updateAppSettings } from '@/services/settingsService'
import { mockAppSettings } from '@/mocks/settings'

const shouldUseMockData = import.meta.env.DEV && import.meta.env.VITE_USE_MOCKS !== 'false'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    form: {
      siteName: '',
      supportEmail: '',
      timezone: 'UTC',
      releaseChannel: 'stable',
      notifyAdmins: true,
      notifyCustomers: true,
      maintenanceMode: false,
    },
    loading: false,
    saving: false,
    error: null,
    lastSavedAt: null,
  }),
  actions: {
    async load() {
      this.loading = true
      this.error = null
      try {
        const payload = await fetchAppSettings()
        Object.assign(this.form, payload ?? {})
      } catch (error) {
        if (shouldUseMockData) {
          Object.assign(this.form, mockAppSettings)
          this.error = null
        } else {
          this.error = error
        }
      } finally {
        this.loading = false
      }
    },
    async save() {
      this.saving = true
      this.error = null
      try {
        await updateAppSettings(this.form)
        this.lastSavedAt = Date.now()
      } catch (error) {
        if (shouldUseMockData) {
          this.lastSavedAt = Date.now()
          this.error = null
        } else {
          this.error = error
        }
      } finally {
        this.saving = false
      }
    },
    updateField(key, value) {
      this.form[key] = value
    },
    toggleField(key) {
      this.form[key] = !this.form[key]
    },
  },
})
