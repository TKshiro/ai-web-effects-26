# 時差フェードイン

項目が80msずつ遅れて現れます。

- ライブ: https://ai.pro-tech.jp/tools/web-effects-20
- English: Staggered reveal

## AIへの伝え方 / Prompt

見出しのあと、項目を80msずつ遅らせて表示してください。一度出したら待たないでください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
