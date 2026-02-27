import axios, { type AxiosResponse, type AxiosError, type InternalAxiosRequestConfig } from 'axios';

// 创建 axios 实例
const service = axios.create({
  // 基础请求地址（从环境变量读取，区分开发/生产）
  baseURL: import.meta.env.VITE_API_BASE_URL,
  // 请求超时时间
  timeout: 10000,
  // 请求头默认配置
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
});

// 请求拦截器（添加 token、处理请求前逻辑）
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 示例：添加登录 token 到请求头
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    // 请求错误处理
    console.error('请求出错：', error);
    return Promise.reject(error);
  }
);

// 响应拦截器（统一处理响应、错误）
service.interceptors.response.use(
  (response: AxiosResponse) => {
    // 示例：统一处理返回结果（根据后端接口规范调整）
    const res = response.data;
    // 假设后端返回 code !== 200 为业务错误
    if (res.code !== 200) {
      // 示例：提示错误信息
      alert(res.message || '请求失败');
      return Promise.reject(res);
    }
    return res;
  },
  (error: AxiosError) => {
    // 网络错误/状态码错误处理
    console.error('响应出错：', error);
    const errMsg = error.message || '网络异常，请重试';
    alert(errMsg);
    return Promise.reject(error);
  }
);

// 导出封装后的 axios 实例
export default service;
