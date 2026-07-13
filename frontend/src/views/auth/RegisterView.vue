<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12">
    <div class="w-full max-w-md animate-fade-in">
      <div class="text-center mb-8">
        <div class="w-20 h-20 bg-gradient-to-br from-primary-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-500/30 animate-float">
          <span class="text-white font-bold text-3xl font-['Poppins']">ES</span>
        </div>
        <h1 class="text-3xl font-bold font-['Poppins'] gradient-text">Daftar ke Eco Share</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-2">Buat akun baru</p>
      </div>

      <form @submit.prevent="handleRegister" class="glass-card p-8">
        <div v-if="error" class="mb-6 p-4 bg-red-50/80 dark:bg-red-900/30 backdrop-blur border border-red-200/50 dark:border-red-800/50 rounded-xl text-red-600 dark:text-red-400 text-sm flex items-center space-x-3">
          <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
          <span>{{ error }}</span>
        </div>

        <div class="mb-4">
          <label for="name" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nama Lengkap</label>
          <input id="name" v-model="form.name" type="text" required
                 class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                 :class="{ 'border-red-500 dark:border-red-500': nameError }"
                 placeholder="Masukkan nama"
                 @blur="nameError = validateRequired(form.name, 'Nama')">
          <p v-if="nameError" class="mt-1 text-xs text-red-500">{{ nameError }}</p>
        </div>

        <div class="mb-4">
          <label for="email" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email</label>
          <input id="email" v-model="form.email" type="email" required
                 class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                 :class="{ 'border-red-500 dark:border-red-500': emailError }"
                 placeholder="Masukkan email"
                 @blur="emailError = validateEmail(form.email)">
          <p v-if="emailError" class="mt-1 text-xs text-red-500">{{ emailError }}</p>
        </div>

        <div class="mb-4">
          <label for="password" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
          <div class="relative">
            <input id="password" v-model="form.password"
                   :type="showPassword ? 'text' : 'password'" required minlength="6"
                   class="w-full px-4 py-3 pr-12 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                   :class="{ 'border-red-500 dark:border-red-500': passwordError }"
                   placeholder="Minimal 6 karakter"
                   @blur="passwordError = validatePassword(form.password, 6)">
            <button type="button" @click="showPassword = !showPassword"
                    class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          <p v-if="passwordError" class="mt-1 text-xs text-red-500">{{ passwordError }}</p>
        </div>

        <div class="mb-6">
          <label for="phone" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">No. Telepon</label>
          <input id="phone" v-model="form.phone" type="tel"
                 class="w-full px-4 py-3 glass-input rounded-xl focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                 placeholder="Masukkan no. telepon">
        </div>

        <div class="mb-6">
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Saya ingin menjadi:</label>
          <div class="grid grid-cols-2 gap-4">
            <button type="button" @click="form.role = 'renter'"
                    class="p-5 border-2 rounded-xl text-center transition-all duration-300"
                    :class="form.role === 'renter' ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/30 shadow-lg shadow-primary-500/20' : 'border-white/30 dark:border-gray-600/30 bg-white/30 dark:bg-gray-700/30 hover:border-white/50 dark:hover:border-gray-500/50 hover:bg-white/50 dark:hover:bg-gray-600/30'">
              <div class="text-3xl mb-2">🔍</div>
              <div class="font-bold text-gray-800 dark:text-gray-100">Penyewa</div>
              <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">Sewa peralatan</div>
            </button>
            <button type="button" @click="form.role = 'owner'"
                    class="p-5 border-2 rounded-xl text-center transition-all duration-300"
                    :class="form.role === 'owner' ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/30 shadow-lg shadow-primary-500/20' : 'border-white/30 dark:border-gray-600/30 bg-white/30 dark:bg-gray-700/30 hover:border-white/50 dark:hover:border-gray-500/50 hover:bg-white/50 dark:hover:bg-gray-600/30'">
              <div class="text-3xl mb-2">📦</div>
              <div class="font-bold text-gray-800 dark:text-gray-100">Pemilik</div>
              <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">Sewakan barang</div>
            </button>
          </div>
        </div>

        <button type="submit" :disabled="loading || !form.role"
                class="w-full gradient-btn text-base">
          <span v-if="loading" class="flex items-center justify-center space-x-2">
            <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Mendaftar...</span>
          </span>
          <span v-else>Daftar</span>
        </button>

        <div class="mt-6 text-center">
          <p class="text-sm text-gray-500 dark:text-gray-400">
            Sudah punya akun?
            <router-link to="/login" class="font-semibold gradient-text hover:opacity-80 transition-opacity">
              Masuk disini
            </router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'
import { useValidation } from '@/composables/useValidation'

const router = useRouter()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const { validateEmail, validatePassword, validateRequired } = useValidation()

const form = reactive({
  name: '',
  email: '',
  password: '',
  phone: '',
  role: ''
})

const loading = ref(false)
const error = ref(null)
const showPassword = ref(false)
const nameError = ref('')
const emailError = ref('')
const passwordError = ref('')

const handleRegister = async () => {
  nameError.value = validateRequired(form.name, 'Nama')
  emailError.value = validateEmail(form.email)
  passwordError.value = validatePassword(form.password, 6)

  if (!form.role) {
    error.value = 'Pilih peran Anda (Penyewa atau Pemilik)'
    return
  }

  if (nameError.value || emailError.value || passwordError.value) return

  loading.value = true
  error.value = null

  try {
    await authStore.register({
      name: form.name,
      email: form.email,
      password: form.password,
      phone: form.phone,
      role: form.role
    })
    notificationStore.success('Registrasi berhasil! Silakan login.')
    router.push('/login')
  } catch (err) {
    error.value = err.message || 'Registrasi gagal'
    notificationStore.error(error.value)
  } finally {
    loading.value = false
  }
}
</script>
