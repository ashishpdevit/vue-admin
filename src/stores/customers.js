import { mockCustomers } from '@/mocks/customers'
import { customerService } from '@/services/customerService'
import { createCollectionStore } from '@/stores/factories/createCollectionStore'

export const useCustomersStore = createCollectionStore({
  id: 'customers',
  service: customerService,
  initialFilters: () => ({ search: '', segment: 'all', status: 'all' }),
  buildQuery: ({ filters }) => ({
    search: filters.search?.trim() || undefined,
    segment: filters.segment === 'all' ? undefined : filters.segment,
    status: filters.status === 'all' ? undefined : filters.status,
  }),
  mockData: mockCustomers,
})
