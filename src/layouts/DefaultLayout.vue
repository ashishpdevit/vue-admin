<template>
  <div class="relative min-h-screen bg-neutral-50/90">
    <Sidebar />

    <div class="relative flex min-h-screen flex-col transition-[padding] duration-300 md:pl-72">
      <Navbar />
      <main class="flex-1 px-4 py-6 sm:px-6 lg:px-12">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-8">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '@/layouts/Sidebar.vue'
import Navbar from '@/layouts/Navbar.vue'
</script>
