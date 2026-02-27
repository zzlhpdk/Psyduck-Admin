<template>
  <header class="bg-white border-b border-gray-200 shadow-sm">
    <!-- 第一行：横向菜单/面包屑和个人中心 -->
    <div class="flex items-center justify-between h-10 px-4 border-b">
      <!-- 根据布局类型显示横向菜单或面包屑 -->
      <template v-if="!classic">
        <HorizontalMenu />
      </template>
      <template v-else>
        <!-- 面包屑组件 -->
        <Breadcrumb />
      </template>
      <!-- 个人中心 -->
      <RightInfo />
    </div>
    <!-- 第二行：多标签组件 -->
    <Tabs />
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Tabs from '../components/Tabs.vue';
import RightInfo from './RightInfo.vue';
import HorizontalMenu from './HorizontalMenu.vue';
import Breadcrumb from './Breadcrumb.vue';
import { useUserConfigStore } from '../../store';

const userConfigStore = useUserConfigStore();

const classic = computed(() => userConfigStore.classic);
</script>

<style scoped></style>
