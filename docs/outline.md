# 章立て案：Node.jsでWebアプリケーションを作るための入門書

本書は、JavaScriptの基本から始まり、ブラウザーでの動作、サーバーサイドJavaScript、Node.jsアプリケーション、Webアプリの構築、データベース連携、そして総合プロジェクト演習までを一貫して学ぶ **全7部・20章** の構成です。

- **対象環境**: Node.js 24 LTS、JavaScript（ESM）
- **巻構成**: 基本は1冊構成（`BOOK_VOLUME=all`）。分量が増えた場合は第1〜11章を上巻（JavaScript・ブラウザー・Node.js基礎編）、第12〜20章を下巻（Webアプリ・データベース・総合演習編）として分冊可能

---

## 前付け

- 表紙（`cover.md`）
- 目次（`table-of-contents.md`）
- はじめに（`preface.md`）

## 本編

### 1部：JavaScriptの基本

- **1章　JavaScriptとNode.js入門**（`chapter01-introduction.md`）
  - JavaScriptの役割と実行環境（ブラウザーとNode.js）
  - Node.js 24 LTSの確認と最初のプログラム実行
  - REPLと開発の基本サイクル
- **2章　JavaScriptの基本文法とデータ型**（`chapter02-js-basics.md`）
  - 変数（`const`/`let`）とデータ型・演算子
  - 条件分岐と繰り返し（`if`/`switch`/`for`/`while`）
  - 関数宣言・関数式・アロー関数とスコープ
- **3章　オブジェクト・配列・モジュールと非同期の基礎**（`chapter03-objects-arrays-modules.md`）
  - オブジェクトと配列、`map`/`filter`/`reduce`、分割代入・スプレッド構文
  - クラスとESM（`import`/`export`）によるファイル分割
  - Promiseと`async`/`await`による非同期処理の基本

### 2部：ブラウザーでのJavaScript

- **4章　DOM操作とイベント処理**（`chapter04-browser-dom-events.md`）
  - HTML/CSSとDOMツリーの関係
  - 要素の取得・書き換え・生成と削除
  - イベントリスナーとフォーム入力の扱い
- **5章　ブラウザーでの非同期通信とWeb API**（`chapter05-browser-fetch-api.md`）
  - `fetch` APIによるHTTP通信とJSONの送受信
  - ローディング表示・エラーハンドリングのパターン
  - Web Storage（`localStorage`）などのブラウザーAPI
- **6章　フロントエンドとサーバーサイドの境界**（`chapter06-client-and-server.md`）
  - ブラウザーだけでは実現できないこと（永続化・認証・秘密情報の管理）
  - HTTPリクエストとレスポンスの全体像
  - サーバーサイドJavaScriptへ進む意味と役割分担

### 3部：サーバーサイドJavaScript

- **7章　Node.jsの実行モデルとイベントループ**（`chapter07-nodejs-runtime.md`）
  - V8エンジンとlibuv、シングルスレッド・ノンブロッキングI/O
  - イベントループとマイクロタスクキューの動作
  - ESM運用（`"type": "module"`、`node:`プレフィックス）
- **8章　ファイル操作・ストリーム・プロセス管理**（`chapter08-files-streams-process.md`）
  - `node:fs/promises`と`node:path`によるファイル操作
  - `Buffer`、ストリームと`stream/promises`の`pipeline`
  - 環境変数（`--env-file`）、標準入出力、シグナル処理
- **9章　npmとパッケージ管理・開発環境**（`chapter09-npm-and-ecosystem.md`）
  - `package.json`と`package-lock.json`の仕組み
  - セマンティックバージョニングと`npm scripts`
  - コード品質を保つツール（リンター・フォーマッター）の活用

### 4部：Node.jsアプリケーション作成

- **10章　CLIツールと実用アプリケーションの設計**（`chapter10-cli-application.md`）
  - `util.parseArgs`を使ったコマンドライン引数設計
  - 設定管理・エラー処理・終了コードの設計
  - 構造化ログと保守しやすいディレクトリ構成
- **11章　自動テストと品質保証**（`chapter11-testing-and-quality.md`）
  - 組み込みテストランナー`node:test`と`node:assert`
  - モック・スタブと依存性の注入によるテスト容易性
  - 継続的なテスト実行とリファクタリング

### 5部：Webアプリの構築

- **12章　HTTPの基礎とnode:httpによるサーバー構築**（`chapter12-http-server.md`）
  - HTTPメソッド・ステータスコード・ヘッダーの詳細
  - `node:http`による最小Webサーバーとルーティング実装
  - `URL` / `URLSearchParams`とリクエストボディの読み取り
- **13章　Webフレームワークによるルーティングと画面構築**（`chapter13-web-framework.md`）
  - Webフレームワークの役割とルーティング・ミドルウェア設計
  - 静的ファイル配信とHTMLテンプレートによる画面生成
  - フォーム送信・入力バリデーション・エラー画面の実装
- **14章　REST APIの設計とクライアント連携**（`chapter14-rest-api.md`）
  - リソース指向のエンドポイント設計とJSONレスポンス
  - バリデーションと一貫したエラー形式
  - 2部で学んだブラウザーの`fetch`との連携とCORS
- **15章　状態管理・認証・Webセキュリティ**（`chapter15-auth-and-security.md`）
  - Cookieとセッション管理、認証・認可ミドルウェア
  - `node:crypto`による安全なパスワードハッシュ化
  - XSS・CSRF・インジェクション対策とセキュリティヘッダー

### 6部：データベース

- **16章　データベースの基礎とSQLite活用**（`chapter16-database-sqlite.md`）
  - リレーショナルデータベースとSQLの基本（SELECT / INSERT / UPDATE / DELETE）
  - Node.js 24組み込み`node:sqlite`を使ったCRUD実装
  - プリペアドステートメントによるSQLインジェクション防止とトランザクション
- **17章　実践的なデータアクセス設計と運用**（`chapter17-data-access-patterns.md`）
  - リポジトリパターンによるビジネスロジックとDB層の分離
  - スキーマ管理・マイグレーション・シードデータ
  - PostgreSQLなどの外部DBクライアント利用とコネクションプール

### 7部：総合プロジェクト演習

- **18章　総合プロジェクトの要件定義と設計**（`chapter18-project-design.md`）
  - 実践Webアプリケーション（タスク・メモ共有アプリ）の要件定義
  - 画面遷移・REST API仕様・データベーススキーマ設計
  - ディレクトリ構成とモジュール分割
- **19章　総合プロジェクトの実装とテスト**（`chapter19-project-implementation.md`）
  - 認証・データベース連携・API・フロントエンドの一貫実装
  - ユニットテストとHTTPエンドポイントの統合テスト
  - エラーハンドリングとセキュリティチェックリストの確認
- **20章　コンテナー化・デプロイと運用の基礎**（`chapter20-deploy-and-operations.md`）
  - 環境設定分離とシークレット管理
  - Dockerマルチステージビルドとヘルスチェック
  - ログ運用・監視の基本と次の学習ステップ（TypeScript等）

---

## 付録

- **付録A　開発環境の構築**（`appendix-environment-setup.md`）
- **付録B　Node.jsのよくあるエラーと対処法**（`appendix-common-errors.md`）

## 後付け

- 章と付録の相互参照ガイド（`cross-reference-guide.md`）
- 索引・用語集（`glossary.md`）
- 奥付（`colophon.md`）
