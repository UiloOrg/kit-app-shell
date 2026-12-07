<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAppAside } from '@uilo/kit-app-shell';

const edge = ref(false);
const header = ref(false);
const footer = ref(true);
const manual = ref(false);
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Edge toggle</h3>
      <UAppAside
        v-model:collapsed="edge"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        tag="nav"
        label="Edge toggle aside"
        toggle-label="Collapse aside"
        toggle-placement="edge"
      >
        Aside content
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Header toggle</h3>
      <UAppAside
        v-model:collapsed="header"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        collapsed-width="min(56px, 20%)"
        collapsed-label="S"
        label="Header toggle aside"
        toggle-label="Collapse aside"
        toggle-placement="header"
      >
        <template #header>Uilo</template>
        <template #toggle="{ collapsed }">{{ collapsed ? '»' : '«' }}</template>
        Aside content
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Footer toggle</h3>
      <UAppAside
        v-model:collapsed="footer"
        class="placements__aside"
        width="min(160px, 45%)"
        collapsible
        label="Footer toggle aside"
        toggle-label="Collapse aside"
        toggle-placement="footer"
      >
        <template #icon>★</template>
        Aside content
        <template #footer>Status</template>
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">No built-in toggle</h3>
      <UButton variant="secondary" size="sm" @click="manual = !manual">
        {{ manual ? 'Expand aside' : 'Collapse aside' }}
      </UButton>
      <UAppAside
        v-model:collapsed="manual"
        class="placements__aside"
        width="min(160px, 45%)"
        label="Host-controlled aside"
        toggle-placement="none"
      >
        Aside content
      </UAppAside>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  flex: 1 1 45%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.placements__aside {
  height: calc(140 * var(--uilo-unit));
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  color: var(--uilo-color-text-secondary);
}
</style>
