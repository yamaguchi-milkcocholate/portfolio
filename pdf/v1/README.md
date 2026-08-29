# PDF版ポートフォリオ

副業マッチングサイト（Offers・ランサーズ・クラウドワークスなど）にPDFで提出するためのポートフォリオ。
サイト本体（`index.html` / `work.html`）をPDFに変換するのではなく、**PDF専用に組んだ別ソース**として管理する。
Chrome の印刷変換ではスクリーン用レイアウトの改ページが崩れるため、この方式を採っている。

- ツール: [Slidev](https://sli.dev/)（Markdown → 16:9スライド → PDF）
- 出力: `dist/yamaguchi-teppei-portfolio.pdf`（全11ページ / 約1.1MB / テキスト選択・検索可）

## 生成

```bash
npm install          # 初回のみ
npx playwright install chromium   # 初回のみ（export に必要）
npm run pdf          # 画像の軽量化 → PDF出力
```

`npm run dev` でブラウザプレビュー（http://localhost:3030）。

## 構成

| ファイル | 役割 |
|---|---|
| `slides.md` | 内容。全11ページの本体 |
| `style.css` | デザイン。`../../assets/css/site.css` の Editorial Minimal を移植（**ライト固定**） |
| `global-top.vue` | 全ページ共通のフッター・ノンブル（表紙を除く） |
| `scripts/prepare-images.sh` | `../../images/` の実績画像を幅1200pxのJPEGに変換して `public/images/` へ |

`public/images/` と `dist/` は生成物のため gitignore 済み。

## 運用ルール

- **実績・経歴を変更したら `slides.md` も更新すること。** 内容は `../../index.html` / `../../work.html` / `../../profile/master.md` と同じ情報を持つため、片方だけ直すとズレる。情報源は `profile/master.md`。
- NDA関連の表記はリポジトリルートの `CLAUDE.md`「機密情報の取り扱い」に従う。業務委託先の社名は書かず「AIスタートアップ」と表記する。
- デザインを変えるときは `../../assets/css/site.css` と揃える。サイトとPDFで見た目が食い違うと提出物として不自然になる。
- ページ下端は共通フッターの領域として `.slidev-layout` の `padding-bottom` で確保している。スライドに要素を足したらフッターと重なっていないか出力を確認すること。

## 既知の注意点

- `slidev export` は `playwright-chromium` に依存する。環境によっては全ページ真っ白なPDFが出る不具合報告があるため、出力後は必ず中身を目視確認する。
- 元画像（`../../images/*.png`）は最大2.2MBある。そのまま埋め込むとPDFが10MB近くになり提出サイトの上限に触れるため、`prepare-images.sh` を通してから使う。
