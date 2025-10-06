<template>
  <div class="min-h-screen bg-neutral-50/90 flex">
    <!-- Left Sidebar - Admin Panel Preview -->
    <div class="hidden lg:flex lg:w-80 bg-white border-r border-neutral-200 flex-col">
      <!-- Header -->
      <div class="p-8 border-b border-neutral-100">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center">
            <span class="text-primary font-bold text-lg">V</span>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wider text-neutral-400 font-semibold">ADMIN PANEL</p>
            <p class="text-2xl font-bold text-neutral-800">Vue</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="flex-1 p-6">
        <div class="space-y-1">
          <p class="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-4">OVERVIEW</p>
          
          <div class="space-y-2">
            <div class="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-600 hover:bg-primary-light hover:text-primary transition-colors">
              <div class="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                </svg>
              </div>
              <div>
                <p class="font-medium">Dashboard</p>
                <p class="text-xs text-neutral-400">OVERVIEW</p>
              </div>
            </div>

            <div class="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-600 hover:bg-primary-light hover:text-primary transition-colors">
              <div class="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div>
                <p class="font-medium">Admins</p>
                <p class="text-xs text-neutral-400">TEAM</p>
              </div>
            </div>

            <div class="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-600 hover:bg-primary-light hover:text-primary transition-colors">
              <div class="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p class="font-medium">Customers</p>
                <p class="text-xs text-neutral-400">CRM</p>
              </div>
            </div>

            <div class="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-600 hover:bg-primary-light hover:text-primary transition-colors">
              <div class="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <p class="font-medium">Products</p>
                <p class="text-xs text-neutral-400">CATALOG</p>
              </div>
            </div>

            <div class="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-600 hover:bg-primary-light hover:text-primary transition-colors">
              <div class="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <p class="font-medium">Orders</p>
                <p class="text-xs text-neutral-400">FULFILLMENT</p>
              </div>
            </div>

            <div class="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-600 hover:bg-primary-light hover:text-primary transition-colors">
              <div class="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p class="font-medium">Settings</p>
                <p class="text-xs text-neutral-400">CONFIGURE</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Support Section -->
      <div class="p-6">
        <div class="bg-primary rounded-2xl p-6 text-white">
          <p class="text-xs uppercase tracking-wider font-semibold mb-2">SUPPORT</p>
          <p class="text-lg font-semibold mb-3">Need help?</p>
          <button class="bg-primary-dark hover:bg-primary-dark/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            CONTACT US
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex items-center justify-center px-4 py-12">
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
  </div>
</template>

<script setup>
// AuthLayout component for authentication pages - shows admin panel preview on left
</script>
