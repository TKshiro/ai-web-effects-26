# AIで作るWebエフェクト集 / AI-made Web UI Effects

## コマンド一つで使う（CLI / MCP） / Use it with one command

インストールは不要です。Node.js 18以上があれば、見本のファイルを今のディレクトリへコピーできます。

No install. With Node.js 18 or newer, copy a sample into the current directory:

```bash
npx github:TKshiro/ai-web-effects-26 list
npx github:TKshiro/ai-web-effects-26 add sticky-header
npx github:TKshiro/ai-web-effects-26 add mouse-stalker --react --dir ./src/effects
npx github:TKshiro/ai-web-effects-26 prompt loading-animation --variant custom
npx github:TKshiro/ai-web-effects-26 open parallax
```

`list` は分類、slug、日本語名、英語名を出します。`--json` で機械向けです。`add` の標準は HTML（`index.html` / `style.css` / `script.js`）です。作り方のページがある24個は `--react` と `--vue` もあります。それ以外は list に「HTMLのみ」と出ます。同じファイルがあるときは `--force` が無いと上書きしません。

`list` prints the group, slug, Japanese name, and English name. `--json` prints the registry. `add` copies HTML by default. The 24 guide effects also have `--react` and `--vue`. Everything else is marked HTML only. Existing files are left in place unless you pass `--force`.

言語は `--lang ja`（標準）と `--lang en` です。

### MCP

AIのコーディングツールから見本とプロンプトを取るには、stdioのMCPサーバーを登録します。

Register the stdio MCP server so a coding tool can fetch a sample or a prompt.

Cursor（`.cursor/mcp.json`）と VS Code（`.vscode/mcp.json`）:

```json
{
  "mcpServers": {
    "protech-fx": {
      "command": "npx",
      "args": ["-y", "github:TKshiro/ai-web-effects-26", "mcp"]
    }
  }
}
```

Claude Desktop（`claude_desktop_config.json`）も同じ `mcpServers` です。

Claude Desktop uses the same `mcpServers` block in `claude_desktop_config.json`.

ツールは `list_effects`、`get_effect`（slug と framework）、`get_prompt`（slug と variant）です。

