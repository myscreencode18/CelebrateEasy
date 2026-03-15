import { useQuery, useMutation, useQueryClient } from 'react-query'
import api from '../services/api'

export const useVendors = (filters = {}) => {
  return useQuery(
    ['vendors', filters],
    () => {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
      return api.get(`/vendors?${params.toString()}`).then((r) => r.data)
    },
    { keepPreviousData: true, staleTime: 1000 * 60 * 2 }
  )
}

export const useVendor = (id) => {
  return useQuery(
    ['vendor', id],
    () => api.get(`/vendors/${id}`).then((r) => r.data),
    { enabled: !!id, staleTime: 1000 * 60 * 2 }
  )
}

export const useFeaturedVendors = (city = '') => {
  return useQuery(
    ['featuredVendors', city],
    () => api.get(`/vendors/featured${city ? `?city=${city}` : ''}`).then((r) => r.data.vendors),
    { staleTime: 1000 * 60 * 5 }
  )
}
