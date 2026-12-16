# パララックス

Parallax

- ライブ: https://ai.pro-tech.jp/tools/web-effects/parallax
- English: Parallax

## AIへの伝え方 / Prompt

この枠の中だけ、奥の層はスクロールの0.2倍、手前は0.5倍だけtranslateYしてください。スマホと、動きを減らす設定では層を止め、文章は普通にスクロールさせてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
