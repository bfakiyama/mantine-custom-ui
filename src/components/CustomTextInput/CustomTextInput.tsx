import { TextInput, TextInputProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomTextInputProps extends TextInputProps {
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
  /** 入力値 */
  value?: string;
  /** デフォルト値 */
  defaultValue?: string;
  /** 変更時のコールバック */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** インプットのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** インプットの幅を100%にするかどうか */
  fullWidth?: boolean;
}

/**
 * MantineのTextInputをラップしたカスタムテキストインプットコンポーネント
 *
 * @example
 * ```tsx
 * <CustomTextInput
 *   label="ユーザー名"
 *   placeholder="名前を入力してください"
 *   required
 * />
 * ```
 */
export const CustomTextInput = forwardRef<HTMLInputElement, CustomTextInputProps>(
  ({ size = 'md', ...props }, ref) => {
    return (
      <TextInput
        ref={ref}
        size={size}
        {...props}
      />
    );
  }
);

CustomTextInput.displayName = 'CustomTextInput';
