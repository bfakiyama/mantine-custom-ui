import { Combobox, ComboboxProps } from '@mantine/core';

export interface CustomComboboxProps extends ComboboxProps {
  /** コンボボックスのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** ドロップダウンが開いているかどうか */
  opened?: boolean;
  /** ドロップダウンの開閉状態を変更するコールバック */
  onOpenedChange?: (opened: boolean) => void;
  /** コンボボックスの幅をターゲット要素に合わせるかどうか */
  withinPortal?: boolean;
  /** 子要素 */
  children?: React.ReactNode;
}

/**
 * MantineのComboboxをラップしたカスタムコンボボックスコンポーネント
 * Select、MultiSelect、Autocompleteなどのベースコンポーネントとして使用されます
 *
 * @example
 * ```tsx
 * <CustomCombobox>
 *   <Combobox.Target>
 *     <CustomTextInput placeholder="選択してください" />
 *   </Combobox.Target>
 *   <Combobox.Dropdown>
 *     <Combobox.Options>
 *       <Combobox.Option value="1">オプション1</Combobox.Option>
 *       <Combobox.Option value="2">オプション2</Combobox.Option>
 *     </Combobox.Options>
 *   </Combobox.Dropdown>
 * </CustomCombobox>
 * ```
 */
export const CustomCombobox = ({ size = 'md', ...props }: CustomComboboxProps) => {
  return (
    <Combobox
      size={size}
      {...props}
    />
  );
};

CustomCombobox.displayName = 'CustomCombobox';
