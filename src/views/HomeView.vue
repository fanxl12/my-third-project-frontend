<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="text-center space-y-6">
      <h1 class="text-3xl font-bold text-gray-800">My Third Project</h1>
      <p class="text-gray-500">全栈开发骨架</p>

      <div class="flex justify-center gap-4">
        <el-button type="primary" @click="fetchHealth" :loading="loading">
          检测后端连接
        </el-button>
        <el-button @click="showCounter = !showCounter">
          {{ showCounter ? '隐藏' : '显示' }}计数器
        </el-button>
      </div>

      <div v-if="healthStatus" class="flex items-center justify-center gap-2 text-sm">
        <span :class="healthStatus === 'UP' ? 'text-green-600' : 'text-red-600'"
              class="inline-block w-2 h-2 rounded-full"
              :style="{ backgroundColor: healthStatus === 'UP' ? '#16a34a' : '#dc2626' }" />
        <span class="text-gray-600">后端状态:</span>
        <span :class="healthStatus === 'UP' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'">
          {{ healthStatus }}
        </span>
      </div>

      <HelloWorld v-if="showCounter" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { getHealth } from '@/api'
import HelloWorld from '@/components/HelloWorld.vue'

const loading = ref(false)
const healthStatus = ref('')
const showCounter = ref(false)

async function fetchHealth() {
  loading.value = true
  try {
    const res = await getHealth()
    healthStatus.value = res.data.data.status
  } catch {
    healthStatus.value = 'DOWN'
  } finally {
    loading.value = false
  }
}
</script>
