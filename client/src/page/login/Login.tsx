import { CButton, CInput } from '@/components/common';
import images from '@/utils/images';
import { A } from '@solidjs/router';
import { Component, createSignal } from 'solid-js';
import { userStore } from '@/store';

const Login: Component = () => {
  // 使用 createSignal 来创建响应式状态
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');

  // 表单提交处理函数
  const handleSubmit = async (e: Event) => {
    e.preventDefault(); // 阻止表单默认的页面刷新行为

    // 在这里，你可以处理登录逻辑，例如发送 API 请求
    try {
      const res = await userStore.login({ email: email(), password: password() });
      if (res) {
        return console.log('登录成功');
      }
      console.error('登录失败');
    } catch (error) {
      console.error('登录失败');
    }
  };

  return (
    <div class="flex min-h-screen items-center justify-center bg-gray-100 font-sans">
      <div class="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg transition-transform duration-200">
        <div class='flex justify-between items-center mb-4'>
          <img src={images['logo-ls']} alt="" class='w-40 h-auto' />
          <A href='/register' class=' text-gray-500 hover:underline '> 注册</A>
        </div>
        <div class="text-center">
          <h1 class="text-3xl font-semibold text-gray-900">欢迎回来</h1>
          <p class="mt-2 text-base text-gray-500">使用您的邮箱地址登录</p>
        </div>

        <form class="mt-8 space-y-6" onSubmit={handleSubmit}>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">
              邮箱
            </label>
            <div class="mt-2">
              <CInput
                id="email"
                type="email"
                required
                placeholder="example@apple.com"
                value={email()}
                onInput={(e) => setEmail(e.currentTarget.value)}
              />
            </div>
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">
              密码
            </label>
            <div class="mt-2">
              <CInput
                id="password"
                type="password"
                required
                placeholder="••••••••"
                value={password()}
                onInput={(e) => setPassword(e.currentTarget.value)}
              />
            </div>
          </div>
          <CButton
            type="submit"
            class="w-full rounded-lg bg-gray-900 px-4 py-3  text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-gray-700 active:scale-95">
            登录
          </CButton>
        </form>
        <div class="mt-6 text-center text-sm">
          <A href="/resetpassword" class="font-medium text-gray-500 hover:underline">
            忘记密码?
          </A>
        </div>
      </div>
    </div>
  );
};

export default Login;