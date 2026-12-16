# マウスストーカー

円がポインターに遅れて付きます。

- ライブ: https://ai.pro-tech.jp/tools/web-effects/mouse-stalker
- English: Mouse stalker

## AIへの伝え方 / Prompt

円を枠の中だけ、残差の18%で追従させてください。pointer-eventsはnone。細かいポインターが無い画面では常時追従をやめ、prefers-reduced-motionでは補間を飛ばしてください。

## アクセシビリティ / Accessibility

動きは transform と opacity に寄せています。`prefers-reduced-motion: reduce` では遷移を止め、内容はスクリプト無しでも読めます。キーボードとタップで同じ操作ができます。

Motion uses transform and opacity. When `prefers-reduced-motion: reduce` is set, transitions stop. Content stays readable without JavaScript, and the same actions work from a keyboard or a tap.
