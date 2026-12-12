# 無駄発明ガチャ

昔ながらのカプセルトイを3Dで再現したガチャです。湯コインを入れるとハンドルが回ってカプセルが出て、開けると役に立たない発明が1つ、専用のアイテムと説明カードつきで出てきます。全100種、無駄度は3段階。出たアイテムは図鑑の棚に並びます。

2026年12月12日の箱崎湯屋文化まつり「AI魔法の湯」のために作りました。

## Vercel に置く

静的サイトです。ビルドは不要で、ルートの `index.html` がそのまま配信されます。

1. Vercel でこのリポジトリをインポートする
2. Framework Preset は「Other」のまま、Build Command と Output Directory は空のままにする
3. デプロイする

`src/` や `build.js` などは `.vercelignore` で配信対象から外しています。

## 配布用QR

ヘッダーの「QR」から表示できます。横長の画面では左下にも常時出ます。

- Vercel などで単独で開いたとき：そのページ自身のURLを指します
- claude.ai のアーティファクトとして開いたとき：ビルド時に埋め込んだ共有リンクを指します
- QR画面の「配布する人向け：リンクを変える」で、端末ごとに別のリンクへ差し替えられます

## 手を入れるとき

編集するのは `src/index.src.html` です。`index.html` は生成物なので直接は触りません。

```sh
npm install
npm run gen
```

`npm run gen` は次の2つを埋め込んで `index.html` を作り直します。

- 見出し用フォントに要求する文字の一覧（画面に出る文字だけを Google Fonts から取ります）
- アーティファクト用の共有リンクとそのQR（`SHARE_URL=https://... npm run gen` で変更できます）

発明を足すときは、`INV` に `[無駄度, 名前, 説明]` を追記し、同じ順番で `MODELS` にアイテムの組み立てを足します。番号は並び順で決まり、図鑑の記録も番号で持っているので、途中に挟まず末尾に足してください。

## 中身

- 1ファイル構成（HTML・CSS・JavaScript をすべて `index.html` に収めています）
- [three.js](https://threejs.org/) r160 と [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 を jsDelivr から、見出しの Dela Gothic One を Google Fonts から読み込みます。最初に開くときだけ通信が必要です
- 筐体、アイテム、看板の絵柄はすべてコードで作っています。画像ファイルと音声ファイルはありません。効果音は Web Audio で合成しています
- 図鑑の記録は端末の localStorage に入ります。端末やブラウザを変えると引き継がれません
