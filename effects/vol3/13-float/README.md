# フローティングラベル

Floating label

- ライブ: https://ai.pro-tech.jp/tools/web-effects-3#effect-13
- English: Floating label

## AIへの伝え方 / Prompt

inputのplaceholderは空白1文字にし、ラベルは枠の中から上へ16px動かしてください。フォーカスと入力済みの両方で上がった状態を保ってください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
