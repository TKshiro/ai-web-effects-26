# グラデーションアニメーション

Gradient flow

- ライブ: https://ai.pro-tech.jp/tools/web-effects/gradient-animation
- English: Gradient flow

## AIへの伝え方 / Prompt

背景をlinear-gradientで300%の幅にし、background-positionだけを4秒で流してください。文字色は暗い面でも読める色にしてください。動きを減らす設定では止めてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
