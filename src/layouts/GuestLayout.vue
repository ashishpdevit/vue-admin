<template>
  <div class="min-h-screen bg-neutral-50/90 flex items-center justify-center px-4 py-12">
    <!-- Background gradient -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-success/10"></div>
    
    <!-- Auth container -->
    <div class="relative w-full max-w-md">
      <!-- Logo/Brand -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl shadow-floating mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-neutral-800 font-heading">Admin Console</h1>
        <p class="text-sm text-neutral-500 mt-1">Secure access to your dashboard</p>
      </div>

      <!-- Auth card -->
      <div class="card">
        <div class="card-body">
          <slot />
        </div>
      </div>

      <!-- Footer links -->
      <div class="text-center mt-6 space-y-2">
        <p class="text-xs text-neutral-400">
          © 2024 Admin Console. All rights reserved.
        </p>
        <div class="flex items-center justify-center space-x-4 text-xs">
          <a href="#" class="text-neutral-500 hover:text-primary transition-colors">Privacy Policy</a>
          <span class="text-neutral-300">•</span>
          <a href="#" class="text-neutral-500 hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// GuestLayout component for authentication pages - clean, focused design
</script>
