<template>
  <div class="bg-white flex items-center px-4 overflow-x-auto scroll-smooth">
    <div class="flex items-center gap-1 py-1">
      <div
        v-for="(tab, index) in tabs"
        :key="tab.path"
        class="border border-gray-200 flex items-center gap-2 px-4 py-1 text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer relative min-w-[100px] max-w-[200px]"
        :class="{
          'bg-primary text-white border-primary cursor-default': tab.active,
          'text-gray-600 hover:text-primary hover:border-primary': !tab.active
        }"
        @click="activateTab(tab.path)"
      >
        <span class="truncate flex-1">{{ tab.label }}</span>
        <Close
          class="w-4 h-4 text-xs cursor-pointer hover:bg-white hover:text-primary hover:rounded-full flex-shrink-0"
          @click.stop="closeTab(index)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { Close } from '@element-plus/icons-vue';
import { useTabsStore } from '@/store/tabs';

// 使用路由
const router = useRouter();
// 使用标签页store
const tabsStore = useTabsStore();

// 获取标签数据
const tabs = computed(() => tabsStore.tabs);

// 监听路由变化
watch(
  () => router.currentRoute.value,
  to => {
    const label = to.meta?.label;
    if (typeof label === 'string' && to.name !== 'NotFound') {
      tabsStore.addTab({
        path: to.path,
        label
      });
    }
  },
  { immediate: true }
);

// 组件挂载时初始化标签数据
onMounted(() => {
  tabsStore.initTabs();
});

// 激活标签
const activateTab = (key: string) => {
  tabsStore.activateTab(key);
  // 导航到标签对应的路径
  router.push(key);
};

// 关闭标签
const closeTab = (index: number) => {
  tabsStore.closeTab(index);
};
</script>

<style scoped>
/* 使用公共滚动条样式 */
</style>
