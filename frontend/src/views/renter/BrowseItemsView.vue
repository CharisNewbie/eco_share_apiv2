<template>
  <div class="animate-fade-in">
    <h1 class="page-title mb-8">Browse Peralatan</h1>

    <div class="mb-6">
      <SearchBar v-model="searchQuery" @search="handleSearch" placeholder="Cari peralatan..." />
    </div>

    <ItemFilters @filter="handleFilter" />

    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <SkeletonCard v-for="i in 6" :key="i" />
    </div>

    <div v-else-if="items.length === 0" class="glass-card p-12 text-center">
      <div class="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <p class="text-gray-500 dark:text-gray-400 text-lg">Tidak ada item yang ditemukan</p>
    </div>

    <div v-else>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">Menampilkan {{ items.length }} items</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(item, index) in items" :key="item.id"
             class="stagger-item"
             :class="{ 'active': isVisible(index) }">
          <ItemCard :item="item">
            <template #actions>
              <router-link :to="`/items/${item.id}`"
                          class="w-full text-center gradient-btn !text-sm !py-2.5">
                Lihat Detail
              </router-link>
            </template>
          </ItemCard>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { itemsAPI } from '@/api/items'
import { useNotificationStore } from '@/stores/notification'
import { useStagger } from '@/composables/useStagger'
import ItemCard from '@/components/items/ItemCard.vue'
import ItemFilters from '@/components/items/ItemFilters.vue'
import SearchBar from '@/components/items/SearchBar.vue'
import SkeletonCard from '@/components/ui/SkeletonCard.vue'

const notificationStore = useNotificationStore()

const items = ref([])
const loading = ref(true)
const filters = ref({})
const searchQuery = ref('')

const { isVisible, animate: animateStagger } = useStagger(0, 80)

const loadItems = async () => {
  loading.value = true
  try {
    const response = await itemsAPI.getItems({ ...filters.value, search: searchQuery.value })
    items.value = response.data
    setTimeout(() => animateStagger(items.value.length), 100)
  } catch (err) {
    notificationStore.error('Gagal memuat items')
  } finally {
    loading.value = false
  }
}

const handleFilter = (newFilters) => {
  filters.value = newFilters
  loadItems()
}

const handleSearch = (query) => {
  searchQuery.value = query
  loadItems()
}

onMounted(loadItems)
</script>
