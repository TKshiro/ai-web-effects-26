# ダークモード切り替え

ボタンで枠の明暗が替わります。

- ライブ: https://ai.pro-tech.jp/tools/web-effects/dark-mode-toggle
- English: Dark mode toggle

## AIへの伝え方 / Prompt

この枠の明暗をボタンで入れ替え、aria-pressedを更新してください。写真は反転しないでください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
