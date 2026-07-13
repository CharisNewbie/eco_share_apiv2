import api from './axios'

export const rentalsAPI = {
  async createRental(rentalData) {
    const response = await api.post('/api/rentals', rentalData)
    return response.data
  },

  async getMyRentals(page = 1, limit = 10) {
    const response = await api.get('/api/rentals/my-rentals', {
      params: { page, limit }
    })
    return response.data
  },

  async getRental(id) {
    const response = await api.get(`/api/rentals/${id}`)
    return response.data
  },

  async updateRentalStatus(id, status) {
    const response = await api.put(`/api/rentals/${id}/status`, { status })
    return response.data
  }
}
