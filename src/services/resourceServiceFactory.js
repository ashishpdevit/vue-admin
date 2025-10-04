import { httpRequest } from '@/services/httpClient'

const normaliseCollection = (payload) => {
  if (Array.isArray(payload)) {
    return { data: payload, meta: { total: payload.length } }
  }

  if (payload?.data && Array.isArray(payload.data)) {
    return { data: payload.data, meta: payload.meta ?? payload.pagination ?? {} }
  }

  if (payload?.items && Array.isArray(payload.items)) {
    return { data: payload.items, meta: payload.meta ?? { total: payload.total } }
  }

  return { data: [], meta: payload?.meta ?? {} }
}

export const createResourceService = (basePath) => {
  const normalisedBasePath = `${basePath}`.replace(/\/$/, '')

  return {
    list: async (params = {}) => {
      const response = await httpRequest(normalisedBasePath, { params })
      return normaliseCollection(response)
    },
    retrieve: (id, params = {}) => httpRequest(`${normalisedBasePath}/${id}`, { params }),
    create: (payload) => httpRequest(normalisedBasePath, { method: 'POST', body: payload }),
    update: (id, payload) => httpRequest(`${normalisedBasePath}/${id}`, { method: 'PUT', body: payload }),
    remove: (id) => httpRequest(`${normalisedBasePath}/${id}`, { method: 'DELETE' }),
    export: (params = {}) => httpRequest(`${normalisedBasePath}/export`, { params }),
  }
}

export { normaliseCollection }
