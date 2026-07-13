import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'Landing',
    component: () => import('@/views/LandingView.vue'),
    meta: { guest: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/RegisterView.vue'),
    meta: { guest: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/owner',
    meta: { requiresAuth: true, requiresRole: 'owner' },
    children: [
      {
        path: '',
        redirect: '/owner/dashboard'
      },
      {
        path: 'dashboard',
        name: 'OwnerDashboard',
        component: () => import('@/views/owner/DashboardView.vue')
      },
      {
        path: 'items',
        name: 'OwnerItems',
        component: () => import('@/views/owner/MyItemsView.vue')
      },
      {
        path: 'items/new',
        name: 'OwnerItemNew',
        component: () => import('@/views/owner/ItemFormView.vue')
      },
      {
        path: 'items/:id/edit',
        name: 'OwnerItemEdit',
        component: () => import('@/views/owner/ItemFormView.vue'),
        props: true
      },
      {
        path: 'rentals',
        name: 'OwnerRentals',
        component: () => import('@/views/owner/IncomingRentalsView.vue')
      }
    ]
  },
  {
    path: '/renter',
    meta: { requiresAuth: true, requiresRole: 'renter' },
    children: [
      {
        path: '',
        redirect: '/renter/browse'
      },
      {
        path: 'browse',
        name: 'RenterBrowse',
        component: () => import('@/views/renter/BrowseItemsView.vue')
      },
      {
        path: 'rentals',
        name: 'RenterRentals',
        component: () => import('@/views/renter/MyRentalsView.vue')
      }
    ]
  },
  {
    path: '/items/:id',
    name: 'ItemDetail',
    component: () => import('@/views/renter/ItemDetailView.vue'),
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.guest && authStore.isAuthenticated) {
    if (authStore.isOwner) {
      next('/owner/dashboard')
    } else {
      next('/renter/browse')
    }
  } else if (to.meta.requiresRole) {
    if (authStore.userRole !== to.meta.requiresRole) {
      if (authStore.isOwner) {
        next('/owner/dashboard')
      } else {
        next('/renter/browse')
      }
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
