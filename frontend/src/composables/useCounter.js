import { ref, onMounted } from 'vue'

export function useCounter(target, duration = 2000) {
  const current = ref(0)
  const isAnimating = ref(false)

  const animate = (newTarget) => {
    const targetValue = newTarget !== undefined ? newTarget : target
    isAnimating.value = true
    const start = performance.now()
    const startValue = current.value

    const step = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      current.value = Math.round(startValue + (targetValue - startValue) * easeOut)

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        isAnimating.value = false
      }
    }

    requestAnimationFrame(step)
  }

  onMounted(() => {
    animate()
  })

  return { current, isAnimating, animate }
}
