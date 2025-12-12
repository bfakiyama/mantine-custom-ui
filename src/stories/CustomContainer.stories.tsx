import type { Meta, StoryObj } from '@storybook/react';
import { CustomContainer } from '@components/CustomContainer';

const meta = {
  title: 'Components/CustomContainer',
  component: CustomContainer,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'コンテナのサイズ',
    },
    fluid: {
      control: 'boolean',
      description: '流体レイアウト（全幅）',
    },
  },
  args: {
    size: 'md',
    fluid: false,
  },
} satisfies Meta<typeof CustomContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

// デフォルトストーリー
export const Default: Story = {
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>デフォルトコンテナ</h2>
        <p>これはデフォルトサイズのコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

// 異なるサイズ
export const ExtraSmall: Story = {
  args: {
    size: 'xs',
  },
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>Extra Small Container</h2>
        <p>最小サイズのコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>Small Container</h2>
        <p>小サイズのコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

export const Medium: Story = {
  args: {
    size: 'md',
  },
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>Medium Container</h2>
        <p>中サイズのコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>Large Container</h2>
        <p>大サイズのコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
  },
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>Extra Large Container</h2>
        <p>最大サイズのコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

// 流体レイアウト
export const Fluid: Story = {
  args: {
    fluid: true,
  },
  render: (args) => (
    <CustomContainer {...args}>
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h2>Fluid Container</h2>
        <p>全幅のコンテナです。</p>
      </div>
    </CustomContainer>
  ),
};

// すべてのサイズを表示
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '2rem' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <CustomContainer key={size} size={size}>
          <div style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '8px' }}>
            <strong>Size: {size}</strong>
            <p>This is a {size} container.</p>
          </div>
        </CustomContainer>
      ))}
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};

// ネストされたコンテンツ
export const WithContent: Story = {
  render: () => (
    <CustomContainer size="lg">
      <div style={{ background: '#f0f0f0', padding: '2rem', borderRadius: '8px' }}>
        <h1>ページタイトル</h1>
        <p>
          これはカスタムコンテナ内のコンテンツです。
          コンテナは中央に配置され、指定されたサイズに制限されます。
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ background: 'white', padding: '1rem', borderRadius: '4px' }}>カード 1</div>
          <div style={{ background: 'white', padding: '1rem', borderRadius: '4px' }}>カード 2</div>
          <div style={{ background: 'white', padding: '1rem', borderRadius: '4px' }}>カード 3</div>
        </div>
      </div>
    </CustomContainer>
  ),
};
