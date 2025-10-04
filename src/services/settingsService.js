import { httpRequest } from '@/services/httpClient'

const SETTINGS_PATH = '/api/admin/settings/app'

export const fetchAppSettings = () => httpRequest(SETTINGS_PATH)
export const updateAppSettings = (payload) => httpRequest(SETTINGS_PATH, {
  method: 'PUT',
  body: payload,
})
