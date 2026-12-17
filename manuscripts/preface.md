# はじめに

## 本書の考え方

本書は、Node.jsを使ってWebアプリケーションを作るための入門書です。
JavaScript（ECMAScript Modules、以下ESM）とNode.js 24 LTSを前提に、基礎的な実行モデルから実践的なWebアプリケーションの構築までを段階的に学びます。

## 本書の対象読者

本書は、次のような読者を主な対象としています。

- プログラミングの基礎を学び終え、Webアプリケーション開発に取り組みたい人
- ブラウザー向けのJavaScriptを触ったことがあり、サーバーサイドへ領域を広げたい人
- モダンなNode.js（Node.js 24 LTS・ESM）の標準機能と設計の基礎を体系的に学びたい人

## 本書の構成と読み方

本書は、本文・付録・演習課題で構成しています。
環境構築の詳しい手順は付録A「開発環境の構築」にまとめています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/appendix/environment-setup/`</span>。
つまずきやすいエラーの対処法は付録B「Node.jsのよくあるエラーと対処法」にまとめています<span class="footnote">`https://github.com/Nagatani/book-nodejs-primer/tree/main/appendix/common-errors/`</span>。

各章の末尾では、GitHubリポジトリに置いた演習課題へ案内しています。
実際に手を動かしてコードを書くことで、理解を定着させましょう。
