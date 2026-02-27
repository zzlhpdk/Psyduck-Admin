import request from '@/utils/request';

// 菜单接口类型定义
export interface MenuItem {
  path: string;
  name?: string;
  label: string;
  icon?: string;
  component?: string;
  meta?: {
    title: string;
    requiresAuth?: boolean;
    roles?: string[];
  };
  children?: MenuItem[];
}

/**
 * 获取路由表
 * @returns 路由表数据
 */
export const getRoutes = () => {
  return request<MenuItem[]>({
    url: '/api/menu/getRoutes',
    method: 'get'
  });
};

/**
 * 获取菜单列表
 * @returns 菜单列表数据
 */
export const getMenuList = () => {
  return request<MenuItem[]>({
    url: '/api/menu/getMenuList',
    method: 'get'
  });
};
