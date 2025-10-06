<template>
  <header class="sticky top-0 z-30 border-b border-white/30 bg-white/80 backdrop-blur">
    <div class="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-10">
      <div class="flex items-center gap-3">
        <button
          class="flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 text-neutral-600 transition hover:border-primary hover:text-primary md:hidden"
          @click="toggleSidebar"
        >
          <i class="fa-solid fa-bars text-lg"></i>
        </button>
        <div class="hidden flex-col sm:flex">
          <span class="text-xs uppercase tracking-[0.3em] text-neutral-400">Welcome</span>
          <span class="text-xl font-semibold text-neutral-900">{{ pageTitle }}</span>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <div class="hidden items-center gap-3 rounded-2xl border border-neutral-100 bg-white px-4 py-2 shadow-sm lg:flex">
          <i class="fa-solid fa-magnifying-glass text-neutral-400"></i>
          <input
            v-model="searchQuery"
            type="search"
            class="w-40 border-0 bg-transparent text-sm text-neutral-600 placeholder:text-neutral-400 focus:outline-none"
            placeholder="Search modules"
          />
        </div>
        <button class="relative rounded-2xl bg-primary-light p-3 text-primary transition hover:bg-primary hover:text-white">
          <i class="fa-regular fa-bell text-lg"></i>
          <span class="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.1rem] items-center justify-center rounded-full bg-danger text-[10px] font-semibold text-white">
            3
          </span>
        </button>
        <div class="relative">
          <div class="flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-sm">
            <div class="grid h-10 w-10 place-items-center rounded-2xl bg-primary-light text-primary font-semibold">
              {{ userInitials }}
            </div>
            <div class="hidden leading-tight sm:block">
              <p class="text-sm font-semibold text-neutral-800">{{ userName }}</p>
              <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">{{ userRole }}</p>
            </div>
            <button 
              @click="toggleDropdown"
              class="text-neutral-400 transition hover:text-primary"
            >
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </button>
          </div>

          <!-- Dropdown menu -->
          <div 
            v-if="showDropdown"
            class="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-white shadow-card border border-neutral-100 py-2 z-50"
          >
            <div class="px-4 py-2 border-b border-neutral-100">
              <p class="text-sm font-semibold text-neutral-800">{{ userName }}</p>
              <p class="text-xs text-neutral-500">{{ userEmail }}</p>
            </div>
            <button 
              @click="handleLogout"
              :disabled="authStore.isLoading"
              class="w-full px-4 py-2 text-left text-sm text-neutral-600 hover:bg-neutral-50 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <svg v-if="authStore.isLoading" class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'

const appStore = useAppStore()
const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const searchQuery = ref('')
const showDropdown = ref(false)

const pageTitle = computed(() => route.meta?.title ?? 'Dashboard')
const userName = computed(() => authStore.user?.name ?? 'Admin User')
const userEmail = computed(() => authStore.user?.email ?? 'admin@example.com')
const userRole = computed(() => authStore.user?.role ?? 'Administrator')
const userInitials = computed(() => {
  const name = userName.value
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
})

const toggleSidebar = () => {
  appStore.toggleSidebar()
}

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    router.push('/login')
  } catch (error) {
    console.error('Logout error:', error)
  }
}

const closeDropdown = (event) => {
  if (!event.target.closest('.relative')) {
    showDropdown.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    searchQuery.value = ''
    showDropdown.value = false
  }
)

onMounted(() => {
  document.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})
</script>
