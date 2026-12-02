<script lang="ts">
/** 主内容区属性。 */
export interface UAppMainProps {
  /**
   * 根元素标签。
   * @default 'main'
   */
  tag?: string;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';

import type { Slots } from './UAppShell.vue';

const rawProps = withDefaults(defineProps<UAppMainProps>(), {
  tag: 'main',
});
const props = useComponentProps('UAppMain', rawProps);

defineOptions({ name: 'UAppMain' });

defineSlots<Slots>();
</script>

<template>
  <component :is="props.tag" class="u-app-main">
    <slot />
  </component>
</template>

<style scoped>
.u-app-main {
  display: block;
  flex: 1;
  flex-basis: auto;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  padding: var(--uilo-space-6);
  overflow: auto;
}
</style>
