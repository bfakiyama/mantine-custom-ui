import { Menu, MenuProps } from '@mantine/core';

export interface CustomMenuProps extends MenuProps {
  /** メニューが開いているかどうか */
  opened?: boolean;
  /** メニューの開閉状態を変更するコールバック */
  onChange?: (opened: boolean) => void;
  /** メニューの位置 */
  position?: 'bottom' | 'left' | 'right' | 'top' | 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end';
  /** メニューの幅 */
  width?: number | string;
  /** ターゲット要素の幅に合わせるかどうか */
  withinPortal?: boolean;
  /** 外側をクリックしたときにメニューを閉じるかどうか */
  closeOnClickOutside?: boolean;
  /** アイテムをクリックしたときにメニューを閉じるかどうか */
  closeOnItemClick?: boolean;
  /** 子要素 */
  children?: React.ReactNode;
}

/**
 * MantineのMenuをラップしたカスタムメニューコンポーネント
 * Menu.Target、Menu.Dropdown、Menu.Itemなどと組み合わせて使用します
 *
 * @example
 * ```tsx
 * <CustomMenu>
 *   <Menu.Target>
 *     <CustomButton>メニューを開く</CustomButton>
 *   </Menu.Target>
 *   <Menu.Dropdown>
 *     <Menu.Item>アイテム1</Menu.Item>
 *     <Menu.Item>アイテム2</Menu.Item>
 *     <Menu.Divider />
 *     <Menu.Item color="red">削除</Menu.Item>
 *   </Menu.Dropdown>
 * </CustomMenu>
 * ```
 */
export const CustomMenu = ({
  position = 'bottom-start',
  withinPortal = true,
  closeOnClickOutside = true,
  closeOnItemClick = true,
  width = 200,
  ...props
}: CustomMenuProps) => {
  return (
    <Menu
      position={position}
      withinPortal={withinPortal}
      closeOnClickOutside={closeOnClickOutside}
      closeOnItemClick={closeOnItemClick}
      width={width}
      {...props}
    />
  );
};

CustomMenu.displayName = 'CustomMenu';
