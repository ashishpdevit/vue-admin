<template>
  <section class="space-y-8">
    <div class="glass-panel rounded-3xl px-6 py-7 sm:px-10 sm:py-8">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Configuration</p>
          <h1 class="text-3xl font-heading font-semibold text-neutral-900">Platform settings</h1>
          <p class="text-sm text-neutral-500">Update global branding, notifications, and maintenance options.</p>
          <p v-if="lastSaved" class="text-xs uppercase tracking-[0.3em] text-neutral-400">Last saved · {{ lastSaved }}</p>
        </div>
        <div class="flex items-center gap-3">
          <Badge :color="statusBadge">{{ statusLabel }}</Badge>
          <Button :disabled="saving" @click="handleSave">
            <i class="fa-solid fa-floppy-disk mr-2"></i>
            {{ saving ? 'Saving…' : 'Save changes' }}
          </Button>
        </div>
      </div>
    </div>

    <div class="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <div class="space-y-6">
        <div class="card p-6">
          <h2 class="section-title">Branding</h2>
          <p class="section-subtitle">Control how your admin appears to staff.</p>
          <div class="mt-6 grid gap-5 sm:grid-cols-2">
            <div class="sm:col-span-2">
              <label class="form-label" for="site-name">Site name</label>
              <input id="site-name" v-model="form.siteName" type="text" class="input-field mt-2" placeholder="Metronic Vue Admin" />
            </div>
            <div class="sm:col-span-2">
              <label class="form-label" for="support-email">Support email</label>
              <input id="support-email" v-model="form.supportEmail" type="email" class="input-field mt-2" placeholder="support@example.com" />
            </div>
            <div>
              <label class="form-label" for="timezone">Timezone</label>
              <select id="timezone" v-model="form.timezone" class="input-field mt-2">
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Europe/London">Europe/London</option>
                <option value="Asia/Dubai">Asia/Dubai</option>
                <option value="Asia/Kolkata">Asia/Kolkata</option>
              </select>
            </div>
            <div>
              <label class="form-label" for="release-channel">Release channel</label>
              <select id="release-channel" v-model="form.releaseChannel" class="input-field mt-2">
                <option value="stable">Stable</option>
                <option value="beta">Beta</option>
                <option value="canary">Canary</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card p-6">
          <h2 class="section-title">Notifications</h2>
          <p class="section-subtitle">Align alerts with your operating rhythm.</p>
          <div class="mt-6 space-y-4">
            <label class="flex items-start gap-3">
              <input type="checkbox" v-model="form.notifyAdmins" class="mt-1 h-4 w-4 rounded border-neutral-300 text-primary" />
              <div>
                <p class="font-medium text-neutral-800">Notify administrators</p>
                <p class="text-sm text-neutral-500">Send release and incident digests to admin team.</p>
              </div>
            </label>
            <label class="flex items-start gap-3">
              <input type="checkbox" v-model="form.notifyCustomers" class="mt-1 h-4 w-4 rounded border-neutral-300 text-primary" />
              <div>
                <p class="font-medium text-neutral-800">Notify customers</p>
                <p class="text-sm text-neutral-500">Alert customers for account-affecting maintenance windows.</p>
              </div>
            </label>
          </div>
        </div>

        <div class="card p-6">
          <h2 class="section-title">Maintenance</h2>
          <p class="section-subtitle">Prepare for downtime with a single switch.</p>
          <div class="mt-6 flex items-center justify-between rounded-2xl border border-neutral-100 px-4 py-4">
            <div>
              <p class="font-medium text-neutral-800">Maintenance mode</p>
              <p class="text-sm text-neutral-500">Temporarily disables public storefront access.</p>
            </div>
            <label class="relative inline-flex h-6 w-12 items-center rounded-full bg-neutral-200">
              <input type="checkbox" v-model="form.maintenanceMode" class="peer sr-only" />
              <span class="absolute inset-0 rounded-full bg-neutral-300 transition peer-checked:bg-primary"></span>
              <span class="absolute left-1 h-4 w-4 rounded-full bg-white shadow transition peer-checked:translate-x-6"></span>
            </label>
          </div>
        </div>
      </div>

      <aside class="space-y-6">
        <div class="card p-6">
          <h3 class="section-title">Deployment check</h3>
          <ul class="mt-5 space-y-4 text-sm text-neutral-500">
            <li class="flex items-center gap-3">
              <span class="badge-pill bg-success-light text-success-dark">PASS</span>
              Backups replicated · 12 minutes ago
            </li>
            <li class="flex items-center gap-3">
              <span class="badge-pill bg-warning-light text-warning-dark">CHECK</span>
              Content freeze pending approval
            </li>
            <li class="flex items-center gap-3">
              <span class="badge-pill bg-primary-light text-primary-dark">INFO</span>
              CDN purge scheduled after deploy
            </li>
          </ul>
        </div>
        <div class="card p-6">
          <h3 class="section-title">Need assistance?</h3>
          <p class="section-subtitle">Our implementation specialists can help wire everything up.</p>
          <Button variant="outline" class="mt-5 w-full" @click="handleSupport">
            <i class="fa-regular fa-life-ring mr-2"></i>
            Contact support
          </Button>
        </div>
      </aside>
    </div>

    <div v-if="error" class="rounded-2xl border border-danger-light bg-danger-light/40 px-6 py-4 text-sm text-danger">
      {{ error.message ?? 'Something went wrong while saving settings.' }}
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()
const { form, loading, saving, error, lastSavedAt } = storeToRefs(store)

const lastSaved = computed(() => {
  if (!lastSavedAt.value) return ''
  return new Date(lastSavedAt.value).toLocaleString()
})

const statusBadge = computed(() => {
  if (loading.value) return 'warning'
  if (saving.value) return 'primary'
  return 'success'
})

const statusLabel = computed(() => {
  if (loading.value) return 'Loading'
  if (saving.value) return 'Saving'
  return 'Synced'
})

const handleSave = async () => {
  await store.save()
}

const handleSupport = () => {
  window.alert('Support will reach out shortly.')
}

onMounted(() => {
  store.load()
})
</script>
