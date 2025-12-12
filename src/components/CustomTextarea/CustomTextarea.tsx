import { Textarea, TextareaProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomTextareaProps extends TextareaProps {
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
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  /** テキストエリアのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 最小行数 */
  minRows?: number;
  /** 最大行数 */
  maxRows?: number;
  /** 自動でサイズを調整するかどうか */
  autosize?: boolean;
}

/**
 * MantineのTextareaをラップしたカスタムテキストエリアコンポーネント
 *
 * @example
 * ```tsx
 * <CustomTextarea
 *   label="コメント"
 *   placeholder="コメントを入力してください"
 *   minRows={3}
 *   autosize
 * />
 * ```
 */
export const CustomTextarea = forwardRef<HTMLTextAreaElement, CustomTextareaProps>(
  ({ size = 'md', minRows = 2, ...props }, ref) => {
    return (
      <Textarea
        ref={ref}
        size={size}
        minRows={minRows}
        {...props}
      />
    );
  }
);

CustomTextarea.displayName = 'CustomTextarea';
