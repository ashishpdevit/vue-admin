<template>
  <section class="space-y-8">
    <div class="glass-panel rounded-3xl px-6 py-7 sm:px-10 sm:py-8">
      <div class="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">CRM</p>
          <h1 class="text-3xl font-heading font-semibold text-neutral-900">Customers</h1>
          <p class="text-sm text-neutral-500">{{ summaryText }}</p>
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Last sync · {{ lastSync }}</p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            variant="outline"
            :disabled="loading || !customers.length || exporting"
            @click="handleExport"
          >
            <i class="fa-regular fa-file-lines mr-2"></i>
            {{ exporting ? 'Exporting…' : 'Export' }}
          </Button>
          <Button @click="handleInvite">
            <i class="fa-solid fa-user-plus mr-2"></i>
            Invite Customer
          </Button>
        </div>
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="border-b border-neutral-100 bg-neutral-50/60 px-6 py-5">
        <div class="grid gap-4 lg:grid-cols-[minmax(0,2fr)_auto_auto_auto] lg:items-center">
          <div class="relative">
            <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"></i>
            <input
              v-model="search"
              type="search"
              placeholder="Search by name or email"
              class="input-field pl-11"
            />
          </div>
          <select v-model="segment" class="input-field lg:w-40">
            <option value="all">All segments</option>
            <option value="enterprise">Enterprise</option>
            <option value="smb">SMB</option>
            <option value="personal">Personal</option>
          </select>
          <select v-model="status" class="input-field lg:w-40">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="at risk">At Risk</option>
            <option value="inactive">Inactive</option>
          </select>
          <Button variant="outline" :disabled="loading" @click="refresh">
            <i class="fa-solid fa-rotate mr-2"></i>
            Refresh
          </Button>
        </div>
      </div>

      <div class="card-body p-0">
        <DataTable
          :columns="columns"
          :rows="customers"
          :loading="loading"
          row-key="id"
          selectable
          v-model="selectedRows"
          empty-message="No customers found"
        >
          <template #cell-name="{ row }">
            <div class="flex flex-col">
              <span class="font-semibold text-neutral-900">{{ row.name }}</span>
              <span class="text-xs text-neutral-400">{{ row.email }}</span>
            </div>
          </template>
          <template #cell-segment="{ value }">
            <Badge :color="segmentBadge(value)">
              {{ formatSegment(value) }}
            </Badge>
          </template>
          <template #cell-status="{ value }">
            <Badge :color="statusBadge(value)">
              {{ formatStatus(value) }}
            </Badge>
          </template>
          <template #cell-lifetimeValue="{ value }">
            <span class="font-medium text-neutral-800">{{ formatCurrency(value) }}</span>
          </template>
          <template #cell-lastOrderAt="{ value }">
            <span class="text-sm text-neutral-500">{{ formatDate(value) }}</span>
          </template>
          <template #actions="{ row }">
            <div class="inline-flex items-center gap-2">
              <button
                type="button"
                class="rounded-xl border border-transparent bg-neutral-100 p-2 text-neutral-500 transition hover:border-primary hover:text-primary"
                title="View profile"
                @click="handleView(row)"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
              <button
                type="button"
                class="rounded-xl border border-transparent bg-neutral-100 p-2 text-neutral-500 transition hover:border-primary hover:text-primary"
                title="Message"
                @click="handleMessage(row)"
              >
                <i class="fa-regular fa-message"></i>
              </button>
            </div>
          </template>
        </DataTable>
      </div>

      <div v-if="loadError" class="px-6 pb-0 text-sm text-danger">
        {{ loadError }}
      </div>
      <div v-if="feedback" class="px-6 pb-0 text-sm text-success">
        {{ feedback }}
      </div>

      <div class="px-6 pb-6">
        <TablePagination
          v-model:page="currentPage"
          v-model:pageSize="currentPageSize"
          :total="totalItems"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import DataTable from '@/components/table/DataTable.vue'
import TablePagination from '@/components/table/TablePagination.vue'
import { useCustomersStore } from '@/stores/customers'

const store = useCustomersStore()
const { items: customers, loading, meta, error } = storeToRefs(store)

const selectedRows = ref([])
const search = ref(store.filters.search ?? '')
const segment = ref(store.filters.segment ?? 'all')
const status = ref(store.filters.status ?? 'all')
const exporting = ref(false)
const feedback = ref('')

