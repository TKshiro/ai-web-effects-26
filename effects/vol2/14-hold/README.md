# 長押しチャージ

押し続けると輪が満ち、一周で一度だけ完了します。

- ライブ: https://ai.pro-tech.jp/tools/web-effects-20
- English: Hold to confirm

## AIへの伝え方 / Prompt

ボタンを押し続けたときだけ輪が進み、離すと戻るようにしてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
