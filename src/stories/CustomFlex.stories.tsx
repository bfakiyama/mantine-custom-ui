import type { Meta, StoryObj } from '@storybook/react';
import { CustomFlex } from '@components/CustomFlex';

const meta = {
  title: 'Components/CustomFlex',
  component: CustomFlex,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['row', 'column', 'row-reverse', 'column-reverse'],
      description: 'Flexの方向',
    },
    justify: {
      control: 'select',
      options: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'],
      description: '主軸の配置',
    },
    align: {
      control: 'select',
      options: ['flex-start', 'flex-end', 'center', 'baseline', 'stretch'],
      description: '交差軸の配置',
    },
    wrap: {
      control: 'select',
      options: ['nowrap', 'wrap', 'wrap-reverse'],
      description: '折り返し設定',
    },
    gap: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'ギャップ（間隔）',
    },
  },
  args: {
    direction: 'row',
    justify: 'flex-start',
    align: 'stretch',
    wrap: 'nowrap',
    gap: 'md',
  },
} satisfies Meta<typeof CustomFlex>;

export default meta;
type Story = StoryObj<typeof meta>;

const BoxItem = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: '#228be6', color: 'white', padding: '1rem', borderRadius: '4px', minWidth: '80px', textAlign: 'center' }}>
    {children}
  </div>
);

// デフォルトストーリー
export const Default: Story = {
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

// 方向別のストーリー
export const DirectionRow: Story = {
  args: {
    direction: 'row',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

export const DirectionColumn: Story = {
  args: {
    direction: 'column',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

// 主軸の配置
export const JustifyCenter: Story = {
  args: {
    justify: 'center',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

export const JustifySpaceBetween: Story = {
  args: {
    justify: 'space-between',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

export const JustifySpaceAround: Story = {
  args: {
    justify: 'space-around',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

// 交差軸の配置
export const AlignCenter: Story = {
  args: {
    align: 'center',
    direction: 'row',
  },
  render: (args) => (
    <CustomFlex {...args} style={{ minHeight: '200px', background: '#f0f0f0' }}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2<br />Tall</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

export const AlignFlexEnd: Story = {
  args: {
    align: 'flex-end',
    direction: 'row',
  },
  render: (args) => (
    <CustomFlex {...args} style={{ minHeight: '200px', background: '#f0f0f0' }}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2<br />Tall</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </CustomFlex>
  ),
};

// ギャップのバリエーション
export const GapSmall: Story = {
  args: {
    gap: 'sm',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
      <BoxItem>Item 4</BoxItem>
    </CustomFlex>
  ),
};

export const GapLarge: Story = {
  args: {
    gap: 'xl',
  },
  render: (args) => (
    <CustomFlex {...args}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
      <BoxItem>Item 4</BoxItem>
    </CustomFlex>
  ),
};

// 折り返し
export const WithWrap: Story = {
  args: {
    wrap: 'wrap',
    gap: 'md',
  },
  render: (args) => (
    <CustomFlex {...args} style={{ maxWidth: '400px' }}>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
      <BoxItem>Item 4</BoxItem>
      <BoxItem>Item 5</BoxItem>
      <BoxItem>Item 6</BoxItem>
    </CustomFlex>
  ),
};

// すべての方向を表示
export const AllDirections: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {(['row', 'column', 'row-reverse', 'column-reverse'] as const).map((direction) => (
        <div key={direction}>
          <h3>Direction: {direction}</h3>
          <CustomFlex direction={direction} gap="md" style={{ background: '#f0f0f0', padding: '1rem' }}>
            <BoxItem>Item 1</BoxItem>
            <BoxItem>Item 2</BoxItem>
            <BoxItem>Item 3</BoxItem>
          </CustomFlex>
        </div>
      ))}
    </div>
  ),
};

// すべての配置を表示
export const AllJustifications: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {(['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'] as const).map((justify) => (
        <div key={justify}>
          <h3>Justify: {justify}</h3>
          <CustomFlex justify={justify} gap="md" style={{ background: '#f0f0f0', padding: '1rem' }}>
            <BoxItem>Item 1</BoxItem>
            <BoxItem>Item 2</BoxItem>
            <BoxItem>Item 3</BoxItem>
          </CustomFlex>
        </div>
      ))}
    </div>
  ),
};

// 実用的な例：ナビゲーションバー
export const NavigationBar: Story = {
  render: () => (
    <CustomFlex justify="space-between" align="center" style={{ background: '#228be6', color: 'white', padding: '1rem' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Logo</div>
      <CustomFlex gap="md">
        <div style={{ cursor: 'pointer' }}>Home</div>
        <div style={{ cursor: 'pointer' }}>About</div>
        <div style={{ cursor: 'pointer' }}>Contact</div>
      </CustomFlex>
      <div style={{ background: 'white', color: '#228be6', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
        Login
      </div>
    </CustomFlex>
  ),
};

// 実用的な例：カードレイアウト
export const CardLayout: Story = {
  render: () => (
    <CustomFlex wrap="wrap" gap="lg">
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <div key={num} style={{ background: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', minWidth: '250px', flex: '1 1 250px' }}>
          <h3>Card {num}</h3>
          <p>This is card content.</p>
        </div>
      ))}
    </CustomFlex>
  ),
};
