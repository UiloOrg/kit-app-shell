<script setup lang="ts">
import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <UAppShell class="shell">
    <UAppHeader class="shell__header">页头</UAppHeader>
    <UAppShell>
      <UAppAside class="shell__aside" width="min(160px, 45%)">侧栏</UAppAside>
      <UAppMain class="shell__main">主内容</UAppMain>
    </UAppShell>
    <UAppFooter class="shell__footer">页脚</UAppFooter>
  </UAppShell>
</template>

<style scoped>
.shell {
  height: var(--uilo-size-280);
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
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
