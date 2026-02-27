<template>
  <!-- 无子路由的菜单项 -->
  <el-menu-item v-if="!hasChildren" :index="menu.path">
    <el-icon class="w-4 h-4 mr-2">
      <component :is="menu.meta?.icon || 'Menu'" />
    </el-icon>
    <span>{{ menu.meta?.label }}</span>
  </el-menu-item>

  <!-- 有子路由的菜单项 -->
  <el-sub-menu v-else :index="menu.path">
    <template #title>
      <el-icon class="w-4 h-4 mr-2">
        <component :is="menu.meta?.icon || 'Menu'" />
      </el-icon>
      <span>{{ menu.meta?.label }}</span>
    </template>
    <!-- 递归调用自身，实现无限层级 -->
    <SideMenuItem v-for="subMenu in menu.children" :key="subMenu.path" :menu="subMenu"></SideMenuItem>
  </el-sub-menu>
</template>

<script setup lang="ts">
import type { BackendRoute } from '@/utils/dealRouters';

// 定义Props（匹配BackendRoute类型，而非RouteRecordRaw）
const props = defineProps({
  menu: {
    type: Object as () => BackendRoute,
    required: true
  }
});

// 判断是否有子路由
const hasChildren = computed(() => {
  return !!(props.menu.children && props.menu.children.length > 0);
});
</script>
