import { FileInput, FileInputProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomFileInputProps extends Omit<FileInputProps, 'value' | 'onChange' | 'multiple'> {
  /** ラベルテキスト */
  label?: string;
  /** プレースホルダーテキスト */
  placeholder?: string;
  /** 説明テキスト */
  description?: string;
  /** エラーメッセージ */
  error?: React.ReactNode;
  /** 必須項目かどうか */
  required?: boolean;
  /** 無効化状態 */
  disabled?: boolean;
  /** 選択されたファイル */
  value?: File | File[] | null;
  /** 変更時のコールバック */
  onChange?: (value: File | File[] | null) => void;
  /** インプットのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 複数ファイルを選択可能にするかどうか */
  multiple?: boolean;
  /** 受け入れるファイルタイプ */
  accept?: string;
  /** クリア可能かどうか */
  clearable?: boolean;
}

/**
 * MantineのFileInputをラップしたカスタムファイルインプットコンポーネント
 *
 * @example
 * ```tsx
 * <CustomFileInput
 *   label="ファイルを選択"
 *   placeholder="ファイルをアップロード"
 *   accept="image/*"
 *   clearable
 * />
 * ```
 */
export const CustomFileInput = forwardRef<HTMLButtonElement, CustomFileInputProps>(
  ({ size = 'md', clearable = true, ...props }, ref) => {
    return (
      <FileInput
        ref={ref}
        size={size}
        clearable={clearable}
        {...props}
      />
    );
  }
);

CustomFileInput.displayName = 'CustomFileInput';
