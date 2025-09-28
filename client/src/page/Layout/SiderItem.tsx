import type { Component, JSX, } from 'solid-js';
import { A } from '@solidjs/router';
import { CIconRender } from "@/components/common";
type Props = {
    icon: JSX.Element
    title: string
    isCurrentPath: boolean
    path: string
}
const SiderItem: Component<Props> = (props) => {
    return (
        <A href={props.path}
            class='flex items-center pl-6  gap-2 border-l-4 transition-all  px-4 py-3  text-gray-600 cursor-pointer  hover:bg-amber-50 hover:border-amber-400'
            classList={{
                'border-l-transparent ': !props.isCurrentPath,
                'border-l-gray-400  bg-gray-50': props.isCurrentPath,
            }}>
            <CIconRender>
                {props.icon}
            </CIconRender>
            <span class='ml-4'>
                {props.title}
            </span>
        </A>
    );
};

export default SiderItem;
