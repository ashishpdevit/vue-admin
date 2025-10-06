<template>
  <GuestLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="text-left">
        <p class="text-xs uppercase tracking-wider text-neutral-400 font-semibold">WELCOME</p>
        <h2 class="text-2xl font-bold text-neutral-800 font-heading mt-1">Create Account</h2>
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

      <!-- Register form -->
      <form @submit.prevent="handleRegister" class="space-y-4">
        <!-- Name field -->
        <div>
          <label for="name" class="form-label block mb-2">FULL NAME</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            class="input-field"
            :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.name }"
            placeholder="John Doe"
            :disabled="authStore.isLoading"
          />
          <p v-if="errors.name" class="text-xs text-danger mt-1">{{ errors.name }}</p>
        </div>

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

        <!-- Password field -->
        <div>
          <label for="password" class="form-label block mb-2">PASSWORD</label>
          <div class="relative">
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              required
              class="input-field pr-10"
              :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.password }"
              placeholder="Create a strong password"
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
          <label for="confirmPassword" class="form-label block mb-2">CONFIRM PASSWORD</label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            required
            class="input-field"
            :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.confirmPassword }"
            placeholder="Confirm your password"
            :disabled="authStore.isLoading"
          />
          <p v-if="errors.confirmPassword" class="text-xs text-danger mt-1">{{ errors.confirmPassword }}</p>
        </div>

        <!-- Role selection -->
        <div>
          <label for="role" class="form-label block mb-2">ROLE</label>
          <select
            id="role"
            v-model="form.role"
            required
            class="input-field"
            :class="{ 'border-danger focus:border-danger focus:ring-danger/30': errors.role }"
            :disabled="authStore.isLoading"
          >
            <option value="">Select a role</option>
            <option value="admin">Administrator</option>
            <option value="moderator">Moderator</option>
            <option value="viewer">Viewer</option>
          </select>
          <p v-if="errors.role" class="text-xs text-danger mt-1">{{ errors.role }}</p>
        </div>

        <!-- Terms and conditions -->
        <div class="flex items-start gap-2">
          <input
            id="terms"
            v-model="form.acceptTerms"
            type="checkbox"
            required
            class="w-4 h-4 text-primary border-neutral-300 rounded focus:ring-primary/30 focus:ring-2 mt-0.5"
            :disabled="authStore.isLoading"
          />
          <label for="terms" class="text-sm text-neutral-600">
            I agree to the
            <a href="#" class="text-primary hover:text-primary-dark transition-colors">Terms of Service</a>
            and
            <a href="#" class="text-primary hover:text-primary-dark transition-colors">Privacy Policy</a>
          </label>
        </div>
        <p v-if="errors.acceptTerms" class="text-xs text-danger">{{ errors.acceptTerms }}</p>

        <!-- Submit button -->
        <Button
          type="submit"
          :disabled="authStore.isLoading"
          class="w-full"
        >
          <svg v-if="authStore.isLoading" class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span v-else>Create Account</span>
        </Button>
      </form>

      <!-- Login link -->
      <div class="text-center pt-4 border-t border-neutral-100">
        <p class="text-sm text-neutral-500">
          Already have an account?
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
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import GuestLayout from '@/layouts/GuestLayout.vue'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: '',
  acceptTerms: false
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: '',
  acceptTerms: ''
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const validateForm = () => {
  // Clear previous errors
  Object.keys(errors).forEach(key => errors[key] = '')
  
  let isValid = true
  
  if (!form.name.trim()) {
    errors.name = 'Full name is required'
    isValid = false
  }
  
  if (!form.email) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }
  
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
  
  if (!form.role) {
    errors.role = 'Please select a role'
    isValid = false
  }
  
  if (!form.acceptTerms) {
    errors.acceptTerms = 'You must accept the terms and conditions'
    isValid = false
  }
  
  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) return
  
  try {
    await authStore.register({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role
    })
    
    // Redirect to dashboard on successful registration
    router.push('/')
  } catch (error) {
    // Error is handled by the store
    console.error('Registration error:', error)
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
