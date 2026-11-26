# UAppShell App shell

English | [简体中文](https://github.com/UiloOrg/kit-app-shell/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Page-level skeleton composed of header, aside, main and footer; stacks vertically when a header or footer is present, otherwise lays out horizontally.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-app-shell](https://github.com/UiloOrg/kit-app-shell)

## Install

```bash
pnpm add @uilo/kit-app-shell
```

## Usage

```vue
<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">Header</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="160px">Aside</UAppAside>
      <UAppMain class="shell__main">Main</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Footer</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: 280px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header,
.shell__footer,
.shell__aside {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic app shell
- `DirectionDemo.en-US.vue`: Explicit direction
- `MenuLayoutDemo.en-US.vue`: Collapsible sidebar with icon menu
- `TogglePlacementDemo.en-US.vue`: Toggle placement

## API

### UAppAside

#### Props

| Prop               | Type                      | Default   | Description                                            |
| ------------------ | ------------------------- | --------- | ------------------------------------------------------ |
| `width?`           | `string`                  | `'300px'` | Width as any CSS length.                               |
| `collapsedWidth?`  | `string`                  | `'64px'`  | —                                                      |
| `collapsed?`       | `boolean`                 | `false`   | —                                                      |
| `collapsible?`     | `boolean`                 | `false`   | —                                                      |
| `toggleLabel?`     | `string`                  | `—`       | —                                                      |
| `togglePlacement?` | `AppAsideTogglePlacement` | `'edge'`  | Toggle button placement: edge, header, footer or none. |
| `collapsedLabel?`  | `string`                  | `—`       | —                                                      |
| `label?`           | `string`                  | `—`       | —                                                      |
| `tag?`             | `string`                  | `'aside'` | Root element tag.                                      |

#### Events

| Event              | Payload                | Description |
| ------------------ | ---------------------- | ----------- |
| `update:collapsed` | `[collapsed: boolean]` | —           |

#### Slots

| Slot      | Payload              | Description                                                              |
| --------- | -------------------- | ------------------------------------------------------------------------ |
| `default` | —                    | Children.                                                                |
| `header`  | —                    | —                                                                        |
| `footer`  | —                    | —                                                                        |
| `icon`    | —                    | —                                                                        |
| `toggle`  | `collapsed: boolean` | Custom toggle content; button and aria attributes stay in the component. |

### UAppFooter

#### Props

| Prop      | Type     | Default    | Description               |
| --------- | -------- | ---------- | ------------------------- |
| `height?` | `string` | `'60px'`   | Height as any CSS length. |
| `tag?`    | `string` | `'footer'` | Root element tag.         |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppHeader

#### Props

| Prop      | Type     | Default    | Description               |
| --------- | -------- | ---------- | ------------------------- |
| `height?` | `string` | `'60px'`   | Height as any CSS length. |
| `tag?`    | `string` | `'header'` | Root element tag.         |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppMain

#### Props

| Prop   | Type     | Default  | Description       |
| ------ | -------- | -------- | ----------------- |
| `tag?` | `string` | `'main'` | Root element tag. |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### UAppShell

#### Props

| Prop         | Type                          | Default  | Description                                  |
| ------------ | ----------------------------- | -------- | -------------------------------------------- |
| `direction?` | `AppShellDirection \| 'auto'` | `'auto'` | Layout direction; auto infers from children. |
| `tag?`       | `string`                      | `'div'`  | Root element tag.                            |

#### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### Type definitions

#### `AppAsideTogglePlacement`

折叠按钮位置。

```ts
'edge' | 'header' | 'footer' | 'none';
```

#### `AppShellDirection`

骨架排列方向。

```ts
'horizontal' | 'vertical';
```
