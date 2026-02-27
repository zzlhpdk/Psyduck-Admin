import type { Router, RouteRecordRaw } from 'vue-router';
import { useUserConfigStore } from '@/store/userConfig';

// ---------------------- 1. 预加载所有视图组件 ----------------------
// 匹配views下所有.vue文件（支持任意层级），编译时预加载
const viewModules = import.meta.glob('../views/**/*.vue');

// ---------------------- 2. 类型定义 ----------------------
/** 后端返回的路由结构类型，与后端接口返回格式保持一致 */
export interface BackendRoute {
  path: string;
  name: string;
  meta: {
    label: string;
    icon?: string;
    hidden?: boolean;
  };
  children?: BackendRoute[];
}

// ---------------------- 3. 路由格式转换 ----------------------
/**
 * 将后端返回的路由结构转换为VueRouter可识别的RouteRecordRaw格式
 * @param backendRoutes 后端返回的路由数组
 * @returns 适配VueRouter的路由配置数组
 */
export function transformBackendRoute(backendRoutes: BackendRoute[]): RouteRecordRaw[] {
  if (!Array.isArray(backendRoutes)) return [];
  return backendRoutes.map(route => {
    let component = null;
    if (route.path && typeof route.path === 'string' && !route.children) {
      const componentPath = `../views${route.path}/index.vue`;
      component = viewModules[componentPath];
    }
    const transformedRoute = {
      path: route.path,
      name: route.name,
      component,
      meta: { ...route.meta },
      children: route.children ? transformBackendRoute(route.children) : []
    };
    //VueRouter 会把 component: null 识别为 “该路由有组件但未定义”，可能导致路由匹配异常；要删除component字段
    if (transformedRoute.children.length > 0 && transformedRoute.component === null) {
      delete transformedRoute.component;
    }
    return transformedRoute;
  });
}
// ---------------------- 4. 请求后端路由 ----------------------
/**
 * 获取后端路由表数据
 * @returns 后端返回的路由数组
 */
async function fetchBackendRoutes(): Promise<BackendRoute[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          path: '/live2',
          name: 'Live2',
          meta: { label: '二级菜单2', icon: 'Watermelon' },
          children: [
            {
              path: '/live2/live2-1',
              name: 'Live2-1',
              meta: { label: '二级子菜单2-1', icon: 'Apple' }
            }
          ]
        },
        {
          path: '/live3',
          name: 'Live3',
          meta: { label: '三级菜单3', icon: 'Watermelon' },
          children: [
            {
              path: '/live3/live3-1',
              name: 'Live3-1',
              meta: { label: '三级子菜单3-1', icon: 'Apple' },
              children: [
                {
                  path: '/live3/live3-1/live3-1-1',
                  name: 'live3-1-1',
                  meta: { label: '三级子菜单3-1-1', icon: 'Apple' }
                }
              ]
            }
          ]
        }
      ]);
    }, 100);
  });
}

// ---------------------- 5. 初始化动态路由 ----------------------
/**
 * 初始化动态路由（请求 + 转换 + 注册）
 * @param router VueRouter实例
 * @returns 原始后端路由 + 转换后的前端路由
 */
export async function initDynamicRouter(router: Router): Promise<{
  backendRoutes: BackendRoute[];
  transformedRoutes: RouteRecordRaw[];
}> {
  try {
    const backendRoutes = await fetchBackendRoutes();
    const transformedRoutes = transformBackendRoute(backendRoutes);
    // 存储后端路由到Store（用于菜单渲染）
    const userConfigStore = useUserConfigStore();
    // 存储原始路由数据
    userConfigStore.setOriginalRoutersData(backendRoutes);
    // 注册到Layout子路由
    const layoutRoute = router.getRoutes().find(r => r.name === 'Layout');
    if (layoutRoute) {
      transformedRoutes.forEach(route => router.addRoute('Layout', route));
    }
    // 确保 404 路由在所有动态路由之后再注册，避免优先级过高导致拦截正常路径
    router.addRoute({
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/notFound/index.vue'),
      meta: { hidden: true }
    });
    return { backendRoutes, transformedRoutes };
  } catch (error) {
    console.error('动态路由初始化失败：', error);
    throw error;
  }
}

// ---------------------- 6. 辅助函数 ----------------------
/**
 * 检查动态路由是否已加载
 * @param router VueRouter实例
 * @returns 是否已加载
 */
export function isDynamicRouteLoaded(router: Router): boolean {
  return router.getRoutes().some(r => r.name === 'Live2' || r.name === 'Live3');
}
