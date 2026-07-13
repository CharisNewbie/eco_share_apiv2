<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
          <div class="fixed inset-0 transition-opacity bg-black/40 backdrop-blur-sm" @click="close"></div>

          <div class="relative w-full max-w-md p-6 mx-auto glass-card animate-scale-in">
            <div class="flex items-center justify-between mb-5">
              <h3 class="text-xl font-bold text-gray-900 font-['Poppins']">{{ title }}</h3>
              <button @click="close" class="text-gray-400 hover:text-gray-600 p-2 rounded-xl hover:bg-white/50 transition-all">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>

            <div class="mb-6">
              <slot></slot>
            </div>

            <div class="flex justify-end space-x-3">
              <button v-if="showCancel" @click="close"
                      class="px-5 py-2.5 text-sm font-semibold text-gray-700 glass-input rounded-xl hover:bg-white/80 transition-all">
                {{ cancelText }}
              </button>
              <button v-if="showConfirm" @click="confirm"
                      class="px-5 py-2.5 text-sm font-semibold text-white rounded-xl"
                      :class="confirmClass">
                {{ confirmText }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Modal'
  },
  confirmText: {
    type: String,
    default: 'Konfirmasi'
  },
  cancelText: {
    type: String,
    default: 'Batal'
  },
  showConfirm: {
    type: Boolean,
    default: true
  },
  showCancel: {
    type: Boolean,
    default: true
  },
  confirmClass: {
    type: String,
    default: 'gradient-btn'
  }
})

const emit = defineEmits(['update:modelValue', 'confirm'])

const close = () => {
  emit('update:modelValue', false)
}

const confirm = () => {
  emit('confirm')
  close()
}

const handleKeydown = (e) => {
  if (e.key === 'Escape' && props.modelValue) {
    close()
  }
}

watch(() => props.modelValue, (open) => {
  if (open) {
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})
</script>
