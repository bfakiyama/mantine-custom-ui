import { Drawer, DrawerProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomDrawerProps extends DrawerProps {
  /** ドロワーが開いているかどうか */
  opened: boolean;
  /** ドロワーを閉じるコールバック */
  onClose: () => void;
  /** ドロワーのタイトル */
  title?: React.ReactNode;
  /** ドロワーの位置 */
  position?: 'top' | 'left' | 'right' | 'bottom';
  /** ドロワーのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number | string;
  /** オーバーレイをクリックして閉じることを許可するかどうか */
  closeOnClickOutside?: boolean;
  /** Escapeキーで閉じることを許可するかどうか */
  closeOnEscape?: boolean;
  /** クローズボタンを表示するかどうか */
  withCloseButton?: boolean;
  /** オーバーレイの不透明度 */
  overlayProps?: object;
  /** 子要素（ドロワーのコンテンツ） */
  children?: React.ReactNode;
}

/**
 * MantineのDrawerをラップしたカスタムドロワーコンポーネント
 * 画面の端からスライドインするパネルを表示します
 *
 * @example
 * ```tsx
 * const [opened, setOpened] = useState(false);
 *
 * <CustomDrawer
 *   opened={opened}
 *   onClose={() => setOpened(false)}
 *   title="設定"
 *   position="right"
 * >
 *   <Text>ドロワーのコンテンツ</Text>
 * </CustomDrawer>
 * ```
 */
export const CustomDrawer = forwardRef<HTMLDivElement, CustomDrawerProps>(
  ({
    position = 'right',
    size = 'md',
    closeOnClickOutside = true,
    closeOnEscape = true,
    withCloseButton = true,
    ...props
  }, ref) => {
    return (
      <Drawer
        ref={ref}
        position={position}
        size={size}
        closeOnClickOutside={closeOnClickOutside}
        closeOnEscape={closeOnEscape}
        withCloseButton={withCloseButton}
        {...props}
      />
    );
  }
);

CustomDrawer.displayName = 'CustomDrawer';
