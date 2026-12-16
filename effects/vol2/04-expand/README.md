# その場展開

カードが同じ位置から詳細へ広がります。

- ライブ: https://ai.pro-tech.jp/tools/web-effects-20
- English: In-place expand

## AIへの伝え方 / Prompt

カードを押すと、その場で詳細が開き、Escapeで閉じてフォーカスを戻してください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