**ライブ: [https://ai.pro-tech.jp/tools/web-effects](https://ai.pro-tech.jp/tools/web-effects)**

![豆デスクの見本](docs/preview.png)

PROTECH（AI導入支援・Web制作／西東京市）の公開見本です。架空のコーヒー定期便「豆デスク」で動きを確認できます。実在の店でも、PROTECHの商品でもありません。依存パッケージはなく、ビルドも要りません。

This is a dependency-free collection of web UI motions from PROTECH. The samples use a fictional coffee subscription, 豆デスク. Open `index.html` in a browser. There is no build step.

## 使い方 / How to use

1. `index.html` を開くと、最初の26個が分類ごとに動きます。Vol.2、Vol.3 と作り方の単体は [catalog.html](catalog.html) からフォルダへ進めます。
2. 各フォルダは `index.html`、`style.css`、`script.js` だけで動きます。
3. 「AIへの伝え方」をコピーし、自分のサイトの場所と色を書き足して渡します。全文は [prompts/](prompts/) です。
4. `prefers-reduced-motion: reduce` では遷移を止めます。

相談: [https://ai.pro-tech.jp/contact](https://ai.pro-tech.jp/contact)

## 最初の26個

| No | 日本語名 | English | フォルダ | プロンプト要約 |
| --- | --- | --- | --- | --- |
| 01 | ホバー下線 | Hover underline | [01-hover-underline](effects/01-hover-underline/) | 下線が左から伸び、離すと右へ消える |
| 02 | ドロップダウン | Dropdown | [02-dropdown](effects/02-dropdown/) | 3件のメニューを開き、aria-expanded を切り替える |
| 03 | マグネットボタン | Magnetic button | [03-magnetic-button](effects/03-magnetic-button/) | 主要ボタンがカーソルに最大8pxほど寄って戻る |
| 04 | マウス追従回転 | Mouse-follow rotation | [04-mouse-follow-rotation](effects/04-mouse-follow-rotation/) | 枠の中のマウス位置で最大20度ほど傾く |
| 05 | カスタムカーソル | Custom cursor | [05-custom-cursor](effects/05-custom-cursor/) | 枠の中だけカーソルを青い丸にする |
| 06 | ポインター反応背景 | Dot grid | [06-dot-grid](effects/06-dot-grid/) | 近い点だけ scale で大きくする |
| 07 | カーソルトレイル | Cursor trail | [07-cursor-trail](effects/07-cursor-trail/) | 軌跡の点が0.4秒で縮んで消える |
| 08 | チルトカード | Tilt card | [08-tilt-card](effects/08-tilt-card/) | ホバー中だけ傾きと4pxの浮き |
| 09 | ホバーリビール | Hover reveal | [09-hover-reveal](effects/09-hover-reveal/) | 入った側から薄い青が scaleX で広がる |
| 10 | ツールチップ | Tooltip | [10-tooltip](effects/10-tooltip/) | 用語にホバー・フォーカス・タップで短い説明 |
| 11 | カーソルスポットライト | Cursor spotlight | [11-cursor-spotlight](effects/11-cursor-spotlight/) | 2枚のプランを丸い光が追う |
| 12 | 共有要素トランジション | Shared element | [12-shared-element](effects/12-shared-element/) | 同じカードが横に広がり説明が1行出る |
| 13 | カルーセル | Carousel | [13-carousel](effects/13-carousel/) | 3枚をドラッグして隣へスナップする |
| 14 | タブ切替 | Tabs | [14-tabs](effects/14-tabs/) | 3タブでパネルを1つだけ表示する |
| 15 | アイコンモーフィング | Icon morph | [15-icon-morph](effects/15-icon-morph/) | 再生が一時停止になり、ハートが一度膨らむ |
| 16 | リップル | Ripple | [16-ripple](effects/16-ripple/) | 押した位置から白い円が広がって消える |
| 17 | 成功フィードバック | Success feedback | [17-success-feedback](effects/17-success-feedback/) | 「送信しています」から「受け付けました」へ |
| 18 | 数字ロール | Number roll | [18-number-roll](effects/18-number-roll/) | 0から1280まで0.7秒で増える |
| 19 | トースト | Toast | [19-toast](effects/19-toast/) | 右下の通知が、下の線が消えたら閉じる |
| 20 | ドロワー | Drawer | [20-drawer](effects/20-drawer/) | 右からパネルが translateX だけで入る |
| 21 | レイアウトアニメーション | Layout animation | [21-layout-animation](effects/21-layout-animation/) | 先頭の袋だけが末尾へ滑る |
| 22 | アコーディオン | Accordion | [22-accordion](effects/22-accordion/) | 「配送日」を開閉する |
| 23 | スケルトン | Skeleton | [23-skeleton](effects/23-skeleton/) | 灰色の棒が光ったあと文言に替わる |
| 24 | モーダル | Modal | [24-modal](effects/24-modal/) | ぼかしの上に確認の窓を出す |
| 25 | エラーフィードバック | Error feedback | [25-error-feedback](effects/25-error-feedback/) | 形式が違うと左右に二度振り、赤い文言を出す |
| 26 | ページトランジション | Page transition | [26-page-transition](effects/26-page-transition/) | 枠の中だけで黒い幕が降りて画面が替わる |

## Vol.2（20個）

| 名前 | フォルダ | ライブ |
| --- | --- | --- |
| 流体ハイライト | [effects/vol2/01-fluid-tabs](effects/vol2/01-fluid-tabs/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| カード追光 | [effects/vol2/02-edge-glow](effects/vol2/02-edge-glow/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 時差フェードイン | [effects/vol2/03-stagger](effects/vol2/03-stagger/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| その場展開 | [effects/vol2/04-expand](effects/vol2/04-expand/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| マグネットボタン | [effects/vol2/05-magnet](effects/vol2/05-magnet/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 一覧オーバービュー | [effects/vol2/06-overview](effects/vol2/06-overview/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 3Dカルーセル | [effects/vol2/07-carousel-3d](effects/vol2/07-carousel-3d/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| ガラスドック | [effects/vol2/08-glass-dock](effects/vol2/08-glass-dock/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| ガラスメニュー | [effects/vol2/09-glass-menu](effects/vol2/09-glass-menu/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| ドラッグ並べ替え | [effects/vol2/10-drag-sort](effects/vol2/10-drag-sort/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 料金カード選択 | [effects/vol2/11-pricing](effects/vol2/11-pricing/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| ドラッグ比較 | [effects/vol2/12-before-after](effects/vol2/12-before-after/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 手書き文字の描画 | [effects/vol2/13-path-draw](effects/vol2/13-path-draw/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 長押しチャージ | [effects/vol2/14-hold](effects/vol2/14-hold/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 円形テーマ切替 | [effects/vol2/15-theme-circle](effects/vol2/15-theme-circle/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| ステッカーめくり | [effects/vol2/16-peel](effects/vol2/16-peel/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| ピクセル分解 | [effects/vol2/17-pixel](effects/vol2/17-pixel/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| アップロード変形 | [effects/vol2/18-upload](effects/vol2/18-upload/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| 可変フォント幅 | [effects/vol2/19-variable-font](effects/vol2/19-variable-font/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |
| フリップ時計 | [effects/vol2/20-flip-clock](effects/vol2/20-flip-clock/) | [20選](https://ai.pro-tech.jp/tools/web-effects-20) |


## Vol.3（24個）

| 名前 | フォルダ | ライブ |
| --- | --- | --- |
| 追従ヘッダー | [01-sticky-header](effects/vol3/01-sticky-header/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/sticky-header) |
| ページトップボタン | [02-back-to-top](effects/vol3/02-back-to-top/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/back-to-top) |
| メガメニュー | [03-mega-menu](effects/vol3/03-mega-menu/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-03) |
| メイソンリー | [04-masonry](effects/vol3/04-masonry/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/masonry) |
| スクロールスナップ | [05-scroll-snap](effects/vol3/05-scroll-snap/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/scroll-snap) |
| パララックス | [06-parallax](effects/vol3/06-parallax/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/parallax) |
| タイピングアニメーション | [07-typing](effects/vol3/07-typing/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/typing-animation) |
| 1文字ずつ出るテキスト | [08-text-reveal](effects/vol3/08-text-reveal/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/text-animation) |
| グラデーションアニメーション | [09-gradient](effects/vol3/09-gradient/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/gradient-animation) |
| 無限ループスライダー | [10-marquee](effects/vol3/10-marquee/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/infinite-slider) |
| 画像ズーム・ライトボックス | [11-zoom](effects/vol3/11-zoom/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/image-zoom) |
| ローディング画面 | [12-loading](effects/vol3/12-loading/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/loading-animation) |
| フローティングラベル | [13-float](effects/vol3/13-float/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-13) |
| パスワード表示切替 | [14-password](effects/vol3/14-password/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-14) |
| リアルタイムバリデーション | [15-valid](effects/vol3/15-valid/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-15) |
| トグルスイッチ | [16-toggle](effects/vol3/16-toggle/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects/toggle-switch) |
| ファイルドロップ | [17-file](effects/vol3/17-file/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-17) |
| いいねボタン | [18-like](effects/vol3/18-like/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-18) |
| 紙吹雪 | [19-confetti](effects/vol3/19-confetti/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-19) |
| コピーボタン | [20-copy](effects/vol3/20-copy/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-20) |
| もっと見る | [21-more](effects/vol3/21-more/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-21) |
| ボトムシート | [22-sheet](effects/vol3/22-sheet/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-22) |
| スワイプで削除 | [23-swipe](effects/vol3/23-swipe/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-23) |
| FAB展開 | [24-fab](effects/vol3/24-fab/) | [ライブ](https://ai.pro-tech.jp/tools/web-effects-3#effect-24) |

## 作り方のページと同じ見本（12個）

| 名前 | フォルダ | ライブ |
| --- | --- | --- |
| アコーディオン | [effects/guides/accordion](effects/guides/accordion/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/accordion) |
| カルーセル | [effects/guides/carousel](effects/guides/carousel/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/carousel) |
| 数字カウントアップ | [effects/guides/count-up](effects/guides/count-up/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/count-up) |
| ダークモード切り替え | [effects/guides/dark-mode-toggle](effects/guides/dark-mode-toggle/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/dark-mode-toggle) |
| グラスモーフィズム | [effects/guides/glassmorphism](effects/guides/glassmorphism/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/glassmorphism) |
| ハンバーガーメニュー | [effects/guides/hamburger-menu](effects/guides/hamburger-menu/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/hamburger-menu) |
| ホバーエフェクト | [effects/guides/hover-effects](effects/guides/hover-effects/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/hover-effects) |
| モーダルウィンドウ | [effects/guides/modal](effects/guides/modal/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/modal) |
| マウスストーカー | [effects/guides/mouse-stalker](effects/guides/mouse-stalker/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/mouse-stalker) |
| ページ遷移 | [effects/guides/page-transition](effects/guides/page-transition/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/page-transition) |
| スクロールアニメーション | [effects/guides/scroll-animation](effects/guides/scroll-animation/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/scroll-animation) |
| タブ切り替え | [effects/guides/tabs](effects/guides/tabs/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/tabs) |


| 追従ヘッダー | [effects/guides/sticky-header](effects/guides/sticky-header/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/sticky-header) |
| ページトップ | [effects/guides/back-to-top](effects/guides/back-to-top/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/back-to-top) |
| メイソンリー | [effects/guides/masonry](effects/guides/masonry/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/masonry) |
| スクロールスナップ | [effects/guides/scroll-snap](effects/guides/scroll-snap/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/scroll-snap) |
| パララックス | [effects/guides/parallax](effects/guides/parallax/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/parallax) |
| タイピング | [effects/guides/typing-animation](effects/guides/typing-animation/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/typing-animation) |
| テキストアニメーション | [effects/guides/text-animation](effects/guides/text-animation/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/text-animation) |
| グラデーション | [effects/guides/gradient-animation](effects/guides/gradient-animation/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/gradient-animation) |
| 無限スライダー | [effects/guides/infinite-slider](effects/guides/infinite-slider/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/infinite-slider) |
| 画像ズーム | [effects/guides/image-zoom](effects/guides/image-zoom/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/image-zoom) |
| ローディング | [effects/guides/loading-animation](effects/guides/loading-animation/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/loading-animation) |
| トグルスイッチ | [effects/guides/toggle-switch](effects/guides/toggle-switch/) | [作り方](https://ai.pro-tech.jp/tools/web-effects/toggle-switch) |
## プロンプト

- [prompts/web-effects-prompts.md](prompts/web-effects-prompts.md)
- [prompts/web-effects-prompts.en.md](prompts/web-effects-prompts.en.md)
- [prompts/web-effects-20.md](prompts/web-effects-20.md)
- [prompts/detail-pages.md](prompts/detail-pages.md)
- [prompts/web-effects-3.md](prompts/web-effects-3.md)

## ライセンス / License

[MIT License](LICENSE). Copyright (c) 2026 TKshiro.
