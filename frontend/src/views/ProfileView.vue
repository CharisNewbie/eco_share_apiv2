<template>
  <div class="max-w-2xl mx-auto animate-fade-in">
    <h1 class="page-title mb-8">Profil Saya</h1>

    <div class="glass-card p-8">
      <div v-if="success" class="mb-6 p-4 bg-green-50/80 dark:bg-green-900/30 backdrop-blur border border-green-200/50 dark:border-green-800/50 rounded-xl text-green-600 dark:text-green-400 text-sm flex items-center space-x-3">
        <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        <span>{{ success }}</span>
      </div>

      <div v-if="error" class="mb-6 p-4 bg-red-50/80 dark:bg-red-900/30 backdrop-blur border border-red-200/50 dark:border-red-800/50 rounded-xl text-red-600 dark:text-red-400 text-sm flex items-center space-x-3">
        <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
        <span>{{ error }}</span>
      </div>

      <form @submit.prevent="handleUpdate">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nama</label>
            <input v-model="form.name" type="text"
                   class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200">
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input :value="authStore.user?.email" type="email" disabled
                   class="w-full px-4 py-3 glass-input rounded-xl bg-gray-100/50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 cursor-not-allowed">
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">No. Telepon</label>
            <input v-model="form.phone" type="tel"
                   class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                   placeholder="Masukkan no. telepon">
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Peran</label>
            <input :value="authStore.isOwner ? 'Pemilik' : 'Penyewa'" type="text" disabled
                   class="w-full px-4 py-3 glass-input rounded-xl bg-gray-100/50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 cursor-not-allowed">
          </div>
        </div>

        <div class="mb-8">
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Alamat</label>
          <textarea v-model="form.address" rows="3"
                    class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400 resize-none"
                    placeholder="Masukkan alamat"></textarea>
        </div>

        <div class="flex justify-end">
          <button type="submit" :disabled="loading"
                  class="gradient-btn">
            <span v-if="loading" class="flex items-center justify-center space-x-2">
              <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Menyimpan...</span>
            </span>
            <span v-else>Simpan Perubahan</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const form = reactive({
  name: '',
  phone: '',
  address: ''
})

const loading = ref(false)
const error = ref(null)
const success = ref(null)

onMounted(() => {
  if (authStore.user) {
    form.name = authStore.user.name || ''
    form.phone = authStore.user.phone || ''
    form.address = authStore.user.address || ''
  }
})

const handleUpdate = async () => {
  loading.value = true
  error.value = null
  success.value = null

  try {
    await authStore.updateProfile({
      name: form.name,
      phone: form.phone,
      address: form.address
    })
    success.value = 'Profil berhasil diperbarui'
    notificationStore.success(success.value)
  } catch (err) {
    error.value = err.message || 'Gagal memperbarui profil'
    notificationStore.error(error.value)
  } finally {
    loading.value = false
  }
}
</script>
