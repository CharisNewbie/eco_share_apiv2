<template>
  <div class="animate-fade-in">
    <h1 class="page-title mb-8">Dashboard Pemilik</h1>

    <SkeletonDashboard v-if="loading" />

    <template v-else>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="stat-card group cursor-pointer">
          <div class="flex items-center">
            <div class="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300 group-hover:scale-110">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Items</p>
              <p class="text-3xl font-bold text-gray-800 dark:text-gray-100 font-['Poppins']">{{ animatedTotalItems }}</p>
            </div>
          </div>
        </div>

        <div class="stat-card group cursor-pointer">
          <div class="flex items-center">
            <div class="p-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg shadow-amber-400/30 group-hover:shadow-amber-400/50 transition-all duration-300 group-hover:scale-110">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-500 dark:text-gray-400 font-medium">Menunggu</p>
              <p class="text-3xl font-bold text-gray-800 dark:text-gray-100 font-['Poppins']">{{ animatedPendingRentals }}</p>
            </div>
          </div>
        </div>

        <div class="stat-card group cursor-pointer">
          <div class="flex items-center">
            <div class="p-4 bg-gradient-to-br from-primary-500 to-teal-500 rounded-xl shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-110">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-500 dark:text-gray-400 font-medium">Aktif</p>
              <p class="text-3xl font-bold text-gray-800 dark:text-gray-100 font-['Poppins']">{{ animatedActiveRentals }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div class="lg:col-span-2 glass-card p-6">
          <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 font-['Poppins']">Grafik Rental</h2>
          <RentalChart :data="chartData" :height="250" />
        </div>

        <div class="glass-card p-6">
          <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 font-['Poppins']">Status Rental</h2>
          <RentalChart type="doughnut" :data="doughnutData" :height="250" :options="doughnutOptions" />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="glass-card p-6">
          <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 font-['Poppins']">Aksi Cepat</h2>
          <div class="space-y-3">
            <router-link to="/owner/items/new"
                        class="block w-full text-left px-5 py-4 bg-gradient-to-r from-primary-500 to-teal-500 text-white rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 font-medium">
              + Tambah Item Baru
            </router-link>
            <router-link to="/owner/items"
                        class="block w-full text-left px-5 py-4 glass-input rounded-xl hover:bg-white/80 dark:hover:bg-gray-700/80 transition-all font-medium text-gray-700 dark:text-gray-200">
              Kelola Items
            </router-link>
            <router-link to="/owner/rentals"
                        class="block w-full text-left px-5 py-4 glass-input rounded-xl hover:bg-white/80 dark:hover:bg-gray-700/80 transition-all font-medium text-gray-700 dark:text-gray-200">
              Lihat Rental Masuk
            </router-link>
          </div>
        </div>

        <div class="glass-card p-6">
          <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 font-['Poppins']">Rental Terbaru</h2>
          <div v-if="recentRentals.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
            Belum ada rental
          </div>
          <div v-else class="space-y-3">
            <div v-for="rental in recentRentals" :key="rental.id"
                 class="p-4 glass-input rounded-xl">
              <div class="flex justify-between items-start">
                <div>
                  <p class="font-semibold text-gray-800 dark:text-gray-100">{{ rental.item?.name }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ rental.renter?.name }}</p>
                </div>
                <span class="px-3 py-1 text-xs font-semibold rounded-full"
                      :class="rental.status === 'pending' ? 'badge-warning' : 'badge-success'">
                  {{ rental.status === 'pending' ? 'Menunggu' : 'Aktif' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { itemsAPI } from '@/api/items'
import { rentalsAPI } from '@/api/rentals'
import { useNotificationStore } from '@/stores/notification'
import { useCounter } from '@/composables/useCounter'
import SkeletonDashboard from '@/components/ui/SkeletonDashboard.vue'
import RentalChart from '@/components/charts/RentalChart.vue'

const notificationStore = useNotificationStore()

const stats = reactive({
  totalItems: 0,
  pendingRentals: 0,
  activeRentals: 0
})

const { current: animatedTotalItems } = useCounter(stats.totalItems, 1000)
const { current: animatedPendingRentals } = useCounter(stats.pendingRentals, 1000)
const { current: animatedActiveRentals } = useCounter(stats.activeRentals, 1000)

const recentRentals = ref([])
const loading = ref(true)

const chartData = computed(() => ({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
  datasets: [{
    label: 'Rental',
    data: [12, 19, 8, 15, 22, 14],
    borderColor: '#22c55e',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

const doughnutData = computed(() => ({
  labels: ['Menunggu', 'Aktif', 'Selesai', 'Dibatalkan'],
  datasets: [{
    data: [stats.pendingRentals, stats.activeRentals, 5, 1],
    backgroundColor: [
      'rgba(234, 179, 8, 0.8)',
      'rgba(34, 197, 94, 0.8)',
      'rgba(59, 130, 246, 0.8)',
      'rgba(239, 68, 68, 0.8)'
    ],
    borderWidth: 0
  }]
}))

const doughnutOptions = {
  plugins: {
    legend: {
      display: true,
      position: 'bottom'
    }
  },
  cutout: '60%'
}

onMounted(async () => {
  try {
    const [itemsRes, rentalsRes] = await Promise.all([
      itemsAPI.getMyItems(),
      rentalsAPI.getMyRentals(1, 5)
    ])

    stats.totalItems = itemsRes.data.length
    animatedTotalItems.value = stats.totalItems

    const rentals = rentalsRes.data.rentals
    stats.pendingRentals = rentals.filter(r => r.status === 'pending').length
    stats.activeRentals = rentals.filter(r => r.status === 'active').length
    animatedPendingRentals.value = stats.pendingRentals
    animatedActiveRentals.value = stats.activeRentals

    recentRentals.value = rentals.slice(0, 3)
  } catch (err) {
    notificationStore.error('Gagal memuat data dashboard')
  } finally {
    loading.value = false
  }
})
</script>
