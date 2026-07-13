<template>
  <div class="glass-card-hover overflow-hidden">
    <div class="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
      <img v-if="item.image_url" :src="item.image_url" :alt="item.name" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
      <div v-else class="text-gray-400">
        <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div class="absolute top-3 left-3 flex items-center space-x-2">
        <span class="px-3 py-1.5 text-xs font-semibold bg-white/80 backdrop-blur rounded-lg text-gray-700 shadow-sm">
          {{ item.category }}
        </span>
        <span class="px-3 py-1.5 text-xs font-semibold rounded-lg"
              :class="conditionClass">
          {{ conditionLabel }}
        </span>
      </div>
    </div>

    <div class="p-5">
      <h3 class="text-lg font-bold text-gray-800 mb-2 line-clamp-1 font-['Poppins']">{{ item.name }}</h3>

      <p v-if="item.description" class="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
        {{ item.description }}
      </p>

      <div class="flex items-center justify-between mb-3">
        <div class="text-xl font-bold gradient-text">
          Rp{{ formatPrice(item.daily_rate) }}
          <span class="text-sm font-normal text-gray-500">/hari</span>
        </div>
        <div class="text-sm text-gray-500 font-medium">
          Stok: <span class="text-primary-600">{{ item.stock_available }}</span>/{{ item.stock_total }}
        </div>
      </div>

      <div v-if="item.owner" class="text-sm text-gray-500 mb-4 flex items-center space-x-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span>{{ item.owner.name }}</span>
      </div>

      <div class="flex space-x-2">
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const conditionLabel = computed(() => {
  const labels = {
    excellent: 'Sangat Baik',
    good: 'Baik',
    fair: 'Cukup'
  }
  return labels[props.item.item_condition] || props.item.item_condition
})

const conditionClass = computed(() => {
  const classes = {
    excellent: 'badge-success',
    good: 'badge-info',
    fair: 'badge-warning'
  }
  return classes[props.item.item_condition] || 'badge-info'
})

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}
</script>
