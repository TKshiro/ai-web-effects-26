# 1文字ずつ出るテキスト

Text reveal

- ライブ: https://ai.pro-tech.jp/tools/web-effects/text-animation
- English: Text reveal

## AIへの伝え方 / Prompt

見出しを1文字ずつspanに分け、40msずつ遅れてopacityとtranslateYだけを動かしてください。読み上げは分割前の一文にしてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
