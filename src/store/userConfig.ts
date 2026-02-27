import { defineStore } from 'pinia';
// 复用工具层的类型（避免重复定义，保持一致性）
import type { BackendRoute } from '@/utils/dealRouters';

// 复用工具层的BackendRoute作为菜单类型（替代重复的MenuItem）
type MenuItem = BackendRoute;

interface UserConfigState {
  // 布局类型
  classic: boolean;
  // 菜单展开/折叠状态
  collapsed: boolean;
  // 完整菜单数据
  menuData: MenuItem[];
  // 当前激活的菜单
  activeMenu: string;
  // 标记路由是否已加载（配合路由守卫，避免重复请求）
  isRouteLoaded: boolean;
  // 原始路由数据
  originalRoutersData: MenuItem[];
}

export const useUserConfigStore = defineStore('userConfig', {
  state: (): UserConfigState => ({
    // 默认布局
    classic: true,
    // 默认菜单状态
    collapsed: false,
    // 默认菜单数据
    menuData: [],
    // 默认激活的一级菜单
    activeMenu: '/home',
    // 初始标记路由未加载
    isRouteLoaded: false,
    // 原始路由数据
    originalRoutersData: []
  }),

  getters: {
    // 获取横向菜单数据（只返回一级菜单）
    horizontalMenuData: state => {
      return state.menuData.map(menu => ({
        path: menu.path,
        meta: menu.meta
      }));
    },
    // 获取侧边菜单数据
    sideMenuData: state => {
      return state.menuData;
    }
  },

  actions: {
    // 切换折叠
    setCollapsed(collapsed: boolean) {
      this.collapsed = collapsed;
    },
    // 切换布局
    setClassic() {
      this.classic = !this.classic;
      return this.classic;
    },

    // 设置菜单数据
    setMenuData(menuData: MenuItem[]) {
      // 非经典布局时，菜单过滤掉首页路由，当前一级菜单的子菜单
      if (!this.classic) {
        this.menuData = menuData.filter(menu => menu.path !== '/home');
      } else {
        this.menuData = menuData;
      }
    },
    // 设置原始路由数据
    setOriginalRoutersData(routersData: MenuItem[]) {
      this.originalRoutersData = [
        {
          path: '/home',
          name: 'Home',
          meta: { label: '首页', icon: 'House' }
        },
        ...routersData
      ];
      this.setMenuData(this.originalRoutersData);
    }
  },

  // 配置持久化（仅持久化布局相关状态，避免菜单数据缓存导致异常）
  persist: {
    key: 'psyduck-admin-user-config',
    storage: localStorage
  }
});
