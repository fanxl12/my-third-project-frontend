<template>
  <div class="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
    <p class="text-gray-700 mb-2">
      计数器: <span class="font-mono font-bold text-lg">{{ count }}</span>
    </p>
    <el-button type="success" size="small" @click="store.increment">
      +1
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'

const store = useCounterStore()
const { count } = storeToRefs(store)
</script>
