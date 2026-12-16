# 追従ヘッダー

Sticky header

- ライブ: https://ai.pro-tech.jp/tools/web-effects/sticky-header
- English: Sticky header

## AIへの伝え方 / Prompt

豆デスクの枠の中だけ、ヘッダーを上に固定してください。12px以上スクロールしたら高さを28pxにし、下へ48px進んだら隠し、上へ戻したら出してください。動きを減らす設定では隠さず、高さだけ変えてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
