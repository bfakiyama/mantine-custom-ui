import { NavLink, NavLinkProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomNavLinkProps extends NavLinkProps {
  /** ナビゲーションリンクのラベル */
  label: string;
  /** 説明テキスト */
  description?: string;
  /** 左側に表示するアイコン */
  leftSection?: React.ReactNode;
  /** 右側に表示するアイコン */
  rightSection?: React.ReactNode;
  /** アクティブ状態 */
  active?: boolean;
  /** 子要素（ネストされたナビゲーションリンク） */
  children?: React.ReactNode;
  /** クリック時のコールバック */
  onClick?: () => void;
  /** リンク先URL */
  href?: string;
  /** バリアント */
  variant?: 'filled' | 'light' | 'subtle';
  /** 色 */
  color?: string;
  /** 無効化状態 */
  disabled?: boolean;
}

/**
 * MantineのNavLinkをラップしたカスタムナビゲーションリンクコンポーネント
 * サイドバーナビゲーションなどに使用されます
 *
 * @example
 * ```tsx
 * <CustomNavLink
 *   label="ホーム"
 *   leftSection={<IconHome />}
 *   active
 * />
 * ```
 */
export const CustomNavLink = forwardRef<HTMLAnchorElement | HTMLButtonElement, CustomNavLinkProps>(
  ({ variant = 'light', ...props }, ref) => {
    return (
      <NavLink
        ref={ref as any}
        variant={variant}
        {...props}
      />
    );
  }
);

CustomNavLink.displayName = 'CustomNavLink';
