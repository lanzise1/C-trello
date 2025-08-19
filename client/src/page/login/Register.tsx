import { CButton, CInput } from '@/components/common';
import images from '@/utils/images';
import { A, useNavigate } from '@solidjs/router'; // 导入 useNavigate 用于页面跳转
import { Component, createSignal } from 'solid-js';
import { userStore } from '@/store';

const Register: Component = () => {
  // 新增：用于页面跳转的 navigate 函数
  const navigate = useNavigate();

  // 使用 createSignal 创建响应式状态
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [confirmPassword, setConfirmPassword] = createSignal(''); // 新增：确认密码状态

  // 表单提交处理函数
  const handleSubmit = async (e: Event) => {
    e.preventDefault(); // 阻止表单默认的页面刷新行为

    // 1. 客户端校验：检查两次输入的密码是否一致
    if (password() !== confirmPassword()) {
      alert('两次输入的密码不一致，请重新输入。');
      return; // 阻止后续代码执行
    }

    try {
      // 2. 调用注册 API
      const res = await userStore.register({
        email: email(),
        password: password(),
      })
      if (res) {
        return console.log('注册成功');
      }
      console.error('注册失败');
    } catch (error) {
      console.error('注册失败');
    }
  };

  return (
    <div class="flex min-h-screen items-center justify-center bg-gray-100 font-sans">
      <div class="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg transition-transform duration-200">
        <div class='flex justify-between items-center mb-4'>
          <img src={images['logo-ls']} alt="" class='w-40 h-auto' />
          <A href='/login' class='  text-gray-500 hover:underline '> 已有账户？去登录</A>
        </div>
        <div class="text-center">
          <h1 class="text-2xl font-semibold text-gray-900">创建您的账户</h1>
          <p class="mt-2 text-base text-gray-500">立即加入我们，开启新旅程</p>
        </div>

        <form class="mt-8 space-y-6" onSubmit={handleSubmit}>

          {/* 邮箱输入框 */}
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

          {/* 密码输入框 */}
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

          {/* 确认密码输入框 */}
          <div>
            <label for="confirm-password" class="block text-sm font-medium text-gray-700">
              确认密码
            </label>
            <div class="mt-2">
              <CInput
                id="confirm-password"
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword()}
                onInput={(e) => setConfirmPassword(e.currentTarget.value)}
              />
            </div>
          </div>

          <CButton
            type="submit"
            class="w-full rounded-lg bg-gray-900 px-4 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-gray-700 active:scale-95">
            创建账户
          </CButton>
        </form>
        {/* "忘记密码" 链接在注册页通常不需要，已移除 */}
      </div>
    </div>
  );
};

export default Register;