<template>
  <div class="animate-fade-in">
    <h1 class="page-title mb-8">Rental Masuk</h1>

    <div v-if="!loading && rentals.length > 0" class="flex flex-wrap gap-2 mb-6">
      <button v-for="tab in statusTabs" :key="tab.value"
              @click="activeStatus = tab.value"
              class="px-4 py-2 rounded-xl text-sm font-medium transition-all"
              :class="activeStatus === tab.value
                ? 'bg-gradient-to-r from-primary-500 to-teal-500 text-white shadow-lg shadow-primary-500/30'
                : 'glass-input text-gray-600 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-gray-700/80'">
        {{ tab.label }}
      </button>
    </div>

    <LoadingSpinner v-if="loading" text="Memuat rental..." />

    <div v-else-if="filteredRentals.length === 0" class="glass-card p-12 text-center">
      <div class="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <svg class="w-10 h-10 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <p class="text-gray-500 dark:text-gray-400 text-lg">Belum ada rental masuk</p>
    </div>

    <div v-else class="space-y-4">
      <RentalCard v-for="rental in filteredRentals" :key="rental.id" :rental="rental" showRenterInfo>
        <template #actions>
          <div v-if="rental.status === 'pending'" class="flex flex-col sm:flex-row gap-2">
            <button @click="handleStatus(rental, 'active')"
                    class="px-4 py-2.5 gradient-btn !text-sm !py-2">
              Setujui
            </button>
            <button @click="handleStatus(rental, 'cancelled')"
                    class="px-4 py-2.5 gradient-btn-danger !text-sm !py-2">
              Tolak
            </button>
          </div>
          <div v-else-if="rental.status === 'active'">
            <button @click="handleStatus(rental, 'completed')"
                    class="px-4 py-2.5 gradient-btn !text-sm !py-2">
              Selesai
            </button>
          </div>
          <div v-else class="text-sm text-gray-500 font-medium">
            {{ rental.status === 'completed' ? 'Selesai' : 'Dibatalkan' }}
          </div>
        </template>
      </RentalCard>
    </div>

    <PaginationBar :page="pagination.page" :totalPages="pagination.totalPages" @change="loadRentals" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { rentalsAPI } from '@/api/rentals'
import { useNotificationStore } from '@/stores/notification'
import RentalCard from '@/components/rentals/RentalCard.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import PaginationBar from '@/components/ui/PaginationBar.vue'

const notificationStore = useNotificationStore()

const rentals = ref([])
const loading = ref(true)
const activeStatus = ref('all')
const statusTabs = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' }
]
const pagination = reactive({
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0
})

const loadRentals = async (page = 1) => {
  loading.value = true
  try {
    const response = await rentalsAPI.getMyRentals(page, pagination.limit)
    rentals.value = response.data.rentals
    Object.assign(pagination, response.data.pagination)
  } catch (err) {
    notificationStore.error('Gagal memuat data rental')
  } finally {
    loading.value = false
  }
}

const handleStatus = async (rental, status) => {
  try {
    await rentalsAPI.updateRentalStatus(rental.id, status)
    const statusText = status === 'active' ? 'disetujui' : status === 'completed' ? 'selesai' : 'dibatalkan'
    notificationStore.success(`Rental berhasil ${statusText}`)
    rental.status = status
  } catch (err) {
    notificationStore.error(err.message || 'Gagal mengubah status rental')
  }
}

onMounted(() => loadRentals())

const filteredRentals = computed(() => {
  if (activeStatus.value === 'all') return rentals.value
  return rentals.value.filter(r => r.status === activeStatus.value)
})
</script>
