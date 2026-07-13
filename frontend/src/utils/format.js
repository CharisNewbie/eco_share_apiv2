export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export const formatStatus = (status) => {
  const map = {
    pending: 'Menunggu',
    active: 'Aktif',
    completed: 'Selesai',
    cancelled: 'Dibatalkan'
  }
  return map[status] || status
}

export const statusBadgeClass = (status) => {
  const map = {
    pending: 'badge-warning',
    active: 'badge-success',
    completed: 'badge-info',
    cancelled: 'badge-danger'
  }
  return map[status] || 'badge-info'
}
