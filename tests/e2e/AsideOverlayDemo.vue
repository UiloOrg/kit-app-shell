<script setup lang="ts">
import { ref } from 'vue';

import { UAppAside } from '@uilo/kit-app-shell';

const collapsed = ref(false);
</script>

<template>
  <div id="overlay-shell">
    <UAppAside
      id="overlay-aside"
      v-model:collapsed="collapsed"
      mobile-mode="overlay"
      width="240px"
      collapsed-width="64px"
      collapsible
      toggle-label="折叠侧栏"
    >
      覆盖侧栏
    </UAppAside>
    <button id="overlay-toggle" type="button" @click="collapsed = !collapsed">切换侧栏</button>
  </div>
</template>
