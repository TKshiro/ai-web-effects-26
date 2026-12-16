# スクロールアニメーション

見えた項目がふわっと出ます。

- ライブ: https://ai.pro-tech.jp/tools/web-effects/scroll-animation
- English: Scroll animation

## AIへの伝え方 / Prompt

見えたらopacityとtransformだけを遷移させてください。文章は最初からHTMLに置き、一度出したら止めてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
