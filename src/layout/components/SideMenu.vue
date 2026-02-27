<template>
  <div
    class="bg-white border-r border-gray-200 flex flex-col h-full transition-all duration-300 ease-in-out relative"
    :class="collapsed ? 'w-16' : 'w-64'"
  >
    <!-- Logo部分 -->
    <div class="items-center justify-center h-16 border-b border-gray-200 flex">
      <div
        class="flex items-center gap-2 transition-all duration-300 ease-in-out"
        :class="collapsed ? 'justify-center w-full' : 'justify-start px-4'"
      >
        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
          <img src="@/assets/logo.png" class="w-8 h-8" />
        </div>
        <span
          class="text-lg font-semibold text-gray-800 whitespace-nowrap transition-opacity duration-300 ease-in-out"
          :class="collapsed ? 'opacity-0 w-0' : 'opacity-100'"
        >
          Psyduck Admin
        </span>
      </div>
    </div>
    <!-- 菜单部分 -->
    <div class="flex-1 overflow-hidden overflow-y-auto">
      <el-menu
        :default-active="activeMenu"
        :collapse="collapsed"
        background-color="#ffffff"
        text-color="#606266"
        active-text-color="var(--primary-color)"
        class="h-full"
        router
      >
        <SideMenuItem v-for="subMenu in menuRoutes" :menu="subMenu" :key="subMenu.path"></SideMenuItem>
      </el-menu>
    </div>
    <!-- 折叠按钮 -->
    <div
      class="absolute right-[-30px] top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-8 h-8 border rounded-full bg-white border-gray-200 flex items-center justify-center cursor-pointer shadow-md hover:shadow-lg transition-all duration-200 ease-in-out z-50"
      @click="userConfigStore.setCollapsed(!collapsed)"
    >
      <el-icon color="var(--primary-color)"><Expand v-if="collapsed" /><Fold v-else /></el-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserConfigStore } from '../../store/userConfig';
import { Expand, Fold } from '@element-plus/icons-vue';
import SideMenuItem from './SideMenuItem.vue';
import type { BackendRoute } from '@/utils/dealRouters';

const route = useRoute();
const userConfigStore = useUserConfigStore();

const collapsed = computed(() => userConfigStore.collapsed);

const menuRoutes = computed<BackendRoute[]>(() => {
  // 基础过滤：隐藏项、无label项、递归处理子菜单
  const filterMenus = (menus: BackendRoute[]): BackendRoute[] => {
    if (!menus || menus.length === 0) return [];
    return (
      menus
        // 第一步：过滤掉隐藏的、没有标签的菜单
        .filter(menu => !menu.meta?.hidden && menu.meta?.label)
        // 第二步：递归处理子菜单
        .map(menu => ({
          ...menu,
          // 子菜单存在则递归过滤，不存在则置为空数组（统一格式）
          children: filterMenus(menu.children || [])
        }))
    );
  };
  const menuData = userConfigStore.menuData;
  const filteredAllMenus = filterMenus(menuData || []);
  return filteredAllMenus;
});

const activeMenu = computed(() => route.path);
</script>

<style scoped>
/* 使用公共滚动条样式 */

/* 菜单样式 */
:deep(.el-menu) {
  border-right: none;
}
:deep(.el-menu-item) {
  height: 40px;
  line-height: 40px;
}
:deep(.el-sub-menu__title) {
  height: 40px;
  line-height: 40px;
}
</style>
