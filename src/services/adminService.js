import { createResourceService } from '@/services/resourceServiceFactory'

const ADMIN_USERS_PATH = '/api/admin/users'

export const adminService = createResourceService(ADMIN_USERS_PATH)

export const fetchAdminUsers = (query = {}) => adminService.list(query)
export const fetchAdminUser = (id, params) => adminService.retrieve(id, params)
export const createAdminUser = (payload) => adminService.create(payload)
export const updateAdminUser = (id, payload) => adminService.update(id, payload)
export const deleteAdminUser = (id) => adminService.remove(id)
export const exportAdminUsers = (query = {}) => adminService.export(query)
