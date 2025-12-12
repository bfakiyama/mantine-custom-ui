import { Checkbox, CheckboxProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomCheckboxProps extends CheckboxProps {
  /** ラベルテキスト */
  label?: string;
  /** 説明テキスト */
  description?: string;
  /** エラーメッセージ */
  error?: React.ReactNode;
  /** チェック状態 */
  checked?: boolean;
  /** デフォルトのチェック状態 */
  defaultChecked?: boolean;
  /** 変更時のコールバック */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** 無効化状態 */
  disabled?: boolean;
  /** 中間状態（部分的に選択された状態） */
  indeterminate?: boolean;
  /** チェックボックスのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** チェックボックスの色 */
  color?: string;
}

/**
 * MantineのCheckboxをラップしたカスタムチェックボックスコンポーネント
 *
 * @example
 * ```tsx
 * <CustomCheckbox
 *   label="利用規約に同意する"
 *   description="続行するには同意が必要です"
 * />
 * ```
 */
export const CustomCheckbox = forwardRef<HTMLInputElement, CustomCheckboxProps>(
  ({ size = 'md', color = 'blue', ...props }, ref) => {
    return (
      <Checkbox
        ref={ref}
        size={size}
        color={color}
        {...props}
      />
    );
  }
);

CustomCheckbox.displayName = 'CustomCheckbox';
