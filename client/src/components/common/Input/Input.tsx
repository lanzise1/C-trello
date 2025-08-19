import type { Component, JSX } from 'solid-js';
import { splitProps } from 'solid-js';

// 定义组件接收的 props 类型
type FormInputProps = {
    id?: string;
    type?: 'text' | 'email' | 'password';
    placeholder?: string; // ? 表示这是一个可选 prop
    required?: boolean;
    value: string | undefined;
    class?: string;
    children?: JSX.Element;
    disabled?: boolean; // 新增：禁用状态
    // onInput 事件处理器，这是 Solid 中处理 input 事件的标准方式
    onInput: JSX.InputEventHandler<HTMLInputElement, InputEvent>;
};

const CInput: Component<FormInputProps> = (props) => {
    const [local, rest] = splitProps(props, ["class", "children"]);

    return (
        <input
            id={props.id}
            type={props.type}
            {...rest}
            required={props.required}
            class={`w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-base text-gray-900 transition-colors placeholder:text-gray-400 outline-none  ${local.class || ''}`}
            placeholder={props.placeholder}
            value={props.value}
            onInput={props.onInput}
            disabled={props.disabled} // 使用新的 disabled prop
        />
    );
};

export default CInput;