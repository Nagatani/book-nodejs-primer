# book-nodejs-primer

Node.jsでWebアプリケーションを作るための入門書

## このリポジトリについて

書籍の原稿・図・サンプルコード・ビルドの仕組みを含む、著者の作業用リポジトリです。
Vivliostyle を用いて、Markdown 原稿から PDF（ALPHA版・正規版・KDP・MyISBN・講義版・入稿用PDF/X-1a）および EPUB を生成します。

## ライセンス

書籍の文章・図・表紙と `docs/` の文書は著作権で保護されています（All Rights Reserved）。
`sample-code/`・`appendix/`・`exercises/` のソースコードと設定ファイル、本を作る仕組み（`scripts/`、表紙のデザインを除く `theme/`、設定ファイル）は MIT ライセンスです。詳しくは `LICENSE` と `LICENSE-CODE` を参照してください。

## 開発環境

- Node.js 24 LTS（`@vivliostyle/cli` 11 および本書サンプルコードの推奨環境）

### セットアップ

```bash
npm install
git config core.hooksPath scripts/git-hooks
```

2行目で、共有の pre-commit フック（`scripts/git-hooks/pre-commit`）を有効にします。
コミットのたびに、構成の食い違い（`npm run check:structure`）、CLAUDE.md の表記ルール（`npm run check:compliance`）、Node.js サンプルコードの構文（`npm run check:node`）を検査します。

手元での総合検査は次を実行します。

```bash
npm run check:local
npm run check:local -- quick   # 軽い検査とtextlintのみ
```

## ビルドコマンド

### build（ALPHA版PDF）

執筆中の ALPHA 版 PDF を生成します。出力先: `output/book-nodejs-primer.pdf`

```bash
npm run build
```

### build:release（正規版PDF）

出版する正規版の PDF を生成します。出力先: `output/book-nodejs-primer-release.pdf`

```bash
npm run build:release
```

### build:kdp（Amazon KDP ペーパーバック本文PDF）

Amazon KDP ペーパーバック入稿用の本文 PDF を生成します。出力先: `output/book-nodejs-primer-kdp.pdf`

```bash
npm run build:kdp
```

### build:myisbn（MyISBN 本文PDF）

MyISBN 入稿用の本文 PDF（JIS B5・しおり/注釈除去済み）を生成します。出力先: `output/book-nodejs-primer-myisbn.pdf`

```bash
npm run build:myisbn
```

### build:epub（電子書籍 EPUB）

電子書籍（Kindle 等）の EPUB を生成します。出力先: `output/book-nodejs-primer.epub`

```bash
npm run build:epub
```

### build:all

ALPHA版PDF・正規版PDF・KDP本文PDF・MyISBN本文PDF・EPUBをまとめて生成します。

```bash
npm run build:all
```

### build:press（入稿用 PDF/X-1a）

トンボと塗り足し（3mm）付きの PDF/X-1a を生成します（Docker が必要）。

```bash
npm run build:press
```

### preview

ローカルプレビューサーバーを起動します。

```bash
npm run preview
```

### lint / lint:fix

原稿の textlint チェックと自動修正を行います。

```bash
npm run lint
npm run lint:fix
```

## 巻構成（分冊への切り替え）

基本は1冊構成（`BOOK_VOLUME=all`）です。
将来、上巻・下巻などに分冊する場合は `scripts/book-volumes.js` の `VOLUMES` に巻定義を追加するだけで、全ビルドコマンドが巻ごとの出力に切り替わります。
