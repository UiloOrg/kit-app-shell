import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import MenuLayoutDemo from '../../examples/MenuLayoutDemo.vue';

const demo = new URLSearchParams(location.search).get('demo');

createApp(demo === 'menu-layout' ? MenuLayoutDemo : BasicDemo).mount('#app');
