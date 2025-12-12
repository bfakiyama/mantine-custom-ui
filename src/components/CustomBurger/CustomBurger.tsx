import { Burger, BurgerProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomBurgerProps extends BurgerProps {
  /** 開いた状態かどうか */
  opened: boolean;
  /** クリック時のコールバック */
  onClick?: () => void;
  /** バーガーアイコンのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** バーガーアイコンの色 */
  color?: string;
  /** アクセシビリティ用のラベル */
  'aria-label'?: string;
}

/**
 * MantineのBurgerをラップしたカスタムバーガーメニューアイコンコンポーネント
 * モバイルナビゲーションのトグルボタンとして使用されます
 *
 * @example
 * ```tsx
 * const [opened, setOpened] = useState(false);
 *
 * <CustomBurger
 *   opened={opened}
 *   onClick={() => setOpened(!opened)}
 *   aria-label="メニューを開く"
 * />
 * ```
 */
export const CustomBurger = forwardRef<HTMLButtonElement, CustomBurgerProps>(
  ({ size = 'md', ...props }, ref) => {
    return (
      <Burger
        ref={ref}
        size={size}
        {...props}
      />
    );
  }
);

CustomBurger.displayName = 'CustomBurger';
