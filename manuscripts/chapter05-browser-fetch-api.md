# <b>5章</b> <span>ブラウザーでの非同期通信とWeb API</span><small>fetch APIによるデータ取得と状態保存</small>

## 本章の学習目標

- `fetch` APIを使ってJSONデータを非同期に取得・送信できる
- 通信中のローディング表示やネットワークエラー時の処理を適切に実装できる
- Web Storage（`localStorage`）などのブラウザーAPIを活用できる

## fetch APIとJSON通信

`fetch`でHTTPリクエストを送り、`response.ok`の確認と`response.json()`によるデータ取得を行う基本パターンを解説します。

## ローディング状態とエラー処理

非同期通信に伴う待機表示、通信失敗時のユーザーへの通知、`AbortController`によるキャンセル処理を学びます。

## Web StorageとブラウザーAPI

`localStorage`と`sessionStorage`の違い、`JSON.stringify` / `JSON.parse`を使った設定保存のしくみを解説します。

## 本章のまとめ

本章では、ブラウザーからの非同期HTTP通信とWeb Storageの活用方法を学びました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter05/`</span>。
実際に手を動かしてコードを確認しながら理解を深めてください。

### 次のステップ

次の章では、ブラウザーとサーバーの役割分担を整理し、サーバーサイドJavaScriptへ進む準備をします。
基礎課題が完了したら、次の章に進みましょう。
