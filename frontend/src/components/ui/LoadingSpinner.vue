<template>
  <div class="flex justify-center items-center" :class="wrapperClass">
    <div class="relative" :class="sizeClass">
      <div class="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
      <div class="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500 border-r-teal-500 animate-spin"></div>
    </div>
    <span v-if="text" class="ml-4 text-gray-600 font-medium">{{ text }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  text: {
    type: String,
    default: ''
  },
  wrapperClass: {
    type: String,
    default: 'py-8'
  }
})

const sizeClass = computed(() => {
  const sizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }
  return sizes[props.size]
})
</script>
