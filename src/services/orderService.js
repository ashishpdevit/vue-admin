import { createResourceService } from '@/services/resourceServiceFactory'

const ORDERS_PATH = '/api/admin/orders'

export const orderService = createResourceService(ORDERS_PATH)

export const fetchOrders = (query = {}) => orderService.list(query)
export const fetchOrder = (id, params) => orderService.retrieve(id, params)
export const createOrder = (payload) => orderService.create(payload)
export const updateOrder = (id, payload) => orderService.update(id, payload)
export const deleteOrder = (id) => orderService.remove(id)
export const exportOrders = (query = {}) => orderService.export(query)
