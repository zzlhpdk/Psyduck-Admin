<template>
  <div class="home-container">
    <h1 class="text-3xl font-bold text-center mt-10">Welcome to Psyduck Admin</h1>
    <div class="mt-8 text-center text-gray-600">
      <p>这是 Psyduck Admin 的首页</p>
      <p class="mt-2">基于 Vue 3 + TypeScript + Vite + Element Plus 构建</p>
    </div>
    <div class="mt-10 flex justify-center">
      <el-card class="w-1/2">
        <template #header>
          <div class="card-header">
            <span>系统信息</span>
          </div>
        </template>
        <div class="grid grid-cols-2 gap-4">
          <div class="text-center p-4 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-primary">Vue 3</div>
            <div class="text-sm text-gray-500">前端框架</div>
          </div>
          <div class="text-center p-4 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-primary">TypeScript</div>
            <div class="text-sm text-gray-500">开发语言</div>
          </div>
          <div class="text-center p-4 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-primary">Element Plus</div>
            <div class="text-sm text-gray-500">UI 组件库</div>
          </div>
          <div class="text-center p-4 bg-gray-50 rounded">
            <div class="text-2xl font-bold text-primary">Pinia</div>
            <div class="text-sm text-gray-500">状态管理</div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
// 首页组件逻辑
</script>

<style scoped>
.home-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
