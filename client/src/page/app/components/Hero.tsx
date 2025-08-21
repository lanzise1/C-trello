import type { Component } from 'solid-js';
import images from '@/utils/images';
const Hero: Component = () => {
    return (
        <div class='w-full md:w-3/4 lg:w-2/3 h-[70vh]  mx-auto my-8 rounded-xl overflow-hidden relative border-4 border-gray-400 group shadow-2xl'>
            <img src={images['hero']} alt="Workflow visualization" class='w-full h-full object-cover absolute left-0 top-0 transition-transform duration-500 group-hover:scale-105' />

            <div class='absolute inset-0 bg-gradient-to-tr from-black/70 via-black/20 to-transparent'>

                <div class='flex flex-col justify-end h-full  p-8 md:p-12 text-white'>

                    <div class='max-w-2xl'>
                        <p class='text-base font-semibold text-cyan-400 uppercase tracking-wider'>
                            专为创意工作者打造
                        </p>

                        <h1 class='text-4xl lg:text-5xl font-bold mt-3 !leading-tight'>
                            不止看板，<br />更是你的灵感可视化引擎。
                        </h1>
                        <p class='text-base mt-20 text-gray-300 max-w-xl'>
                            一个灵活、纯粹的项目管理工具，助你理清思路，专注于创造。
                        </p>

                        <div class='mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
                            <a href="/home" class='px-6 py-2.5 bg-white text-black text-base font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-1'>
                                立即开启免费版
                            </a>
                            <a href="https://github.com/lanzise1/C-trello" class='px-6 py-2.5 text-white text-base font-medium rounded-lg hover:bg-white/10 transition-all duration-300'>
                                点个Star
                            </a>
                        </div>

                        <p class='mt-5 text-xs text-gray-400'>
                            ✓ 无需信用卡  ✓ 无广告  ✓ 100% 开源
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Hero;
