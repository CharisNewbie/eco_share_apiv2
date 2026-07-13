<template>
  <div class="animate-fade-in">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <h1 class="page-title">Items Saya</h1>
      <router-link to="/owner/items/new"
                  class="gradient-btn !py-2.5 !px-5 flex items-center space-x-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>Tambah Item</span>
      </router-link>
    </div>

    <LoadingSpinner v-if="loading" text="Memuat items..." />

    <div v-else-if="items.length === 0" class="glass-card p-12 text-center">
      <div class="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <svg class="w-10 h-10 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      <p class="text-gray-500 dark:text-gray-400 mb-4 text-lg">Belum ada item</p>
      <router-link to="/owner/items/new"
                  class="gradient-text font-semibold hover:opacity-80 transition-opacity">
        Tambah item pertama
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ItemCard v-for="item in items" :key="item.id" :item="item">
        <template #actions>
          <router-link :to="`/owner/items/${item.id}/edit`"
                      class="flex-1 text-center px-3 py-2.5 glass-input rounded-lg hover:bg-white/80 text-sm font-medium text-gray-700 transition-all">
            Edit
          </router-link>
          <button @click="confirmDelete(item)"
                  class="flex-1 px-3 py-2.5 bg-red-50/80 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100/80 dark:hover:bg-red-900/50 text-sm font-medium transition-all">
            Hapus
          </button>
        </template>
      </ItemCard>
    </div>

    <ModalDialog v-model="showDeleteModal" title="Hapus Item"
                confirmText="Hapus" confirmClass="gradient-btn-danger"
                @confirm="handleDelete">
      <p class="text-gray-600">
        Apakah Anda yakin ingin menghapus <strong>{{ itemToDelete?.name }}</strong>?
        Tindakan ini tidak dapat dibatalkan.
      </p>
    </ModalDialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { itemsAPI } from '@/api/items'
import { useNotificationStore } from '@/stores/notification'
import ItemCard from '@/components/items/ItemCard.vue'
import ModalDialog from '@/components/ui/ModalDialog.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'

const notificationStore = useNotificationStore()

const items = ref([])
const loading = ref(true)
const showDeleteModal = ref(false)
const itemToDelete = ref(null)

const loadItems = async () => {
  loading.value = true
  try {
    const response = await itemsAPI.getMyItems()
    items.value = response.data
  } catch (err) {
    notificationStore.error('Gagal memuat items')
  } finally {
    loading.value = false
  }
}

const confirmDelete = (item) => {
  itemToDelete.value = item
  showDeleteModal.value = true
}

const handleDelete = async () => {
  try {
    await itemsAPI.deleteItem(itemToDelete.value.id)
    notificationStore.success('Item berhasil dihapus')
    items.value = items.value.filter(i => i.id !== itemToDelete.value.id)
  } catch (err) {
    notificationStore.error(err.message || 'Gagal menghapus item')
  } finally {
    itemToDelete.value = null
  }
}

onMounted(loadItems)
</script>
