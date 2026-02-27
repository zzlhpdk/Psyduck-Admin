import { defineStore } from 'pinia';
import { ElMessage } from 'element-plus';
import router from '@/router';

interface Tab {
  path: string;
  label: string;
  active: boolean;
}

export const useTabsStore = defineStore('tabs', {
  state: () => ({
    tabs: [] as Tab[]
  }),

  actions: {
    // 初始化标签数据
    initTabs() {
      // 如果tabs为空，设置默认标签
      if (this.tabs.length === 0) {
        this.tabs = [
          {
            path: 'home',
            label: '首页',
            active: true
          }
        ];
      }
    },

    // 添加标签
    addTab(newTab: Omit<Tab, 'active'>) {
      // 检查是否已存在
      const existingTab = this.tabs.find(tab => tab.path === newTab.path);
      if (existingTab) {
        // 激活已存在的标签
        this.activateTab(newTab.path);
      } else {
        // 取消所有标签的激活状态
        this.tabs.forEach(tab => (tab.active = false));
        // 添加新标签并激活
        this.tabs.push({
          ...newTab,
          active: true
        });
      }
    },

    // 激活标签
    activateTab(key: string) {
      this.tabs.forEach(tab => {
        tab.active = tab.path === key;
      });
    },

    // 关闭标签
    closeTab(index: number) {
      // 不能关闭最后一个标签
      if (this.tabs.length <= 1) {
        ElMessage({
          message: '不能关闭最后一个标签',
          type: 'warning'
        });
        return;
      }
      const tabToClose = this.tabs[index];
      if (!tabToClose) return;
      // 检查是否是活跃标签
      const isActive = tabToClose.active;
      console.log(isActive);

      // 删除标签
      this.tabs.splice(index, 1);
      // 如果关闭的是活跃标签，激活上一个标签并跳转
      if (isActive) {
        const newActiveIndex = Math.min(index, this.tabs.length - 1);
        // 确保索引有效
        if (newActiveIndex >= 0 && newActiveIndex < this.tabs.length) {
          const newActiveTab = this.tabs[newActiveIndex];
          if (newActiveTab) {
            newActiveTab.active = true;
            // 跳转页面
            router.push(newActiveTab.path);
          }
        }
      }
    }
  },

  // 配置持久化
  persist: {
    key: 'psyduck-admin-tabs',
    storage: localStorage
  }
});
