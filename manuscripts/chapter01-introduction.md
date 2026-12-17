# <b>1章</b> <span>JavaScriptとNode.js入門</span><small>JavaScriptの役割と最初のプログラム</small>

## 本章の学習目標

- JavaScriptがブラウザーとサーバーの双方で動くしくみを説明できる
- Node.js 24 LTSとESM（ECMAScript Modules）の基本を理解する
- コマンドラインから最初のNode.jsスクリプトを実行できる

## JavaScriptとNode.jsの全体像

JavaScriptはWebブラウザーで動く言語として誕生し、現在ではChromeのV8エンジンを基盤とするNode.jsによってサーバーサイド開発でも広く使われています。
本書では長期サポート版のNode.js 24 LTSと標準モジュール方式のESM（ECMAScript Modules）を使用します。
開発環境の詳しい導入手順は、付録A「開発環境の構築」を参照してください<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/appendix/environment-setup/`</span>。

## 最初のプログラムを実行する

Node.jsが正しく導入されているかを確かめるため、バージョンを表示する簡単なスクリプトを実行してみましょう。

<span class="listing-number">**サンプルコード1-1**　hello.mjs</span>

```javascript
const runtime = process.version;
console.log(`Hello, Node.js ${runtime}!`);
```

ターミナルで次のコマンドを実行します。

```bash
node sample-code/chapter01/01-01/hello.mjs
```

実行結果：

```
Hello, Node.js v24.x.x!
```

エラーが出た場合は、付録B「Node.jsのよくあるエラーと対処法」もあわせて確認してください<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/appendix/common-errors/`</span>。

## REPLと開発の基本サイクル

Node.jsの対話実行環境（REPL）を使って短い式をすぐに試す方法と、ファイルに保存して実行する基本的な開発サイクルを解説します。

## 本章のまとめ

本章では、JavaScriptとNode.jsの全体像を確認し、Node.js 24 LTSで最初のプログラムを実行しました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter01/`</span>。
実際に手を動かしてコードを確認しながら理解を深めてください。

### 次のステップ

次の章では、変数・データ型・制御構文・関数といったJavaScriptの基本文法を学びます。
基礎課題が完了したら、次の章に進みましょう。
