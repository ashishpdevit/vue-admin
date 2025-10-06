<template>
  <DefaultLayout v-if="isAdminRoute">
    <router-view />
  </DefaultLayout>
  <router-view v-else />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const route = useRoute()

const isAdminRoute = computed(() => {
  // Admin routes that should show the full admin layout
  const adminRoutes = ['dashboard', 'admins', 'customers', 'products', 'orders', 'settings']
  return adminRoutes.includes(route.name)
})
</script>
