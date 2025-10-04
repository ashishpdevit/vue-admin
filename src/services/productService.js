import { createResourceService } from '@/services/resourceServiceFactory'

const PRODUCTS_PATH = '/api/admin/products'

export const productService = createResourceService(PRODUCTS_PATH)

export const fetchProducts = (query = {}) => productService.list(query)
export const fetchProduct = (id, params) => productService.retrieve(id, params)
export const createProduct = (payload) => productService.create(payload)
export const updateProduct = (id, payload) => productService.update(id, payload)
export const deleteProduct = (id) => productService.remove(id)
export const exportProducts = (query = {}) => productService.export(query)
