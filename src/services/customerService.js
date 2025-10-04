import { createResourceService } from '@/services/resourceServiceFactory'

const CUSTOMERS_PATH = '/api/admin/customers'

export const customerService = createResourceService(CUSTOMERS_PATH)

export const fetchCustomers = (query = {}) => customerService.list(query)
export const fetchCustomer = (id, params) => customerService.retrieve(id, params)
export const createCustomer = (payload) => customerService.create(payload)
export const updateCustomer = (id, payload) => customerService.update(id, payload)
export const deleteCustomer = (id) => customerService.remove(id)
export const exportCustomers = (query = {}) => customerService.export(query)
