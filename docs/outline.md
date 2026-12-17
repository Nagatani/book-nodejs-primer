# 章立て案：Node.jsでWebアプリケーションを作るための入門書

本書は、Node.js 24 LTS と JavaScript（ESM）を使って、基礎から実践的な Web アプリケーションの設計・実装・テスト・運用までを段階的に学ぶ構成案です。

- **想定ボリューム**: 全6部・18章＋付録A〜E（基本は1冊構成。分量が増えた場合は第1〜10章を上巻、第11〜18章を下巻として2冊に分けることも可能）
- **対象読者**: プログラミングの基礎（またはブラウザー向け JavaScript の基礎）を学び終え、Node.js でサーバーサイド／Web アプリケーション開発を始めたい読者
- **技術方針**:
  - Node.js 24 LTS・ESM（`import`/`export`、`node:` プレフィックス）を標準とする
  - まずは標準モジュール（`node:http`, `node:fs/promises`, `node:sqlite`, `node:test`, `node:crypto`）で仕組みを理解してから、フレームワークや外部ライブラリの活用へ進む

---

## 前付け

- 表紙（`cover.md`）
- 目次（`table-of-contents.md`）
- はじめに（`preface.md`）

## 本編

### 1部：Node.jsとJavaScriptの基礎

- **第1章　Node.js入門と開発環境構築**（`chapter01-introduction.md`）
  - Node.js とは何か（V8、サーバーサイド JavaScript の特徴と用途）
  - Node.js 24 LTS のインストール確認と REPL、最初のスクリプト実行
  - プロジェクトディレクトリと `package.json` の基本
- **第2章　モダンJavaScriptとESM**（`chapter02-modern-js-and-esm.md`）
  - 変数宣言（`const`/`let`）、アロー関数、分割代入、スプレッド構文、クラス
  - ESM（ECMAScript Modules）の仕組み（`import`/`export`、`"type": "module"`、`node:` プレフィックス）
  - npm パッケージの利用と `package-lock.json`
- **第3章　非同期処理とイベントループ**（`chapter03-async-and-event-loop.md`）
  - なぜ Node.js では非同期処理が重要なのか（シングルスレッドとノンブロッキング I/O）
  - Promise と `async`/`await`、エラーハンドリング（`try`/`catch`）
  - 並列処理（`Promise.all` / `Promise.allSettled`）とタイムアウト制御（`AbortController`）

### 2部：標準モジュールとサーバーサイドの基本

- **第4章　ファイル操作とストリーム**（`chapter04-files-and-streams.md`）
  - `node:fs/promises` と `node:path` による安全なファイル読み書き
  - `Buffer` と文字エンコーディング
  - ストリーム（Readable / Writable / Transform）と `stream/promises` の `pipeline`
- **第5章　プロセス管理・設定・CLIツール**（`chapter05-process-and-config.md`）
  - コマンドライン引数（`util.parseArgs`）と環境変数（`process.env`、`--env-file`）
  - 標準入出力と終了コード
  - シグナル処理（`SIGINT` / `SIGTERM`）とグレースフルシャットダウン
- **第6章　HTTPの基礎と `node:http` によるサーバー構築**（`chapter06-http-server-basics.md`）
  - HTTP の仕組み（メソッド、URL、ヘッダー、ステータスコード、ボディ）
  - `node:http` で最小限の Web サーバーと JSON API を作る
  - `URL` / `URLSearchParams` とリクエストボディの読み取り

### 3部：Webフレームワークとアプリケーション設計

- **第7章　Webフレームワークによるルーティングとミドルウェア**（`chapter07-web-framework-basics.md`）
  - 標準 `node:http` の限界と Web フレームワーク（Express / Hono 等）の役割
  - ルーティング設計、パスパラメーター・クエリパラメーターの扱い
  - ミドルウェアパイプラインと集約エラーハンドリング
- **第8章　HTMLレンダリング・静的ファイル・フォーム処理**（`chapter08-views-and-forms.md`）
  - 静的ファイル配信とテンプレートエンジンによるサーバーサイドレンダリング
  - フォーム送信（`application/x-www-form-urlencoded` / `multipart/form-data`）
  - 入力バリデーションとエラー表示の設計
