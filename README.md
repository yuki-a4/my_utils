# My Utils

個人用のWebユーティリティツール集です。GitHub Pagesで公開しています。

## ツール一覧

| ツール | 説明 |
|--------|------|
| [Text Diff](tools/diff/) | 2つのテキストを比較して差分を表示 |
| [Image Resize](tools/image-resize/) | 画像のサイズを変更してダウンロード |
| [JSON Formatter](tools/json-formatter/) | JSONを整形・圧縮・検証 |

## ローカルでの確認方法

```bash
# リポジトリに移動
cd my_utils

# ローカルサーバーを起動
python -m http.server 8000

# ブラウザで開く
# http://localhost:8000
```

## 技術スタック

- HTML / CSS / JavaScript（Vanilla）
- ビルド不要、外部依存最小限

## GitHub Pagesへのデプロイ

1. GitHubにリポジトリをプッシュ
2. Settings > Pages > Source: `main` branch, `/ (root)`
3. `https://[username].github.io/my_utils/` でアクセス可能
