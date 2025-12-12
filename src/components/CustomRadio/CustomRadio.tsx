import { Radio, RadioProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomRadioProps extends RadioProps {
  /** ラベルテキスト */
  label?: string;
  /** 説明テキスト */
  description?: string;
  /** ラジオボタンの値 */
  value: string;
  /** 無効化状態 */
  disabled?: boolean;
  /** ラジオボタンのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** ラジオボタンの色 */
  color?: string;
}

/**
 * MantineのRadioをラップしたカスタムラジオボタンコンポーネント
 * Radio.Groupと組み合わせて使用します
 *
 * @example
 * ```tsx
 * <Radio.Group name="option" label="オプションを選択">
 *   <CustomRadio value="1" label="オプション1" />
 *   <CustomRadio value="2" label="オプション2" />
 * </Radio.Group>
 * ```
 */
export const CustomRadio = forwardRef<HTMLInputElement, CustomRadioProps>(
  ({ size = 'md', color = 'blue', ...props }, ref) => {
    return (
      <Radio
        ref={ref}
        size={size}
        color={color}
        {...props}
      />
    );
  }
);

CustomRadio.displayName = 'CustomRadio';
