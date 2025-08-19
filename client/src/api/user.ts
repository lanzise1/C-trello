import request from '@/utils/request';
// API响应类型定义
interface ApiResponse<T = any> {
    code: number;
    data: T;
    message: string;
}
// 登录 API
export const loginApi = (data:{email:string,password:string}) => {
    return request.post<ApiResponse<{ token: string; user: any }>>('/v1/user/login', data);
}
// 注册 API
export const registerApi = (data:{email:string,password:string}) => {
    return request.post<ApiResponse<{ token: string; user: any }>>('/v1/user/register', data);
}
// 重置密码 API
export const resetPasswordApi = (data:{email:string,password:string,code:number}) => {
    return request.post<ApiResponse<{ token: string; user: any }>>('/v1/user/reset/password', data);
}