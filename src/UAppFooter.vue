<script lang="ts">
/** 页脚属性。 */
export interface UAppFooterProps {
  /**
   * 高度，任意 CSS 长度。
   * @default '60px'
   */
  height?: string;
  /**
   * 根元素标签。
   * @default 'footer'
   */
  tag?: string;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';

import type { Slots } from './UAppShell.vue';

const rawProps = withDefaults(defineProps<UAppFooterProps>(), {
  height: 'var(--uilo-app-footer-height, 60px)',
  tag: 'footer',
});
const props = useComponentProps('UAppFooter', rawProps);

defineOptions({ name: 'UAppFooter' });

defineSlots<Slots>();
</script>

<template>
  <component :is="props.tag" class="u-app-footer" :style="{ height: props.height }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-footer {
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 0 var(--uilo-space-6);
}
</style>
