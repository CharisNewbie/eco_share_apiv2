<template>
  <div class="glass-card p-5">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between">
      <div class="flex-1">
        <div class="flex items-center space-x-3 mb-3">
          <h3 class="text-lg font-bold text-gray-800 font-['Poppins']">
            {{ rental.item?.name || 'Item' }}
          </h3>
          <span class="px-3 py-1 text-xs font-semibold rounded-full"
                :class="statusClass">
            {{ statusLabel }}
          </span>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="glass-input rounded-xl p-3">
            <span class="text-xs text-gray-500 block mb-1">Mulai</span>
            <p class="font-semibold text-gray-800 text-sm">{{ formatDate(rental.start_date) }}</p>
          </div>
          <div class="glass-input rounded-xl p-3">
            <span class="text-xs text-gray-500 block mb-1">Selesai</span>
            <p class="font-semibold text-gray-800 text-sm">{{ formatDate(rental.end_date) }}</p>
          </div>
          <div class="glass-input rounded-xl p-3">
            <span class="text-xs text-gray-500 block mb-1">Durasi</span>
            <p class="font-semibold text-gray-800 text-sm">{{ rental.total_days }} hari</p>
          </div>
          <div class="glass-input rounded-xl p-3">
            <span class="text-xs text-gray-500 block mb-1">Total</span>
            <p class="font-bold gradient-text text-sm">Rp{{ formatPrice(rental.total_cost) }}</p>
          </div>
        </div>

        <div v-if="showDetails" class="mt-3 text-sm text-gray-600">
          <p v-if="rental.notes"><span class="font-semibold">Catatan:</span> {{ rental.notes }}</p>
          <p v-if="rental.renter && showRenterInfo"><span class="font-semibold">Penyewa:</span> {{ rental.renter.name }}</p>
          <p v-if="rental.owner && showOwnerInfo"><span class="font-semibold">Pemilik:</span> {{ rental.owner.name }}</p>
        </div>
      </div>

      <div class="mt-4 md:mt-0 md:ml-4 flex-shrink-0">
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  rental: {
    type: Object,
    required: true
  },
  showDetails: {
    type: Boolean,
    default: true
  },
  showRenterInfo: {
    type: Boolean,
    default: false
  },
  showOwnerInfo: {
    type: Boolean,
    default: false
  }
})

const statusLabel = computed(() => {
  const labels = {
    pending: 'Menunggu',
    active: 'Aktif',
    completed: 'Selesai',
    cancelled: 'Dibatalkan'
  }
  return labels[props.rental.status] || props.rental.status
})

const statusClass = computed(() => {
  const classes = {
    pending: 'badge-warning',
    active: 'badge-success',
    completed: 'badge-info',
    cancelled: 'badge-danger'
  }
  return classes[props.rental.status] || 'badge-info'
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}
</script>
