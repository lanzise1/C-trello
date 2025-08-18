import { type Component, type JSX, splitProps } from 'solid-js';
type CButtonProps = {
    class?: string;
    children?: JSX.Element; 
} & JSX.ButtonHTMLAttributes<HTMLButtonElement>;
const CButton: Component<CButtonProps> = (props) => {
    const [local, rest] = splitProps(props, ["class", "children"]);
    return (
        <button
            class={`px-3 py-1 transition-all cursor-pointer rounded-md ${local.class || ''}`}
            {...rest}
        >
            {local.children}
        </button>
    );
};
export default CButton;
