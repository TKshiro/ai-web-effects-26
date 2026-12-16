# スクロールスナップ

Scroll snap

- ライブ: https://ai.pro-tech.jp/tools/web-effects/scroll-snap
- English: Scroll snap

## AIへの伝え方 / Prompt

縦はscroll-snap-type: y mandatory、各面は100%の高さ。横のカードは幅70%でx mandatoryにしてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
