import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([])

  function addNotification(message, type = 'info', duration = 5000) {
    const id = Date.now()
    notifications.value.push({ id, message, type })

    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id)
      }, duration)
    }

    return id
  }

  function removeNotification(id) {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  function success(message, duration) {
    return addNotification(message, 'success', duration)
  }

  function error(message, duration) {
    return addNotification(message, 'error', duration)
  }

  function warning(message, duration) {
    return addNotification(message, 'warning', duration)
  }

  function info(message, duration) {
    return addNotification(message, 'info', duration)
  }

  function clearAll() {
    notifications.value = []
  }

  return {
    notifications,
    addNotification,
    removeNotification,
    success,
    error,
    warning,
    info,
    clearAll
  }
})
