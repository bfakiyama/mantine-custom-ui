import { Pagination, PaginationProps } from '@mantine/core';
import { forwardRef } from 'react';

export interface CustomPaginationProps extends PaginationProps {
  /** 総ページ数 */
  total: number;
  /** 現在のページ（1から始まる） */
  value?: number;
  /** デフォルトのページ */
  defaultValue?: number;
  /** ページ変更時のコールバック */
  onChange?: (value: number) => void;
  /** ページネーションのサイズ */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** ページネーションの色 */
  color?: string;
  /** 表示する兄弟ページ数 */
  siblings?: number;
  /** 最初/最後のページボタンを表示するかどうか */
  withEdges?: boolean;
  /** 前へ/次へボタンを表示するかどうか */
  withControls?: boolean;
}

/**
 * MantineのPaginationをラップしたカスタムページネーションコンポーネント
 *
 * @example
 * ```tsx
 * const [page, setPage] = useState(1);
 *
 * <CustomPagination
 *   total={10}
 *   value={page}
 *   onChange={setPage}
 * />
 * ```
 */
export const CustomPagination = forwardRef<HTMLDivElement, CustomPaginationProps>(
  ({ size = 'md', color = 'blue', siblings = 1, withEdges = false, ...props }, ref) => {
    return (
      <Pagination
        ref={ref}
        size={size}
        color={color}
        siblings={siblings}
        withEdges={withEdges}
        {...props}
      />
    );
  }
);

CustomPagination.displayName = 'CustomPagination';
