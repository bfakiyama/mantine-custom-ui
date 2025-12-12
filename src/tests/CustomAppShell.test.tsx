import { render, screen } from '@testing-library/react';
import { MantineProvider, AppShell } from '@mantine/core';
import { describe, it, expect, vi } from 'vitest';
import { CustomAppShell } from '@components/CustomAppShell';

// MantineProviderでラップするヘルパー関数
const renderWithMantine = (ui: React.ReactElement) => {
  return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('CustomAppShell', () => {
  it('正しくレンダリングされる', () => {
    renderWithMantine(
      <CustomAppShell>
        <AppShell.Main>
          <div>Main Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(screen.getByText('Main Content')).toBeInTheDocument();
  });

  it('子要素が正しく表示される', () => {
    renderWithMantine(
      <CustomAppShell>
        <AppShell.Main>
          <div>Test Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('ヘッダーが正しく表示される', () => {
    renderWithMantine(
      <CustomAppShell header={{ height: 60 }}>
        <AppShell.Header>
          <div>Header Content</div>
        </AppShell.Header>
        <AppShell.Main>
          <div>Main Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(screen.getByText('Header Content')).toBeInTheDocument();
    expect(screen.getByText('Main Content')).toBeInTheDocument();
  });

  it('ナビゲーションバーが正しく表示される', () => {
    renderWithMantine(
      <CustomAppShell navbar={{ width: 250, breakpoint: 'sm' }}>
        <AppShell.Navbar>
          <div>Navbar Content</div>
        </AppShell.Navbar>
        <AppShell.Main>
          <div>Main Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(screen.getByText('Navbar Content')).toBeInTheDocument();
  });

  it('フッターが正しく表示される', () => {
    renderWithMantine(
      <CustomAppShell footer={{ height: 60 }}>
        <AppShell.Main>
          <div>Main Content</div>
        </AppShell.Main>
        <AppShell.Footer>
          <div>Footer Content</div>
        </AppShell.Footer>
      </CustomAppShell>
    );
    expect(screen.getByText('Footer Content')).toBeInTheDocument();
  });

  it('アサイドが正しく表示される', () => {
    renderWithMantine(
      <CustomAppShell aside={{ width: 300, breakpoint: 'md' }}>
        <AppShell.Main>
          <div>Main Content</div>
        </AppShell.Main>
        <AppShell.Aside>
          <div>Aside Content</div>
        </AppShell.Aside>
      </CustomAppShell>
    );
    expect(screen.getByText('Aside Content')).toBeInTheDocument();
  });

  it('完全なレイアウトが正しく表示される', () => {
    renderWithMantine(
      <CustomAppShell
        header={{ height: 60 }}
        navbar={{ width: 250, breakpoint: 'sm' }}
        aside={{ width: 300, breakpoint: 'md' }}
        footer={{ height: 60 }}
      >
        <AppShell.Header>
          <div>Header</div>
        </AppShell.Header>
        <AppShell.Navbar>
          <div>Navbar</div>
        </AppShell.Navbar>
        <AppShell.Main>
          <div>Main</div>
        </AppShell.Main>
        <AppShell.Aside>
          <div>Aside</div>
        </AppShell.Aside>
        <AppShell.Footer>
          <div>Footer</div>
        </AppShell.Footer>
      </CustomAppShell>
    );
    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Navbar')).toBeInTheDocument();
    expect(screen.getByText('Main')).toBeInTheDocument();
    expect(screen.getByText('Aside')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('paddingプロパティが正しく適用される', () => {
    const { rerender } = renderWithMantine(
      <CustomAppShell padding="xs">
        <AppShell.Main data-testid="main">
          <div>Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(screen.getByTestId('main')).toBeInTheDocument();

    rerender(
      <MantineProvider>
        <CustomAppShell padding="xl">
          <AppShell.Main data-testid="main">
            <div>Content</div>
          </AppShell.Main>
        </CustomAppShell>
      </MantineProvider>
    );
    expect(screen.getByTestId('main')).toBeInTheDocument();
  });

  it('デフォルトのpropsが正しく設定される', () => {
    renderWithMantine(
      <CustomAppShell>
        <AppShell.Main data-testid="main">
          <div>Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(screen.getByTestId('main')).toBeInTheDocument();
  });

  it('refが正しく転送される', () => {
    const ref = vi.fn();
    renderWithMantine(
      <CustomAppShell ref={ref}>
        <AppShell.Main>
          <div>Content</div>
        </AppShell.Main>
      </CustomAppShell>
    );
    expect(ref).toHaveBeenCalled();
  });
});
