# <b>4章</b> <span>DOM操作とイベント処理</span><small>ブラウザーの画面をJavaScriptで動かす</small>

## 本章の学習目標

- HTML文書がDOMツリーとして表現されるしくみを説明できる
- `querySelector`や要素生成APIを使って画面の内容を動的に更新できる
- イベントリスナーを使い、ボタンクリックやフォーム入力に応答できる

## HTML・CSSとDOMツリー

ブラウザーがHTMLを解析してDOM（Document Object Model）を構築するしくみと、開発者ツールでの確認方法を解説します。

## DOM要素の取得・変更・生成

`document.querySelector`による要素取得、`textContent`による安全なテキスト更新、`createElement`による要素追加と削除を学びます。

## イベント処理とフォーム入力

`addEventListener`によるクリック・入力・送信イベントの扱いと、`event.preventDefault()`の役割を学びます。

## 本章のまとめ

本章では、ブラウザー上でのDOM操作とイベント処理の基本を学びました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter04/`</span>。
実際に手を動かしてコードを確認しながら理解を深めてください。

### 次のステップ

次の章では、ブラウザーからサーバーへ非同期通信を行う`fetch` APIとWeb APIを学びます。
基礎課題が完了したら、次の章に進みましょう。
