import api from './axios'

export const itemsAPI = {
  async getItems(filters = {}) {
    const params = new URLSearchParams()
    if (filters.category) params.append('category', filters.category)
    if (filters.condition) params.append('condition', filters.condition)
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice)

    const response = await api.get(`/api/items?${params.toString()}`)
    return response.data
  },

  async getItem(id) {
    const response = await api.get(`/api/items/${id}`)
    return response.data
  },

  async getMyItems() {
    const response = await api.get('/api/items/my-items')
    return response.data
  },

  async createItem(itemData) {
    const response = await api.post('/api/items', itemData)
    return response.data
  },

  async updateItem(id, itemData) {
    const response = await api.put(`/api/items/${id}`, itemData)
    return response.data
  },

  async deleteItem(id) {
    const response = await api.delete(`/api/items/${id}`)
    return response.data
  }
}
