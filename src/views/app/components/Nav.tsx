import images from '@/utils/images';
import type { Component } from 'solid-js';
import { For } from "solid-js";
const Nav: Component = () => {
    const navs = [
        {
            value: 'price',
            label: '价格',
            class:' bg-red-300'
        },
        {
            value: 'free-trial',
            label: '免费试用',
            class:' bg-blue-300'
        },
        {
            value: 'login',
            label: '登录',
            class:' bg-pink-300'

        }
    ];

    return (
        <div class='flex justify-between items-center border-b border-gray-200 shadow p-4'>
            <div class='w-40 h-auto'>
                <img src={images['logo-ls']} alt="c-trello" class=' w-full h-full object-cover' />
            </div>
            <div class='text-sm flex gap-4'>
                <For each={navs}>
                    {(nav) => (
                        <button class={`px-2 py-1 cursor-pointer rounded-md ${nav.class}`}>{nav.label}</button>
                    )}
                </For>
            </div>
        </div>
    );
};

export default Nav;
