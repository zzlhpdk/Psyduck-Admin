<template>
  <div class="flex h-screen bg-gray-50">
    <!-- 左边菜单组件 -->
    <SideMenu />
    <!-- 右边内容区域 -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- 头部组件 -->
      <Header />
      <!-- 内容区域 -->
      <div class="flex-1 p-4 overflow-y-auto border border-red-200">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SideMenu from './components/SideMenu.vue';
import Header from './components/Header.vue';
</script>

<style scoped lang="scss"></style>
