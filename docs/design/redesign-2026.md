# ポートフォリオ リニューアル デザイン検討（2026.08）

> **注意**: このファイルもコミットすれば公開される。エンドクライアント名・業務委託先の社名・プロジェクト固有情報は書かないこと（CLAUDE.md「機密情報の取り扱い」参照）。
> 情報の出典は `profile/master.md`（Single Source of Truth）。

## 1. 目的とターゲット

### 目的

`profile/master.md` の内容を正として、ポートフォリオサイトを作り直す。

### 想定読者（優先順）

1. **副業・受託案件の発注者**（Offers / CrowdWorks / Lancers 経由で流入）
   — 「何を任せられるか」「どこまで一人で完遂できるか」「稼働条件は合うか」を数十秒で判断したい
2. **採用担当・スカウト**
   — 経歴・技術スタック・アウトプットの一貫性を見たい
3. **同業エンジニア**（note / GitHub から流入）
   — 技術的な深さ・取り組みの中身を見たい

### 読者に持ち帰ってほしい一文

> **「要件定義からデプロイまで、生成AI×機械学習のシステムを一人で作り切れる人」**

`master.md` のキャッチフレーズと自己PRの核をそのままサイトの主張にする。

## 2. 現状の課題

| # | 課題 | 詳細 |
|---|---|---|
| 1 | テンプレート素のまま | HTML5 UP「Read Only」の初期状態に近く、`Hello !!` `こんにちは。` など中身のない導入。`© Untitled.` が残っている |
| 2 | 主張がない | ファーストビューに肩書きしかなく、「何ができる人か」「今なにを受けられるか」が読み取れない |
| 3 | CTA不在 | 稼働条件（20〜30h/週・単価・対応可能）も問い合わせ導線もない。副業サイトからの流入を受け止められていない |
| 4 | 実績が navigation に埋もれている | 実績4件がサイドバーのリンクとしてのみ存在し、一覧として俯瞰できない。サイドバーが index/work で二重管理 |
| 5 | 情報が master.md と乖離 | 「どこ住む」未掲載、note リンクなし、スキルが単語の羅列でグルーピングされていない |
| 6 | 実装負債 | jQuery 4本 + Sass ソース（ビルド手段なし）。`user-scalable=no` でズーム禁止（a11y 違反）。ダークモード非対応 |

## 3. Mobbin リサーチ

### 3-1. ヒーロー／自己紹介

