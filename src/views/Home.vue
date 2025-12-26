<script setup lang="ts">
    import { ref, defineAsyncComponent,onMounted } from 'vue'
    
    const showChart = ref(false)
    let prefetched = false
    // // 懒加载组件（真正渲染时用）
    const AsyncBigChart = defineAsyncComponent(() =>
      import('@/components/BigChart.vue')
    )
    
    // // Hover 时触发 Prefetch
    function prefetchChart() {
      if (!prefetched) {
        prefetched = true
        import('@/components/BigChart.vue')
      }
    }
    // onMounted(() => {
    //   console.log('Home mounted')
    // })
    </script>
    
    <template>
      <h2>组件级 Prefetch（Hover 触发）</h2>
      <button
        @mouseenter="prefetchChart"
        @focus="prefetchChart"
      >
        Hover 我，提前下载组件
      </button>
    
      <button @click="showChart = true">
        点击真正渲染组件
      </button>
    
      <AsyncBigChart v-if="showChart" />
    </template>
    