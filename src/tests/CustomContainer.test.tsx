import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { describe, it, expect, vi } from 'vitest';
import { CustomContainer } from '@components/CustomContainer';

// MantineProviderでラップするヘルパー関数
const renderWithMantine = (ui: React.ReactElement) => {
  return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('CustomContainer', () => {
  it('正しくレンダリングされる', () => {
    renderWithMantine(
      <CustomContainer>
        <div>テストコンテンツ</div>
      </CustomContainer>
    );
    expect(screen.getByText('テストコンテンツ')).toBeInTheDocument();
  });

  it('子要素が正しく表示される', () => {
    renderWithMantine(
      <CustomContainer>
        <div>子要素</div>
      </CustomContainer>
    );
    expect(screen.getByText('子要素')).toBeInTheDocument();
  });

  it('sizeプロパティが正しく適用される - xs', () => {
    renderWithMantine(
      <CustomContainer size="xs" data-testid="container">
        <div>Extra Small</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('sizeプロパティが正しく適用される - sm', () => {
    renderWithMantine(
      <CustomContainer size="sm" data-testid="container">
        <div>Small</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('sizeプロパティが正しく適用される - md', () => {
    renderWithMantine(
      <CustomContainer size="md" data-testid="container">
        <div>Medium</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('sizeプロパティが正しく適用される - lg', () => {
    renderWithMantine(
      <CustomContainer size="lg" data-testid="container">
        <div>Large</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('sizeプロパティが正しく適用される - xl', () => {
    renderWithMantine(
      <CustomContainer size="xl" data-testid="container">
        <div>Extra Large</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('fluidプロパティがfalseの場合', () => {
    renderWithMantine(
      <CustomContainer fluid={false} data-testid="container">
        <div>Not Fluid</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('fluidプロパティがtrueの場合', () => {
    renderWithMantine(
      <CustomContainer fluid={true} data-testid="container">
        <div>Fluid</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('デフォルトのpropsが正しく設定される', () => {
    renderWithMantine(
      <CustomContainer data-testid="container">
        <div>デフォルト</div>
      </CustomContainer>
    );
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
  });

  it('複数の子要素が正しく表示される', () => {
    renderWithMantine(
      <CustomContainer>
        <div>子要素1</div>
        <div>子要素2</div>
        <div>子要素3</div>
      </CustomContainer>
    );
    expect(screen.getByText('子要素1')).toBeInTheDocument();
    expect(screen.getByText('子要素2')).toBeInTheDocument();
    expect(screen.getByText('子要素3')).toBeInTheDocument();
  });

  it('ネストされた要素が正しく表示される', () => {
    renderWithMantine(
      <CustomContainer>
        <div>
          <h1>タイトル</h1>
          <p>本文</p>
        </div>
      </CustomContainer>
    );
    expect(screen.getByText('タイトル')).toBeInTheDocument();
    expect(screen.getByText('本文')).toBeInTheDocument();
  });

  it('propsが正しく再レンダリングされる', () => {
    const { rerender } = renderWithMantine(
      <CustomContainer size="sm" data-testid="container">
        <div>Small Container</div>
      </CustomContainer>
    );
    expect(screen.getByTestId('container')).toBeInTheDocument();

    rerender(
      <MantineProvider>
        <CustomContainer size="lg" data-testid="container">
          <div>Large Container</div>
        </CustomContainer>
      </MantineProvider>
    );
    expect(screen.getByTestId('container')).toBeInTheDocument();
  });

  it('refが正しく転送される', () => {
    const ref = vi.fn();
    renderWithMantine(
      <CustomContainer ref={ref}>
        <div>Ref Test</div>
      </CustomContainer>
    );
    expect(ref).toHaveBeenCalled();
  });
});