| 参照 | 学び |
|---|---|
| [GitHub – The ReadME Project](https://mobbin.com/sites/sections/10928b8e-852d-4424-b248-8028e8ff92d5) | 巨大なタイポで一言の主張 → その下に「名前 / ハンドル」＋本文、右カラムに所在地・リンクを小さく置く**非対称2カラム**。人物ページの型として完成度が高い |
| [Locomotive – All Work](https://mobbin.com/sites/sections/77eac98e-ea26-429d-b27e-3d922800c5ff) | セリフ体の大見出し＋罫線区切り。**画像素材がなくても文字だけで成立する**構成。NDA で画像を出せない当サイトと相性が良い |
| [Miro Experts – Expert detail](https://mobbin.com/sites/sections/2f52c788-4083-48dd-adcc-84562883bfd9) | 名前直下に **`Get in touch` を1つだけ**置き、対応地域・言語を添える。「依頼できる人」ページの最小構成 |
| [Framer – For freelancers](https://mobbin.com/sites/sections/dfdebaf9-051b-4bf3-bf6e-999dc21ef1d2) | `Hey! I'm 〇〇` + 肩書き + 短い経歴。ダーク背景 × 1点のアクセントカラー |

**採用**: 大きな一文の主張 → 名前・肩書き → 3行の要約 → 右（PC）/下（SP）に「ステータス・稼働・単価・連絡先」のファクトブロック。CTA は1つに絞る。

### 3-2. 実績一覧

| 参照 | 学び |
|---|---|
| [Pentagram – Work grid](https://mobbin.com/sites/sections/933958ee-3d23-4692-bcb7-650e850a84ee) | サムネ＋タイトル＋**1行の説明**が必ずセットのグリッド。説明文があるだけで一覧の情報量が跳ね上がる |
| [MOUTHWASH Studio – All Work](https://mobbin.com/sites/sections/5ed7b943-1b00-4ccf-bfe3-50897107642b) | 見出しの横に **Service / Industry のフィルタ語彙**を並べ、「守備範囲」を一覧の前に提示 |
| [Analogue Agency – Work index](https://mobbin.com/sites/sections/8e1d64b0-7c88-4989-b510-515186fc2b75) | 小さいサムネの横並びインデックス。**画像が弱くても成立**する密度 |
| [Webflow – Customer stories](https://mobbin.com/sites/sections/3502f1dd-e1b0-4ae9-bd67-7ec2228ffca7) | カードに**成果の数値を1つだけ**大きく載せる。「読む前に効果がわかる」 |

**採用**: 実績はカード grid（2列）。各カードに「年 / 立場（受託・業務委託・個人開発・在籍時）/ タイトル / 1行説明 / 技術タグ」。数値を出せる案件だけ数値を強調（NDA 案件は出さない）。

### 3-3. ケーススタディ（詳細）

| 参照 | 学び |
|---|---|
| [Tailscale – Customer story](https://mobbin.com/sites/sections/84f94fa1-216c-40e9-aa21-d4b6e8039f5b) | 本文左・**メタ情報（役割・期間・技術）を右サイドに固定**。読み物とスペックを分離する型。work ページにそのまま使える |
| [Jasper – Customer story](https://mobbin.com/sites/sections/69d12cd5-407c-4fa3-a4d8-a765cadeb9b0) | 冒頭に大きな数値を3つ並べ、以降に本文。**結論先出し** |
| [Sequence – Case highlight](https://mobbin.com/sites/sections/85067bae-e00c-44b7-975a-0300e6660a73) | 左に「何を」右に「成果」の2分割カード。省スペースで因果が読める |
| [Mixpanel – Proven impact](https://mobbin.com/sites/sections/e6f6cfe2-cf9e-4cb4-9f91-b71b6cea4651) | 成果を**文章の中で太字**にする控えめな見せ方。数値が1つしかない時に有効 |

**採用**: 各ケースを「課題 → アプローチ → 担当範囲 → 成果 / 学び」の4ブロックで統一。右サイドに「期間・立場・役割・技術スタック」。NDA 案件は「成果」を定性表現に留め、`master.md` の定型文を超えない。

### 3-4. 経歴タイムライン

| 参照 | 学び |
|---|---|
| [Büro – 18 years](https://mobbin.com/sites/sections/bcad6cf8-5eb5-4590-bb1f-b8f4d4ecfb88) | 章タイトル＋期間の**右寄せ罫線リスト**。装飾ゼロで年表が読める |
| [Webflow – Open roles](https://mobbin.com/sites/sections/cd3b84b1-6a90-4caf-a6a7-82c1a1522786) | 「グループ見出し / 項目 / 補足」の**3カラム罫線テーブル**。経歴の期間・所属・役割にそのまま対応 |
| [Dovetail – Hiring process](https://mobbin.com/sites/sections/0c8a622e-7ba8-4695-8e33-c1a6138dda78) | 左に説明・右に細い縦線のステップ。**現在地だけ濃く**して他は落とす |
| [Wise](https://mobbin.com/sites/sections/56d6864d-7fa5-4649-85cd-a2730ff775ce) / [PayPal](https://mobbin.com/sites/sections/2644f16d-1d3f-4cc5-ae0c-4521e8a03f2b) | 左右交互の中央線タイムライン。**個人経歴には過剰**で、モバイルで崩れやすい → 不採用 |

**採用**: 中央線タイムラインをやめ、**罫線区切りの左右2カラムリスト**（左＝期間、右＝所属・役割・要約）。現職2件（LINEヤフー / AIスタートアップ）だけ濃度を上げる。

### 3-5. スキル

| 参照 | 学び |
|---|---|
| [Raw Materials – Our Capabilities](https://mobbin.com/sites/sections/67c9761c-a201-45f1-910a-ca8faa50cb33) | **3カラムのカテゴリ別リスト**。カテゴリ名＋番号で構造が明快 |
| [Analogue Agency – Capabilities](https://mobbin.com/sites/sections/7063e124-d7b5-4fe4-9797-b318a5be20d1) | 左に縦罫線を引くだけのミニマルなグループ表現 |
| [Stripe – Technical reviewers](https://mobbin.com/sites/sections/dfba116a-a607-4850-87fd-9595c287a23e) | 「名前 / 所属 / 小タグ」の反復。**タグは補足であって主役にしない** |
| [Fiverr](https://mobbin.com/sites/sections/60532ebb-2d77-42c7-960d-50b6ba257b81) | スキル名を流すマーキー。**中身が伝わらない**ため不採用 |

**採用**: `master.md`「5. スキル」の7カテゴリをそのままカラム見出しにし、各カテゴリに技術名と**1行の実務説明**を添える（現状の単語羅列を廃止）。

## 4. デザイン方向性（3案）

| | A. Editorial Minimal | B. Technical Product | C. Single-page Card |
|---|---|---|---|
| 参照 | Locomotive / Büro / MOUTHWASH | Tailscale / Sequence / Webflow | GitHub ReadME / Craft |
| 印象 | 落ち着き・信頼・個性 | 実直・技術的・読みやすい | 軽量・親しみ |
| 配色 | 生成り × 黒 × 差し色1 | ダーク基調 × アクセント | 白 × グレー |
| タイポ | 特大見出し・罫線主導 | 標準サイズ・カード主導 | 本文中心 |
| 画像依存 | **低**（文字で成立） | 中（図・数値） | 低 |
| 実装量 | 中 | 中〜大 | 小 |
| 相性 | NDA で画像が出せない状況に最適。差別化しやすい | 案件発注者に刺さる。ただし SaaS LP に見えやすい | 情報量が増えると破綻 |

### 推奨: **A を基調に、実績詳細だけ B の構造を借りるハイブリッド**

理由:

- 見せられるスクリーンショットが乏しい（NDA・業務システム）ため、**画像で殴る設計は破綻する**。文字組みで持たせる A が現実的
- 一方で発注者が知りたいのは「課題 → 何をした → どうなった」の構造。ここは B の型（本文＋右サイドのスペック、結論先出し）が最適
- 情報量は `master.md` ベースで多い（経歴7件・実績3件・スキル7カテゴリ）ため C は不採用

## 5. サイト構成（IA）

現行の2ページ構成は維持する（`work.html` の既存アンカーは外部から参照されている可能性があるため、URL は極力保つ）。

```
index.html                       work.html
├─ Hero（主張 + ファクト + CTA）   ├─ 一覧インデックス（ページ内リンク）
├─ 提供できること（4-6項目）        ├─ #manufacturing-poc   業務委託・製造業向けAI
├─ 実績（カード grid → work.html）  ├─ #doccosuum           個人開発「どこ住む」★新規
├─ 経歴（罫線タイムライン）          ├─ #marketing-api       受託・自動マーケ分析API
├─ スキル（カテゴリ別3カラム）       ├─ #ad-targeting-ly     在籍時・広告ターゲティング
├─ 資格・論文                      └─ #reco-recruit        在籍時・レコメンド
└─ Contact（稼働条件 + メール）
```

- サイドバーの実績リンク二重管理をやめ、**共通ヘッダーは `About / Work / Career / Skills / Contact` の5項目**に固定。実績への導線は index の実績セクションに集約する
- 「どこ住む」は唯一**公開URLとスクリーンショットを出せる実績**なので、実績一覧の先頭級に据える（`docs/claude_plans/next.md` タスク4に対応）
- note リンクをフッターに追加（同タスク5に対応）

### Hero ワイヤー（PC）※稼働条件・単価は非掲載の決定を反映

```
┌──────────────────────────────────────────────────────────┐
│  山口 哲平 / Teppei Yamaguchi        About Work Career … │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  生成AI × 機械学習のシステムを、              ┌────────┐ │
│  要件定義からデプロイまで                     │        │ │
│  一人で作り切る。                             │ 顔写真 │ │
│                                               │        │ │
│  データサイエンティスト / 機械学習エンジニア   └────────┘ │
│  レコメンド・広告ターゲティング・LLM活用の開発を、        │
│  事業会社と受託・個人開発の両方で。                       │
│                                                          │
│  [ お問い合わせ → ]   GitHub / note / Kaggle             │
│  ─────────────────────────────────────────────────────── │
│  Recruit → LINEヤフー ／ 受託・個人開発 ／ 応用情報・Kaggle Expert │
└──────────────────────────────────────────────────────────┘
```

- 稼働条件ブロックは置かず、CTA は「お問い合わせ（メール）」1つに絞る
- 顔写真（`images/icon.jpeg`）は主張を邪魔しないサイズで右上に配置。SP では主張の下にスタック
- セクション見出しは日英併記（例: `実績 / Selected Work`、`経歴 / Career`）

## 6. デザイントークン（案）

```css
/* Color — Editorial Minimal */
--bg:        #FBFAF7;  /* 生成り。真っ白を避けて紙の質感 */
--surface:   #FFFFFF;
--text:      #14161A;
--text-mute: #5C6169;
--line:      #E3E0D8;
--accent:    #1F4FD8;  /* 差し色は1つ。リンク・CTA・現職マーカーのみ */

/* Dark（prefers-color-scheme 対応） */
--bg:#111214; --surface:#191B1E; --text:#F2F1ED; --text-mute:#9AA0A6;
--line:#2B2E33; --accent:#7C9BFF;

/* Type — Google Fonts。Inter / Roboto / Arial は使わない（没個性のため） */
--font-mincho: "Zen Old Mincho", serif;             /* 見出し（案1a・1b） */
--font-sans:   "Zen Kaku Gothic New", system-ui, sans-serif;   /* 本文 */
--font-sans-t: "IBM Plex Sans JP", system-ui, sans-serif;      /* 見出し・本文（案1c） */
--font-serif:  "Newsreader", serif;                 /* 英字ディスプレイ（案1b） */
--font-mono:   "IBM Plex Mono", ui-monospace, monospace;  /* 年号・数値・ラベル */
/* 見出し: clamp(2rem, 6vw, 4.5rem) / line-height 1.15 / letter-spacing -0.02em */
/* 本文:   1rem–1.0625rem / line-height 1.9（日本語のため広め） */

/* Layout */
--maxw: 1120px;  --gutter: clamp(20px, 5vw, 64px);
--section-gap: clamp(64px, 10vw, 128px);
```

- 年月・数値は `font-variant-numeric: tabular-nums` で桁を揃える
- 罫線 `1px solid var(--line)` がレイアウトの主役。影・角丸は最小限（カードは `border` のみ、`border-radius: 4px`）
- モーションは `IntersectionObserver` による fade+8px up のみ。`prefers-reduced-motion` で無効化

## 7. 実装方針 — Claude Design を使った進め方

ユーザー判断により、**デザインの作り込みは Claude Design（claude.ai/design）上で行い、確定後にリポジトリへ移植する**方式を採る。

### なぜ「Design で作る → リポジトリへ移植」なのか

- 本サイトは**ビルドなしの静的 HTML/CSS**。Claude Design の成果物も HTML/CSS のため、**移植コストがほぼゼロ**（React 等を挟むと GitHub Pages 側で破綻する）
- デザインの試行錯誤はコミット履歴を汚さずに Design 側で回せる。git には**確定した成果だけ**が入る
- Design 上でユーザーがプレビューを見て**その場でコメント**でき、Claude 側がコメントを取り込んで直せる（レビュー往復が速い）
- 逆に、Design 側を「正」として運用し続けると git と二重管理になるため、**確定したら必ずリポジトリを唯一の正とする**（Design プロジェクトはデザイン検討のアーカイブ扱い）

### ワークフロー

| Phase | 内容 | 場所 |
|---|---|---|
| 0 | **Claude Design への接続を許可**（`/design consent`。未許可のためツールが使えない状態） | ユーザー操作 |
| 1 | デザインシステム確認 → プロジェクト「Portfolio 2026」作成。`hifi-design` スキルの design-context-first プロセスに沿ってデザイン文脈を固める | Design |
| 2 | **ヒーロー1枚だけ**を先に高解像度で作り、方向性A（Editorial Minimal）の解釈をユーザーと合意する | Design |
| 3 | 合意後、`index.html` 全セクション → `work.html` の順にモックを作成。プレビューをスクリーンショットで自己検証 | Design |
| 4 | ユーザーが Design 上でコメント → Claude が取り込んで修正（数往復） | Design |
| 5 | 確定した HTML/CSS を **リポジトリへ移植**。`assets/css/site.css`（新規）に集約し、旧テンプレ資産を削除 | リポジトリ |
| 6 | `python3 -m http.server 8000` でローカル確認 → 機密チェック → コミット | リポジトリ |

**Phase 2 で一度止めて合意を取る**のが要点。全ページ作ってから方向性がズレていた、という手戻りを防ぐ。

### 移植時の技術方針（Phase 5）

- `assets/css/main.css` / `assets/js/*.js`（jQuery 4本）/ `assets/sass/` を廃止し、素の HTML + 自作 CSS（CSS 変数・Grid）+ 小さな vanilla JS へ
  - ビルドツールは引き続き導入しない（`main` への push がそのままデプロイ）
  - CCA 3.0 のクレジット表記は、テンプレート由来コードを削除した時点で整理する
  - **CLAUDE.md の「テンプレ由来コードは触らない / mystyle.css に追記」ルールを書き換える**
- Claude Design が出力しがちな外部依存（CDN の JS/CSS、外部フォント）は移植時に**自前ホスト or 削除**する。GitHub Pages で確実に動く形にする
- フォントは Google Fonts を `preconnect` + `display=swap`。日本語は Noto Sans JP の必要ウェイト（400/700）のみ
- `user-scalable=no` を削除。見出し階層を `h1→h2→h3` で正しく積む。コントラスト比 4.5:1 以上
- OGP: タイトル・説明文を `master.md` のキャッチフレーズに合わせて更新。OG 画像は差し替えを検討（現状は実績画像 `marketing-api.png` を流用）

## 8. NDA・表記チェック（実装時の必須確認）

- 業務委託先の社名は書かない → 「AIスタートアップ」表記に統一
- 業務委託の記述は `master.md`「4. 実績」の定型文の粒度を超えない。担当範囲は「PoC・実験・モックアプリ開発」
- 在籍企業の案件（リクルート / LINEヤフー）は、既存 `work.html` の記述粒度を超えない
- **単価・稼働条件はサイトに掲載しない**（決定事項。副業サイト側にのみ記載）
- Claude Design プロジェクトに載せる文言も、公開ファイルと同じ基準で扱う（社名・プロジェクト固有情報は書かない）

## 9. 決定事項（2026-08-14 ユーザー確認済み）

| # | 項目 | 決定 |
|---|---|---|
| 1 | デザイン方向性 | **A: Editorial Minimal**（実績詳細のみ B のケーススタディ構造を借りる） |
| 2 | 稼働条件・単価 | **すべて非掲載**。CTA はお問い合わせのみ |
| 3 | 実装の進め方 | **Claude Design 上で作り、確定後にリポジトリへ移植**（セクション7） |
| 4 | 見出し | **日英併記**（`実績 / Selected Work` 形式） |
| 5 | 顔写真 | **継続使用**（`images/icon.jpeg`） |
| 6 | 「どこ住む」画像 | **用意する**（スクリーンショット撮影が必要。実績一覧の先頭級に配置） |
| 7 | note リンク | **フッターに追加**（GitHub・メールと並べる） |

## 9-2. Phase 2 の成果（2026-08-14）

Claude Design プロジェクト「Portfolio 2026 — 山口哲平」に、方向性A の3解釈をヒーローとして作成した（`Hero.dc.html`）。

| ID | 解釈 | 特徴 |
|---|---|---|
| 1a | 和文明朝 × 罫線 | `Zen Old Mincho` の大見出し。最も「読み物」寄りで落ち着く。下部にファクトライン4項目 |
| 1b | 英字セリフ × 雑誌の扉 | `Newsreader` で名前を極大表示。日英併記が主役。個性は最も強い |
| 1c | テクニカル・グリッド | `IBM Plex Sans JP` + 12カラムの薄い縦罫。右カラムに実績インデックスを先出し。案件発注者への情報伝達が最速 |

### ここで発覚した問題: 顔写真として使っている画像

`images/icon.jpeg` は**顔写真ではなく、アニメキャラクターのスクリーンショット**だった。

- 第三者の著作物であり、公開サイトへの掲載は著作権上のリスクがある
- 「要件定義からデプロイまで作り切る人」という主張と視覚的に一致せず、発注者向けの信頼性を損なう

そのため3案とも人物画像は**プレースホルダー**にしてある。方針（実写に差し替え／画像なし／別のマーク）が決まり次第、確定する。

## 9-3. Phase 3 の成果（2026-08-14）

ユーザー選択（**1c テクニカル・グリッド** / **人物画像なし**）に基づき、全ページのモックを作成した。

| ファイル | 対応 | 内容 |
|---|---|---|
| `Index.dc.html` | index.html | Header / Hero＋実績インデックス / できること / 実績カード5件 / 経歴 / スキル7分類 / 資格・発表 / Contact / Footer |
| `Work.dc.html` | work.html | ページ見出し＋目次 / ケーススタディ5件（本文＋右サイドに Period・Position・Role・Stack を sticky 配置） |
| `Hero.dc.html` | — | 検討用のヒーロー3案（アーカイブ） |

決定した設計:

- 実績は index に**カード5件**、work に**ケーススタディ5件**。両ページのアンカー（`#marketing-api` 等）は既存を維持し、`#doccosuum` を新規追加
- ケーススタディは「背景・課題 → アプローチ → 成果」で統一。NDA案件のみ「担当していること」＋注記に置換し、成果の記述を持たせない
- サイドバーの実績リンク二重管理を廃止し、共通ヘッダーは `About / Work / Career / Skills / Contact` に固定
- スキルは `master.md` の7分類をそのまま採用（07 画像処理はワイドカード）
- ダークモード用のトークンを `prefers-color-scheme` で定義済み（移植時にそのまま使える）
- 画像は現状すべてプレースホルダー。移植時に既存の `marketing-api.png` / `ad-targeting.png` / `reco-recruit.png` を充て、「どこ住む」のみ新規撮影が必要

## 10. 次のステップ

- [x] Claude Design への接続許可
- [x] Phase 1-2: Design プロジェクト作成 → ヒーロー3案作成 → 1c を選択
- [x] Phase 3: index / work の全セクションを作成
- [x] Phase 4: ユーザーレビュー（文言の推敲、実績の並びを優先度順へ変更）→ 反映
- [x] ユーザー: 「どこ住む」のスクリーンショットを用意
- [x] Phase 5: リポジトリへ移植、旧テンプレート資産の削除、CLAUDE.md 更新
- [x] Phase 6: ローカル確認（PC / モバイル。コンソールエラーなし）
- [ ] 機密チェック → コミット
- [ ] `master.md` の実績順の変更を副業サイト用ファイル（`offers.md` / `cloud_works.md` / `lancers.md`）へ反映するか判断（`docs/claude_plans/next.md` タスク8）

## 11. Phase 5 の実施内容（2026-08-14）

| 項目 | 内容 |
|---|---|
| 追加 | `assets/css/site.css` — index / work 共通の単一スタイルシート（CSS変数・Grid・ダークモード・レスポンシブ） |
| 置換 | `index.html`（8セクション）、`work.html`（ケーススタディ5件） |
| 削除 | `assets/css/main.css`、`assets/css/fontawesome-all.min.css`、`assets/css/mystyle.css`、`assets/js/`（jQuery 4本を含む）、`assets/webfonts/`、`assets/sass/` |
| 画像 | `images/doccosuum.jpg` を追加（幅1200px・JPEG で 299KB。受領した PNG は 1.4MB あったため変換）。既存3枚をケーススタディに設定 |
| 実装 | **JavaScript ゼロ**。スムーススクロールは `scroll-behavior`、装飾モーションなし。`user-scalable=no` を撤廃し、`lang="ja"`・skip link・`aria-current`・`loading="lazy"` を追加 |

実績の並びは全箇所で **業務委託 → 受託案件 → 在籍時 → 個人開発**（`profile/master.md`「4. 実績」も同順に修正済み）。

未使用になった画像: `images/icon.jpeg`（著作権上の懸念があるアニメ画像）、`banner.jpg`、`avatar.jpg`、`pic01–03.jpg`（テンプレート付属）。削除はユーザー判断。
