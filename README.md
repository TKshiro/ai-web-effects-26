# AIに一言で頼めるWebページエフェクト26選

**ライブデモ: [https://ai.pro-tech.jp/tools/web-effects](https://ai.pro-tech.jp/tools/web-effects)**

![豆デスクの商品カードと26個のエフェクト見本](docs/preview.png)

Made by PROTECH（AI導入支援・Web制作／西東京市） [https://ai.pro-tech.jp](https://ai.pro-tech.jp)

エフェクトの名前が分かれば、AIにその名前と「AIへの伝え方」を渡して、ページの動きを正確に頼めます。このリポジトリは、架空のオフィス向けコーヒー定期便「豆デスク」で動く見本26個です。実在の店でも、PROTECHの商品でもありません。依存パッケージはなく、ビルドも要りません。`index.html` をブラウザで開くだけで動きます。

## 使い方

1. `index.html` をブラウザで開く。7つの分類に、26個の見本が並びます。
2. 付けたい動きの日本語名と English name を探す。
3. 「この伝え方をコピー」を押し、今のページの場所と色を書き足してAIに渡す。全文は [prompts/web-effects-prompts.md](prompts/web-effects-prompts.md)、英語版は [prompts/web-effects-prompts.en.md](prompts/web-effects-prompts.en.md) です。
4. 最小例は `effects/` 以下です。各フォルダの `index.html`、`style.css`、`script.js` だけで、その効果が単体で動きます。
5. OSの「視差効果を減らす」（`prefers-reduced-motion: reduce`）では、傾き、軌跡、数字の回転、幕の移動を止めています。状態は色だけでなく文言でも出します。

公開中の見本（サイト本体のヘッダーや相談ポップアップを含む版）は [https://ai.pro-tech.jp/tools/web-effects](https://ai.pro-tech.jp/tools/web-effects) です。

## 26個の効果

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

## GitHub Pages

このリポジトリの作成側から GitHub Pages を有効にはできません。公開する場合は、リポジトリの Settings → Pages で Branch を `main`、フォルダを `/ (root)` にしてください。有効にすると `index.html` がサイトのトップになります。

## ライセンス

[MIT License](LICENSE)。Copyright (c) 2026 TKshiro.

---

# 26 web page effects you can ask an AI for by name

**Live demo: [https://ai.pro-tech.jp/tools/web-effects](https://ai.pro-tech.jp/tools/web-effects)**

Made by PROTECH (AI adoption support and web production, Nishitokyo) [https://ai.pro-tech.jp](https://ai.pro-tech.jp)

If you know the name of a motion, you can hand that name and a precise prompt to an AI. This repository is a dependency-free collection of 26 working samples, built around a fictional office coffee subscription, 豆デスク. It is not a real shop and not a PROTECH product. Open `index.html` in a browser. There is no build step.

The preview image is at the top of this file.

## How to use

1. Open `index.html`. The 26 samples are grouped into seven sections.
2. Find the motion by its Japanese name and its English name.
3. Press the copy button on 「AIへの伝え方」 and add where it should go, plus your colors, before you pass it to an AI. The full set is [prompts/web-effects-prompts.md](prompts/web-effects-prompts.md). The English wording is [prompts/web-effects-prompts.en.md](prompts/web-effects-prompts.en.md).
4. Each folder under `effects/` is a minimal example: `index.html`, `style.css`, and `script.js` run on their own.
5. When `prefers-reduced-motion: reduce` is set, tilt, trails, the number roll, and the page curtain stop. State is never communicated by color alone.

The same samples, inside the PROTECH site, are at [https://ai.pro-tech.jp/tools/web-effects](https://ai.pro-tech.jp/tools/web-effects).

## The 26 effects

| No | English | 日本語名 | Folder | Prompt summary |
| --- | --- | --- | --- | --- |
| 01 | Hover underline | ホバー下線 | [01-hover-underline](effects/01-hover-underline/) | Underline grows from the left and clears to the right |
| 02 | Dropdown | ドロップダウン | [02-dropdown](effects/02-dropdown/) | Toggle a 3-item menu and aria-expanded |
| 03 | Magnetic button | マグネットボタン | [03-magnetic-button](effects/03-magnetic-button/) | Primary button eases toward the pointer, about 8px |
| 04 | Mouse-follow rotation | マウス追従回転 | [04-mouse-follow-rotation](effects/04-mouse-follow-rotation/) | Card tilts up to about 20° inside the frame |
| 05 | Custom cursor | カスタムカーソル | [05-custom-cursor](effects/05-custom-cursor/) | Blue dot cursor inside the frame only |
| 06 | Dot grid | ポインター反応背景 | [06-dot-grid](effects/06-dot-grid/) | Nearby dots scale up; transform only |
| 07 | Cursor trail | カーソルトレイル | [07-cursor-trail](effects/07-cursor-trail/) | Trail dots shrink away in 0.4s inside the frame |
| 08 | Tilt card | チルトカード | [08-tilt-card](effects/08-tilt-card/) | Hover tilt plus a 4px lift; still when reduced-motion |
| 09 | Hover reveal | ホバーリビール | [09-hover-reveal](effects/09-hover-reveal/) | Pale blue wipes in from the side the pointer entered |
| 10 | Tooltip | ツールチップ | [10-tooltip](effects/10-tooltip/) | Dotted term shows a short note on hover, focus, and tap |
| 11 | Cursor spotlight | カーソルスポットライト | [11-cursor-spotlight](effects/11-cursor-spotlight/) | A round spotlight follows the pointer over two plans |
| 12 | Shared element | 共有要素トランジション | [12-shared-element](effects/12-shared-element/) | The same card widens and reveals one line |
| 13 | Carousel | カルーセル | [13-carousel](effects/13-carousel/) | Drag three slides and snap to the neighbor |
| 14 | Tabs | タブ切替 | [14-tabs](effects/14-tabs/) | Three tabs, one panel, aria-selected |
| 15 | Icon morph | アイコンモーフィング | [15-icon-morph](effects/15-icon-morph/) | Play becomes pause; the heart pops once |
| 16 | Ripple | リップル | [16-ripple](effects/16-ripple/) | A white circle expands from the press point |
| 17 | Success feedback | 成功フィードバック | [17-success-feedback](effects/17-success-feedback/) | Label changes from sending to received |
| 18 | Number roll | 数字ロール | [18-number-roll](effects/18-number-roll/) | Count from 0 to 1280 in 0.7 seconds |
| 19 | Toast | トースト | [19-toast](effects/19-toast/) | Corner toast closes as its bar runs out |
| 20 | Drawer | ドロワー | [20-drawer](effects/20-drawer/) | Cart panel enters with translateX only |
| 21 | Layout animation | レイアウトアニメーション | [21-layout-animation](effects/21-layout-animation/) | Only the moved bag slides to the end |
| 22 | Accordion | アコーディオン | [22-accordion](effects/22-accordion/) | Open and close the delivery-date disclosure |
| 23 | Skeleton | スケルトン | [23-skeleton](effects/23-skeleton/) | Skeleton bars shimmer, then the product name |
| 24 | Modal | モーダル | [24-modal](effects/24-modal/) | Blurred scrim and a confirm window |
| 25 | Error feedback | エラーフィードバック | [25-error-feedback](effects/25-error-feedback/) | Invalid email shakes twice with red text |
| 26 | Page transition | ページトランジション | [26-page-transition](effects/26-page-transition/) | A black curtain swaps two screens inside the frame |

## GitHub Pages

GitHub Pages cannot be turned on from the environment that published this repository. To host it, open Settings → Pages, choose branch `main` and folder `/ (root)`. `index.html` then becomes the site root.

## License

[MIT License](LICENSE). Copyright (c) 2026 TKshiro.
