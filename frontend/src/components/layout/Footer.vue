<template>
  <footer class="glass mt-auto border-t border-white/20">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row justify-between items-center">
        <div class="flex items-center space-x-3 mb-4 md:mb-0">
          <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-teal-500 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xs">ES</span>
          </div>
          <span class="text-gray-700 dark:text-gray-300 font-semibold font-['Poppins']">Eco Share</span>
        </div>
        <div class="flex gap-6 text-sm text-gray-500 dark:text-gray-400 mb-4 md:mb-0">
          <router-link to="/" class="hover:text-primary-600 transition-colors">Beranda</router-link>
          <router-link to="/register" class="hover:text-primary-600 transition-colors">Daftar</router-link>
          <router-link to="/login" class="hover:text-primary-600 transition-colors">Login</router-link>
        </div>
        <div class="text-gray-500 dark:text-gray-400 text-sm">
          &copy; {{ currentYear }} <span class="gradient-text font-semibold">Eco Share</span>. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>
