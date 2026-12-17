import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import MenuLayoutDemo from '../../examples/MenuLayoutDemo.vue';

import AsideOverlayDemo from './AsideOverlayDemo.vue';

const demo = new URLSearchParams(location.search).get('demo');

const demoComponent =
  demo === 'overlay' ? AsideOverlayDemo : demo === 'menu-layout' ? MenuLayoutDemo : BasicDemo;

createApp(demoComponent).mount('#app');
