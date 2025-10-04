import { mockProducts } from '@/mocks/products'
import { productService } from '@/services/productService'
import { createCollectionStore } from '@/stores/factories/createCollectionStore'

export const useProductsStore = createCollectionStore({
  id: 'products',
  service: productService,
  initialFilters: () => ({ search: '', category: 'all', status: 'all' }),
  buildQuery: ({ filters }) => ({
    search: filters.search?.trim() || undefined,
    category: filters.category === 'all' ? undefined : filters.category,
    status: filters.status === 'all' ? undefined : filters.status,
  }),
  mockData: mockProducts,
})
