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

- HTML5 UP の「Read Only」テンプレート（CCA 3.0 ライセンス）がベース。テンプレート由来のコード（`assets/css/main.css`、`assets/js/*`、`assets/sass/`）は原則触らず、カスタムスタイルは `assets/css/mystyle.css` に追加する。
- ページは2枚のみ:
  - `index.html` — About・経歴・資格・受賞歴・スキルセット
  - `work.html` — 実績詳細（`#marketing-api`、`#ad-targeting-ly`、`#reco-recruit` のアンカーで区切られたセクション）
- **サイドバーのナビゲーション（`<nav id="nav">`）は index.html と work.html で重複しており、実績の追加・変更時は両方を手動で同期する必要がある。**
- `assets/sass/` に Sass ソースがあるが、コンパイルの仕組みはリポジトリにない（テンプレート付属のまま）。スタイル変更は `mystyle.css` の直接編集で行う。
- `mystyle.css` には経歴タイムライン用のカスタムクラス（`keireki-*` プレフィックス）が定義されている。
- `images/` に実績のサムネイル画像（OGP画像 `marketing-api.png` を含む）。
- `profile/` は副業サイト（Offers・CrowdWorks・Lancers）向けプロフィール文面（Markdown）。`profile/prev/` は旧版のアーカイブ。サイト本体からは参照されない。プロフィールの実績・経歴は `index.html` / `work.html` の内容と同期させること。
- `docs/claude_plans/` は Claude Code 向けの作業計画メモ。着手前に `next.md` を確認し、完了したタスクは更新すること。

## 言語・表記

サイトのコンテンツは日本語。コミットメッセージも日本語が慣例。
