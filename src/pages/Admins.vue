<template>
  <section class="space-y-8">
    <div class="glass-panel rounded-3xl px-6 py-7 sm:px-10 sm:py-8">
      <div class="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Team</p>
          <h1 class="text-3xl font-heading font-semibold text-neutral-900">Admins</h1>
          <p class="text-sm text-neutral-500">{{ summaryText }}</p>
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Last sync · {{ lastSync }}</p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            variant="outline"
            type="button"
            class="sm:min-w-[140px]"
            :disabled="loading || !admins.length || exporting"
            @click="handleExport"
          >
            <i class="fa-regular fa-file-lines mr-2"></i>
            {{ exporting ? 'Exporting…' : 'Export' }}
          </Button>
          <Button type="button" class="sm:min-w-[140px]" @click="handleCreate">
            <i class="fa-solid fa-plus mr-2"></i>
            New Admin
          </Button>
        </div>
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="border-b border-neutral-100 bg-neutral-50/60 px-6 py-5">
        <div class="grid gap-4 md:grid-cols-[minmax(0,2fr)_auto_auto] md:items-center">
          <div class="relative">
            <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"></i>
            <input
              v-model="searchTerm"
              type="search"
              placeholder="Search by name or email"
              class="input-field pl-11"
            />
          </div>
          <select v-model="statusFilter" class="input-field md:w-44">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="invited">Invited</option>
          </select>
          <Button variant="outline" type="button" :disabled="loading" @click="refresh">
            <i class="fa-solid fa-rotate mr-2"></i>
            Refresh
          </Button>
        </div>
      </div>

      <div class="card-body p-0">
        <DataTable
          :columns="columns"
          :rows="admins"
          :loading="loading"
          row-key="id"
          selectable
          v-model="selectedRows"
          empty-message="No admins found"
        >
          <template #cell-name="{ row }">
            <div class="flex flex-col">
              <span class="font-semibold text-neutral-900">{{ row.name }}</span>
              <span class="text-xs text-neutral-400">ID · {{ row.id }}</span>
            </div>
          </template>
          <template #cell-email="{ value }">
            <span class="text-sm text-neutral-500">{{ value }}</span>
          </template>
          <template #cell-status="{ value }">
            <Badge :color="badgeColor(value)">
              {{ formatStatus(value) }}
            </Badge>
          </template>
          <template #actions="{ row }">
            <div class="inline-flex items-center gap-2">
              <button
                type="button"
                class="rounded-xl border border-transparent bg-neutral-100 p-2 text-neutral-500 transition hover:border-primary hover:text-primary"
                title="View"
                @click="handleView(row)"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
              <button
                type="button"
                class="rounded-xl border border-transparent bg-neutral-100 p-2 text-neutral-500 transition hover:border-primary hover:text-primary"
                title="Edit"
                @click="handleEdit(row)"
              >
                <i class="fa-regular fa-pen-to-square"></i>
              </button>
              <button
                type="button"
                class="rounded-xl border border-transparent bg-danger-light p-2 text-danger transition hover:border-danger hover:bg-danger hover:text-white"
                title="Delete"
                :disabled="deleting === row.id"
                @click="handleDelete(row)"
              >
                <i :class="['fa-regular fa-trash-can', deleting === row.id && 'animate-pulse']"></i>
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
import { useRouter } from 'vue-router'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import DataTable from '@/components/table/DataTable.vue'
import TablePagination from '@/components/table/TablePagination.vue'
import { useAdminsStore } from '@/stores/admins'

const router = useRouter()
const store = useAdminsStore()

const { items: admins, loading, meta, error } = storeToRefs(store)

const selectedRows = ref([])
const searchTerm = ref(store.filters.search ?? '')
const statusFilter = ref(store.filters.status ?? 'all')
const exporting = ref(false)
const deleting = ref(null)
const feedback = ref('')

