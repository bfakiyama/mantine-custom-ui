import type { Meta, StoryObj } from '@storybook/react';
import { CustomButton } from '@components/CustomButton';

const meta = {
  title: 'Components/CustomButton',
  component: CustomButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'light', 'outline', 'subtle', 'default', 'white', 'gradient'],
      description: 'ボタンのバリアント',
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', 'compact-xs', 'compact-sm', 'compact-md', 'compact-lg', 'compact-xl'],
      description: 'ボタンのサイズ',
    },
    color: {
      control: 'text',
      description: 'ボタンの色',
    },
    fullWidth: {
      control: 'boolean',
      description: '全幅で表示するかどうか',
    },
    loading: {
      control: 'boolean',
      description: 'ローディング状態',
    },
    disabled: {
      control: 'boolean',
      description: '無効化状態',
    },
    children: {
      control: 'text',
      description: 'ボタンのラベル',
    },
  },
  args: {
    children: 'Button',
  },
} satisfies Meta<typeof CustomButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// デフォルトストーリー
export const Default: Story = {
  args: {
    children: 'Default Button',
  },
};

// バリアント別のストーリー
export const Filled: Story = {
  args: {
    variant: 'filled',
    color: 'blue',
    children: 'Filled Button',
  },
};

export const Light: Story = {
  args: {
    variant: 'light',
    color: 'blue',
    children: 'Light Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    color: 'blue',
    children: 'Outline Button',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    color: 'blue',
    children: 'Subtle Button',
  },
};

// サイズ別のストーリー
export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    children: 'Extra Small Button',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small Button',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    children: 'Medium Button',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large Button',
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    children: 'Extra Large Button',
  },
};

// 色別のストーリー
export const Blue: Story = {
  args: {
    color: 'blue',
    children: 'Blue Button',
  },
};

export const Red: Story = {
  args: {
    color: 'red',
    children: 'Red Button',
  },
};

export const Green: Story = {
  args: {
    color: 'green',
    children: 'Green Button',
  },
};

export const Yellow: Story = {
  args: {
    color: 'yellow',
    children: 'Yellow Button',
  },
};

// 特殊な状態のストーリー
export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: 'Full Width Button',
  },
  parameters: {
    layout: 'padded',
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Loading...',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled Button',
  },
};

// すべてのバリアントを表示
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <CustomButton variant="filled">Filled</CustomButton>
      <CustomButton variant="light">Light</CustomButton>
      <CustomButton variant="outline">Outline</CustomButton>
      <CustomButton variant="subtle">Subtle</CustomButton>
      <CustomButton variant="default">Default</CustomButton>
    </div>
  ),
  parameters: {
    layout: 'centered',
  },
};

// すべてのサイズを表示
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <CustomButton size="xs">Extra Small</CustomButton>
      <CustomButton size="sm">Small</CustomButton>
      <CustomButton size="md">Medium</CustomButton>
      <CustomButton size="lg">Large</CustomButton>
      <CustomButton size="xl">Extra Large</CustomButton>
    </div>
  ),
  parameters: {
    layout: 'centered',
  },
};

// すべての色を表示
export const AllColors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <CustomButton color="blue">Blue</CustomButton>
      <CustomButton color="red">Red</CustomButton>
      <CustomButton color="green">Green</CustomButton>
      <CustomButton color="yellow">Yellow</CustomButton>
      <CustomButton color="orange">Orange</CustomButton>
      <CustomButton color="purple">Purple</CustomButton>
      <CustomButton color="pink">Pink</CustomButton>
      <CustomButton color="gray">Gray</CustomButton>
    </div>
  ),
  parameters: {
    layout: 'centered',
  },
};
