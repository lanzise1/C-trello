import { CButton } from '@/components/common';
import images from '@/utils/images';
import { useNavigate } from "@solidjs/router";
import type { Component } from 'solid-js';
import { For } from "solid-js";
const Nav: Component = () => {
    const navigate = useNavigate();
    const lefttNavs = [
        {
            value: 'price',
            label: '价格',
            class: 'text-gray-800 hover:text-gray-500 '
        }
    ];
    const rightNavs = [
        {
            value: 'features',
            label: '计划',
            class: ' text-gray-800 hover:text-gray-500',
        },
          {
            value: 'help',
            label: '帮助',
            class: ' text-gray-800 hover:text-gray-500',
        },
        {
            value: 'free-trial',
            label: '免费试用',
            class: ' bg-gray-600  hover:bg-gray-800 text-white !rounded-full',
            onClick: () => {
                navigate('/login');
            }
        },
        // {
        //     value: 'login',
        //     label: '登录',
        //     class: ' bg-gray-200 hover:bg-gray-300'

        // }
    ];

    return (
        <div class=' border-b border-gray-200 shadow p-4'>
            <div class='flex justify-between items-center px-10'>
                <div class=' flex items-center'>
                    <div class='w-40 h-auto'>
                        <img src={images['logo-ls']} alt="c-trello" class=' w-full h-full object-cover' />
                    </div>
                    <For each={lefttNavs}>
                        {(nav) => (
                            <CButton class={nav.class} >
                                {nav.label}
                            </CButton>
                        )}
                    </For>
                </div>
                <div class='text-sm flex gap-8'>
                    <For each={rightNavs}>
                        {(nav) => (
                            <CButton onClick={nav.onClick} class={nav.class} >
                                {nav.label}
                            </CButton>
                        )}
                    </For>
                </div>
            </div>
        </div>
    );
};

export default Nav;
