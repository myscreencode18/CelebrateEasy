import { useQuery, useMutation, useQueryClient } from 'react-query'
import toast from 'react-hot-toast'
import api from '../services/api'

export const useMyBookings = () => {
  return useQuery('myBookings', () => api.get('/bookings/my').then((r) => r.data.bookings))
}

export const useVendorBookings = (status = '') => {
  return useQuery(['vendorBookings', status], () =>
    api.get(`/bookings/vendor${status ? `?status=${status}` : ''}`).then((r) => r.data.bookings)
  )
}

export const useCreateBooking = () => {
  const qc = useQueryClient()
  return useMutation((data) => api.post('/bookings', data).then((r) => r.data), {
    onSuccess: () => {
      qc.invalidateQueries('myBookings')
      toast.success('Booking confirmed! 🎉')
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Booking failed')
    },
  })
}

export const useUpdateBookingStatus = () => {
  const qc = useQueryClient()
  return useMutation(
    ({ id, status, notes }) => api.put(`/bookings/${id}/status`, { status, notes }).then((r) => r.data),
    {
      onSuccess: () => {
        qc.invalidateQueries('vendorBookings')
        toast.success('Booking status updated!')
      },
    }
  )
}
