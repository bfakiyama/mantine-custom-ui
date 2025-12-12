import { Button, ButtonProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomButtonProps extends ButtonProps {
  /** ボタンのバリアント */
  variant?: 'filled' | 'light' | 'outline' | 'subtle' | 'default' | 'white' | 'gradient';
  /** ボタンのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'compact-xs' | 'compact-sm' | 'compact-md' | 'compact-lg' | 'compact-xl';
  /** ボタンの色 */
  color?: string;
  /** 全幅で表示するかどうか */
  fullWidth?: boolean;
  /** ローディング状態 */
  loading?: boolean;
  /** 無効化状態 */
  disabled?: boolean;
  /** クリック時のコールバック */
  onClick?: () => void;
  /** ボタンのラベル */
  children?: React.ReactNode;
}

/**
 * MantineのButtonをラップしたカスタムボタンコンポーネント
 *
 * @example
 * ```tsx
 * <CustomButton variant="filled" color="blue">
 *   クリック
 * </CustomButton>
 * ```
 */
export const CustomButton = forwardRef<HTMLButtonElement, CustomButtonProps>(
  ({ children, variant = 'filled', size = 'md', color = 'blue', ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        color={color}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

CustomButton.displayName = 'CustomButton';
