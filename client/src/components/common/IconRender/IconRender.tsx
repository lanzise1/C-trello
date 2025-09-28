import { type Component, type JSX, splitProps } from 'solid-js';
type CIconProps = {
    class?: string;
    children?: JSX.Element;
} 
const CIcon: Component<CIconProps> = (props) => {
    const [local] = splitProps(props, ["class", "children"]);
    return (
        <i class={` transition-all cursor-pointer  ${local.class || ''}`}
        >
            {local.children}
        </i>
    );
};
export default CIcon;
