import { defineStore } from 'pinia'

const defaultMetaState = () => ({
  total: 0,
  page: 1,
  pageSize: 10,
})

const sanitizeQuery = (query = {}) =>
  Object.fromEntries(
    Object.entries(query).filter(([, value]) => value !== undefined && value !== null && value !== '')
  )

export const createCollectionStore = ({
  id,
  service,
  initialFilters = () => ({}),
  buildQuery,
  mockData = [],
}) => {
  const initialState = () => ({
    items: [],
    meta: defaultMetaState(),
    filters: initialFilters(),
    loading: false,
    error: null,
    lastFetchedAt: null,
  })

  return defineStore(id, {
    state: () => initialState(),
    getters: {
      hasData: (state) => state.items.length > 0,
    },
    actions: {
      reset() {
        Object.assign(this, initialState())
      },
      setFilter(key, value) {
        this.filters = { ...this.filters, [key]: value }
        this.meta.page = 1
      },
      setFilters(next = {}) {
        this.filters = { ...this.filters, ...next }
        this.meta.page = 1
      },
      setPage(page) {
        this.meta.page = page
      },
      setPageSize(size) {
        this.meta.pageSize = size
        this.meta.page = 1
      },
      async load(params = {}) {
        this.loading = true
        this.error = null

        const queryFromFilters = buildQuery
          ? buildQuery({ filters: this.filters, meta: this.meta })
          : this.filters

        const query = sanitizeQuery({
          page: this.meta.page,
          limit: this.meta.pageSize,
          ...queryFromFilters,
          ...params,
        })

        try {
          if (!service?.list) {
            throw new Error(`Service for store \`${id}\` does not implement list()`)
          }

          const { data, meta } = await service.list(query)
          this.items = data ?? []
          this.meta = {
            total: meta?.total ?? data?.length ?? 0,
            page: meta?.page ?? meta?.current_page ?? this.meta.page,
            pageSize: meta?.pageSize ?? meta?.per_page ?? this.meta.pageSize,
          }
          this.lastFetchedAt = Date.now()
        } catch (error) {
          const shouldUseMockData = import.meta.env.DEV && import.meta.env.VITE_USE_MOCKS !== 'false'
          if (shouldUseMockData && mockData?.length) {
            this.items = mockData
            this.meta = {
              total: mockData.length,
              page: 1,
              pageSize: Math.max(this.meta.pageSize, mockData.length),
            }
            this.error = null
          } else {
            this.error = error
            this.items = []
          }
        } finally {
          this.loading = false
        }
      },
      async refresh() {
        return this.load()
      },
      async create(payload) {
        if (!service?.create) return null
        await service.create(payload)
        return this.refresh()
      },
      async update(idOrPayload, payload) {
        if (!service?.update) return null
        await service.update(idOrPayload, payload)
        return this.refresh()
      },
      async remove(idToRemove) {
        if (!service?.remove) return null
        await service.remove(idToRemove)
        return this.refresh()
      },
      async export(params = {}) {
        if (!service?.export) return null
        const queryFromFilters = buildQuery
          ? buildQuery({ filters: this.filters, meta: this.meta })
          : this.filters
        return service.export({
          ...sanitizeQuery({
            page: this.meta.page,
            limit: this.meta.pageSize,
            ...queryFromFilters,
          }),
          ...params,
        })
      },
    },
  })
}
