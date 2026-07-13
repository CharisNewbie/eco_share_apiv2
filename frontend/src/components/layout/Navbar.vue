<template>
  <nav class="glass sticky top-0 z-50 border-b border-white/20 dark:border-white/10">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <router-link to="/" class="flex items-center space-x-3 group">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-110">
            <span class="text-white font-bold text-sm">ES</span>
          </div>
          <span class="text-xl font-bold font-['Poppins'] gradient-text hidden sm:block">Eco Share</span>
        </router-link>

        <div class="hidden md:flex items-center space-x-2">
          <ThemeToggle />
          <template v-if="authStore.isAuthenticated">
            <div class="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2"></div>
            <router-link to="/profile" class="flex items-center space-x-2 p-1 rounded-xl hover:bg-white/50 dark:hover:bg-gray-700/50 transition-all">
              <UserAvatar :name="authStore.user?.name || 'U'" size="sm" />
              <span class="text-sm font-medium text-gray-700 dark:text-gray-200">{{ authStore.user?.name }}</span>
            </router-link>
            <span class="px-3 py-1 text-xs font-semibold rounded-full"
                  :class="authStore.isOwner ? 'badge-info' : 'badge-success'">
              {{ authStore.isOwner ? 'Pemilik' : 'Penyewa' }}
            </span>
            <div class="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2"></div>
            <router-link v-if="authStore.isOwner" to="/owner/dashboard"
                        class="px-3 py-2 text-sm font-medium rounded-lg transition-all"
                        :class="isActive('/owner/dashboard') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/20'">
              Dashboard
            </router-link>
            <router-link v-if="authStore.isOwner" to="/owner/items"
                        class="px-3 py-2 text-sm font-medium rounded-lg transition-all"
                        :class="isActive('/owner/items') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/20'">
              Items
            </router-link>
            <router-link v-if="authStore.isOwner" to="/owner/rentals"
                        class="px-3 py-2 text-sm font-medium rounded-lg transition-all"
                        :class="isActive('/owner/rentals') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/20'">
              Rentals
            </router-link>
            <router-link v-if="authStore.isRenter" to="/renter/browse"
                        class="px-3 py-2 text-sm font-medium rounded-lg transition-all"
                        :class="isActive('/renter/browse') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/20'">
              Browse
            </router-link>
            <router-link v-if="authStore.isRenter" to="/renter/rentals"
                        class="px-3 py-2 text-sm font-medium rounded-lg transition-all"
                        :class="isActive('/renter/rentals') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/20'">
              My Rentals
            </router-link>
            <button @click="handleLogout"
                    class="px-3 py-2 text-sm font-medium text-red-500 hover:text-red-600 rounded-lg hover:bg-red-50/50 dark:hover:bg-red-900/20 transition-all">
              Logout
            </button>
          </template>
          <template v-else>
            <router-link to="/login"
                        class="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-primary-50/50 dark:hover:bg-primary-900/20 transition-all">
              Login
            </router-link>
            <router-link to="/register"
                        class="gradient-btn text-sm !py-2 !px-4">
              Register
            </router-link>
          </template>
        </div>

        <div class="flex items-center space-x-2 md:hidden">
          <ThemeToggle />
          <button @click="mobileMenuOpen = !mobileMenuOpen" class="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-gray-700/50 transition-all">
            <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <transition name="slide">
        <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t border-white/20 dark:border-white/10">
          <template v-if="authStore.isAuthenticated">
            <div class="space-y-1">
              <div class="px-3 py-2 flex items-center space-x-3">
                <UserAvatar :name="authStore.user?.name || 'U'" size="md" />
                <span class="text-sm font-semibold text-gray-700 dark:text-gray-200">{{ authStore.user?.name }}</span>
              </div>
              <router-link v-if="authStore.isOwner" to="/owner/dashboard"
                          class="block px-3 py-2 rounded-lg transition-all"
                          :class="isActive('/owner/dashboard') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30 font-medium' : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50'"
                          @click="mobileMenuOpen = false">
                Dashboard
              </router-link>
              <router-link v-if="authStore.isOwner" to="/owner/items"
                          class="block px-3 py-2 rounded-lg transition-all"
                          :class="isActive('/owner/items') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30 font-medium' : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50'"
                          @click="mobileMenuOpen = false">
                Items
              </router-link>
              <router-link v-if="authStore.isOwner" to="/owner/rentals"
                          class="block px-3 py-2 rounded-lg transition-all"
                          :class="isActive('/owner/rentals') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30 font-medium' : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50'"
                          @click="mobileMenuOpen = false">
                Rentals
              </router-link>
              <router-link v-if="authStore.isRenter" to="/renter/browse"
                          class="block px-3 py-2 rounded-lg transition-all"
                          :class="isActive('/renter/browse') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30 font-medium' : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50'"
                          @click="mobileMenuOpen = false">
                Browse
              </router-link>
              <router-link v-if="authStore.isRenter" to="/renter/rentals"
                          class="block px-3 py-2 rounded-lg transition-all"
                          :class="isActive('/renter/rentals') ? 'text-primary-600 dark:text-primary-400 bg-primary-50/80 dark:bg-primary-900/30 font-medium' : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50'"
                          @click="mobileMenuOpen = false">
                My Rentals
              </router-link>
              <router-link to="/profile"
                          class="block px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-lg transition-all"
                          @click="mobileMenuOpen = false">
                Profile
              </router-link>
              <button @click="handleLogout"
                      class="w-full text-left px-3 py-2 text-red-500 hover:bg-red-50/50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                Logout
              </button>
            </div>
          </template>
          <template v-else>
            <div class="space-y-1">
              <router-link to="/login"
                          class="block px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-lg transition-all"
                          @click="mobileMenuOpen = false">
                Login
              </router-link>
              <router-link to="/register"
                          class="block px-3 py-2 text-primary-600 font-medium hover:bg-primary-50/50 dark:hover:bg-primary-900/20 rounded-lg transition-all"
                          @click="mobileMenuOpen = false">
                Register
              </router-link>
            </div>
          </template>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import UserAvatar from '@/components/ui/UserAvatar.vue'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()
const mobileMenuOpen = ref(false)

const isActive = (path) => route.path.startsWith(path)

const handleLogout = () => {
  authStore.logout()
  mobileMenuOpen.value = false
  router.push('/login')
}
</script>
