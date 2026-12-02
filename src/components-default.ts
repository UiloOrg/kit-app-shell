import type { UAppAsideProps, UAppAsideEmits, UAppAsideSlots } from './UAppAside.vue';
import type { UAppFooterProps } from './UAppFooter.vue';
import type { UAppHeaderProps } from './UAppHeader.vue';
import type { UAppMainProps } from './UAppMain.vue';
import type { UAppShellProps, Slots as UAppShellSlots } from './UAppShell.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UAppAside?: UiloComponentDefault<UAppAsideProps, UAppAsideEmits, UAppAsideSlots>;
    UAppFooter?: UiloComponentDefault<UAppFooterProps, object, object>;
    UAppHeader?: UiloComponentDefault<UAppHeaderProps, object, object>;
    UAppMain?: UiloComponentDefault<UAppMainProps, object, object>;
    UAppShell?: UiloComponentDefault<UAppShellProps, object, UAppShellSlots>;
  }
}
