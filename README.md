# ウィンドウ幅に応じて IgxGrid の横幅を変更する

IgxGrid の横幅を、ウィンドウ幅に合わせて動的に変更するサンプルです。
ウィンドウの `resize` イベントを検知して、そのたびに IgxGrid の `width` を書き換えます。

詳しい解説は、KB 記事「[ウィンドウ幅に応じて IgxGrid の横幅を変更する](https://kb.jp.infragistics.com/?p=6670)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `resize` イベントから、ウィンドウ幅の文字列 (`gridWidth`) を作っています。
- [src/app/home/home.html](src/app/home/home.html): IgxGrid の `width` に `gridWidth` を指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
