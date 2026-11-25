<script lang="ts">
/** 骨架排列方向。 */
export type AppShellDirection = 'horizontal' | 'vertical';

/** 应用骨架属性。 */
export interface UAppShellProps {
  /**
   * 排列方向；默认为 `auto`，含页头或页脚时自动纵向排列。
   * @default 'auto'
   */
  direction?: AppShellDirection | 'auto';
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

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

/** 主内容区属性。 */
export interface UAppMainProps {
  /**
   * 根元素标签。
   * @default 'main'
   */
  tag?: string;
}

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

/** 共享插槽。 */
export interface Slots {
  /** 子元素。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<UAppShellProps>(), {
  direction: 'auto',
  tag: 'div',
});

defineOptions({ name: 'UAppShell' });

const slots = defineSlots<Slots>();

const childName = (node: unknown): string | undefined => {
  const type = (node as { type?: { __name?: string; name?: string } } | null)?.type;
  return type?.__name ?? type?.name;
};

const vertical = computed(() => {
  if (props.direction === 'vertical') return true;
  if (props.direction === 'horizontal') return false;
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
}

.u-app-shell--vertical {
  flex-direction: column;
}
</style>