const columns = [
  { key: 'name', label: 'Customer' },
  { key: 'segment', label: 'Segment', width: '140px' },
  { key: 'status', label: 'Status', width: '120px' },
  { key: 'lifetimeValue', label: 'Lifetime value', width: '160px' },
  { key: 'lastOrderAt', label: 'Last order', width: '160px' },
]

const summaryText = computed(() => {
  if (loading.value) return 'Loading customers…'
  if (customers.value.length) {
    const total = totalItems.value
    return `${total} customer${total === 1 ? '' : 's'} in CRM`
  }
  return 'No customers to display yet'
})

const lastSync = computed(() => {
  if (!store.lastFetchedAt) return 'Waiting'
  return new Date(store.lastFetchedAt).toLocaleString()
})

const loadError = computed(() => {
  if (!error.value) return ''
  return error.value?.message ?? 'Unable to load customers. Please try again.'
})

const totalItems = computed(() => meta.value?.total ?? customers.value.length)

const currentPage = computed({
  get: () => meta.value?.page ?? 1,
  set: (value) => {
    store.setPage(value)
    triggerLoad()
  },
})

const currentPageSize = computed({
  get: () => meta.value?.pageSize ?? 10,
  set: (value) => {
    store.setPageSize(value)
    triggerLoad()
  },
})

const triggerLoad = () => {
  feedback.value = ''
  store.load()
}

const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

const debouncedSearch = debounce(triggerLoad, 250)

watch(search, (value) => {
  store.setFilter('search', value)
  debouncedSearch()
})

watch(segment, (value) => {
  store.setFilter('segment', value)
  triggerLoad()
})

watch(status, (value) => {
  store.setFilter('status', value)
  triggerLoad()
})

const refresh = () => {
  triggerLoad()
}

const formatSegment = (value) => {
  const normalized = String(value ?? '').toLowerCase()
  if (!normalized) return 'Unknown'
  if (normalized === 'smb') return 'SMB'
  return normalized.replace(/\b\w/g, (char) => char.toUpperCase())
}

const formatStatus = (value) => {
  const normalized = String(value ?? '').toLowerCase()
  if (!normalized) return 'Unknown'
  return normalized.replace(/\b\w/g, (char) => char.toUpperCase())
}

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value ?? 0))
}

const formatDate = (value) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

const segmentBadge = (value) => {
  const normalized = String(value ?? '').toLowerCase()
  if (normalized === 'enterprise') return 'primary'
  if (normalized === 'smb') return 'success'
  if (normalized === 'personal') return 'neutral'
  return 'warning'
}

const statusBadge = (value) => {
  const normalized = String(value ?? '').toLowerCase()
  if (normalized === 'active') return 'success'
  if (normalized === 'at risk') return 'warning'
  if (normalized === 'inactive') return 'danger'
  return 'neutral'
}

const handleView = (row) => {
  window.alert(`Open profile for ${row.name}`)
}

const handleMessage = (row) => {
  window.alert(`Start conversation with ${row.email}`)
}

const handleInvite = () => {
  window.alert('Invite flow coming soon')
}

const handleExport = async () => {
  if (exporting.value) return
  exporting.value = true
  feedback.value = ''
  try {
    const response = await store.export()
    if (!response) {
      feedback.value = 'Export completed but no data was returned.'
    } else if (typeof response === 'string') {
      const blob = new Blob([response], { type: 'text/csv;charset=utf-8' })
      downloadBlob(blob, `customers-${Date.now()}.csv`)
      feedback.value = 'Customer export downloaded.'
    } else if (response?.url) {
      window.open(response.url, '_blank')
      feedback.value = 'Export started in a new tab.'
    } else if (Array.isArray(response?.data)) {
      const csv = response.data.map((item) => Object.values(item).join(',')).join('\n')
      downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `customers-${Date.now()}.csv`)
      feedback.value = 'Customer export downloaded.'
    } else if (response instanceof Blob) {
      downloadBlob(response, `customers-${Date.now()}.bin`)
      feedback.value = 'Customer export downloaded.'
    } else {
      feedback.value = 'Export completed.'
    }
  } catch (error) {
    feedback.value = error?.message ?? 'Failed to export customers.'
  } finally {
    exporting.value = false
  }
}

const downloadBlob = (blob, filename) => {
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

onMounted(() => {
  triggerLoad()
})
</script>
