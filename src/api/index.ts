import request from "@/utils/request";

// 示例：获取首页数据
export const getHomeData = (params?: any) => {
  return request({
    url: "/home/data", // 接口路径（拼接 baseURL）
    method: "get",
    params, // GET 请求参数
  });
};

// 示例：提交表单数据
export const submitForm = (data: any) => {
  return request({
    url: "/form/submit",
    method: "post",
    data, // POST 请求体
  });
};
