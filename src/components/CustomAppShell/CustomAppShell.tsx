import { AppShell, AppShellProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomAppShellProps extends AppShellProps {
  /** メインコンテンツ */
  children?: React.ReactNode;
  /** パディング設定 */
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * MantineのAppShellをラップしたカスタムアプリケーションシェルコンポーネント
 *
 * @example
 * ```tsx
 * <CustomAppShell
 *   header={{ height: 60 }}
 *   navbar={{ width: 300, breakpoint: 'sm' }}
 *   padding="md"
 * >
 *   <AppShell.Header>Header</AppShell.Header>
 *   <AppShell.Navbar>Navbar</AppShell.Navbar>
 *   <AppShell.Main>Main Content</AppShell.Main>
 * </CustomAppShell>
 * ```
 */
export const CustomAppShell = forwardRef<HTMLDivElement, CustomAppShellProps>(
  ({ children, padding = 'md', ...props }, ref) => {
    return (
      <AppShell
        ref={ref}
        padding={padding}
        {...props}
      >
        {children}
      </AppShell>
    );
  }
);

CustomAppShell.displayName = 'CustomAppShell';
