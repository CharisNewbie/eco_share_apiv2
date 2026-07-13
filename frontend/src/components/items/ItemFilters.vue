<template>
  <div class="glass-card p-5 mb-6">
    <h3 class="text-sm font-bold text-gray-700 mb-4 flex items-center space-x-2">
      <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
      <span>Filter</span>
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Kategori</label>
        <select v-model="localFilters.category" @change="emitFilters"
                class="w-full px-4 py-2.5 glass-input rounded-xl focus:ring-0 text-sm text-gray-700 bg-white/50">
          <option value="">Semua Kategori</option>
          <option value="laptop">Laptop</option>
          <option value="kamera">Kamera</option>
          <option value="drone">Drone</option>
          <option value="sound-system">Sound System</option>
          <option value="lighting">Lighting</option>
          <option value="lainnya">Lainnya</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Kondisi</label>
        <select v-model="localFilters.condition" @change="emitFilters"
                class="w-full px-4 py-2.5 glass-input rounded-xl focus:ring-0 text-sm text-gray-700 bg-white/50">
          <option value="">Semua Kondisi</option>
          <option value="excellent">Sangat Baik</option>
          <option value="good">Baik</option>
          <option value="fair">Cukup</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Harga Maks/Hari</label>
        <input type="number" v-model.number="localFilters.maxPrice" @input="emitFilters"
               placeholder="Contoh: 100000"
               class="w-full px-4 py-2.5 glass-input rounded-xl focus:ring-0 text-sm text-gray-700 placeholder-gray-400">
      </div>
    </div>

    <div class="mt-4 flex justify-end">
      <button @click="clearFilters" class="text-sm text-gray-500 hover:text-primary-600 font-medium flex items-center space-x-1 transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        <span>Reset Filter</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['filter'])

const localFilters = reactive({
  category: '',
  condition: '',
  maxPrice: null
})

const emitFilters = () => {
  emit('filter', { ...localFilters })
}

const clearFilters = () => {
  localFilters.category = ''
  localFilters.condition = ''
  localFilters.maxPrice = null
  emitFilters()
}
</script>