- **第9章　REST APIの設計と外部API連携**（`chapter09-rest-api-design.md`）
  - リソース指向のエンドポイント設計とステータスコードの使い分け
  - リクエスト・レスポンスのバリデーションと一貫したエラー形式（Problem Details 等）
  - 標準 `fetch` を使った外部 API 呼び出し、タイムアウト、リトライ
- **第10章　状態管理・認証・認可**（`chapter10-auth-and-sessions.md`）
  - ステートレスな HTTP と Cookie の仕組み（`HttpOnly`, `Secure`, `SameSite`）
  - セッション管理とトークン認証（JWT）の違いと使い分け
  - `node:crypto`（`scrypt` 等）による安全なパスワードハッシュ化と認可ミドルウェア

### 4部：データ永続化とデータベース

- **第11章　データベースの基礎とSQLite活用**（`chapter11-database-sqlite.md`）
  - リレーショナルデータベースと SQL の基本
  - Node.js 24 組み込み `node:sqlite` による CRUD 実装
  - プリペアドステートメント、トランザクション、スキーマ初期化
- **第12章　実践的なデータアクセス設計**（`chapter12-data-access-patterns.md`）
  - リポジトリパターンによるビジネスロジックと DB アクセスの分離
  - PostgreSQL 等クライアントライブラリの利用とコネクションプール
  - マイグレーション管理と N+1 問題の回避

### 5部：品質保証・セキュリティ・運用

- **第13章　自動テストと品質保証**（`chapter13-testing.md`）
  - 組み込みテストランナー `node:test` と `node:assert` によるユニットテスト
  - モック・スタブとテスト容易な設計（依存性の注入）
  - HTTP エンドポイントと DB を含む統合テストの書き方
- **第14章　Webアプリケーションのセキュリティ**（`chapter14-security.md`）
  - 主要な脆弱性と対策（XSS、CSRF、SQLインジェクション、パストラバーサル）
  - CORS とセキュリティレスポンスヘッダー
  - レート制限と依存パッケージの脆弱性管理（`npm audit`）
- **第15章　ロギング・エラー処理・パフォーマンス**（`chapter15-observability-and-performance.md`）
  - 構造化ログの設計とリクエスト相関 ID
  - 予期しない例外・未処理 Promise 拒否への備え
  - イベントループ遅延の計測、プロファイリング、Worker Threads の使いどころ
- **第16章　コンテナ化とデプロイ**（`chapter16-build-and-deploy.md`）
  - 本番環境向けの設定分離とシークレット管理
  - Docker マルチステージビルドと軽量イメージ作成
  - ヘルスチェック、プロセス管理、CI/CD の基本

### 6部：統合プロジェクト

- **第17章　統合プロジェクトの設計**（`chapter17-integrated-project-design.md`）
  - 実践的な Web アプリケーション（例：チーム向けタスク・メモ管理アプリ）の要件定義
  - 画面遷移・REST API 仕様・データベーススキーマ・ディレクトリ構成の設計
- **第18章　統合プロジェクトの実装・テスト・運用準備**（`chapter18-integrated-project-implementation.md`）
  - 認証・CRUD・バリデーション・エラーハンドリングの一貫実装
  - 自動テストの整備と Docker による起動・動作確認
  - 次の学習ステップ（TypeScript、フロントエンド連携、クラウド運用）

---

## 付録（案）

- **付録A　開発環境の構築**（`appendix-environment-setup.md`）
  - Node.js 24 LTS、バージョン管理ツール（fnm / nvm / mise）、VS Code の導入手順
- **付録B　Node.jsのよくあるエラーと対処法**（`appendix-common-errors.md`）
  - ESM/CJS 混在、未処理 Promise 拒否、ポート競合、CORS などの原因と解決策
- **付録C　npmとパッケージ管理の実践**（`appendix-npm-essentials.md`）
  - セマンティックバージョニング、`npm scripts`、`npx`、ワークスペースの基礎
- **付録D　イベントループとlibuvの内部構造**（`appendix-event-loop-internals.md`）
  - イベントループのフェーズ、マイクロタスクキュー（`nextTick` / `Promise`）、スレッドプールの動作観察
- **付録E　TypeScriptへのステップアップ**（`appendix-typescript-stepup.md`）
  - JSDoc による型チェックから TypeScript（Node.js 24 の型ストリッピング含む）への移行ガイド

## 後付け

- 章と付録の相互参照ガイド（`cross-reference-guide.md`）
- 索引・用語集（`glossary.md`）
- 奥付（`colophon.md`）
