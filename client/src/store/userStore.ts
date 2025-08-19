import { createStore, Store } from "solid-js/store";
import { loginApi, registerApi, resetPasswordApi } from "@/api/user";
export interface UserState {
  isLoggedIn: boolean;
  currentUser: User | null;
}

const [state, setState] = createStore<UserState>({
  isLoggedIn: false,
  currentUser: null,
});

const userName = (): string => state.currentUser?.name ?? 'Guest';
// 登录
const login = async (loginParams: { email: string, password: string }): Promise<boolean> => {
  try {
    const user = await loginApi(loginParams);
    console.log(`output->user`, user)
    return true;
  } catch (error) {
    console.error("Login failed:", error);
    return false;
  }
}
// 注册
const register = async (registerParams: { email: string, password: string }): Promise<boolean> => {
  try {
    const user = await registerApi(registerParams);
    console.log(`output->user`, user)
    return true;
  } catch (error) {
    console.error("Login failed:", error);
    return false;
  }
}
// 忘记密码
const resetPassword = async (resetParams: { email: string, password: string, code: number }): Promise<boolean> => {
  try {
    const user = await resetPasswordApi(resetParams);
    console.log(`output->user`, user)
    return true;
  } catch (error) {
    console.error("Login failed:", error);
    return false;
  }
}


// 登出
const logout = (): void => {
  setState({
    isLoggedIn: false,
    currentUser: null,
  });
}

export const userStore = {
  state,
  userName,
  login,
  resetPassword,
  register,
  logout,
};