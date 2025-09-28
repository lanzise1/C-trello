import type { Component } from 'solid-js';
import { For } from 'solid-js';
import { useLocation } from '@solidjs/router';
import images from '@/utils/images';
import { siderList } from './data';
import SiderItem from './SiderItem'
const HomeSider: Component = () => {
    const location = useLocation();
    // console.log('location', location);

    return (
        <div class='h-screen flex flex-col bg-gray-100 w-52 ' >
            <div class="w-42 mx-auto my-4 ">
                <img src={images['logo-ls']} alt="" class='w-full h-full object-cover' />
            </div>
            <div class=' flex-1 overflow-auto my-4'>
                <For each={siderList}>
                    {(sider) => (
                        <SiderItem path={sider.path} isCurrentPath={location.pathname === sider.path} icon={<sider.icon />} title={sider.title} />
                    )}
                </For>
            </div>
            <div>
                <button>设置</button>
            </div>
        </div>
    );
};

export default HomeSider;
