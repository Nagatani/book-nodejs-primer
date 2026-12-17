# CLAUDE.md

This file provides guidance when working with manuscripts, sample code, and build tooling in this repository.

## Project Overview

- Title: Node.jsでWebアプリケーションを作るための入門書
- Author: Hidehiro Nagatani
- Target Runtime & Language: Node.js 24 LTS, JavaScript (ECMAScript Modules / ESM)
- Typesetting: Vivliostyle (`@vivliostyle/cli` 11 + custom theme in `theme/my-theme` and `theme/epub-theme.css`)
- Volume structure: Single volume by default (`BOOK_VOLUME=all`), with multi-volume support ready in `scripts/book-volumes.js`.

## Directory Structure

- `manuscripts/`: Book manuscripts (`cover.md`, `table-of-contents.md`, `preface.md`, `chapterXX-*.md`, `appendix-*.md`, `cross-reference-guide.md`, `glossary.md`, `colophon.md`)
- `sample-code/chapterXX/XX-YY/`: Runnable Node.js (ESM) sample code corresponding to `サンプルコードX-Y`
- `exercises/chapterXX/`: Chapter exercises (`README.md` and starter/solution files)
- `appendix/<slug>/`: Appendix materials registered in `scripts/appendices.js`
- `docs/diagrams/*.mmd`: Mermaid diagram sources (converted to `manuscripts/images/diagrams/*.svg`)
- `docs/book-index/`, `docs/summaries/`: Section index and chapter summaries managed by `npm run index`
- `theme/`: Vivliostyle CSS themes (`my-theme/` for PDF/KDP/MyISBN, `epub-theme.css` for EPUB)
- `scripts/`: Build, VFM plugins, and consistency verification scripts

## Writing & Formatting Rules

1. **Tone & Style**
   - 本文: ですます調で統一する
   - 箇条書き（リスト項目）: である調または体言止めを使う
   - 絵文字は使わない（`✓✗★☆✔✘` 以外の絵文字は `check:structure` がエラーにする）
   - 外来語の長音は `prh-rules.yml` と `npm run lint`（textlint）に従う（例: サーバー、ブラウザー、パラメーター、インターフェイス、メモリ、ディレクトリ、ライブラリ）

2. **Markdown Structure (checked by `npm run check:compliance`)**
   - 見出しの代わりに太字段落（`**見出し**` のみの行）を使わない。適切な Markdown 見出し（`###` / `####`）を使う
   - リストの導入文の末尾にコロン（`:` / `：`）を使わない（例: 「次のとおりです。」とする）
   - 箇条書きの中で `**項目**: 説明` のようなコロン区切りを多用せず、自然な文または階層リストにする
   - `実行結果：` の直後は言語指定なしのコードブロックにする

3. **Chapters, Samples, Exercises, and Appendices (checked by `npm run check:structure`)**
   - 章見出しの1行目は `# <b>N章</b> <span>章タイトル</span><small>サブタイトル</small>` の形式にする
   - サンプルコードのキャプションは `<span class="listing-number">**サンプルコードX-Y**　ファイル名</span>` の形式にする
   - コードの1行は行番号付きで紙面幅に収まる長さ（ASCII 約73桁以内）を目安にし、`npm run check:code-wrap` で折り返しを確認する
   - 各章の演習は本文に埋め込まず、`exercises/chapterXX/` へのリンクで案内する
   - 付録の正は `scripts/appendices.js`。付録を並べ替えたら `npm run appendix:renumber` と `npm run crossref` を実行する
   - 各章で初めて付録を案内する段落には「付録X「題名」」と `appendix/<slug>/` のURLの両方を記載する
   - 最終章以外の章末は `### 次のステップ` で終え、「基礎課題が完了したら、次の章に進みましょう。」で結ぶ

4. **Node.js / JavaScript Conventions**
   - Node.js 24 LTS を基準とし、ESM（`.mjs` または `"type": "module"` の `.js`）で記述する
   - 組み込みモジュールは `node:` プレフィックスを付ける（例: `import http from 'node:http';`, `import fs from 'node:fs/promises';`）
   - `sample-code/`・`exercises/`・`appendix/` のコードは `npm run check:node` で構文エラーがない状態を保つ

## Commands

- Build PDF (ALPHA): `npm run build`
- Build PDF (Release): `npm run build:release`
- Build KDP / MyISBN / EPUB: `npm run build:kdp`, `npm run build:myisbn`, `npm run build:epub`
- Build all targets: `npm run build:all`
- Preview in browser: `npm run preview`
- Convert Mermaid diagrams: `npm run mermaid:convert`
- Check structure / generate crossref: `npm run check:structure`, `npm run crossref`
- Check CLAUDE.md rules: `npm run check:compliance`
- Check Node.js sample syntax: `npm run check:node`
- Check textlint / autofix: `npm run lint`, `npm run lint:fix`
- Update / check book index: `npm run index`, `npm run index:check`
- Run full local checks: `npm run check:local`
