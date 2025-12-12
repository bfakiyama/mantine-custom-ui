import { Card, CardProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomCardProps extends CardProps {
  /** カードのパディング */
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** カードの角の丸み */
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 影の深さ */
  shadow?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** カードに枠線を付けるかどうか */
  withBorder?: boolean;
  /** 子要素 */
  children?: React.ReactNode;
}

/**
 * MantineのCardをラップしたカスタムカードコンポーネント
 * Card.Sectionと組み合わせて使用できます
 *
 * @example
 * ```tsx
 * <CustomCard shadow="sm" padding="lg" radius="md" withBorder>
 *   <Card.Section>
 *     <img src="image.jpg" alt="画像" />
 *   </Card.Section>
 *   <Text weight={500} size="lg" mt="md">
 *     タイトル
 *   </Text>
 *   <Text size="sm" color="dimmed">
 *     説明テキスト
 *   </Text>
 * </CustomCard>
 * ```
 */
export const CustomCard = forwardRef<HTMLDivElement, CustomCardProps>(
  ({ padding = 'md', radius = 'md', shadow = 'sm', withBorder = false, ...props }, ref) => {
    return (
      <Card
        ref={ref}
        padding={padding}
        radius={radius}
        shadow={shadow}
        withBorder={withBorder}
        {...props}
      />
    );
  }
);

CustomCard.displayName = 'CustomCard';
