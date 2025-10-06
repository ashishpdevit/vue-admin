<template>
  <GuestLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="text-left">
        <p class="text-xs uppercase tracking-wider text-neutral-400 font-semibold">WELCOME</p>
        <h2 class="text-2xl font-bold text-neutral-800 font-heading mt-1">Forgot Password?</h2>
      </div>

      <!-- Success message -->
      <div v-if="isEmailSent" class="bg-success-light border border-success/20 rounded-xl p-4">
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-success-dark flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <p class="text-sm text-success-dark font-medium">
            Reset instructions sent to {{ form.email }}
          </p>
        </div>
      </div>

      <!-- Error message -->
      <div v-if="authStore.error" class="bg-danger-light border border-danger/20 rounded-xl p-4">
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-danger-dark flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-danger-dark font-medium">{{ authStore.error }}</p>
        </div>
      </div>

      <!-- Forgot password form -->
      <form v-if="!isEmailSent" @submit.prevent="handleForgotPassword" class="space-y-4">
        <!-- Email field -->
        <div>
          <label for="email" class="form-label block mb-2">EMAIL ADDRESS</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="input-field"
            :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.email }"
            placeholder="admin@example.com"
            :disabled="authStore.isLoading"
          />
          <p v-if="errors.email" class="text-xs text-danger mt-1">{{ errors.email }}</p>
        </div>

        <!-- Submit button -->
        <Button
          type="submit"
          :disabled="authStore.isLoading"
          class="w-full"
        >
          <svg v-if="authStore.isLoading" class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span v-else>Send Reset Instructions</span>
        </Button>
      </form>

      <!-- Back to login -->
      <div class="text-center pt-4 border-t border-neutral-100">
        <p class="text-sm text-neutral-500">
          Remember your password?
          <router-link
            to="/login"
            class="text-primary hover:text-primary-dark font-medium transition-colors"
          >
            Sign in
          </router-link>
        </p>
      </div>

      <!-- Resend email option -->
      <div v-if="isEmailSent" class="text-center">
        <p class="text-sm text-neutral-500 mb-3">
          Didn't receive the email? Check your spam folder or
        </p>
        <button
          @click="resendEmail"
          :disabled="authStore.isLoading"
          class="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
        >
          Send again
        </button>
      </div>
    </div>
  </GuestLayout>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import GuestLayout from '@/layouts/GuestLayout.vue'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: ''
})

const errors = reactive({
  email: ''
})

const isEmailSent = ref(false)

const validateForm = () => {
  errors.email = ''
  
  if (!form.email) {
    errors.email = 'Email is required'
    return false
  }
  
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    return false
  }
  
  return true
}

const handleForgotPassword = async () => {
  if (!validateForm()) return
  
  try {
    await authStore.forgotPassword(form.email)
    isEmailSent.value = true
  } catch (error) {
    // Error is handled by the store
    console.error('Forgot password error:', error)
  }
}

const resendEmail = async () => {
  try {
    await authStore.forgotPassword(form.email)
    // Show success message or toast
  } catch (error) {
    console.error('Resend email error:', error)
  }
}

onMounted(() => {
  // Clear any previous errors
  authStore.clearError()
  
  // Redirect if already authenticated
  if (authStore.isAuthenticated) {
    router.push('/')
  }
})
</script>
