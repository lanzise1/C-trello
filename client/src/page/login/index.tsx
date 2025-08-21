import images from '@/utils/images';
import { A } from '@solidjs/router';
import { Component, VoidProps } from 'solid-js';
const Login: Component = (props: VoidProps) => {
  return (
    <div class="flex min-h-screen flex-col items-center justify-center bg-gray-100 font-sans">
      <A href='/' class=' absolute left-8 top-3 flex items-center gap-2  hover:bg-gray-200 p-1 rounded-md transition-colors'>
        <img src={images['arrow']} alt="" class='w-4 h-4' />
        回到首页 </A>
      <div class='w-full'>
        {props.children}
      </div>
    </div>
  );
};

export default Login;