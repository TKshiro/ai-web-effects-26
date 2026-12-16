# 手書き文字の描画

枠に入ると線が順番に描かれます。

- ライブ: https://ai.pro-tech.jp/tools/web-effects-20
- English: Path draw

## AIへの伝え方 / Prompt

SVGの線を、枠に入ったときだけ描いてください。動きを減らす設定では最初から描き終わった線にしてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