const columns = [
  { key: 'name', label: 'Admin' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', width: '140px' },
  { key: 'status', label: 'Status', width: '120px' },
]

const summaryText = computed(() => {
  if (loading.value) return 'Loading admins…'
  if (admins.value.length) {
    const total = totalItems.value
    return `${total} admin${total === 1 ? '' : 's'} synced`
  }
  return 'No admins to display yet'
})

const lastSync = computed(() => {
  if (!store.lastFetchedAt) return 'Waiting'
  return new Date(store.lastFetchedAt).toLocaleString()
})

const loadError = computed(() => {
  if (!error.value) return ''
  return error.value?.message ?? 'Unable to load admins. Please try again.'
})

const totalItems = computed(() => meta.value?.total ?? admins.value.length)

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

const debouncedLoad = debounce(triggerLoad, 250)

watch(searchTerm, (value) => {
  store.setFilter('search', value)
  debouncedLoad()
})

watch(statusFilter, (value) => {
  store.setFilter('status', value)
  triggerLoad()
})

const refresh = () => {
  triggerLoad()
}

const handleCreate = () => {
  router.push({ name: 'admins', query: { create: 'true' } })
}

const handleView = (row) => {
  router.push({ name: 'admins', query: { view: String(row.id) } })
}

const handleEdit = (row) => {
  router.push({ name: 'admins', query: { edit: String(row.id) } })
}

const handleDelete = async (row) => {
  if (!window.confirm(`Delete ${row.name}? This action cannot be undone.`)) return
  deleting.value = row.id
  feedback.value = ''
  try {
    await store.remove(row.id)
    feedback.value = 'Admin deleted successfully.'
  } catch (err) {
    feedback.value = err?.message ?? 'Failed to delete admin.'
  } finally {
    deleting.value = null
  }
}

const formatStatus = (value) => {
  const normalized = String(value ?? '').toLowerCase()
  if (!normalized) return 'Unknown'
  return normalized.charAt(0).toUpperCase() + normalized.slice(1)
}

const badgeColor = (value) => {
  const normalized = String(value ?? '').toLowerCase()
  if (normalized === 'active') return 'success'
  if (normalized === 'inactive') return 'neutral'
  if (normalized === 'invited') return 'warning'
  return 'danger'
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

const asCsv = (rows) => {
  if (!rows?.length) return ''
  const headers = Object.keys(rows[0])
  const escapeValue = (value) => {
    const stringValue = value == null ? '' : String(value)
    return /[",\n]/.test(stringValue) ? `"${stringValue.replace(/"/g, '""')}"` : stringValue
  }
  const csvRows = [headers.join(',')]
  rows.forEach((row) => {
    csvRows.push(headers.map((header) => escapeValue(row[header])).join(','))
  })
  return csvRows.join('\n')
}

const handleExport = async () => {
  if (exporting.value) return
  exporting.value = true
  feedback.value = ''
  try {
    const response = await store.export()
    if (!response) {
      feedback.value = 'Export completed but no data was returned.'
      return
    }

    if (typeof response === 'string') {
      downloadBlob(new Blob([response], { type: 'text/csv;charset=utf-8' }), `admins-${Date.now()}.csv`)
      feedback.value = 'Admin export downloaded.'
      return
    }

    if (response?.url) {
      window.open(response.url, '_blank')
      feedback.value = 'Export started in a new tab.'
      return
    }

    if (Array.isArray(response?.data)) {
      const csv = asCsv(response.data)
      downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `admins-${Date.now()}.csv`)
      feedback.value = 'Admin export downloaded.'
      return
    }

    if (response instanceof Blob) {
      downloadBlob(response, `admins-${Date.now()}.bin`)
      feedback.value = 'Admin export downloaded.'
      return
    }

    feedback.value = 'Export completed.'
  } catch (err) {
    feedback.value = err?.message ?? 'Failed to export admins.'
  } finally {
    exporting.value = false
  }
}

onMounted(() => {
  triggerLoad()
})
</script>
