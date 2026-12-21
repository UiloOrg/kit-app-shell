import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UAppShell',
      slug: 'app-shell',
      siteId: 'kit',
      sitePath: 'components/app-shell',
      category: { 'zh-CN': '布局', 'en-US': 'Layout' },
      since: '0.1.0',
      examplesOrder: ['BasicDemo', 'DirectionDemo', 'MenuLayoutDemo', 'TogglePlacementDemo'],
      flushExamples: true,
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
