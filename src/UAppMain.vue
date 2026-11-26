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
import type { Slots } from './UAppShell.vue';

withDefaults(defineProps<UAppMainProps>(), {
  tag: 'main',
});

defineOptions({ name: 'UAppMain' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-app-main">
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
