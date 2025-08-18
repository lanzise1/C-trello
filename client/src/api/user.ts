import request from '@/utils/request';
// API响应类型定义
interface ApiResponse<T = any> {
    code: number;
    data: T;
    message: string;
}
export const loginApi = (data:{email:string,password:string}) => {
    return request.post<ApiResponse<{ token: string; user: any }>>('/v1/user/login', data);
}

export const registerApi = (data:{email:string,password:string}) => {
    return request.post<ApiResponse<{ token: string; user: any }>>('/v1/user/register', data);
}