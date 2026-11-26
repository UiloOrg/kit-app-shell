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
      <h3 class="demo-item__title">edge：贴边按钮</h3>
      <UAppAside
        v-model:collapsed="edge"
        class="placements__aside"
        width="160px"
        collapsible
        tag="nav"
        label="贴边按钮侧栏"
        toggle-label="折叠侧栏"
        toggle-placement="edge"
      >
        侧栏内容
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">header：顶部按钮</h3>
      <UAppAside
        v-model:collapsed="header"
        class="placements__aside"
        width="160px"
        collapsible
        collapsed-width="56px"
        collapsed-label="侧"
        label="顶部按钮侧栏"
        toggle-label="折叠侧栏"
        toggle-placement="header"
      >
        <template #header>Uilo</template>
        <template #toggle="{ collapsed }">{{ collapsed ? '»' : '«' }}</template>
        侧栏内容
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">footer：底部按钮</h3>
      <UAppAside
        v-model:collapsed="footer"
        class="placements__aside"
        width="160px"
        collapsible
        label="底部按钮侧栏"
        toggle-label="折叠侧栏"
        toggle-placement="footer"
      >
        <template #icon>★</template>
        侧栏内容
        <template #footer>状态</template>
      </UAppAside>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">none：宿主控制</h3>
      <button type="button" class="placements__control" @click="manual = !manual">
        {{ manual ? '展开侧栏' : '折叠侧栏' }}
      </button>
      <UAppAside
        v-model:collapsed="manual"
        class="placements__aside"
        width="160px"
        label="宿主控制侧栏"
        toggle-placement="none"
      >
        侧栏内容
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
