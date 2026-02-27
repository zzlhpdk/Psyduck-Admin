<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="error-code">
        <span>4</span>
        <span class="zero">0</span>
        <span>4</span>
      </div>
      <h2 class="error-title">页面走丢了</h2>
      <p class="error-description">
        抱歉，您访问的页面不存在或已被移除。<br />
        可能是网址输入错误，或者页面已被移动。
      </p>
      <div class="error-buttons">
        <el-button type="primary" @click="goHome">返回首页</el-button>
        <el-button @click="goBack">返回上一页</el-button>
      </div>
    </div>
    <div class="floating-elements">
      <div class="floating-element"></div>
      <div class="floating-element"></div>
      <div class="floating-element"></div>
      <div class="floating-element"></div>
      <div class="floating-element"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

// 返回首页
const goHome = () => {
  router.push('/home');
};

// 返回上一页
const goBack = () => {
  router.back();
};
</script>

<style scoped>
.not-found-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow: hidden;
}

.not-found-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 600px;
  padding: 4rem 2rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.error-code {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12rem;
  font-weight: 900;
  margin-bottom: 1rem;
  gap: 1rem;
}

.error-code span {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1;
}

.error-code .zero {
  position: relative;
  animation: pulse 2s ease-in-out infinite;
}

.error-code .zero::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60%;
  height: 60%;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
}

.error-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.8s ease-out;
}

.error-description {
  font-size: 1.2rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.error-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.error-buttons .el-button {
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  border-radius: 50px;
  transition: all 0.3s ease;
}

.error-buttons .el-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.floating-element {
  position: absolute;
  width: 20px;
  height: 20px;
  background: rgba(102, 126, 234, 0.2);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.floating-element:nth-child(1) {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.floating-element:nth-child(2) {
  top: 60%;
  left: 80%;
  animation-delay: 2s;
}

.floating-element:nth-child(3) {
  top: 40%;
  left: 60%;
  animation-delay: 1s;
}

.floating-element:nth-child(4) {
  top: 80%;
  left: 30%;
  animation-delay: 3s;
}

.floating-element:nth-child(5) {
  top: 10%;
  left: 70%;
  animation-delay: 1.5s;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .error-code {
    font-size: 8rem;
  }

  .error-title {
    font-size: 2rem;
  }

  .error-description {
    font-size: 1rem;
  }

  .error-buttons {
    flex-direction: column;
    align-items: center;
  }

  .error-buttons .el-button {
    width: 200px;
  }
}
</style>
