# Mantine Custom Components

Mantine v7をラップした独自のReactコンポーネントライブラリ。Vitest + Storybookでテストとドキュメント化を実現。

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - 型安全性
- **Vite** - ビルドツール
- **Mantine v7** - UIコンポーネントライブラリ
- **Vitest** - テストフレームワーク
- **Storybook** - コンポーネントカタログ

## セットアップ

### 依存関係のインストール

```bash
pnpm install
```

## 開発

### 開発サーバーの起動

```bash
pnpm dev
```

ブラウザで http://localhost:5173 を開いてアプリケーションを確認できます。

### Storybookの起動

```bash
pnpm storybook
```

ブラウザで http://localhost:6006 を開いてコンポーネントカタログを確認できます。

### テストの実行

```bash
# テストを実行
pnpm test

# テストUIを起動
pnpm test:ui

# カバレッジを確認
pnpm test:coverage
```

## コンポーネント

### CustomButton

MantineのButtonコンポーネントをラップしたカスタムボタンコンポーネント。

#### 使用例

```tsx
import { CustomButton } from './components/CustomButton';

function App() {
  return (
    <div>
      <CustomButton variant="filled" color="blue">
        クリック
      </CustomButton>

      <CustomButton variant="outline" size="lg">
        アウトライン
      </CustomButton>

      <CustomButton loading>
        読み込み中...
      </CustomButton>
    </div>
  );
}
```

#### Props

- `variant`: ボタンのスタイル (`filled` | `light` | `outline` | `subtle` | `default` | `white` | `gradient`)
- `size`: ボタンのサイズ (`xs` | `sm` | `md` | `lg` | `xl`)
- `color`: ボタンの色 (Mantineのカラーパレットから選択)
- `fullWidth`: 全幅表示
- `loading`: ローディング状態
- `disabled`: 無効化状態

## ディレクトリ構成

```
.
├── src/
│   ├── components/
│   │   └── CustomButton/
│   │       ├── CustomButton.tsx        # コンポーネント実装
│   │       ├── CustomButton.test.tsx   # Vitestテスト
│   │       ├── CustomButton.stories.tsx # Storybookストーリー
│   │       └── index.ts                 # エクスポート
│   ├── test/
│   │   └── setup.ts                     # テストセットアップ
│   ├── App.tsx                          # メインアプリケーション
│   └── main.tsx                         # エントリーポイント
├── .storybook/
│   ├── main.ts                          # Storybook設定
│   └── preview.tsx                      # Storybookプレビュー設定
├── vite.config.ts                       # Vite設定
├── vitest.config.ts                     # Vitest設定
├── tsconfig.json                        # TypeScript設定
└── package.json                         # 依存関係
```

## ビルド

```bash
pnpm build
```

ビルドされたファイルは `dist/` ディレクトリに出力されます。

## Storybookのビルド

```bash
pnpm build-storybook
```

ビルドされたStorybookは `storybook-static/` ディレクトリに出力されます。

## ライセンス

MIT
