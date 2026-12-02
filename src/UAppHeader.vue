<script lang="ts">
/** 页头属性。 */
export interface UAppHeaderProps {
  /**
   * 高度，任意 CSS 长度。
   * @default '60px'
   */
  height?: string;
  /**
   * 根元素标签。
   * @default 'header'
   */
  tag?: string;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';

import type { Slots } from './UAppShell.vue';

const rawProps = withDefaults(defineProps<UAppHeaderProps>(), {
  height: 'var(--uilo-app-header-height, 60px)',
  tag: 'header',
});
const props = useComponentProps('UAppHeader', rawProps);

defineOptions({ name: 'UAppHeader' });

defineSlots<Slots>();
</script>

<template>
  <component :is="props.tag" class="u-app-header" :style="{ height: props.height }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-header {
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 0 var(--uilo-space-6);
}
</style>
