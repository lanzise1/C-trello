import redaxios from 'redaxios';

// API基础配置
const BASE_URL = import.meta.env.VITE_GLOB_API_URL // 根据你的后端API地址修改

// 创建redaxios实例
const request = redaxios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器函数
const requestInterceptor = (config: any) => {
  // TODO: 在这里添加认证token
  // 从你的全局状态管理（如Context、Signal等）中获取token
  // const token = getTokenFromStore();
  // if (token) {
  //   config.headers = config.headers || {};
  //   config.headers.Authorization = `Bearer ${token}`;
  // }

  // TODO: 添加其他自定义请求头
  // config.headers = config.headers || {};
  // config.headers['X-Client-Version'] = '1.0.0';
  // config.headers['X-Request-ID'] = generateRequestId();
  // config.headers['X-Device-Type'] = 'web';

  console.log('发送请求:', config.method?.toUpperCase(), config.url);
  return config;
};

// 响应拦截器函数
const responseInterceptor = (response: any) => {
  console.log(`output->${response.status}`,response)
  const { data, status } = response;

  // 根据后端API的响应格式调整
  if (status === 200) {
    // 假设后端返回格式为 { code: number, data: any, message: string }
    if (data && typeof data === 'object' && data.code === 0) {
      return data.data; // 直接返回业务数据
    } else if (data && typeof data === 'object' && data.code !== undefined) {
      // 业务错误处理
      console.error('业务错误:', data.message);
      // TODO: 显示业务错误提示
      // showErrorMessage(data.message);
      return Promise.reject(new Error(data.message));
    }
  }

  return response;
};

// 错误拦截器函数
const errorInterceptor = (error: any) => {
  const { response, message } = error;
  console.log(`output->1232`,error)
  // 网络错误处理
  if (!response) {
    console.error('网络错误:', message);
    // TODO: 显示网络错误提示
    // showErrorMessage('网络连接失败，请检查网络设置');
    return Promise.reject(error);
  }

  const { status, data } = response;

  switch (status) {
    case 401:
      console.error('未授权访问');
      // TODO: 清除token和用户信息
      // clearAuthFromStore();
      // TODO: 跳转到登录页
      // window.location.href = '/login';
      // TODO: 显示错误提示
      // showErrorMessage('登录已过期，请重新登录');
      break;
    case 403:
      console.error('权限不足');
      // TODO: 显示权限不足提示
      // showErrorMessage('权限不足，无法访问');
      break;
    case 404:
      console.error('资源不存在');
      // TODO: 显示资源不存在提示
      // showErrorMessage('请求的资源不存在');
      break;
    case 500:
      console.error('服务器内部错误');
      // TODO: 显示服务器错误提示
      // showErrorMessage('服务器错误，请稍后重试');
      break;
    default:
      console.error('请求失败:', data?.message || message);
      // TODO: 显示通用错误提示
      // showErrorMessage(data?.message || '请求失败，请稍后重试');
      break;
  }

  return Promise.reject(error);
};

// 创建带拦截器的请求函数
const createRequest = () => {
  const originalRequest = request;

  // 重写请求方法以添加拦截器
  const wrappedRequest = async (config: any) => {
    try {
      // 应用请求拦截器
      const processedConfig = requestInterceptor(config);

      // 发送请求
      const response = await originalRequest(processedConfig);

      // 应用响应拦截器
      return responseInterceptor(response);
    } catch (error) {
      // 应用错误拦截器
      return errorInterceptor(error);
    }
  };

  // 添加常用的HTTP方法
  wrappedRequest.get = async (url: string, config?: any) => {
    return wrappedRequest({ ...config, url, method: 'GET' });
  };

  wrappedRequest.post = async <T = any>(url: string, data?: any, config?: any): Promise<T> => {
    return wrappedRequest({ ...config, url, method: 'POST', data });
  };

  wrappedRequest.put = async (url: string, data?: any, config?: any) => {
    return wrappedRequest({ ...config, url, method: 'PUT', data });
  };

  wrappedRequest.delete = async (url: string, config?: any) => {
    return wrappedRequest({ ...config, url, method: 'DELETE' });
  };

  wrappedRequest.patch = async (url: string, data?: any, config?: any) => {
    return wrappedRequest({ ...config, url, method: 'PATCH', data });
  };

  return wrappedRequest;
};

export default createRequest();