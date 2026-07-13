import { ref, computed } from 'vue'

export function useValidation() {
  const errors = ref({})
  const touched = ref({})

  const validateEmail = (email) => {
    if (!email) return 'Email wajib diisi'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Format email tidak valid'
    return ''
  }

  const validatePassword = (password, minLength = 6) => {
    if (!password) return 'Password wajib diisi'
    if (password.length < minLength) return `Password minimal ${minLength} karakter`
    return ''
  }

  const validateRequired = (value, fieldName) => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName} wajib diisi`
    }
    return ''
  }

  const validatePhone = (phone) => {
    if (!phone) return '' // optional
    if (!/^[0-9+\-\s()]{8,20}$/.test(phone)) return 'Format nomor telepon tidak valid'
    return ''
  }

  const setFieldError = (field, error) => {
    if (error) {
      errors.value[field] = error
    } else {
      delete errors.value[field]
    }
  }

  const touchField = (field) => {
    touched.value[field] = true
  }

  const isTouched = (field) => {
    return touched.value[field] || false
  }

  const getFieldError = (field) => {
    if (!touched.value[field]) return ''
    return errors.value[field] || ''
  }

  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  const validateAll = (fields) => {
    const newErrors = {}
    for (const [field, rules] of Object.entries(fields)) {
      touched.value[field] = true
      for (const rule of rules) {
        const error = rule()
        if (error) {
          newErrors[field] = error
          break
        }
      }
    }
    errors.value = newErrors
    return Object.keys(newErrors).length === 0
  }

  const reset = () => {
    errors.value = {}
    touched.value = {}
  }

  return {
    errors,
    touched,
    validateEmail,
    validatePassword,
    validateRequired,
    validatePhone,
    setFieldError,
    touchField,
    isTouched,
    getFieldError,
    hasErrors,
    validateAll,
    reset
  }
}
