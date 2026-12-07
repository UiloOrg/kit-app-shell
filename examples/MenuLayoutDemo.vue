<script setup lang="ts">
import { UMenu, type MenuItem } from '@uilo/kit-menu';
import { computed, ref } from 'vue';

import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';

const items: MenuItem[] = [
  { key: 'dashboard', label: '仪表盘', icon: 'grid' },
  { key: 'orders', label: '订单', icon: 'list' },
  { key: 'settings', label: '设置', icon: 'settings' },
];
const active = ref('dashboard');
const collapsed = ref(false);
const current = computed(() => items.find((item) => item.key === active.value)?.label ?? '');
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">控制台</UAppHeader>
    <UAppShell>
      <UAppAside
        v-model:collapsed="collapsed"
        class="shell__aside"
        width="min(180px, 45%)"
        collapsible
        toggle-placement="edge"
        label="侧栏"
        toggle-label="折叠侧栏"
      >
        <template #header>Uilo</template>
        <UMenu v-model="active" :items="items" :collapsed="collapsed" label="侧边导航" />
      </UAppAside>
      <UAppMain class="shell__main">当前页面：{{ current }}</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">Uilo</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: calc(340 * var(--uilo-unit));
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.shell__header {
  border-radius: var(--uilo-radius-lg) var(--uilo-radius-lg) 0 0;
}

.shell__footer {
  border-radius: 0 0 var(--uilo-radius-lg) var(--uilo-radius-lg);
}

.shell__header,
.shell__footer {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__aside {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.shell__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
