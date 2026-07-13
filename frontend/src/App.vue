<template>
  <div class="min-h-screen relative">
    <div class="floating-orbs"></div>
    <Navbar />
    <main class="container mx-auto px-4 py-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <Footer />
    <NotificationToast />
  </div>
</template>

<script setup>
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import NotificationToast from '@/components/ui/NotificationToast.vue'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { onMounted } from 'vue'

const authStore = useAuthStore()
const themeStore = useThemeStore()

onMounted(async () => {
  themeStore.initTheme()

  if (authStore.token) {
    try {
      await authStore.fetchProfile()
    } catch (error) {
      authStore.logout()
    }
  }
})
</script>
