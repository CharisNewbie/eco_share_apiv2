import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authAPI } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user')) || null)
  const token = ref(localStorage.getItem('token') || null)

  const isAuthenticated = computed(() => !!token.value)
  const isOwner = computed(() => user.value?.role === 'owner')
  const isRenter = computed(() => user.value?.role === 'renter')
  const userRole = computed(() => user.value?.role || null)

  async function login(email, password) {
    const response = await authAPI.login(email, password)
    const { user: userData, token: tokenData } = response.data

    user.value = userData
    token.value = tokenData

    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', tokenData)

    return response
  }

  async function register(userData) {
    const response = await authAPI.register(userData)
    return response
  }

  async function fetchProfile() {
    const response = await authAPI.getProfile()
    user.value = response.data
    localStorage.setItem('user', JSON.stringify(response.data))
    return response
  }

  async function updateProfile(userData) {
    const response = await authAPI.updateProfile(userData)
    user.value = response.data
    localStorage.setItem('user', JSON.stringify(response.data))
    return response
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return {
    user,
    token,
    isAuthenticated,
    isOwner,
    isRenter,
    userRole,
    login,
    register,
    fetchProfile,
    updateProfile,
    logout
  }
})
