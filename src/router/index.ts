import { createRouter, createWebHashHistory } from 'vue-router';
import type { RouteRecordRaw, Router } from 'vue-router';
import { initDynamicRouter, isDynamicRouteLoaded } from '@/utils/dealRouters';

// 静态路由：这里只保留基础布局和首页，404 延后再动态添加（避免优先级过高导致抢占路由）
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Layout',
    redirect: '/home',
    component: () => import('@/layout/index.vue'),
    meta: { hidden: true },
    children: [
      {
        path: '/home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: { label: '主页', icon: 'House' }
      }
    ]
  }
];

export const router: Router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach(async (to, _from, next) => {
  console.log('[beforeEach]', to.fullPath);
  if (!isDynamicRouteLoaded(router)) {
    try {
      await initDynamicRouter(router);
      return next({ ...to, replace: true });
    } catch (error) {
      console.error('动态路由加载失败:', error);
      return next('/home');
    }
  }
  next();
});

export default router;
