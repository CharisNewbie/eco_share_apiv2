<template>
  <div class="min-h-screen relative overflow-hidden">
    <div class="relative z-10">
      <div class="container mx-auto px-4">
        <nav class="flex justify-between items-center py-6">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <span class="text-white font-bold text-sm">ES</span>
            </div>
            <span class="text-xl font-bold font-['Poppins'] gradient-text">Eco Share</span>
          </div>
          <div class="flex items-center space-x-3">
            <router-link to="/login" class="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 rounded-lg hover:bg-white/50 transition-all">
              Login
            </router-link>
            <router-link to="/register" class="gradient-btn !py-2 !px-4 text-sm">
              Register
            </router-link>
          </div>
        </nav>
      </div>

      <section class="container mx-auto px-4 pt-16 pb-24">
        <div class="text-center max-w-4xl mx-auto">
          <div class="inline-block px-4 py-2 glass-card text-sm text-primary-600 font-medium mb-6 animate-fade-in-down">
            Platform Rental #1 di Indonesia
          </div>

          <h1 class="text-5xl md:text-7xl font-bold font-['Poppins'] mb-6 leading-tight animate-fade-in">
            <span class="gradient-text">Sewa Peralatan</span>
            <br>
            <span class="text-gray-800 dark:text-gray-100">Elektronik dengan Mudah</span>
          </h1>

          <p class="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Temukan peralatan elektronik berkualitas untuk kebutuhan Anda.
            Kamera, laptop, drone, dan masih banyak lagi.
          </p>

          <div class="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in">
            <router-link to="/register" class="gradient-btn text-lg !py-4 !px-8">
              Mulai Sewa Sekarang
            </router-link>
            <router-link to="/register" class="gradient-btn-outline text-lg !py-4 !px-8">
              Jadi Pemilik
            </router-link>
          </div>
        </div>

        <div class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div v-for="stat in stats" :key="stat.label" class="text-center animate-fade-in">
            <div class="text-3xl md:text-4xl font-bold gradient-text font-['Poppins']">
              {{ stat.value }}+
            </div>
            <div class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ stat.label }}</div>
          </div>
        </div>
      </section>

      <section class="container mx-auto px-4 pb-24">
        <h2 class="text-3xl font-bold text-center font-['Poppins'] text-gray-800 dark:text-gray-100 mb-12">
          Kenapa Pilih <span class="gradient-text">Eco Share</span>?
        </h2>

        <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div v-for="(feature, index) in features" :key="index"
               class="glass-card-hover p-8 text-center transition-all duration-300">
            <div class="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
                 :class="feature.bgClass">
              <component :is="feature.icon" class="w-8 h-8" :class="feature.iconClass" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 font-['Poppins']">{{ feature.title }}</h3>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ feature.desc }}</p>
          </div>
        </div>
      </section>

      <section class="container mx-auto px-4 pb-24">
        <div class="glass-card p-12 text-center max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold font-['Poppins'] text-gray-800 dark:text-gray-100 mb-4">
            Siap Memulai?
          </h2>
          <p class="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto">
            Bergabung dengan ribuan pengguna yang sudah mempercayai Eco Share untuk kebutuhan rental peralatan mereka.
          </p>
          <router-link to="/register" class="gradient-btn text-lg !py-4 !px-10">
            Daftar Gratis Sekarang
          </router-link>
        </div>
      </section>

      <footer class="glass border-t border-white/20 py-8">
        <div class="container mx-auto px-4 text-center">
          <div class="flex items-center justify-center space-x-3 mb-4">
            <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-xs">ES</span>
            </div>
            <span class="font-bold font-['Poppins'] gradient-text">Eco Share</span>
          </div>
          <p class="text-gray-500 dark:text-gray-400 text-sm">&copy; {{ currentYear }} Eco Share. All rights reserved.</p>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { h, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const currentYear = new Date().getFullYear()

const LightningIcon = (_, { attrs }) => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', ...attrs }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M13 10V3L4 14h7v7l9-11h-7z' })
])

const ShieldIcon = (_, { attrs }) => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', ...attrs }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' })
])

const CoinIcon = (_, { attrs }) => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', ...attrs }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })
])

const stats = [
  { value: '500', label: 'Items Tersedia' },
  { value: '1000', label: 'Pengguna Aktif' },
  { value: '5000', label: 'Rental Selesai' },
  { value: '50', label: 'Kota Terjangkau' }
]

const features = [
  {
    icon: LightningIcon,
    title: 'Mudah & Cepat',
    desc: 'Sewa peralatan dalam hitungan menit. Proses yang simpel dan tidak ribet.',
    bgClass: 'bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30',
    iconClass: 'text-amber-600 dark:text-amber-400'
  },
  {
    icon: ShieldIcon,
    title: 'Aman Terjamin',
    desc: 'Setiap transaksi terlindungi. Asuransi tersedia untuk semua peralatan.',
    bgClass: 'bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30',
    iconClass: 'text-blue-600 dark:text-blue-400'
  },
  {
    icon: CoinIcon,
    title: 'Harga Terjangkau',
    desc: 'Harga sewa kompetitif tanpa biaya tersembunyi. Hemat hingga 70%.',
    bgClass: 'bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30',
    iconClass: 'text-green-600 dark:text-green-400'
  }
]

onMounted(() => {
  if (authStore.isAuthenticated) {
    if (authStore.isOwner) {
      router.push('/owner/dashboard')
    } else {
      router.push('/renter/browse')
    }
  }
})
</script>
