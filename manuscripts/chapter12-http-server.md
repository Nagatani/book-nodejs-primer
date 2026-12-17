# <b>12章</b> <span>HTTPの基礎とnode:httpによるサーバー構築</span><small>フレームワークの前にWebサーバーのしくみを理解する</small>

## 本章の学習目標

- HTTPメソッド・ステータスコード・ヘッダーの役割を正確に使い分けられる
- `node:http`だけでHTMLやJSONを返す最小限のWebサーバーを実装できる
- `URL` APIとリクエストボディの読み取り処理を書ける

## node:httpによる最小Webサーバー

`http.createServer`でリクエストを受け取り、`Content-Type`ヘッダーとステータスコードを設定してレスポンスを返す基本を学びます。

## URL解析とルーティングの基本

標準の`URL`クラスと`URLSearchParams`を使い、パスとクエリパラメーターに応じて処理を分岐する方法を解説します。

## リクエストボディの読み取りとJSON応答

POSTリクエストのボディをストリームから安全に読み取り、サイズ上限を設けてJSONを解析する手順を学びます。

## 本章のまとめ

本章では、`node:http`を使ってWebサーバーとルーティングの基本的なしくみを実装しました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter12/`</span>。
実際に手を動かしてコードを確認しながら理解を深めてください。

### 次のステップ

次の章では、Webフレームワークを導入し、保守性の高いルーティングと画面構築を学びます。
基礎課題が完了したら、次の章に進みましょう。
