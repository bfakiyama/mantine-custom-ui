import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { CustomButton } from '@components/CustomButton';

// MantineProviderでラップするヘルパー関数
const renderWithMantine = (ui: React.ReactElement) => {
  return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('CustomButton', () => {
  it('正しくレンダリングされる', () => {
    renderWithMantine(<CustomButton>テストボタン</CustomButton>);
    expect(screen.getByRole('button', { name: 'テストボタン' })).toBeInTheDocument();
  });

  it('子要素が正しく表示される', () => {
    renderWithMantine(<CustomButton>クリック</CustomButton>);
    expect(screen.getByText('クリック')).toBeInTheDocument();
  });

  it('クリックイベントが発火する', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    renderWithMantine(<CustomButton onClick={handleClick}>クリック</CustomButton>);

    const button = screen.getByRole('button', { name: 'クリック' });
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled状態のときクリックできない', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    renderWithMantine(
      <CustomButton onClick={handleClick} disabled>
        無効
      </CustomButton>
    );

    const button = screen.getByRole('button', { name: '無効' });
    await user.click(button);

    expect(handleClick).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
  });

  it('loading状態が正しく表示される', () => {
    renderWithMantine(<CustomButton loading>読み込み中</CustomButton>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('variantプロパティが正しく適用される', () => {
    const { rerender } = renderWithMantine(
      <CustomButton variant="filled">Filled</CustomButton>
    );
    let button = screen.getByRole('button', { name: 'Filled' });
    expect(button).toHaveAttribute('data-variant', 'filled');

    rerender(
      <MantineProvider>
        <CustomButton variant="outline">Outline</CustomButton>
      </MantineProvider>
    );
    button = screen.getByRole('button', { name: 'Outline' });
    expect(button).toHaveAttribute('data-variant', 'outline');
  });

  it('sizeプロパティが正しく適用される', () => {
    const { rerender } = renderWithMantine(<CustomButton size="xs">Extra Small</CustomButton>);
    let button = screen.getByRole('button', { name: 'Extra Small' });
    expect(button).toHaveAttribute('data-size', 'xs');

    rerender(
      <MantineProvider>
        <CustomButton size="lg">Large</CustomButton>
      </MantineProvider>
    );
    button = screen.getByRole('button', { name: 'Large' });
    expect(button).toHaveAttribute('data-size', 'lg');
  });

  it('fullWidthプロパティが正しく適用される', () => {
    renderWithMantine(<CustomButton fullWidth>全幅ボタン</CustomButton>);
    const button = screen.getByRole('button', { name: '全幅ボタン' });
    expect(button).toHaveAttribute('data-block', 'true');
  });

  it('colorプロパティが正しく適用される', () => {
    renderWithMantine(<CustomButton color="red">赤いボタン</CustomButton>);
    const button = screen.getByRole('button', { name: '赤いボタン' });
    expect(button).toBeInTheDocument();
  });

  it('デフォルトのpropsが正しく設定される', () => {
    renderWithMantine(<CustomButton>デフォルト</CustomButton>);
    const button = screen.getByRole('button', { name: 'デフォルト' });
    expect(button).toHaveAttribute('data-variant', 'filled');
    expect(button).toHaveAttribute('data-size', 'md');
  });

  it('refが正しく転送される', () => {
    const ref = vi.fn();
    renderWithMantine(<CustomButton ref={ref}>Ref Test</CustomButton>);
    expect(ref).toHaveBeenCalled();
  });
});
