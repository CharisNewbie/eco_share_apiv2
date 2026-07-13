import { ref, nextTick } from 'vue'

export function useStagger(itemCount, delay = 50) {
  const visibleItems = ref([])
  const isAnimating = ref(false)

  const animate = async (newCount) => {
    const count = newCount !== undefined ? newCount : itemCount
    isAnimating.value = true
    visibleItems.value = []

    for (let i = 0; i < count; i++) {
      await new Promise(resolve => setTimeout(resolve, delay))
      visibleItems.value.push(i)
    }

    isAnimating.value = false
  }

  const reset = () => {
    visibleItems.value = []
  }

  const isVisible = (index) => {
    return visibleItems.value.includes(index)
  }

  return { visibleItems, isAnimating, animate, reset, isVisible }
}
