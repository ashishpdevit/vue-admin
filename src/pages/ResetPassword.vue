<template>
  <GuestLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="text-left">
        <p class="text-xs uppercase tracking-wider text-neutral-400 font-semibold">WELCOME</p>
        <h2 class="text-2xl font-bold text-neutral-800 font-heading mt-1">Reset Password</h2>
      </div>

      <!-- Success message -->
      <div v-if="isPasswordReset" class="bg-success-light border border-success/20 rounded-xl p-4">
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-success-dark flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <p class="text-sm text-success-dark font-medium">
            Password reset successfully! You can now sign in with your new password.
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

      <!-- Reset password form -->
      <form v-if="!isPasswordReset" @submit.prevent="handleResetPassword" class="space-y-4">
        <!-- New Password field -->
        <div>
          <label for="password" class="form-label block mb-2">NEW PASSWORD</label>
          <div class="relative">
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              required
              class="input-field pr-10"
              :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.password }"
              placeholder="Enter your new password"
              :disabled="authStore.isLoading"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
              :disabled="authStore.isLoading"
            >
              <svg v-if="showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            </button>
          </div>
          <p v-if="errors.password" class="text-xs text-danger mt-1">{{ errors.password }}</p>
        </div>

        <!-- Confirm Password field -->
        <div>
          <label for="confirmPassword" class="form-label block mb-2">CONFIRM NEW PASSWORD</label>
          <div class="relative">
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              required
              class="input-field pr-10"
              :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.confirmPassword }"
              placeholder="Confirm your new password"
              :disabled="authStore.isLoading"
            />
            <button
              type="button"
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
              :disabled="authStore.isLoading"
            >
              <svg v-if="showConfirmPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            </button>
          </div>
          <p v-if="errors.confirmPassword" class="text-xs text-danger mt-1">{{ errors.confirmPassword }}</p>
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
          <span v-else>Reset Password</span>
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
    </div>
  </GuestLayout>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import GuestLayout from '@/layouts/GuestLayout.vue'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  password: '',
  confirmPassword: ''
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isPasswordReset = ref(false)

const validateForm = () => {
  errors.password = ''
  errors.confirmPassword = ''
  
  let isValid = true
  
  if (!form.password) {
    errors.password = 'Password is required'
    isValid = false
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
    isValid = false
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) {
    errors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    isValid = false
  }
  
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
    isValid = false
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
    isValid = false
  }
  
  return isValid
}

const handleResetPassword = async () => {
  if (!validateForm()) return
  
  const token = route.query.token
  if (!token) {
    authStore.error = 'Invalid or missing reset token'
    return
  }
  
  try {
    await authStore.resetPassword(token, form.password)
    isPasswordReset.value = true
    
    // Redirect to login after 3 seconds
    setTimeout(() => {
      router.push('/login')
    }, 3000)
  } catch (error) {
    // Error is handled by the store
    console.error('Reset password error:', error)
  }
}

onMounted(() => {
  // Clear any previous errors
  authStore.clearError()
  
  // Check if token exists
  if (!route.query.token) {
    authStore.error = 'Invalid or missing reset token'
  }
  
  // Redirect if already authenticated
  if (authStore.isAuthenticated) {
    router.push('/')
  }
})
</script>
