import { Fieldset, FieldsetProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomFieldsetProps extends FieldsetProps {
  /** フィールドセットのレジェンド（タイトル） */
  legend?: string;
  /** フィールドセットのバリアント */
  variant?: 'default' | 'filled' | 'unstyled';
  /** 子要素 */
  children?: React.ReactNode;
  /** 無効化状態 */
  disabled?: boolean;
}

/**
 * MantineのFieldsetをラップしたカスタムフィールドセットコンポーネント
 * フォーム内の関連するフィールドをグループ化するために使用します
 *
 * @example
 * ```tsx
 * <CustomFieldset legend="個人情報">
 *   <CustomTextInput label="名前" />
 *   <CustomTextInput label="メールアドレス" />
 * </CustomFieldset>
 * ```
 */
export const CustomFieldset = forwardRef<HTMLFieldSetElement, CustomFieldsetProps>(
  ({ variant = 'default', ...props }, ref) => {
    return (
      <Fieldset
        ref={ref}
        variant={variant}
        {...props}
      />
    );
  }
);

CustomFieldset.displayName = 'CustomFieldset';
