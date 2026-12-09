<script lang="ts">
/**
 * 折叠按钮位置。
 * @en Toggle button placement.
 */
export type AppAsideTogglePlacement = 'edge' | 'header' | 'footer' | 'none';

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
   * 折叠按钮位置：`edge` 贴侧栏右侧边缘，`header` 顶部区域，`footer` 底部区域，`none` 不自带按钮（由宿主用 `v-model:collapsed` 控制）。
   * @default 'edge'
   */
  togglePlacement?: AppAsideTogglePlacement;
  /**
   * 折叠后显示的文本 icon（如首字或缩写）。
   */
  collapsedLabel?: string;
  /** 侧栏的可访问名称。 */
  label?: string;
  /**
   * 紧凑触屏下的呈现方式：inline 保持流内，overlay 改为覆盖层（配合外部 v-model:collapsed 控制开关）。
   * @default 'inline'
   */
  mobileMode?: 'inline' | 'overlay';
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
  /** 自定义折叠按钮内容；按钮与 aria 属性仍由组件提供。 */
  toggle: (props: { collapsed: boolean }) => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps, useInputMode } from '@uilo/kit-config';
import { computed, useSlots } from 'vue';

const rawProps = withDefaults(defineProps<UAppAsideProps>(), {
  width: 'var(--uilo-app-aside-width)',
  collapsedWidth: 'var(--uilo-app-aside-collapsed-width)',
  collapsed: false,
  collapsible: false,
  toggleLabel: '',
  togglePlacement: 'edge',
  collapsedLabel: '',
  label: '',
  mobileMode: 'inline',
  tag: 'aside',
});
const emit = defineEmits<UAppAsideEmits>();
const props = useComponentProps('UAppAside', rawProps);
defineSlots<UAppAsideSlots>();
const slots = useSlots();

defineOptions({ name: 'UAppAside' });

const inputMode = useInputMode();
const isOverlay = computed(() => props.mobileMode === 'overlay' && inputMode.value.compactTouch);
const style = computed(() => {
  if (isOverlay.value) {
    return {
      width: props.width,
      left: props.collapsed ? `calc(-1 * ${props.width})` : '0',
    };
  }
  return { width: props.collapsed ? props.collapsedWidth : props.width };
});

const showHeader = computed(
  () =>
    Boolean(slots.header) ||
    (props.collapsible && Boolean(props.toggleLabel) && props.togglePlacement === 'header'),
);

const showFooter = computed(
  () =>
    Boolean(slots.footer) ||
    (props.collapsible && Boolean(props.toggleLabel) && props.togglePlacement === 'footer'),
);

const toggle = (): void => emit('update:collapsed', !props.collapsed);
</script>

<template>
  <component
    :is="tag"
    class="u-app-aside"
    :class="[
      `u-app-aside--toggle-${togglePlacement}`,
      { 'is-collapsed': collapsed, 'is-overlay': isOverlay },
    ]"
    :style="style"
    v-bind="label ? { 'aria-label': label } : {}"
  >
    <div
      v-if="isOverlay && !collapsed"
      class="u-app-aside__backdrop"
      aria-hidden="true"
      @click="toggle"
    />
    <div v-if="showHeader" class="u-app-aside__header">
      <div v-show="!collapsed" class="u-app-aside__slot"><slot name="header" /></div>
    </div>
    <div v-if="collapsed && ($slots.icon || collapsedLabel)" class="u-app-aside__glyph">
      <slot v-if="$slots.icon" name="icon" />
      <span v-else aria-hidden="true">{{ collapsedLabel }}</span>
    </div>
    <div v-if="!collapsed || (!$slots.icon && !collapsedLabel)" class="u-app-aside__content">
      <slot />
    </div>
    <div v-if="showFooter" class="u-app-aside__footer">
      <div v-show="!collapsed" class="u-app-aside__slot"><slot name="footer" /></div>
    </div>
    <button
      v-if="collapsible && toggleLabel && togglePlacement !== 'none'"
      type="button"
      class="u-app-aside__toggle"
      :aria-label="toggleLabel"
      :aria-expanded="!collapsed"
      @click="toggle"
    >
      <slot name="toggle" :collapsed="collapsed">
        <span aria-hidden="true">{{ collapsed ? '›' : '‹' }}</span>
      </slot>
    </button>
  </component>
</template>

<style scoped>
.u-app-aside.is-overlay {
  position: fixed;
  top: 0;
  bottom: 0;
  z-index: var(--uilo-z-modal);
  max-width: 85vw;
  box-shadow: var(--uilo-shadow-lg);
  transition: left var(--uilo-duration-normal) var(--uilo-ease-out);
}

.u-app-aside__backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: var(--uilo-color-bg-overlay);
}

.u-app-aside {
  position: relative;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-sizing: border-box;
  border-right: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-surface);
  transition: width var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-app-aside__header,
.u-app-aside__footer {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  height: calc(var(--uilo-space-6) + var(--uilo-space-3) * 2);
  padding: var(--uilo-space-3);
  overflow: hidden;
  line-height: var(--uilo-line-height-tight);
  transition:
    height var(--uilo-duration-fast) var(--uilo-ease-out),
    padding var(--uilo-duration-fast) var(--uilo-ease-out),
    opacity var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-app-aside__slot {
  min-width: 0;
}

:where(.u-app-aside.is-collapsed:not(.u-app-aside--toggle-header)) .u-app-aside__header,
:where(.u-app-aside.is-collapsed:not(.u-app-aside--toggle-footer)) .u-app-aside__footer {
  height: 0;
  padding-top: 0;
  padding-bottom: 0;
  opacity: 0;
}

.u-app-aside__content {
  flex: 1;
  overflow: auto;
  padding: var(--uilo-space-2);
  padding-top: max(var(--uilo-space-2), var(--uilo-safe-area-top));
  padding-bottom: max(var(--uilo-space-2), var(--uilo-safe-area-bottom));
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: max(var(--uilo-space-6), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-space-6), var(--uilo-control-height-touch-min));
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  line-height: var(--uilo-line-height-none);
}

.u-app-aside--toggle-edge .u-app-aside__toggle {
  top: var(--uilo-space-6);
  right: calc(var(--uilo-space-6) / -2);
}

.u-app-aside--toggle-header .u-app-aside__toggle {
  top: var(--uilo-space-3);
  right: var(--uilo-space-3);
}

.u-app-aside--toggle-footer .u-app-aside__toggle {
  right: var(--uilo-space-3);
  bottom: var(--uilo-space-3);
}

.u-app-aside--toggle-header .u-app-aside__header,
.u-app-aside--toggle-footer .u-app-aside__footer {
  padding-right: calc(var(--uilo-space-6) + var(--uilo-space-4));
}

/* 折叠为图标条后，顶部/底部按钮留在侧栏内并居中，避免被父级 overflow 裁切或遮挡图标 */
.is-collapsed.u-app-aside--toggle-header .u-app-aside__toggle {
  top: var(--uilo-space-3);
  right: auto;
  left: 50%;
  transform: translateX(-50%);
}

.is-collapsed.u-app-aside--toggle-footer .u-app-aside__toggle {
  right: auto;
  bottom: var(--uilo-space-3);
  left: 50%;
  transform: translateX(-50%);
}
</style>
