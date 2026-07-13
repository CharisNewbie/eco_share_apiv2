<template>
  <div v-if="totalPages > 1" class="mt-8 flex justify-center">
    <div class="flex items-center space-x-2">
      <button @click="$emit('change', page - 1)" :disabled="page <= 1"
              class="w-10 h-10 rounded-xl text-sm font-medium transition-all duration-300 glass-input hover:bg-white/80 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed">
        <svg class="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button v-for="p in visiblePages" :key="p"
              @click="$emit('change', p)"
              class="w-10 h-10 rounded-xl text-sm font-medium transition-all duration-300"
              :class="p === page
                ? 'bg-gradient-to-r from-primary-500 to-teal-500 text-white shadow-lg shadow-primary-500/30'
                : 'glass-input hover:bg-white/80 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300'">
        {{ p }}
      </button>
      <button @click="$emit('change', page + 1)" :disabled="page >= totalPages"
              class="w-10 h-10 rounded-xl text-sm font-medium transition-all duration-300 glass-input hover:bg-white/80 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed">
        <svg class="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true }
})

defineEmits(['change'])

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, props.page + 2)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})
</script>
