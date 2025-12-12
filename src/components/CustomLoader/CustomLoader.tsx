import { Loader, LoaderProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomLoaderProps extends LoaderProps {
  /** ローダーのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** ローダーの色 */
  color?: string;
  /** ローダーのタイプ */
  type?: 'bars' | 'oval' | 'dots';
}

/**
 * MantineのLoaderをラップしたカスタムローディングインジケーターコンポーネント
 *
 * @example
 * ```tsx
 * <CustomLoader size="lg" color="blue" type="dots" />
 * ```
 */
export const CustomLoader = forwardRef<HTMLSpanElement, CustomLoaderProps>(
  ({ size = 'md', color = 'blue', type = 'oval', ...props }, ref) => {
    return (
      <Loader
        ref={ref}
        size={size}
        color={color}
        type={type}
        {...props}
      />
    );
  }
);

CustomLoader.displayName = 'CustomLoader';
