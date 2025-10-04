<template>
  <section class="space-y-8">
    <div class="relative overflow-hidden rounded-3xl bg-primary text-white shadow-floating">
      <div class="absolute inset-0 bg-metronic-radial"></div>
      <div class="relative z-10 flex flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
        <div class="space-y-3 max-w-xl">
          <p class="text-xs uppercase tracking-[0.3em] opacity-75">Executive Overview</p>
          <h1 class="text-3xl font-heading font-semibold">Welcome back, {{ userName }}!</h1>
          <p class="text-sm text-white/80">
            Monitor revenue, pipeline, and platform health with live metrics styled after Metronic.
          </p>
        </div>
        <div class="grid w-full max-w-md grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white/10 px-4 py-3">
            <p class="text-xs uppercase tracking-[0.3em] opacity-70">MRR</p>
            <p class="text-2xl font-semibold">$128K</p>
            <p class="text-xs text-emerald-200">+12.4% MoM</p>
          </div>
          <div class="rounded-2xl bg-white/10 px-4 py-3">
            <p class="text-xs uppercase tracking-[0.3em] opacity-70">New Customers</p>
            <p class="text-2xl font-semibold">436</p>
            <p class="text-xs text-emerald-200">+8.9% WoW</p>
          </div>
          <div class="rounded-2xl bg-white/10 px-4 py-3">
            <p class="text-xs uppercase tracking-[0.3em] opacity-70">Support SLAs</p>
            <p class="text-2xl font-semibold">98%</p>
            <p class="text-xs text-white/70">Under 1h response</p>
          </div>
          <div class="rounded-2xl bg-white/10 px-4 py-3">
            <p class="text-xs uppercase tracking-[0.3em] opacity-70">Deployments</p>
            <p class="text-2xl font-semibold">14</p>
            <p class="text-xs text-white/70">Last 24 hours</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
      <div class="card p-6">
        <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Total Users</p>
        <p class="mt-3 text-3xl font-heading font-semibold text-neutral-900">12,480</p>
        <span class="badge-pill mt-4 bg-success-light text-success-dark">+5.6% vs last week</span>
      </div>
      <div class="card p-6">
        <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Active Orders</p>
        <p class="mt-3 text-3xl font-heading font-semibold text-neutral-900">312</p>
        <span class="badge-pill mt-4 bg-primary-light text-primary-dark">$84,530 in pipeline</span>
      </div>
      <div class="card p-6">
        <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Revenue</p>
        <p class="mt-3 text-3xl font-heading font-semibold text-neutral-900">$1.28M</p>
        <span class="badge-pill mt-4 bg-success-light text-success-dark">+18.2% YoY</span>
      </div>
      <div class="card p-6">
        <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Refund Rate</p>
        <p class="mt-3 text-3xl font-heading font-semibold text-neutral-900">1.9%</p>
        <span class="badge-pill mt-4 bg-warning-light text-warning-dark">SLA review pending</span>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <div class="card p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Team Health</p>
            <h2 class="mt-2 text-xl font-heading font-semibold text-neutral-900">Support Queue</h2>
          </div>
          <Badge color="success">Live</Badge>
        </div>
        <ul class="mt-6 space-y-4 text-sm text-neutral-500">
          <li class="flex items-center justify-between">
            <span class="font-medium text-neutral-700">Critical tickets</span>
            <span class="badge-pill bg-danger-light text-danger-dark">3</span>
          </li>
          <li class="flex items-center justify-between">
            <span class="font-medium text-neutral-700">Avg. resolution time</span>
            <span class="badge-pill bg-neutral-100 text-neutral-600">2h 14m</span>
          </li>
          <li class="flex items-center justify-between">
            <span class="font-medium text-neutral-700">CSAT</span>
            <span class="badge-pill bg-success-light text-success-dark">92%</span>
          </li>
        </ul>
      </div>
      <div class="card p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Product</p>
            <h2 class="mt-2 text-xl font-heading font-semibold text-neutral-900">Release readiness</h2>
          </div>
          <Badge color="warning">Deploy</Badge>
        </div>
        <ul class="mt-6 space-y-4 text-sm text-neutral-500">
          <li class="flex items-start justify-between">
            <span class="font-medium text-neutral-700">Regression tests</span>
            <span class="badge-pill bg-success-light text-success-dark">98% pass</span>
          </li>
          <li class="flex items-start justify-between">
            <span class="font-medium text-neutral-700">Docs coverage</span>
            <span class="badge-pill bg-primary-light text-primary-dark">85%</span>
          </li>
          <li class="flex items-start justify-between">
            <span class="font-medium text-neutral-700">Feature flags</span>
            <span class="badge-pill bg-warning-light text-warning-dark">3 pending</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import Badge from '@/components/ui/Badge.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const userName = computed(() => authStore.user?.name ?? 'Admin')
</script>
