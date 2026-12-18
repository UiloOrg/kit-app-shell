import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

import { UAppAside, UAppFooter, UAppHeader, UAppMain, UAppShell } from '../src';

describe('UAppAside', () => {
  it('折叠使用 collapsedWidth 并派发 update:collapsed', async () => {
    const wrapper = mount(UAppAside, {
      props: { collapsible: true, toggleLabel: '收起侧栏', width: '280px' },
      slots: { default: () => '内容' },
    });
    expect(wrapper.attributes('style')).toContain('280px');
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('update:collapsed')).toEqual([[true]]);
  });

  it('折叠时优先显示 icon，其次显示文本 icon', () => {
    const withIcon = mount(UAppAside, {
      props: { collapsed: true, collapsedWidth: '72px' },
      slots: { default: () => '内容', icon: () => '★' },
    });
    expect(withIcon.attributes('style')).toContain('72px');
    expect(withIcon.text()).toContain('★');
    expect(withIcon.text()).not.toContain('内容');

    const withGlyph = mount(UAppAside, { props: { collapsed: true, collapsedLabel: '侧' } });
    expect(withGlyph.find('.u-app-aside__glyph').text()).toBe('侧');
  });
  it('折叠按钮位置可切换，none 不渲染按钮', () => {
    const base = { collapsible: true, toggleLabel: '收起侧栏' };
    const edge = mount(UAppAside, { props: base });
    expect(edge.find('.u-app-aside').classes()).toContain('u-app-aside--toggle-edge');
    expect(edge.find('.u-app-aside__toggle').exists()).toBe(true);

    const header = mount(UAppAside, { props: { ...base, togglePlacement: 'header' } });
    expect(header.find('.u-app-aside').classes()).toContain('u-app-aside--toggle-header');
    expect(header.find('.u-app-aside__toggle').exists()).toBe(true);

    const none = mount(UAppAside, { props: { ...base, togglePlacement: 'none' } });
    expect(none.find('button').exists()).toBe(false);
  });

  it('header/footer 位置折叠后保留容器，避免内容跳动', () => {
    for (const togglePlacement of ['header', 'footer'] as const) {
      const wrapper = mount(UAppAside, {
        props: {
          collapsible: true,
          toggleLabel: '收起侧栏',
          togglePlacement,
          collapsed: true,
        },
      });
      expect(wrapper.find('.u-app-aside__header').exists()).toBe(togglePlacement === 'header');
      expect(wrapper.find('.u-app-aside__footer').exists()).toBe(togglePlacement === 'footer');
      expect(wrapper.find('.u-app-aside__toggle').exists()).toBe(true);
    }
  });

  it('toggle 插槽自定义按钮内容，折叠后仍保留按钮', async () => {
    const wrapper = mount(UAppAside, {
      props: { collapsible: true, toggleLabel: '收起侧栏', togglePlacement: 'header' },
      slots: { toggle: ({ collapsed }: { collapsed: boolean }) => (collapsed ? '展开' : '收起') },
    });
    expect(wrapper.find('.u-app-aside__toggle').text()).toBe('收起');
    await wrapper.setProps({ collapsed: true });
    expect(wrapper.find('.u-app-aside__toggle').text()).toBe('展开');
  });

  it('compactTouch 下 overlay 模式以 left 与遮罩切换', async () => {
    const media = vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        ({
          matches: query === '(max-width: 767px)',
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    document.documentElement.setAttribute('data-uilo-touch', '');
    try {
      const wrapper = mount(UAppAside, {
        props: { mobileMode: 'overlay', width: '280px' },
      });
      expect(wrapper.classes()).toContain('is-overlay');
      const root = wrapper.element as HTMLElement;
      expect(root.style.width).toBe('280px');
      expect(root.style.left).toMatch(/^0(?:px)?$/);
      expect(wrapper.find('.u-app-aside__backdrop').exists()).toBe(true);
      await wrapper.find('.u-app-aside__backdrop').trigger('click');
      expect(wrapper.emitted('update:collapsed')).toEqual([[true]]);
      await wrapper.setProps({ collapsed: true });
      expect(root.style.left).toContain('280px');
      expect(root.style.left).not.toBe('0px');
      expect(wrapper.find('.u-app-aside__backdrop').exists()).toBe(false);
      wrapper.unmount();
    } finally {
      document.documentElement.removeAttribute('data-uilo-touch');
      media.mockRestore();
    }
  });
});

describe('UAppShell', () => {
  it('含页头时自动纵向排列', () => {
    const wrapper = mount(UAppShell, {
      slots: { default: () => [h(UAppHeader), h(UAppMain)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).toContain('u-app-shell--vertical');
  });

  it('仅侧栏与主内容时横向排列', () => {
    const wrapper = mount(UAppShell, {
      slots: { default: () => [h(UAppAside), h(UAppMain)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).not.toContain('u-app-shell--vertical');
  });

  it('direction 可显式覆盖自动判断', () => {
    const wrapper = mount(UAppShell, {
      props: { direction: 'horizontal' },
      slots: { default: () => [h(UAppHeader)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).not.toContain('u-app-shell--vertical');
  });

  it('hasSider 可显式横向排列', () => {
    const wrapper = mount(UAppShell, {
      props: { hasSider: true },
      slots: { default: () => [h(UAppHeader), h(UAppAside), h(UAppMain)] },
    });
    expect(wrapper.find('.u-app-shell').classes()).not.toContain('u-app-shell--vertical');
  });

  it('页头与页脚高度、侧栏宽度可配置', () => {
    const header = mount(UAppHeader, { props: { height: '48px' } });
    expect(header.find('.u-app-header').attributes('style')).toMatch(/height: (?:calc\()?48px/);

    const footer = mount(UAppFooter, { props: { height: '32px' } });
    expect(footer.find('.u-app-footer').attributes('style')).toMatch(/height: (?:calc\()?32px/);

    const aside = mount(UAppAside, { props: { width: '220px' } });
    expect(aside.find('.u-app-aside').attributes('style')).toContain('width: 220px');
  });

  it('根元素标签可替换', () => {
    const wrapper = mount(UAppHeader, { props: { tag: 'section' } });
    expect(wrapper.element.tagName).toBe('SECTION');
  });
});
