<script setup lang="ts">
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
        width="160px"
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
        width="160px"
        collapsible
        collapsed-width="56px"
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
        width="160px"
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
      <button type="button" class="placements__control" @click="manual = !manual">
        {{ manual ? 'Expand aside' : 'Collapse aside' }}
      </button>
      <UAppAside
        v-model:collapsed="manual"
        class="placements__aside"
        width="160px"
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
  height: 140px;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  color: var(--uilo-color-text-secondary);
}

.placements__control {
  justify-self: start;
  padding: var(--uilo-space-1) var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-12);
}
</style>
