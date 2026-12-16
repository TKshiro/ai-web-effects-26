# マグネットボタン

ボタンの見た目だけがカーソルへ少し寄ります。

- ライブ: https://ai.pro-tech.jp/tools/web-effects-20
- English: Magnetic CTA

## AIへの伝え方 / Prompt

黒ボタンの見た目だけを、カーソルへ最大8px寄せてください。当たり判定の箱は動かさないでください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
