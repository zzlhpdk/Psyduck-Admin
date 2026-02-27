import { createApp } from 'vue';
import App from './App.vue';
// 引入路由
import router from './router';
// 引入 Element Plus 组件库
import ElementPlus from 'element-plus';
// 引入全局样式
import './style/index.scss';
// 引入图标注册
import { registerIcons } from './components/icons';
// 引入Pinia
import pinia from './store';

const app = createApp(App);
// 使用路由
app.use(router);
app.use(ElementPlus);
// 使用Pinia
app.use(pinia);
// 注册图标
registerIcons(app);
app.mount('#app');
