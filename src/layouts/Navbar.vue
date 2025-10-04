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
        <div class="flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-sm">
          <div class="grid h-10 w-10 place-items-center rounded-2xl bg-primary-light text-primary font-semibold">
            U
          </div>
          <div class="hidden leading-tight sm:block">
            <p class="text-sm font-semibold text-neutral-800">{{ userName }}</p>
            <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Administrator</p>
          </div>
          <button class="text-neutral-400 transition hover:text-primary">
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'

const appStore = useAppStore()
const authStore = useAuthStore()
const route = useRoute()

const searchQuery = ref('')

const pageTitle = computed(() => route.meta?.title ?? 'Dashboard')
const userName = computed(() => authStore.user?.name ?? 'Admin User')

const toggleSidebar = () => {
  appStore.toggleSidebar()
}

watch(
  () => route.fullPath,
  () => {
    searchQuery.value = ''
  }
)
</script>
