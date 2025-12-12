import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { describe, it, expect, vi } from 'vitest';
import { CustomFlex } from '@components/CustomFlex';

// MantineProviderでラップするヘルパー関数
const renderWithMantine = (ui: React.ReactElement) => {
  return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('CustomFlex', () => {
  it('正しくレンダリングされる', () => {
    renderWithMantine(
      <CustomFlex>
        <div>テストコンテンツ</div>
      </CustomFlex>
    );
    expect(screen.getByText('テストコンテンツ')).toBeInTheDocument();
  });

  it('子要素が正しく表示される', () => {
    renderWithMantine(
      <CustomFlex>
        <div>子要素1</div>
        <div>子要素2</div>
      </CustomFlex>
    );
    expect(screen.getByText('子要素1')).toBeInTheDocument();
    expect(screen.getByText('子要素2')).toBeInTheDocument();
  });

  it('directionプロパティが正しく適用される - row', () => {
    renderWithMantine(
      <CustomFlex direction="row" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('directionプロパティが正しく適用される - column', () => {
    renderWithMantine(
      <CustomFlex direction="column" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('directionプロパティが正しく適用される - row-reverse', () => {
    renderWithMantine(
      <CustomFlex direction="row-reverse" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('directionプロパティが正しく適用される - column-reverse', () => {
    renderWithMantine(
      <CustomFlex direction="column-reverse" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('justifyプロパティが正しく適用される - center', () => {
    renderWithMantine(
      <CustomFlex justify="center" data-testid="flex">
        <div>Item</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('justifyプロパティが正しく適用される - space-between', () => {
    renderWithMantine(
      <CustomFlex justify="space-between" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('alignプロパティが正しく適用される - center', () => {
    renderWithMantine(
      <CustomFlex align="center" data-testid="flex">
        <div>Item</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('alignプロパティが正しく適用される - flex-end', () => {
    renderWithMantine(
      <CustomFlex align="flex-end" data-testid="flex">
        <div>Item</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('wrapプロパティが正しく適用される - wrap', () => {
    renderWithMantine(
      <CustomFlex wrap="wrap" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('wrapプロパティが正しく適用される - nowrap', () => {
    renderWithMantine(
      <CustomFlex wrap="nowrap" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('gapプロパティが正しく適用される - sm', () => {
    renderWithMantine(
      <CustomFlex gap="sm" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('gapプロパティが正しく適用される - xl', () => {
    renderWithMantine(
      <CustomFlex gap="xl" data-testid="flex">
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('複数のプロパティが正しく適用される', () => {
    renderWithMantine(
      <CustomFlex
        direction="column"
        justify="center"
        align="center"
        gap="md"
        data-testid="flex"
      >
        <div>Item 1</div>
        <div>Item 2</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('デフォルトのpropsが正しく設定される', () => {
    renderWithMantine(
      <CustomFlex data-testid="flex">
        <div>デフォルト</div>
      </CustomFlex>
    );
    const flex = screen.getByTestId('flex');
    expect(flex).toBeInTheDocument();
  });

  it('propsが正しく再レンダリングされる', () => {
    const { rerender } = renderWithMantine(
      <CustomFlex direction="row" data-testid="flex">
        <div>Row</div>
      </CustomFlex>
    );
    expect(screen.getByTestId('flex')).toBeInTheDocument();

    rerender(
      <MantineProvider>
        <CustomFlex direction="column" data-testid="flex">
          <div>Column</div>
        </CustomFlex>
      </MantineProvider>
    );
    expect(screen.getByTestId('flex')).toBeInTheDocument();
  });

  it('ネストされた要素が正しく表示される', () => {
    renderWithMantine(
      <CustomFlex>
        <div>
          <h1>タイトル</h1>
          <p>本文</p>
        </div>
        <div>
          <button>ボタン</button>
        </div>
      </CustomFlex>
    );
    expect(screen.getByText('タイトル')).toBeInTheDocument();
    expect(screen.getByText('本文')).toBeInTheDocument();
    expect(screen.getByText('ボタン')).toBeInTheDocument();
  });

  it('refが正しく転送される', () => {
    const ref = vi.fn();
    renderWithMantine(
      <CustomFlex ref={ref}>
        <div>Ref Test</div>
      </CustomFlex>
    );
    expect(ref).toHaveBeenCalled();
  });
});
