import { Flex, FlexProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomFlexProps extends FlexProps {
  /** Flexの方向 */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  /** 主軸の配置 */
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  /** 交差軸の配置 */
  align?: 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';
  /** 折り返し設定 */
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  /** ギャップ（間隔） */
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** 子要素 */
  children?: React.ReactNode;
}

/**
 * MantineのFlexをラップしたカスタムFlexコンポーネント
 *
 * @example
 * ```tsx
 * <CustomFlex direction="row" justify="space-between" align="center" gap="md">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </CustomFlex>
 * ```
 */
export const CustomFlex = forwardRef<HTMLDivElement, CustomFlexProps>(
  ({
    children,
    direction = 'row',
    justify = 'flex-start',
    align = 'stretch',
    wrap = 'nowrap',
    gap = 'md',
    ...props
  }, ref) => {
    return (
      <Flex
        ref={ref}
        direction={direction}
        justify={justify}
        align={align}
        wrap={wrap}
        gap={gap}
        {...props}
      >
        {children}
      </Flex>
    );
  }
);

CustomFlex.displayName = 'CustomFlex';
