# トグルスイッチ

Toggle switch

- ライブ: https://ai.pro-tech.jp/tools/web-effects/toggle-switch
- English: Toggle switch

## AIへの伝え方 / Prompt

buttonにrole=switchとaria-pressedを付け、ノブはtranslateXだけ動かしてください。チェックボックスとの違いは、押した瞬間に設定が変わることです。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
