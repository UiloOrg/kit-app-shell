<script lang="ts">
/** 侧栏属性。 */
export interface UAppAsideProps {
  /**
   * 宽度，任意 CSS 长度。
   * @default '300px'
   */
  width?: string;
  /**
   * 根元素标签。
   * @default 'aside'
   */
  tag?: string;
}
</script>

<script setup lang="ts">
import type { Slots } from './UAppShell.vue';

withDefaults(defineProps<UAppAsideProps>(), {
  width: '300px',
  tag: 'aside',
});

defineOptions({ name: 'UAppAside' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-app-aside" :style="{ width }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-aside {
  flex-shrink: 0;
  box-sizing: border-box;
  overflow: auto;
}
</style>
