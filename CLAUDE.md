# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

山口哲平氏（データサイエンティスト / 機械学習エンジニア）の個人ポートフォリオサイト。GitHub Pages（https://yamaguchi-milkcocholate.github.io/portfolio/）で公開される純粋な静的サイトで、ビルドツール・パッケージマネージャ・テストは存在しない。`main` ブランチへの push がそのままデプロイになる。

**このリポジトリのコミット内容はすべて一般公開される。** 機密情報の取り扱いルール（下記）を必ず守ること。

## 機密情報の取り扱い（NDA）

- `.references/` は業務委託先での作業リポジトリの参照用コピーで、**秘密保持契約（NDA）の対象**。gitignore 済みであり、絶対にコミット・公開しないこと。
- ポートフォリオ・プロフィール等の公開ファイルには、`.references/` 内の情報を書かない:
  - エンドクライアント名（リポジトリ名やコード内に登場する企業名）、プロジェクト固有の名称・仕様は**一切記載禁止**
  - 記載してよいのは抽象化した表現のみ（例:「AIスタートアップでの業務委託」「LLM/VLMを活用したシステムのPoC・開発」程度）。具体度を上げる場合は必ずユーザーに確認する
  - **業務委託先の社名自体も公開ファイル（コミット対象のすべてのファイル）には書かない**。「AIスタートアップ」と表記する（ユーザー確認済みの方針）
- 業務委託先での作業はチーム開発であり、全作業をユーザー本人が担当したわけではない。プロフィールに書く際は本人の担当範囲をユーザーに確認し、過大な表現をしないこと（確認済みの担当範囲: PoC・実験・モックアプリ開発）。

## 開発コマンド

ビルド不要。ローカル確認はファイルを直接ブラウザで開くか、簡易サーバーを立てる:

```bash
python3 -m http.server 8000  # http://localhost:8000
```

## 構成とアーキテクチャ

2026-08 に HTML5 UP のテンプレートから離脱し、素の HTML + 自作 CSS で全面的に作り直した（デザイン検討の経緯は `docs/design/redesign-2026.md`）。

- **スタイルは `assets/css/site.css` の1枚のみ**。index / work 共通で、CSS 変数（`:root`）＋ Grid で構成する。JavaScript は使っていない（スムーススクロールは `scroll-behavior` で実現）。
- ページは2枚:
  - `index.html` — Hero（実績インデックス付き）／ できること／実績カード／経歴／スキル／資格・発表／Contact
  - `work.html` — 実績のケーススタディ。アンカーは `#manufacturing-poc`、`#marketing-api`、`#fde-poc`、`#ad-targeting-ly`、`#reco-recruit`（個人開発「どこ住む」は 2026-12 にサイトから外した）
- **実績は index のカードと work のケーススタディで二重に持っている。追加・変更時は両方を更新すること。** ヘッダーのナビ（`.head-nav`）も両ページに重複しているため同様。
- 実績の並び順は年度順ではなく **業務委託 → 受託案件 → 在籍時（新しい順）**（ユーザー指定。個人開発は優先度が低く、現在は載せていない）。index のヒーローのインデックス・実績カード・work の目次・ケース順すべてこの順で揃える。
- デザインの原則: 罫線と余白で構成する Editorial Minimal。アクセント色は1つ（`--accent`）だけを、ラベル・リンク・現職マーカーに限って使う。`prefers-color-scheme: dark` に対応済みで、色は必ず CSS 変数経由で指定する。
- フォントは Google Fonts の IBM Plex Sans JP / IBM Plex Mono。年月・技術タグ・ラベルは等幅（`--mono`）、数値は `tabular-nums`。
- `images/` に実績画像（OGP画像 `marketing-api.png` を含む）。**追加する画像は幅1200px程度に縮小し、スクリーンショットは JPEG 化する**（`sips` で可）。`img` には `width` / `height` / `loading="lazy"` を付ける。
- `profile/` は副業サイト（Offers・CrowdWorks・Lancers）向けプロフィール文面（Markdown）。`profile/master.md` が唯一の情報源で、サイト別ファイルはそこからの抜粋。`profile/prev/` は旧版のアーカイブ。サイト本体からは参照されない。プロフィールの実績・経歴は `index.html` / `work.html` の内容と同期させること。
- `pdf/` は副業サイトへ提出するPDF版ポートフォリオ（Slidev製）。サイトをPDF変換するのではなく**PDF専用の別ソース**として持つ。バージョンごとにサブディレクトリで管理しており、現行版は `pdf/v1/`（旧版。全11ページ）。`cd pdf/v1 && npm run pdf` で `pdf/v1/dist/` に出力。デザインは `assets/css/site.css` を `pdf/v1/style.css` に移植したもの（ダークモードなしのライト固定）。詳細は `pdf/v1/README.md`。
- **実績・経歴の変更は `index.html` / `work.html` / 現行の `pdf/vN/slides.md` の3か所に反映すること。** 情報源は `profile/master.md`。
- 職務経歴書は `pdf/v3/職務経歴書.md` が原稿。`node pdf/v3/build_pdf.mjs` で `pdf/v3/<作成日>_職務経歴書.pdf` を作る（部品は `pdf/v1` の `marked` と `playwright-chromium`）。経歴を変えたら、原稿の「作成日」を更新して作り直す。
- `docs/claude_plans/` は Claude Code 向けの作業計画メモ。着手前に `next.md` を確認し、完了したタスクは更新すること。`docs/design/` はデザイン方針のドキュメント。

## 言語・表記

サイトのコンテンツは日本語。コミットメッセージも日本語が慣例。
