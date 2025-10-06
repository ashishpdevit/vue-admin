<template>
  <transition name="fade">
    <div
      v-if="isSidebarOpen"
      class="fixed inset-0 z-30 bg-neutral-900/40 backdrop-blur-sm md:hidden"
      @click="closeSidebar"
    />
  </transition>

  <aside
    class="fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-white/90 backdrop-blur border-r border-white/40 shadow-glass transition-transform duration-300"
    :class="[
      isSidebarOpen ? 'translate-x-0' : '-translate-x-full',
      'md:translate-x-0'
    ]"
  >
    <header class="flex h-20 items-center justify-between border-b border-white/40 px-6">
      <div class="flex items-center gap-3">
        <span class="grid h-12 w-12 place-items-center rounded-2xl bg-primary-light text-primary font-heading text-lg shadow-inner">
          <i class="fa-solid fa-a"></i>
        </span>
        <div class="leading-tight">
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Admin Panel</p>
          <p class="text-lg font-semibold text-neutral-900">Vue</p>
        </div>
      </div>
      <button class="md:hidden rounded-xl p-2 text-neutral-500 hover:bg-neutral-100" @click="closeSidebar">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
    </header>

    <nav class="flex-1 overflow-y-auto px-3 py-6">
      <p class="px-4 text-xs font-semibold uppercase tracking-widest text-neutral-400">Overview</p>
      <div class="mt-2 space-y-2">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="isActive(link.to) ? 'nav-link-active' : ''"
          @click="handleNavigate"
        >
          <span
            class="grid h-9 w-9 place-items-center rounded-xl border border-transparent bg-primary-light text-primary"
            :class="isActive(link.to) ? 'bg-white text-primary' : ''"
          >
            <i :class="link.icon"></i>
          </span>
          <div class="flex flex-col">
            <span class="text-sm font-semibold" :class="isActive(link.to) ? 'text-white' : ''">{{ link.label }}</span>
            <span v-if="link.hint" class="text-[11px] uppercase tracking-widest text-neutral-400">{{ link.hint }}</span>
          </div>
        </RouterLink>
      </div>
    </nav>

    <footer class="border-t border-white/40 px-4 py-5">
      <div class="rounded-2xl bg-primary text-white px-5 py-4 shadow-floating">
        <p class="text-xs uppercase tracking-[0.3em] opacity-75">Support</p>
        <p class="text-base font-semibold">Need help?</p>
        <button
          class="mt-3 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-white/30"
          type="button"
        >
          <i class="fa-regular fa-life-ring text-sm"></i>
          Contact us
        </button>
      </div>
    </footer>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const links = [
  { to: '/', label: 'Dashboard', icon: 'fa-solid fa-chart-pie', hint: 'Overview' },
  { to: '/admins', label: 'Admins', icon: 'fa-solid fa-user-shield', hint: 'Team' },
  { to: '/customers', label: 'Customers', icon: 'fa-solid fa-users', hint: 'CRM' },
  { to: '/products', label: 'Products', icon: 'fa-solid fa-box-open', hint: 'Catalog' },
  { to: '/orders', label: 'Orders', icon: 'fa-solid fa-receipt', hint: 'Fulfillment' },
  { to: '/settings', label: 'Settings', icon: 'fa-solid fa-sliders', hint: 'Configure' },
]

const isSidebarOpen = computed(() => appStore.sidebarOpen)

const isActive = (path) => route.path === path

const closeSidebar = () => {
  appStore.closeSidebar()
}

const handleNavigate = () => {
  if (window.innerWidth < 768) closeSidebar()
}
</script>

