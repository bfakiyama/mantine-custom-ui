import { Anchor, AnchorProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomAnchorProps extends AnchorProps {
  /** リンク先URL */
  href?: string;
  /** リンクのターゲット */
  target?: '_blank' | '_self' | '_parent' | '_top';
  /** リンクのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 下線を表示するタイミング */
  underline?: 'always' | 'hover' | 'never';
  /** リンクの色 */
  color?: string;
  /** リンクのテキスト */
  children?: React.ReactNode;
}

/**
 * MantineのAnchorをラップしたカスタムアンカー（リンク）コンポーネント
 *
 * @example
 * ```tsx
 * <CustomAnchor href="https://example.com" target="_blank">
 *   外部リンク
 * </CustomAnchor>
 * ```
 */
export const CustomAnchor = forwardRef<HTMLAnchorElement, CustomAnchorProps>(
  ({ size = 'md', underline = 'hover', ...props }, ref) => {
    return (
      <Anchor
        ref={ref}
        size={size}
        underline={underline}
        {...props}
      />
    );
  }
);

CustomAnchor.displayName = 'CustomAnchor';
