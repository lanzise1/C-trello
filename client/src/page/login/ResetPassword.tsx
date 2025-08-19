import { CButton, CInput } from '@/components/common';
import images from '@/utils/images';
import { A, useNavigate } from '@solidjs/router';
import { Component, createSignal, onCleanup } from 'solid-js';
import { userStore } from '@/store';

const ResetPassword: Component = () => {
  const navigate = useNavigate();

  // --- 状态定义 ---
  const [email, setEmail] = createSignal('');
  const [code, setCode] = createSignal(''); // 新增：邮箱验证码状态
  const [password, setPassword] = createSignal(''); // 新密码
  const [confirmPassword, setConfirmPassword] = createSignal(''); // 确认新密码

  // --- 验证码发送逻辑的状态 ---
  const [isCounting, setIsCounting] = createSignal(false); // 是否正在倒计时
  const [countdown, setCountdown] = createSignal(60);      // 倒计时秒数
  let timer: any; // 用于存放 setInterval 的 ID

  // --- 处理函数 ---

  // 1. 发送验证码的处理函数
  const handleSendCode = async () => {
    if (!email()) {
      alert('请输入您的邮箱地址。');
      return;
    }
    // 假设这里有一个更复杂的邮箱格式校验
    // if (!/^\S+@\S+\.\S+$/.test(email())) {
    //   alert('请输入有效的邮箱地址。');
    //   return;
    // }

    setIsCounting(true); // 开始倒计时

    try {
      // 调用 API 发送验证码，这里我们假设 userStore 中有这个方法
      // const success = await userStore.sendResetCode({ email: email() });
      // if (success) {
      //   console.log('验证码发送成功');
      // } else {
      //   throw new Error('验证码发送失败');
      // }

      // --- Mock Success ---
      console.log(`正在向 ${email()} 发送验证码...`);
      // --- Mock End ---

      // 启动定时器
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsCounting(false);
            return 60; // 重置为60秒
          }
          return prev - 1;
        });
      }, 1000);

    } catch (error) {
      console.error('发送验证码失败:', error);
      alert('发送验证码失败，请稍后重试。');
      setIsCounting(false); // 失败后也需要停止倒计时
      setCountdown(60);
    }
  };

  // 2. 提交整个表单的处理函数
  const handleSubmit = async (e: Event) => {
    e.preventDefault();

    // 客户端校验
    if (!email() || !code() || !password() || !confirmPassword()) {
      alert('请填写所有字段。');
      return;
    }
    if (password() !== confirmPassword()) {
      alert('两次输入的新密码不一致，请重新输入。');
      return;
    }

    try {
      // 调用重置密码 API
      // 假设 userStore 中有 resetPassword 方法
      const res = await userStore.resetPassword({
        email: email(),
        code: Number(code()),
        password: password(),
      });

      if (res) {
        alert('密码重置成功！即将跳转到登录页面。');
        navigate('/login'); // 成功后跳转到登录页
      } else {
        // 后端可能返回具体的错误信息，如 "验证码错误"
        console.error('密码重置失败');
        alert('密码重置失败，请检查您的信息或稍后重试。');
      }
    } catch (error) {
      console.error('密码重置请求异常:', error);
      alert('请求失败，请检查您的网络连接。');
    }
  };
  
  // 组件卸载时清除定时器，防止内存泄漏
  onCleanup(() => {
    if (timer) clearInterval(timer);
  });


  return (
    <div class="flex min-h-screen items-center justify-center bg-gray-100 font-sans">
      <div class="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg transition-transform duration-200">
        <div class='flex justify-between items-center mb-4'>
          <img src={images['logo-ls']} alt="" class='w-40 h-auto' />
          <A href='/login' class=' text-gray-500 hover:underline '>返回登录</A>
        </div>
        <div class="text-center">
          <h1 class="text-2xl font-semibold text-gray-900">重置您的密码</h1>
          <p class="mt-2 text-base text-gray-500">请输入您的邮箱以接收验证码</p>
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
                disabled={isCounting() as boolean} // 倒计时期间禁止修改邮箱
              />
            </div>
          </div>
          
          {/* 邮箱验证码输入框 */}
          <div>
            <label for="code" class="block text-sm font-medium text-gray-700">
              邮箱验证码
            </label>
            <div class="mt-2 flex items-center space-x-2">
              <CInput
                id="code"
                type="text"
                required
                placeholder="请输入6位验证码"
                value={code()}
                onInput={(e) => setCode(e.currentTarget.value)}
                class="flex-grow" // 让输入框占据多余空间
              />
              <CButton
                type="button" // 重要：防止点击时提交表单
                onClick={handleSendCode}
                disabled={isCounting()} // 倒计时期间禁用按钮
                class="whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 disabled:cursor-not-allowed disabled:bg-gray-400 bg-gray-900 hover:bg-gray-700 active:scale-95"
              >
                {isCounting() ? `${countdown()}秒后重试` : '获取验证码'}
              </CButton>
            </div>
          </div>


          {/* 新密码输入框 */}
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">
              新密码
            </label>
            <div class="mt-2">
              <CInput
                id="password"
                type="password"
                required
                placeholder="请输入您的新密码"
                value={password()}
                onInput={(e) => setPassword(e.currentTarget.value)}
              />
            </div>
          </div>

          {/* 确认新密码输入框 */}
          <div>
            <label for="confirm-password" class="block text-sm font-medium text-gray-700">
              确认新密码
            </label>
            <div class="mt-2">
              <CInput
                id="confirm-password"
                type="password"
                required
                placeholder="请再次输入新密码"
                value={confirmPassword()}
                onInput={(e) => setConfirmPassword(e.currentTarget.value)}
              />
            </div>
          </div>

          <CButton
            type="submit"
            class="w-full rounded-lg bg-gray-900 px-4 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-gray-700 active:scale-95">
            确认重置
          </CButton>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;