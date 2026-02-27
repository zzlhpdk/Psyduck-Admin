import type { App } from 'vue';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';

/**
 * 注册Element Plus图标
 * @param app Vue应用实例
 */
export function registerIcons(app: App) {
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component);
  }
}
