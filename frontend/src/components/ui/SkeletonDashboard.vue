<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="stat-card animate-fade-in" :style="{ animationDelay: `${(i - 1) * 100}ms` }">
        <div class="flex items-center">
          <div class="w-12 h-12 bg-gray-200/50 dark:bg-gray-700/50 rounded-xl animate-pulse"></div>
          <div class="ml-4 space-y-2">
            <div class="h-3 bg-gray-200/50 dark:bg-gray-700/50 rounded w-16 animate-pulse"></div>
            <div class="h-8 bg-gray-200/50 dark:bg-gray-700/50 rounded w-12 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="glass-card p-6 space-y-4 animate-fade-in" style="animation-delay: 300ms">
        <div class="h-5 bg-gray-200/50 dark:bg-gray-700/50 rounded w-32 animate-pulse"></div>
        <div v-for="i in 3" :key="i" class="h-12 bg-gray-200/50 dark:bg-gray-700/50 rounded-xl animate-pulse"></div>
      </div>
      <div class="glass-card p-6 space-y-4 animate-fade-in" style="animation-delay: 400ms">
        <div class="h-5 bg-gray-200/50 dark:bg-gray-700/50 rounded w-32 animate-pulse"></div>
        <div v-for="i in 3" :key="i" class="h-16 bg-gray-200/50 dark:bg-gray-700/50 rounded-xl animate-pulse"></div>
      </div>
    </div>
  </div>
</template>
