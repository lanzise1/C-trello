import { A } from '@solidjs/router';
import { Component, VoidProps } from 'solid-js';
const Login: Component = (props: VoidProps) => {
  return (
    <div class="flex min-h-screen flex-col items-center justify-center bg-gray-100 font-sans">
      <A href='/' class=' absolute left-10 top-5'> &lt; 回到主页 </A>
      <div class='w-full'>
        {props.children}
      </div>
    </div>
  );
};

export default Login;