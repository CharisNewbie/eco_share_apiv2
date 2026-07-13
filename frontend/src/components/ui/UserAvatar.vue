<template>
  <img v-if="imageUrl" :src="imageUrl" :alt="name"
       class="rounded-full object-cover flex-shrink-0"
       :class="sizeClass"
       @error="imgError = true" />
  <div v-else class="rounded-full flex items-center justify-center font-bold text-white flex-shrink-0"
       :class="[sizeClass, gradientClass]">
    {{ initials }}
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    default: null
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  }
})

const imgError = ref(false)

const initials = computed(() => {
  if (!props.name) return '?'
  const parts = props.name.split(' ').filter(Boolean)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return parts[0].substring(0, 2).toUpperCase()
})

const sizeClass = computed(() => {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl'
  }
  return sizes[props.size]
})

const gradientClass = computed(() => {
  const gradients = [
    'bg-gradient-to-br from-primary-500 to-teal-500',
    'bg-gradient-to-br from-blue-500 to-indigo-500',
    'bg-gradient-to-br from-purple-500 to-pink-500',
    'bg-gradient-to-br from-amber-500 to-orange-500',
    'bg-gradient-to-br from-rose-500 to-red-500'
  ]
  const hash = props.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return gradients[hash % gradients.length]
})
</script>
