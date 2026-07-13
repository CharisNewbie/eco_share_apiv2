<template>
  <div class="max-w-4xl mx-auto animate-fade-in">
    <LoadingSpinner v-if="loading" text="Memuat detail item..." />

    <template v-else-if="item">
      <div class="glass-card overflow-hidden">
        <div class="md:flex">
          <div class="md:w-1/2 aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center relative overflow-hidden">
            <img v-if="item.image_url" :src="item.image_url" :alt="item.name" class="w-full h-full object-cover" loading="lazy">
            <div v-else class="text-gray-400 dark:text-gray-500">
              <svg class="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="absolute top-4 left-4 flex items-center space-x-2">
              <span class="px-3 py-1.5 text-xs font-semibold bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-lg text-gray-700 dark:text-gray-200">
                {{ item.category }}
              </span>
              <span class="badge text-xs" :class="conditionClass">
                {{ conditionLabel }}
              </span>
            </div>
          </div>

          <div class="p-8 md:w-1/2">
            <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3 font-['Poppins']">{{ item.name }}</h1>

            <p v-if="item.description" class="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{{ item.description }}</p>

            <div class="mb-6">
              <div class="text-4xl font-bold gradient-text font-['Poppins']">
                Rp{{ formatPrice(item.daily_rate) }}
                <span class="text-lg font-normal text-gray-500 dark:text-gray-400">/hari</span>
              </div>
            </div>

            <div class="mb-6 info-card">
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">Stok tersedia</p>
              <p class="font-semibold text-gray-800 dark:text-gray-100">
                <span class="text-primary-600 dark:text-primary-400 text-lg">{{ item.stock_available }}</span>
                <span class="text-gray-400"> dari {{ item.stock_total }}</span>
              </p>
            </div>

            <div v-if="item.owner" class="mb-6 info-card">
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">Pemilik</p>
              <div class="flex items-center space-x-3 mt-2">
                <UserAvatar :name="item.owner.name" size="sm" />
                <p class="font-semibold text-gray-800 dark:text-gray-100">{{ item.owner.name }}</p>
              </div>
            </div>

            <div v-if="authStore.isRenter && item.stock_available > 0">
              <h3 class="font-bold text-gray-800 dark:text-gray-100 mb-4 font-['Poppins']">Sewa Item Ini</h3>
              <form @submit.prevent="handleRent" class="space-y-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tanggal Mulai</label>
                  <input v-model="rentForm.start_date" type="date" required
                         :min="minDate"
                         class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200">
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tanggal Selesai</label>
                  <input v-model="rentForm.end_date" type="date" required
                         :min="rentForm.start_date || minDate"
                         class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200">
                </div>

                <div v-if="totalCost > 0" class="p-4 bg-gradient-to-r from-primary-50 to-teal-50 dark:from-primary-900/30 dark:to-teal-900/30 rounded-xl border border-primary-200/50 dark:border-primary-700/50">
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Biaya</p>
                  <p class="text-2xl font-bold gradient-text font-['Poppins']">Rp{{ formatPrice(totalCost) }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ totalDays }} hari x Rp{{ formatPrice(item.daily_rate) }}</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Catatan (opsional)</label>
                  <textarea v-model="rentForm.notes" rows="2"
                            class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400 resize-none"
                            placeholder="Catatan untuk pemilik..."></textarea>
                </div>

                <button type="submit" :disabled="rentLoading || !rentForm.start_date || !rentForm.end_date"
                        class="w-full gradient-btn !py-3.5">
                  <span v-if="rentLoading" class="flex items-center justify-center space-x-2">
                    <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Memproses...</span>
                  </span>
                  <span v-else>Sewa Sekarang</span>
                </button>
              </form>
            </div>

            <div v-else-if="authStore.isRenter && item.stock_available === 0" class="p-4 bg-red-50/80 dark:bg-red-900/30 rounded-xl border border-red-200/50 dark:border-red-800/50">
              <p class="text-red-600 dark:text-red-400 font-medium">Stok habis, tidak dapat disewa saat ini</p>
            </div>

            <div v-else-if="!authStore.isAuthenticated" class="p-4 info-card">
              <p class="text-gray-600 dark:text-gray-400">
                <router-link to="/login" class="font-semibold gradient-text hover:opacity-80 transition-opacity">Masuk</router-link>
                untuk menyewa item ini
              </p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { itemsAPI } from '@/api/items'
import { rentalsAPI } from '@/api/rentals'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import UserAvatar from '@/components/ui/UserAvatar.vue'
import { formatPrice } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const item = ref(null)
const loading = ref(true)
const rentLoading = ref(false)

const rentForm = reactive({
  start_date: '',
  end_date: '',
  notes: ''
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const totalDays = computed(() => {
  if (!rentForm.start_date || !rentForm.end_date) return 0
  const start = new Date(rentForm.start_date)
  const end = new Date(rentForm.end_date)
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
  return diff > 0 ? diff : 0
})

const totalCost = computed(() => {
  if (!item.value || !totalDays.value) return 0
  return totalDays.value * item.value.daily_rate
})

const conditionLabel = computed(() => {
  const labels = {
    excellent: 'Sangat Baik',
    good: 'Baik',
    fair: 'Cukup'
  }
  return labels[item.value?.item_condition] || ''
})

const conditionClass = computed(() => {
  const classes = {
    excellent: 'badge-success',
    good: 'badge-info',
    fair: 'badge-warning'
  }
  return classes[item.value?.item_condition] || ''
})

const handleRent = async () => {
  rentLoading.value = true
  try {
    await rentalsAPI.createRental({
      item_id: item.value.id,
      start_date: rentForm.start_date,
      end_date: rentForm.end_date,
      notes: rentForm.notes
    })
    notificationStore.success('Berhasil menyewa item!')
    router.push('/renter/rentals')
  } catch (err) {
    notificationStore.error(err.message || 'Gagal menyewa item')
  } finally {
    rentLoading.value = false
  }
}

onMounted(async () => {
  try {
    const response = await itemsAPI.getItem(route.params.id)
    item.value = response.data
  } catch (err) {
    notificationStore.error('Gagal memuat detail item')
    router.push('/renter/browse')
  } finally {
    loading.value = false
  }
})
</script>
