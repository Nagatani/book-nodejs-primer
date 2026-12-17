# <b>1章</b> <span>Node.js入門と開発環境構築</span><small>Node.jsの特徴と最初のプログラム</small>

## 本章の学習目標

本章では、Node.jsの概要を理解し、最初のプログラムを実行できるようになることを目指します。

- Node.jsがどのような実行環境であるかを説明できる
- Node.js 24 LTSとESM（ECMAScript Modules）の基本的な使い方を理解する
- コマンドラインからNode.jsスクリプトを実行できる

## Node.jsとは何か

Node.jsは、ChromeのV8 JavaScriptエンジン上で動作するサーバーサイドのJavaScript実行環境です。
Webブラウザーの外でJavaScriptを実行できるため、Webサーバー、API、CLIツールなど幅広いアプリケーションを開発できます。

本書では、長期サポート版であるNode.js 24 LTSと、標準のモジュール方式であるESM（ECMAScript Modules）を使用します。
開発環境の詳しい導入手順は、付録A「開発環境の構築」を参照してください<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/appendix/environment-setup/`</span>。

## 最初のプログラムを実行する

Node.jsが正しくインストールされているかを確かめるため、バージョンを表示する簡単なスクリプトを作成して実行してみましょう。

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

## 本章のまとめ

本章では、Node.jsの概要とNode.js 24 LTSでの最初のプログラム実行を確認しました。

## 章末演習

本章の演習課題は、GitHubリポジトリに用意しています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/exercises/chapter01/`</span>。
実際にコードを書いて動かしながら理解を深めてください。
