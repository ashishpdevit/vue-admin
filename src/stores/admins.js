import { mockAdminUsers } from '@/mocks/admins'
import { adminService } from '@/services/adminService'
import { createCollectionStore } from '@/stores/factories/createCollectionStore'

export const useAdminsStore = createCollectionStore({
  id: 'admins',
  service: adminService,
  initialFilters: () => ({ search: '', status: 'all' }),
  buildQuery: ({ filters }) => ({
    search: filters.search?.trim() || undefined,
    status: filters.status === 'all' ? undefined : filters.status,
  }),
  mockData: mockAdminUsers,
})
