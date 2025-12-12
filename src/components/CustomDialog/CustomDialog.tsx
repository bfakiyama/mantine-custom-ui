import { Dialog, DialogProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomDialogProps extends DialogProps {
  /** ダイアログが開いているかどうか */
  opened: boolean;
  /** ダイアログを閉じるコールバック */
  onClose: () => void;
  /** ダイアログのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** ダイアログの位置 */
  position?: { top?: number; left?: number; bottom?: number; right?: number };
  /** クローズボタンを表示するかどうか */
  withCloseButton?: boolean;
  /** 子要素（ダイアログのコンテンツ） */
  children?: React.ReactNode;
}

/**
 * MantineのDialogをラップしたカスタムダイアログコンポーネント
 * 画面上の固定位置に小さな通知やメッセージを表示するために使用されます
 *
 * @example
 * ```tsx
 * const [opened, setOpened] = useState(false);
 *
 * <CustomDialog
 *   opened={opened}
 *   onClose={() => setOpened(false)}
 *   size="lg"
 *   position={{ bottom: 20, right: 20 }}
 * >
 *   <Text>通知メッセージ</Text>
 * </CustomDialog>
 * ```
 */
export const CustomDialog = forwardRef<HTMLDivElement, CustomDialogProps>(
  ({ size = 'md', withCloseButton = true, ...props }, ref) => {
    return (
      <Dialog
        ref={ref}
        size={size}
        withCloseButton={withCloseButton}
        {...props}
      />
    );
  }
);

CustomDialog.displayName = 'CustomDialog';
