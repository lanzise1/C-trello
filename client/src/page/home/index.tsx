import type { Component, VoidProps } from 'solid-js';
import HomeSider from './Sider';
const HomeIndex: Component = (props: VoidProps) => {
  return (
    <div class='flex' >
      <div>
        <HomeSider />
      </div>
      <div class='flex-1'>
        {props.children}
      </div>
    </div>
  );
};

export default HomeIndex;
