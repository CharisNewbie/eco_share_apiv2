<template>
  <div class="glass-card overflow-hidden animate-fade-in" :style="{ animationDelay: `${index * 80}ms` }">
    <div class="aspect-video bg-gray-200/50 dark:bg-gray-700/50 animate-pulse"></div>
    <div class="p-5 space-y-3">
      <div class="flex justify-between">
        <div class="h-4 bg-gray-200/50 dark:bg-gray-700/50 rounded w-20 animate-pulse"></div>
        <div class="h-4 bg-gray-200/50 dark:bg-gray-700/50 rounded w-16 animate-pulse"></div>
      </div>
      <div class="h-5 bg-gray-200/50 dark:bg-gray-700/50 rounded w-3/4 animate-pulse"></div>
      <div class="h-4 bg-gray-200/50 dark:bg-gray-700/50 rounded w-full animate-pulse"></div>
      <div class="h-4 bg-gray-200/50 dark:bg-gray-700/50 rounded w-2/3 animate-pulse"></div>
      <div class="flex justify-between items-center pt-2">
        <div class="h-6 bg-gray-200/50 dark:bg-gray-700/50 rounded w-24 animate-pulse"></div>
        <div class="h-4 bg-gray-200/50 dark:bg-gray-700/50 rounded w-16 animate-pulse"></div>
      </div>
      <div class="h-10 bg-gray-200/50 dark:bg-gray-700/50 rounded-xl animate-pulse mt-3"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  index: { type: Number, default: 0 }
})
</script>
