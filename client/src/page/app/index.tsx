import type { Component } from 'solid-js';

import Hero from './components/Hero';
import Nav from './components/Nav';
const AppIndex: Component = () => {
  return (
    <div >
      <Nav />
      <Hero />
    </div>
  );
};

export default AppIndex;
