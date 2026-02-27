<template>
  <div class="flex items-center gap-4">
    <!-- 全屏按钮 -->
    <el-icon @click="toggleFullscreen" class="text-lg leading-5 cursor-pointer">
      <FullScreen color="var(--primary-color)" />
    </el-icon>
    <img src="@/assets/logo.png" class="w-6 h-6 rounded-full" alt="用户头像" />
    <!-- 用户信息 -->
    <el-dropdown trigger="click" placement="bottom">
      <div class="flex items-center gap-2 cursor-pointer">
        <!-- 姓名 -->
        <div class="hidden md:flex flex-col">
          <span class="text-sm font-medium text-gray-800">张三</span>
        </div>
        <el-icon class="text-gray-500">
          <ArrowDown />
        </el-icon>
      </div>
      <!-- 下拉菜单 -->
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="toggleLayout">切换布局</el-dropdown-item>
          <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { useUserConfigStore } from '../../store';

// 全屏状态
const isFullscreen = ref(false);

// 切换全屏
const toggleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value;
  if (!document.fullscreenElement) {
    // 进入全屏
    document.documentElement.requestFullscreen().catch(err => {
      ElMessage.error(`进入全屏失败: ${err.message}`);
    });
  } else {
    // 退出全屏
    document.exitFullscreen().catch(err => {
      ElMessage.error(`退出全屏失败: ${err.message}`);
    });
  }
};

// 获取用户配置store
const userConfigStore = useUserConfigStore();

// 切换布局
const router = useRouter();
const toggleLayout = () => {
  const isClassic = userConfigStore.setClassic();
  if (isClassic) {
    // 经典布局下，需要通过原始路由数据来设置菜单展示
    userConfigStore.setMenuData(userConfigStore.originalRoutersData);
  } else {
    router.push({ name: 'Home' });
    userConfigStore.setMenuData([]);
  }
  ElMessage.success(`已切换到${isClassic ? '经典' : '横向'}布局`);
  router.push({ name: 'Home' });
};

// 退出登录
const logout = () => {
  ElMessage.success('退出登录成功');
};
</script>
