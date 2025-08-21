import type { Component } from 'solid-js';
import images from '@/utils/images';
const HomeSider: Component = () => {
    return (
        <div class='h-screen flex flex-col  p-4' >
            <div class="w-64 bg-gray-100">
                <img src={images['logo-ls']} alt="" class='w-full h-full object-cover' />
            </div>
            <div class=' flex-1 overflow-auto'>
                neir
            </div>
            <div>
                <button>设置</button>
            </div>
        </div>
    );
};

export default HomeSider;
