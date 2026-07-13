<template>
  <div class="max-w-2xl mx-auto animate-fade-in">
    <h1 class="page-title mb-8">
      {{ isEdit ? 'Edit Item' : 'Tambah Item Baru' }}
    </h1>

    <form @submit.prevent="handleSubmit" class="glass-card p-8">
      <div v-if="error" class="mb-6 p-4 bg-red-50/80 dark:bg-red-900/30 backdrop-blur border border-red-200/50 dark:border-red-800/50 rounded-xl text-red-600 dark:text-red-400 text-sm flex items-center space-x-3">
        <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
        <span>{{ error }}</span>
      </div>

      <div v-if="form.image_url" class="mb-5">
        <img :src="form.image_url" alt="Preview" class="w-full h-48 object-cover rounded-xl" @error="$event.target.style.display='none'">
      </div>

      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nama Item *</label>
        <input v-model="form.name" type="text" required
               class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
               placeholder="Contoh: Kamera Canon EOS R5">
      </div>

      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Deskripsi</label>
        <textarea v-model="form.description" rows="3"
                  class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400 resize-none"
                  placeholder="Deskripsi singkat tentang item"></textarea>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Kategori *</label>
          <select v-model="form.category" required
                  class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-700/50">
            <option value="">Pilih Kategori</option>
            <option value="laptop">Laptop</option>
            <option value="kamera">Kamera</option>
            <option value="drone">Drone</option>
            <option value="sound-system">Sound System</option>
            <option value="lighting">Lighting</option>
            <option value="lainnya">Lainnya</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Kondisi *</label>
          <select v-model="form.item_condition" required
                  class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-700/50">
            <option value="">Pilih Kondisi</option>
            <option value="excellent">Sangat Baik</option>
            <option value="good">Baik</option>
            <option value="fair">Cukup</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Harga Sewa/Hari (Rp) *</label>
          <input v-model.number="form.daily_rate" type="number" required min="0"
                 class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                 placeholder="Contoh: 50000">
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Total Stok *</label>
          <input v-model.number="form.stock_total" type="number" required min="1"
                 class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                 placeholder="Contoh: 5">
        </div>
      </div>

      <div class="mb-8">
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">URL Gambar</label>
        <input v-model="form.image_url" type="url"
               class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
               placeholder="https://contoh.com/gambar.jpg">
      </div>

      <div class="flex flex-col sm:flex-row justify-end gap-3">
        <router-link to="/owner/items"
                    class="px-6 py-3 text-gray-700 glass-input rounded-xl hover:bg-white/80 text-center font-medium transition-all">
          Batal
        </router-link>
        <button type="submit" :disabled="loading"
                class="gradient-btn">
          <span v-if="loading" class="flex items-center justify-center space-x-2">
            <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ isEdit ? 'Menyimpan...' : 'Membuat...' }}</span>
          </span>
          <span v-else>{{ isEdit ? 'Simpan Perubahan' : 'Buat Item' }}</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { itemsAPI } from '@/api/items'
import { useNotificationStore } from '@/stores/notification'

const router = useRouter()
const route = useRoute()
const notificationStore = useNotificationStore()

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  description: '',
  category: '',
  item_condition: '',
  daily_rate: null,
  stock_total: null,
  image_url: ''
})

const loading = ref(false)
const error = ref(null)

onMounted(async () => {
  if (isEdit.value) {
    try {
      const response = await itemsAPI.getItem(route.params.id)
      const item = response.data
      form.name = item.name
      form.description = item.description || ''
      form.category = item.category
      form.item_condition = item.item_condition
      form.daily_rate = item.daily_rate
      form.stock_total = item.stock_total
      form.image_url = item.image_url || ''
    } catch (err) {
      notificationStore.error('Gagal memuat data item')
      router.push('/owner/items')
    }
  }
})

const handleSubmit = async () => {
  loading.value = true
  error.value = null

  try {
    const itemData = {
      name: form.name,
      description: form.description,
      category: form.category,
      item_condition: form.item_condition,
      daily_rate: form.daily_rate,
      stock_total: form.stock_total,
      image_url: form.image_url
    }

    if (isEdit.value) {
      await itemsAPI.updateItem(route.params.id, itemData)
      notificationStore.success('Item berhasil diperbarui')
    } else {
      await itemsAPI.createItem(itemData)
      notificationStore.success('Item berhasil dibuat')
    }

    router.push('/owner/items')
  } catch (err) {
    error.value = err.message || 'Gagal menyimpan item'
    notificationStore.error(error.value)
  } finally {
    loading.value = false
  }
}
</script>
