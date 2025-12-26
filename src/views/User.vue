
<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { userStore } from '@/store/user'

// const AdminPanel = computed(() =>
//   userStore.role === 'admin'
//     ? defineAsyncComponent(() => import('@/views/admin/AdminPanel.vue'))
//     : null
// )



const AdminPanel = computed(() =>
  userStore.role === 'admin'
    ? defineAsyncComponent(() =>
        import(
          /* webpackPrefetch: true */
          '@/views/admin/AdminPanel.vue'
        )
      )
    : null
)
// const AdminPanel = null;
</script>

<template>
  <h2>User</h2>
  <p>Role: {{ userStore.role }}</p>
  <component :is="AdminPanel" />
</template>
