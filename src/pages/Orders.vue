<template>
  <section class="space-y-8">
    <div class="glass-panel rounded-3xl px-6 py-7 sm:px-6 sm:py-4">
      <div class="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.3em] text-neutral-400">Orders</p>
          <h1 class="text-3xl font-heading font-semibold text-neutral-900">Order List</h1>
          <p class="text-sm text-neutral-500">{{ summaryText }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-600 shadow-sm transition hover:border-primary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <i class="fa-regular fa-calendar text-base"></i>
            {{ currentDateRangeLabel }}
            <i class="fa-solid fa-chevron-down text-xs"></i>
          </button>
          <Button variant="outline" :disabled="loading || exporting" @click="handleExport">
            <i class="fa-regular fa-file-lines mr-2"></i>
            <span v-if="exporting">Exporting...</span>
            <span v-else>Export</span>
          </Button>
          <Button variant="outline" @click="handleMoreActions">
            <i class="fa-solid fa-sliders mr-2"></i>
            More Actions
          </Button>
          <Button @click="handleCreateOrder">
            <i class="fa-solid fa-plus mr-2"></i>
            New Order
          </Button>
        </div>
      </div>
      <div class="mt-6">
        <SegmentedTabs v-model="segment" :items="segmentTabs" size="sm" class="w-full overflow-x-auto" />
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="space-y-5 border-b border-neutral-100 bg-neutral-50/60 px-4 py-5">
        <div class="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center">
          <div class="relative">
            <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"></i>
            <input
              v-model="search"
              type="search"
              placeholder="Search by order ID, customer, or carrier"
              class="input-field pl-11"
            />
          </div>
          <select v-model="paymentStatus" class="input-field">
            <option value="all">All payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select v-model="deliveryStatus" class="input-field">
            <option value="all">All deliveries</option>
            <option value="shipped">Shipped</option>
            <option value="processing">Processing</option>
            <option value="delivered">Delivered</option>
            <option value="on hold">On Hold</option>
            <option value="canceled">Canceled</option>
          </select>
          <Button variant="outline" @click="resetFilters">
            <i class="fa-solid fa-arrow-rotate-left mr-2"></i>
            Reset
          </Button>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-neutral-400">
            <span v-if="selectedCount" class="badge-pill bg-primary-light text-primary-dark">
              {{ selectedCount }} selected
            </span>
            <span v-else>Showing {{ ordersForDisplay.length }} of {{ totalOrders }} orders</span>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <Button v-if="selectedCount" variant="outline" @click="handleBulkStatus">
              <i class="fa-solid fa-rotate mr-2"></i>
              Bulk Update
            </Button>
            <Button variant="outline" @click="handleViewDetails">
              View Order Details
            </Button>
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-400/50"
              @click="handleStockPlanner"
            >
              <i class="fa-solid fa-layer-group text-sm"></i>
              Stock Planner
            </button>
          </div>
        </div>
      </div>

      <div class="card-body p-0">
        <DataTable
          :columns="columns"
          :rows="paginatedOrders"
          :loading="loading"
          selectable
          row-key="id"
          v-model="selectedRows"
          empty-message="No orders match your filters"
        >
          <template #cell-orderId="{ value }">
            <button type="button" class="font-semibold text-primary hover:underline" @click="handleViewOrder(value)">
              {{ value }}
            </button>
          </template>
          <template #cell-date="{ value }">
            <span class="text-sm font-medium text-neutral-600">{{ formatDate(value) }}</span>
          </template>
          <template #cell-customer="{ value }">
            <span class="text-sm font-medium text-neutral-700">{{ value }}</span>
          </template>
          <template #cell-total="{ value }">
            <span class="font-semibold text-neutral-900">{{ formatCurrency(value) }}</span>
          </template>
          <template #cell-paymentStatus="{ value }">
            <Badge :color="resolvePaymentTheme(value).color">
              {{ resolvePaymentTheme(value).label }}
            </Badge>
          </template>
          <template #cell-items="{ value }">
            <span class="text-sm text-neutral-500">{{ formatItems(value) }}</span>
          </template>
          <template #cell-deliveryStatus="{ value }">
            <Badge :color="resolveDeliveryTheme(value).color">
              {{ resolveDeliveryTheme(value).label }}
            </Badge>
          </template>
          <template #cell-carrier="{ row }">
            <span class="inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-1.5 text-sm font-semibold text-neutral-600">
              <i :class="row.carrierIcon"></i>
              {{ row.carrier }}
            </span>
          </template>
          <template #actions="{ row }">
            <div class="inline-flex items-center gap-2">
              <button
                type="button"
                class="rounded-xl border border-transparent bg-neutral-100 p-2 text-neutral-500 transition hover:border-primary hover:text-primary"
                @click="handleViewOrder(row.orderId)"
                title="View"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
              <button
                type="button"
                class="rounded-xl border border-transparent bg-neutral-100 p-2 text-neutral-500 transition hover:border-primary hover:text-primary"
                @click="handleOpenMenu(row)"
                title="More actions"
              >
                <i class="fa-solid fa-ellipsis-vertical"></i>
              </button>
            </div>
          </template>
          <template #loading>
            <span class="animate-pulse text-neutral-500">Loading orders...</span>
          </template>
        </DataTable>
      </div>

      <div class="flex flex-col gap-3 px-6 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div class="text-xs uppercase tracking-[0.3em] text-neutral-400">
          Updated {{ lastRefreshedLabel }}
        </div>
        <TablePagination
          v-model:page="currentPage"
          v-model:pageSize="currentPageSize"
          :total="ordersForDisplay.length"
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
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import {
  DEFAULT_DATE_RANGE,
  DELIVERY_STATUS_THEMES,
  ORDER_TABLE_COLUMNS,
  ORDER_TABS,
  PAYMENT_STATUS_THEMES,
} from '@/constants/orders'
import { useOrdersStore } from '@/stores/orders'

const store = useOrdersStore()
const { items: orderItems, loading, meta } = storeToRefs(store)

const columns = ORDER_TABLE_COLUMNS
const selectedRows = ref([])
const segment = ref(store.filters.segment ?? 'all')
const search = ref(store.filters.search ?? '')
const paymentStatus = ref(store.filters.paymentStatus ?? 'all')
const deliveryStatus = ref(store.filters.deliveryStatus ?? 'all')
const dateRange = ref(store.filters.dateRange ?? DEFAULT_DATE_RANGE.value)
const exporting = ref(false)

const currentPage = computed({
  get: () => meta.value?.page ?? 1,
  set: (value) => {
    store.setPage(value)
  },
})

const currentPageSize = computed({
  get: () => meta.value?.pageSize ?? 10,
  set: (value) => {
    store.setPageSize(value)
  },
})

const totalOrders = computed(() => orderItems.value.length)

const ordersForDisplay = computed(() => {
  const term = search.value.trim().toLowerCase()
  return orderItems.value
    .filter((order) => (segment.value === 'all' ? true : order.segment === segment.value))
    .filter((order) => (paymentStatus.value === 'all' ? true : order.paymentStatus === paymentStatus.value))
    .filter((order) => (deliveryStatus.value === 'all' ? true : order.deliveryStatus === deliveryStatus.value))
    .filter((order) => {
      if (!term) return true
      const haystack = `${order.orderId} ${order.customer} ${order.carrier}`.toLowerCase()
      return haystack.includes(term)
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
})

const paginatedOrders = computed(() => {
  const size = currentPageSize.value
  const page = currentPage.value
  const start = (page - 1) * size
  return ordersForDisplay.value.slice(start, start + size)
})

const segmentTabs = computed(() => {
  const counts = orderItems.value.reduce(
    (acc, order) => {
      acc.all += 1
      const key = order.segment ?? 'all'
      acc[key] = (acc[key] ?? 0) + 1
      return acc
    },
    { all: 0 }
  )
  return ORDER_TABS.map((tab) => ({
    ...tab,
    count: counts[tab.value] ?? tab.count ?? 0,
  }))
})

const selectedCount = computed(() => selectedRows.value.length)

const attentionCount = computed(() =>
  orderItems.value.filter(
    (order) =>
      ['processing', 'on hold', 'canceled', 'cancelled'].includes(order.deliveryStatus) ||
      ['pending', 'failed', 'cancelled', 'canceled'].includes(order.paymentStatus)
  ).length
)

const summaryText = computed(() => {
  if (!totalOrders.value) return 'No orders yet. Create a new order to get started.'
  const attention = attentionCount.value
  const attentionText = attention ? `${attention} orders need your attention.` : 'All orders look good today.'
  return `${totalOrders.value} orders found. ${attentionText}`
})

const dateRanges = [
  DEFAULT_DATE_RANGE,
  { label: 'Last 30 days', value: 'last-30' },
  { label: 'This week', value: 'this-week' },
]

const currentDateRangeLabel = computed(() => {
  return dateRanges.find((option) => option.value === dateRange.value)?.label ?? DEFAULT_DATE_RANGE.label
})

watch(ordersForDisplay, (list) => {
  const size = currentPageSize.value
  const maxPage = Math.max(1, Math.ceil((list.length || 1) / size))
  if (currentPage.value > maxPage) {
    currentPage.value = 1
  }
})

const updateFilters = () => {
  store.setFilters({
    segment: segment.value,
    search: search.value,
    paymentStatus: paymentStatus.value,
    deliveryStatus: deliveryStatus.value,
    dateRange: dateRange.value,
  })
}

const debounce = (fn, delay = 250) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

const debouncedFilterUpdate = debounce(updateFilters, 200)

watch([segment, paymentStatus, deliveryStatus, dateRange], () => {
  currentPage.value = 1
  updateFilters()
})

watch(search, () => {
  currentPage.value = 1
  debouncedFilterUpdate()
})

const lastRefreshedLabel = computed(() => {
  const timestamp = store.lastFetchedAt
  if (!timestamp) return 'moments ago'
  const diff = Date.now() - timestamp
  if (diff < 60_000) return 'just now'
  if (diff < 3_600_000) {
    const minutes = Math.floor(diff / 60_000)
    return `${minutes} min ago`
  }
  return new Date(timestamp).toLocaleString()
})

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value ?? 0))

const formatDate = (value) => {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

const formatItems = (count) => {
  const qty = Number(count ?? 0)
  if (Number.isNaN(qty)) return '-'
  return `${qty} item${qty === 1 ? '' : 's'}`
}

const resolvePaymentTheme = (value) => {
  const key = String(value ?? '').toLowerCase()
  return PAYMENT_STATUS_THEMES[key] ?? { label: value ?? 'Unknown', color: 'neutral' }
}

const resolveDeliveryTheme = (value) => {
  const key = String(value ?? '').toLowerCase()
  return DELIVERY_STATUS_THEMES[key] ?? { label: value ?? 'Unknown', color: 'neutral' }
}

const handleViewOrder = (orderId) => {
  window.alert(`Open order ${orderId}`)
}

const handleOpenMenu = (order) => {
  window.alert(`More actions for ${order.orderId}`)
}

const handleViewDetails = () => {
  if (selectedCount.value) {
    window.alert(`Viewing ${selectedCount.value} selected orders`)
  } else {
    window.alert('Viewing all order details')
  }
}

const handleBulkStatus = () => {
  window.alert('Bulk status update coming soon')
}

const handleStockPlanner = () => {
  window.alert('Stock planner coming soon')
}

const handleCreateOrder = () => {
  window.alert('Order creation flow coming soon')
}

const handleMoreActions = () => {
  window.alert('More actions panel coming soon')
}

const handleExport = async () => {
  if (exporting.value) return
  exporting.value = true
  try {
    await store.export?.()
    window.alert('Export prepared (mock).')
  } catch (error) {
    console.error(error)
    window.alert('Unable to export orders right now.')
  } finally {
    exporting.value = false
  }
}

const resetFilters = () => {
  segment.value = 'all'
  search.value = ''
  paymentStatus.value = 'all'
  deliveryStatus.value = 'all'
  dateRange.value = DEFAULT_DATE_RANGE.value
  selectedRows.value = []
  updateFilters()
}

onMounted(async () => {
  await store.load()
})
</script>
