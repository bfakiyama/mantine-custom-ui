import { Modal, ModalProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomModalProps extends ModalProps {
  /** モーダルが開いているかどうか */
  opened: boolean;
  /** モーダルを閉じるコールバック */
  onClose: () => void;
  /** モーダルのタイトル */
  title?: React.ReactNode;
  /** モーダルのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | number | string;
  /** モーダルを中央に配置するかどうか */
  centered?: boolean;
  /** オーバーレイをクリックして閉じることを許可するかどうか */
  closeOnClickOutside?: boolean;
  /** Escapeキーで閉じることを許可するかどうか */
  closeOnEscape?: boolean;
  /** クローズボタンを表示するかどうか */
  withCloseButton?: boolean;
  /** オーバーレイのプロパティ */
  overlayProps?: object;
  /** 子要素（モーダルのコンテンツ） */
  children?: React.ReactNode;
}

/**
 * MantineのModalをラップしたカスタムモーダルコンポーネント
 * 画面中央にオーバーレイ付きのダイアログを表示します
 *
 * @example
 * ```tsx
 * const [opened, setOpened] = useState(false);
 *
 * <CustomModal
 *   opened={opened}
 *   onClose={() => setOpened(false)}
 *   title="確認"
 *   centered
 * >
 *   <Text>本当に削除しますか？</Text>
 *   <Group mt="md">
 *     <CustomButton onClick={() => setOpened(false)}>キャンセル</CustomButton>
 *     <CustomButton color="red">削除</CustomButton>
 *   </Group>
 * </CustomModal>
 * ```
 */
export const CustomModal = forwardRef<HTMLDivElement, CustomModalProps>(
  ({
    size = 'md',
    centered = false,
    closeOnClickOutside = true,
    closeOnEscape = true,
    withCloseButton = true,
    ...props
  }, ref) => {
    return (
      <Modal
        ref={ref}
        size={size}
        centered={centered}
        closeOnClickOutside={closeOnClickOutside}
        closeOnEscape={closeOnEscape}
        withCloseButton={withCloseButton}
        {...props}
      />
    );
  }
);

CustomModal.displayName = 'CustomModal';
