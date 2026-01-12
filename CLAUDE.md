# CLAUDE.md - Project Guide for Claude

このファイルはClaudeがプロジェクトを理解するためのガイドです。

**プロジェクトに更新があった場合は、必ずこのCLAUDE.mdも更新してください。**
**README.mdも適宜メンテナンスしてください（ツール追加時など）。**

## プロジェクト概要

GitHub Pagesで公開する個人用Webユーティリティツール集。

- **公開URL**: `https://[username].github.io/my_utils/`
- **技術スタック**: Vanilla HTML/CSS/JS（ビルド不要）
- **外部依存**:
  - diff-match-patch (CDN) - Text Diff用
  - js-yaml (CDN) - JSON Formatter用

## ディレクトリ構成

```
my_utils/
├── index.html              # ポータルページ（ツール一覧）
├── css/
│   └── style.css           # 共通スタイル（CSS変数でテーマ管理）
├── js/
│   └── common.js           # 共通JS（ヘッダー、ツール定義）
└── tools/
    ├── diff/               # テキストdiffツール
    ├── image-resize/       # 画像リサイズツール
    └── json-formatter/     # JSON整形ツール
```

## 現在のツール一覧

| ツール | パス | 説明 |
|--------|------|------|
| Text Diff | `/tools/diff/` | 2つのテキストを比較、差分をハイライト表示 |
| Image Resize | `/tools/image-resize/` | 画像のリサイズ（プリセット多数）、形式変換（PNG/JPEG/WebP/GIF/BMP）、圧縮率設定 |
| JSON Formatter | `/tools/json-formatter/` | JSON/YAML/XMLの相互変換、Markdown出力、整形・圧縮・検証 |

## 新しいツールを追加する手順

1. `tools/[tool-name]/index.html` を作成
2. `index.html` にカードを追加：
   ```html
   <a href="tools/[tool-name]/" class="card">
     <div class="card-icon">絵文字</div>
     <h2 class="card-title">Tool Name</h2>
     <p class="card-description">ツールの説明</p>
   </a>
   ```
3. `js/common.js` の `tools` 配列に追加（ヘッダーナビ用）：
   ```javascript
   {
     id: 'tool-name',
     name: 'Tool Name',
     description: 'ツールの説明',
     icon: '絵文字',
     path: '/tools/tool-name/'
   }
   ```
4. `README.md` のツール一覧に追加

## 共通スタイル

`css/style.css` に定義されたCSS変数：
- `--primary-color`: メインカラー (#4a90d9)
- `--bg-color`: 背景色
- `--card-bg`: カード背景
- `--text-color`: テキスト色

主要なCSSクラス：
- `.tool-container`: ツールのメインコンテナ
- `.form-input`, `.form-textarea`, `.form-select`: フォーム要素
- `.btn`, `.btn-primary`, `.btn-secondary`: ボタン
- `.split-pane`: 左右分割レイアウト
- `.drop-zone`: ファイルドロップエリア

## 開発時の確認方法

```bash
cd /home/yuki/ml/my_utils
python -m http.server 8000
# http://localhost:8000 で確認
```

## 注意事項

- すべてのツールはクライアントサイドのみで動作（サーバー不要）
- 画像やファイルはユーザーのブラウザ内で処理され、外部に送信されない
- 各ツールのHTMLファイルは独立しており、単体で動作可能
