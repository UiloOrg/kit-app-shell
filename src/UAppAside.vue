<script lang="ts">
/** 侧栏属性。 */
export interface UAppAsideProps {
  /**
   * 展开宽度，任意 CSS 长度。
   * @default '300px'
   */
  width?: string;
  /**
   * 折叠宽度。
   * @default '64px'
   */
  collapsedWidth?: string;
  /**
   * 是否折叠。
   * @default false
   */
  collapsed?: boolean;
  /**
   * 是否显示折叠按钮。
   * @default false
   */
  collapsible?: boolean;
  /**
   * 折叠按钮的可访问名称；为空时不显示按钮。
   */
  toggleLabel?: string;
  /**
   * 折叠后显示的文本 icon（如首字或缩写）。
   */
  collapsedLabel?: string;
  /** 侧栏的可访问名称。 */
  label?: string;
  /**
   * 根元素标签。
   * @default 'aside'
   */
  tag?: string;
}

/** 侧栏事件。 */
export interface UAppAsideEmits {
  /** 折叠状态变化。 */
  'update:collapsed': [collapsed: boolean];
}

/** 侧栏插槽。 */
export interface UAppAsideSlots {
  /** 主内容。 */
  default: () => unknown;
  /** 顶部内容。 */
  header: () => unknown;
  /** 底部内容。 */
  footer: () => unknown;
  /** 折叠时展示的 icon；优先于 `collapsedLabel`。 */
  icon: () => unknown;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<UAppAsideProps>(), {
  width: '300px',
  collapsedWidth: '64px',
  collapsed: false,
  collapsible: false,
  toggleLabel: '',
  collapsedLabel: '',
  label: '',
  tag: 'aside',
});
const emit = defineEmits<UAppAsideEmits>();
defineSlots<UAppAsideSlots>();

defineOptions({ name: 'UAppAside' });

const style = computed(() => ({ width: props.collapsed ? props.collapsedWidth : props.width }));

const toggle = (): void => emit('update:collapsed', !props.collapsed);
</script>

<template>
  <component
    :is="tag"
    class="u-app-aside"
    :class="{ 'is-collapsed': collapsed }"
    :style="style"
    v-bind="label ? { 'aria-label': label } : {}"
  >
    <div v-if="!collapsed && $slots.header" class="u-app-aside__header">
      <slot name="header" />
    </div>
    <div v-if="collapsed && ($slots.icon || collapsedLabel)" class="u-app-aside__glyph">
      <slot v-if="$slots.icon" name="icon" />
      <span v-else aria-hidden="true">{{ collapsedLabel }}</span>
    </div>
    <div v-if="!collapsed || (!$slots.icon && !collapsedLabel)" class="u-app-aside__content">
      <slot />
    </div>
    <div v-if="!collapsed && $slots.footer" class="u-app-aside__footer">
      <slot name="footer" />
    </div>
    <button
      v-if="collapsible && toggleLabel"
      type="button"
      class="u-app-aside__toggle"
      :aria-label="toggleLabel"
      :aria-expanded="!collapsed"
      @click="toggle"
    >
      <span aria-hidden="true">{{ collapsed ? '›' : '‹' }}</span>
    </button>
  </component>
</template>

<style scoped>
.u-app-aside {
  position: relative;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-sizing: border-box;
  border-right: 1px solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-surface);
  transition: width var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-app-aside__header,
.u-app-aside__footer {
  padding: var(--uilo-space-3);
}

.u-app-aside__content {
  flex: 1;
  overflow: auto;
  padding: var(--uilo-space-2);
}

.u-app-aside__glyph {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-app-aside__toggle {
  position: absolute;
  top: var(--uilo-space-6);
  right: calc(var(--uilo-space-2) * -1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-6);
  height: var(--uilo-space-6);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  line-height: var(--uilo-line-height-none);
}

.u-app-aside__toggle:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
