import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

// 创建Pinia实例
const pinia = createPinia();

// 使用持久化插件
pinia.use(piniaPluginPersistedstate);

export default pinia;

// 导出所有stores
export * from './tabs';
export * from './userConfig';
