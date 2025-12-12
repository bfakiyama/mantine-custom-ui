import type { Meta, StoryObj } from '@storybook/react';
import { CustomAppShell } from '@components/CustomAppShell';
import { AppShell } from '@mantine/core';

const meta = {
  title: 'Components/CustomAppShell',
  component: CustomAppShell,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    padding: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'パディング設定',
    },
  },
} satisfies Meta<typeof CustomAppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

// デフォルトストーリー
export const Default: Story = {
  render: () => (
    <CustomAppShell
      header={{ height: 60 }}
      navbar={{ width: 250, breakpoint: 'sm' }}
      padding="md"
    >
      <AppShell.Header>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          Header
        </div>
      </AppShell.Header>
      <AppShell.Navbar p="md">
        Navbar
      </AppShell.Navbar>
      <AppShell.Main>
        Main Content
      </AppShell.Main>
    </CustomAppShell>
  ),
};

// ヘッダーのみ
export const HeaderOnly: Story = {
  render: () => (
    <CustomAppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          Header
        </div>
      </AppShell.Header>
      <AppShell.Main>
        Main Content
      </AppShell.Main>
    </CustomAppShell>
  ),
};

// ヘッダーとフッター
export const HeaderAndFooter: Story = {
  render: () => (
    <CustomAppShell
      header={{ height: 60 }}
      footer={{ height: 60 }}
      padding="md"
    >
      <AppShell.Header>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          Header
        </div>
      </AppShell.Header>
      <AppShell.Main>
        Main Content
      </AppShell.Main>
      <AppShell.Footer>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          Footer
        </div>
      </AppShell.Footer>
    </CustomAppShell>
  ),
};

// 完全なレイアウト
export const FullLayout: Story = {
  render: () => (
    <CustomAppShell
      header={{ height: 60 }}
      navbar={{ width: 250, breakpoint: 'sm' }}
      aside={{ width: 300, breakpoint: 'md' }}
      footer={{ height: 60 }}
      padding="md"
    >
      <AppShell.Header>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          Header
        </div>
      </AppShell.Header>
      <AppShell.Navbar p="md">
        Navbar
      </AppShell.Navbar>
      <AppShell.Main>
        Main Content
      </AppShell.Main>
      <AppShell.Aside p="md">
        Aside
      </AppShell.Aside>
      <AppShell.Footer>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          Footer
        </div>
      </AppShell.Footer>
    </CustomAppShell>
  ),
};

// 異なるパディング
export const WithDifferentPaddings: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((padding) => (
        <CustomAppShell
          key={padding}
          header={{ height: 60 }}
          padding={padding}
          style={{ height: '200px' }}
        >
          <AppShell.Header>
            <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
              Padding: {padding}
            </div>
          </AppShell.Header>
          <AppShell.Main>
            Main Content with {padding} padding
          </AppShell.Main>
        </CustomAppShell>
      ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};
