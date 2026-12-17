# <b>8章</b> <span>ファイル操作・ストリーム・プロセス管理</span><small>OSリソースを安全に扱う標準モジュール</small>

## 本章の学習目標

- `node:fs/promises`と`node:path`を使って安全にファイルを読み書きできる
- `Buffer`とストリーム（`pipeline`）を使って大きなデータを省メモリで処理できる
- 環境変数（`--env-file`）とシグナル処理でプロセスを適切に制御できる

## ファイル読み書きとパス操作

`node:fs/promises`による非同期の読み書きと、`node:path`でOSの違いを吸収するパス結合を学びます。

## Bufferとストリーム処理

バイナリデータを扱う`Buffer`と、大きなファイルを少しずつ処理するストリームおよび`stream/promises`の`pipeline`を解説します。

## 環境変数とプロセス制御

`process.env`とNode.jsの`--env-file`オプション、終了コード、`SIGINT`/`SIGTERM`を受け取った際の安全な終了処理を学びます。

## 本章のまとめ

本章では、Node.js標準モジュールを使ったファイル操作・ストリーム・プロセス管理を学びました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter08/`</span>。
実際に手を動かしてコードを確認しながら理解を深めてください。

### 次のステップ

次の章では、npmを使ったパッケージ管理と開発環境の整え方を学びます。
基礎課題が完了したら、次の章に進みましょう。
