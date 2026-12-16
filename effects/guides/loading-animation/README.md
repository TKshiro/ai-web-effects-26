# ローディング画面

Loading

- ライブ: https://ai.pro-tech.jp/tools/web-effects/loading-animation
- English: Loading

## AIへの伝え方 / Prompt

読み込み中はカップの液面だけを高さで増やし、終わったらローダーを隠して本文を出してください。本文は最初からHTMLに置き、待ちのあいだはhiddenにしてください。動きを減らす設定では待ちなしで本文を出してください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
