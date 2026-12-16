# FAB展開

Floating action

- ライブ: https://ai.pro-tech.jp/tools/web-effects-3#effect-24
- English: Floating action

## AIへの伝え方 / Prompt

右下のボタンで、3つのサブボタンを上に出してください。aria-expandedを切り替え、開いているあいだも主ボタンは押せます。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
