import { Container, ContainerProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomContainerProps extends ContainerProps {
  /** コンテナのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 子要素 */
  children?: React.ReactNode;
  /** 流体レイアウト（全幅） */
  fluid?: boolean;
}

/**
 * MantineのContainerをラップしたカスタムコンテナコンポーネント
 *
 * @example
 * ```tsx
 * <CustomContainer size="md">
 *   <div>コンテンツ</div>
 * </CustomContainer>
 * ```
 */
export const CustomContainer = forwardRef<HTMLDivElement, CustomContainerProps>(
  ({ children, size = 'md', fluid = false, ...props }, ref) => {
    return (
      <Container
        ref={ref}
        size={size}
        fluid={fluid}
        {...props}
      >
        {children}
      </Container>
    );
  }
);

CustomContainer.displayName = 'CustomContainer';
