<template>
  <nav class="flex items-center gap-4">
    <a
      v-for="item in horizontalMenus"
      :key="item.path"
      :href="item.path"
      class="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors duration-200"
      :class="{
        'bg-white text-primary border-b-2 border-primary': isActive(item.path),
        'text-gray-700 hover:bg-gray-100': !isActive(item.path)
      }"
      @click.prevent="navigateTo(item.path)"
    >
      <el-icon class="w-5 h-5"><component :is="item.meta.icon || 'Menu'" /></el-icon>
      <span>{{ item.meta.label }}</span>
    </a>
  </nav>
</template>

<script setup lang="ts">
import { useUserConfigStore } from '../../store/userConfig';
import type { BackendRoute } from '@/utils/dealRouters';

const router = useRouter();
const userConfigStore = useUserConfigStore();

// 仅筛选一级菜单（横向布局专用）
const horizontalMenus = computed<BackendRoute[]>(() => {
  return (userConfigStore.originalRoutersData || []).filter(menu => !menu.meta?.hidden && menu.meta?.label);
});

// 激活判断：当前路由是否属于该一级菜单
const isActive = (path: string) => {
  const currentPath = router.currentRoute.value.path;
  return currentPath === path || (currentPath.startsWith(path) && currentPath[path.length] === '/');
};

// 导航逻辑：优先跳转到一级菜单的第一个子菜单
const navigateTo = (path: string) => {
  const targetMenu = horizontalMenus.value.find(menu => menu.path === path);
  const findDeepestFirstChild = (menu: any): string => {
    if (menu.children && menu.children.length > 0) {
      return findDeepestFirstChild(menu.children[0]);
    }
    return menu.path;
  };
  if (targetMenu && targetMenu.children && targetMenu.children.length > 0) {
    router.push(findDeepestFirstChild(targetMenu));
    userConfigStore.setMenuData(targetMenu.children);
  } else {
    router.push(path);
    userConfigStore.setMenuData([]);
  }
};
</script>
