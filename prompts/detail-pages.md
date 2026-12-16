# 作り方ページの指示文

## マウスストーカー

円を枠の中だけ、残差の18%で追従させてください。pointer-eventsはnone。細かいポインターが無い画面では常時追従をやめ、prefers-reduced-motionでは補間を飛ばしてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/mouse-stalker

## スクロールアニメーション

見えたらopacityとtransformだけを遷移させてください。文章は最初からHTMLに置き、一度出したら止めてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/scroll-animation

## ハンバーガーメニュー

ボタンでaria-expandedを切り替え、パネルはtranslateXだけ動かしてください。Escapeで閉じてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/hamburger-menu

## アコーディオン

detailsの中身をgridの0frから1frで開いてください。答えは最初からHTMLに書いてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/accordion

## モーダルウィンドウ

dialog.showModalで確認を開き、Escapeと閉じるボタン、背景クリックで閉じてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/modal

## カルーセル

scroll-snapで3枚を送り、自動再生はしないでください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/carousel

## タブ切り替え

タブを押すとパネルが一つだけ見え、下線がそのタブの幅に合うようにしてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/tabs

## ホバーエフェクト

リンクの下線をbackground-sizeだけで伸ばし、フォーカスでも同じ線を出してください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/hover-effects

## ダークモード切り替え

この枠の明暗をボタンで入れ替え、aria-pressedを更新してください。写真は反転しないでください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/dark-mode-toggle

## グラスモーフィズム

backdrop-filterで背後だけをぼかし、文字はぼかさないでください。未対応では白にしてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/glassmorphism

## ページ遷移

二つの文言をフェードで入れ替えてください。動きを減らす設定では即時に替えてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/page-transition

## 数字カウントアップ

HTMLには最終値を書き、見えたときだけ0から増やしてください。桁区切りと、動きを減らす設定では最終値のままにしてください。

ライブ: https://ai.pro-tech.jp/tools/web-effects/count-up
