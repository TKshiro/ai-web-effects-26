# 数字カウントアップ

見本の数が0から最終値まで増えます。

- ライブ: https://ai.pro-tech.jp/tools/web-effects/count-up
- English: Count up

## AIへの伝え方 / Prompt

HTMLには最終値を書き、見えたときだけ0から増やしてください。桁区切りと、動きを減らす設定では最終値のままにしてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
