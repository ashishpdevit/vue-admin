import { mockOrders } from '@/mocks/orders'
import { orderService } from '@/services/orderService'
import { createCollectionStore } from '@/stores/factories/createCollectionStore'
import { DEFAULT_DATE_RANGE } from '@/constants/orders'

export const useOrdersStore = createCollectionStore({
  id: 'orders',
  service: orderService,
  initialFilters: () => ({
    segment: 'all',
    search: '',
    paymentStatus: 'all',
    deliveryStatus: 'all',
    dateRange: DEFAULT_DATE_RANGE.value,
  }),
  buildQuery: ({ filters, meta }) => ({
    search: filters.search?.trim() || undefined,
    segment: filters.segment === 'all' ? undefined : filters.segment,
    paymentStatus: filters.paymentStatus === 'all' ? undefined : filters.paymentStatus,
    deliveryStatus: filters.deliveryStatus === 'all' ? undefined : filters.deliveryStatus,
    dateRange: filters.dateRange,
    page: meta?.page,
    limit: meta?.pageSize,
  }),
  mockData: mockOrders,
})
