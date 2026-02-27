<template>
  <el-breadcrumb separator="/" class="text-sm">
    <el-breadcrumb-item v-for="(item, index) in breadcrumbItems" :key="item.path">
      <span
        :class="[
          'transition-colors duration-200',
          index === breadcrumbItems.length - 1
            ? 'text-primary font-medium'
            : 'text-gray-600 cursor-pointer hover:text-primary'
        ]"
      >
        {{ item.label }}
      </span>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useUserConfigStore } from '../../store';
import type { BackendRoute } from '@/utils/dealRouters';

const router = useRouter();
const userConfigStore = useUserConfigStore();

// 面包屑项类型
interface BreadcrumbItem {
  path: string;
  label: string;
}

// 计算当前路由的面包屑
const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
  const currentPath = router.currentRoute.value.path;
  const menuData = userConfigStore.sideMenuData;
  const breadcrumb: BreadcrumbItem[] = [];

  // 递归查找面包屑路径
  const findBreadcrumb = (
    routes: BackendRoute[],
    path: string,
    currentBreadcrumb: BreadcrumbItem[]
  ): BreadcrumbItem[] | null => {
    for (const route of routes) {
      // 检查当前路由是否匹配路径的一部分
      if (path.startsWith(route.path) && route.path !== '/') {
        currentBreadcrumb.push({ path: route.path, label: route.meta.label });

        // 如果当前路由是精确匹配，返回结果
        if (route.path === path) {
          return currentBreadcrumb;
        }

        // 如果有子路由，继续查找
        if (route.children && route.children.length > 0) {
          const result = findBreadcrumb(route.children, path, currentBreadcrumb);
          if (result) {
            return result;
          }
        }

        // 如果没有匹配到，移除当前路由并继续
        currentBreadcrumb.pop();
      }
    }
    return null;
  };

  // 查找当前路径的面包屑
  const result = findBreadcrumb(menuData, currentPath, []);
  if (result) {
    breadcrumb.push(...result);
  }

  return breadcrumb;
});
</script>

<style scoped></style>
