import { Badge, BadgeProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomBadgeProps extends BadgeProps {
  /** バッジのバリアント */
  variant?: 'filled' | 'light' | 'outline' | 'dot' | 'gradient';
  /** バッジのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** バッジの色 */
  color?: string;
  /** バッジの半径 */
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 全幅で表示するかどうか */
  fullWidth?: boolean;
  /** 円形にするかどうか */
  circle?: boolean;
  /** 左セクション */
  leftSection?: React.ReactNode;
  /** 右セクション */
  rightSection?: React.ReactNode;
  /** バッジのテキスト */
  children?: React.ReactNode;
}

/**
 * MantineのBadgeをラップしたカスタムバッジコンポーネント
 * ステータス、カテゴリー、タグなどの表示に使用されます
 *
 * @example
 * ```tsx
 * <CustomBadge color="blue" variant="filled">
 *   新着
 * </CustomBadge>
 * ```
 */
export const CustomBadge = forwardRef<HTMLDivElement, CustomBadgeProps>(
  ({ variant = 'filled', size = 'md', color = 'blue', radius = 'sm', ...props }, ref) => {
    return (
      <Badge
        ref={ref}
        variant={variant}
        size={size}
        color={color}
        radius={radius}
        {...props}
      />
    );
  }
);

CustomBadge.displayName = 'CustomBadge';
