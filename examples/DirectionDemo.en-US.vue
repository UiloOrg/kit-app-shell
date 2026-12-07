<script setup lang="ts">
import { UAppHeader, UAppMain, UAppShell } from '@uilo/kit-app-shell';
</script>

<template>
  <div class="direction-demo">
    <div class="direction-demo__item">
      <span class="direction-demo__label">Force horizontal</span>
      <UAppShell direction="horizontal" class="direction-demo__shell">
        <UAppHeader class="direction-demo__header" height="100%">Header</UAppHeader>
        <UAppMain class="direction-demo__main">Main</UAppMain>
      </UAppShell>
    </div>
    <div class="direction-demo__item">
      <span class="direction-demo__label">Force vertical</span>
      <UAppShell direction="vertical" class="direction-demo__shell">
        <UAppHeader class="direction-demo__header">Header</UAppHeader>
        <UAppMain class="direction-demo__main">Main</UAppMain>
      </UAppShell>
    </div>
  </div>
</template>

<style scoped>
.direction-demo {
  display: flex;
  gap: var(--uilo-space-4);
}

.direction-demo__item {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.direction-demo__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.direction-demo__shell {
  height: calc(180 * var(--uilo-unit));
  overflow: hidden;
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
}

.direction-demo__header {
  display: flex;
  align-items: center;
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-subtle);
}

.direction-demo__main {
  color: var(--uilo-color-text-secondary);
  background: var(--uilo-color-bg-surface);
}
</style>
