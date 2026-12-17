# <b>9章</b> <span>npmとパッケージ管理・開発環境</span><small>依存関係とコード品質を継続的に管理する</small>

## 本章の学習目標

- `package.json`と`package-lock.json`の役割と違いを説明できる
- セマンティックバージョニングと`npm scripts`を活用できる
- リンターやフォーマッターを導入し、開発品質を一定に保てる

## package.jsonとロックファイル

`dependencies`と`devDependencies`の使い分け、再現可能なインストールを保証する`package-lock.json`と`npm ci`を解説します。

## バージョニングとnpm scripts

セマンティックバージョニング（`^`や`~`）の意味と、よく使う開発タスクを`npm scripts`にまとめる方法を学びます。

## コード品質を支えるツール群

静的解析（リンター）や自動整形（フォーマッター）、`npm audit`による脆弱性チェックの基本を整理します。

## 本章のまとめ

本章では、npmによるパッケージ管理と品質維持のための開発環境整備を学びました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter09/`</span>。
実際に手を動かしてコードを確認しながら理解を深めてください。

### 次のステップ

次の章からは4部に入り、これまでの知識を組み合わせて実用的なNode.jsアプリケーション（CLIツール）を設計・実装します。
基礎課題が完了したら、次の章に進みましょう。
