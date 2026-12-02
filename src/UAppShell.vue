<script lang="ts">
/**
 * 骨架排列方向。
 * @en Skeleton layout direction.
 */
export type AppShellDirection = 'horizontal' | 'vertical';

/** 应用骨架属性。 */
export interface UAppShellProps {
  /**
   * 排列方向；默认为 `auto`，含页头或页脚时自动纵向排列。
   * @default 'auto'
   */
  direction?: AppShellDirection | 'auto';
  /**
   * 是否包含侧栏；用于显式横向排列，避免 SSR 或动态插槽下自动判断抖动。
   * @en Whether a sider is present; forces horizontal layout to avoid SSR or dynamic-slot flicker.
   */
  hasSider?: boolean;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

/** 共享插槽。 */
export interface Slots {
  /** 子元素。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<UAppShellProps>(), {
  direction: 'auto',
  tag: 'div',
});
const props = useComponentProps('UAppShell', rawProps);

defineOptions({ name: 'UAppShell' });

const slots = defineSlots<Slots>();

const childName = (node: unknown): string | undefined => {
  const type = (node as { type?: { __name?: string; name?: string } } | null)?.type;
  return type?.__name ?? type?.name;
};

const vertical = computed(() => {
  if (props.direction === 'vertical') return true;
  if (props.direction === 'horizontal') return false;
  if (props.hasSider === true) return false;
  const children = (slots.default?.() ?? []) as unknown[];
  return children.some(
    (node) => childName(node) === 'UAppHeader' || childName(node) === 'UAppFooter',
  );
});
</script>

<template>
  <component :is="tag" class="u-app-shell" :class="{ 'u-app-shell--vertical': vertical }">
    <slot />
  </component>
</template>

<style scoped>
.u-app-shell {
  display: flex;
  flex: 1;
  flex-direction: row;
  flex-basis: auto;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
}

.u-app-shell--vertical {
  flex-direction: column;
}
</style>
