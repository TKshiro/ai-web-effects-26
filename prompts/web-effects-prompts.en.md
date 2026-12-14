# 26 web page effects you can ask an AI to build

Names for frontend motion, and the exact wording to hand an AI, using a fictional office coffee subscription called 豆デスク. These are not PROTECH prices or real products.

## On hover

### 01. Hover underline (ホバー下線)

When the pointer rests on a link, the underline grows from the left and, on leave, disappears toward the right. Use it on menus and in body copy when you want a quiet sign that something can be pressed.

How to ask an AI:

Make in-text links grow an underline from the left on hover, and clear it toward the right when the pointer leaves. Use the current text color and a 2px thickness. Animate background-size only.

### 02. Dropdown (ドロップダウン)

Related pages stay tucked beside a heading. Use it for a service list on a company site, or for categories in a shop.

How to ask an AI:

Open and close a menu of three items under a “Bean type” button. Fade it in from slightly below. Keep it keyboard-operable, and toggle aria-expanded.

### 03. Magnetic button (マグネットボタン)

The primary button leans a little toward the pointer, then springs back. Use it on the one control you most want pressed, such as sign-up or contact.

How to ask an AI:

On desktop, ease the solid primary button toward the pointer by about 8px at most, and spring it back on leave. Do not move it on phones. Stop the motion when the user prefers reduced motion.

### 04. Mouse-follow rotation (マウス追従回転)

A flat card tilts slightly to follow the pointer. It suits a hero where one product should feel dimensional.

How to ask an AI:

Tilt a square card with rotateX and rotateY, up to about 20 degrees, from the pointer position inside the frame. Return it to flat when the pointer leaves the frame. Do not tilt it on phones.

## Pointer

### 05. Custom cursor (カスタムカーソル)

Only inside this frame, the arrow becomes a round dot. It is not applied to the whole site. It suits an exhibition of a brand world, not a work tool.

How to ask an AI:

Only inside this demo frame, change the cursor to a blue circle. Outside the frame, and everywhere else on the site, keep the normal cursor. Move the dot to the tapped point as well.

### 06. Dot grid (ポインター反応背景)

Dots in a grid grow when the pointer passes near them. Use it for a background motion that does not make people wait.

How to ask an AI:

Place an 8-column grid of blue dots, and scale up only the dots near the pointer. Do not change their color or position. Use transform only.

### 07. Cursor trail (カーソルトレイル)

Small dots stay on the path and then fade. This too is only inside the frame. It suits a playful campaign, not a business screen.

How to ask an AI:

Only inside this frame, leave small dots on the pointer trail that shrink and disappear in 0.4 seconds. Do not place dots outside the frame.

## Cards

### 08. Tilt card (チルトカード)

A product card tilts toward the viewer based on where the pointer rests. Use it for one product in a shop, or for a case-study card.

How to ask an AI:

On a white product card, add a perspective tilt and a 4px lift only while it is hovered. Return it when the pointer leaves. Do not tilt it when reduced-motion is requested.

### 09. Hover reveal (ホバーリビール)

Color spreads across the card from the side the pointer entered. Use it in a list to show which card is being looked at.

How to ask an AI:

When a card is hovered, spread a pale blue wash with scaleX from the side the pointer entered (left or right). Do not move the text inside.

### 10. Tooltip (ツールチップ)

A short note appears over a term. Use it for a first-time explanation when you do not want to lengthen the paragraph.

How to ask an AI:

Give “light roast” a dotted underline, and on hover, focus, and tap show “A roast with a soft acidity.” Keep the note inside the frame, and do not shift the layout.

## Compare and choose

### 11. Cursor spotlight (カーソルスポットライト)

A round light follows the pointer across two plans. It suits a pricing or course table where you want people to compare. This sample does not emphasize the amounts.

How to ask an AI:

Lay a round spotlight that follows the pointer over two plan cards. Dim the area outside the light slightly, and leave the card contents readable.

### 12. Shared element (共有要素トランジション)

A small card expands into the detail view while keeping the same look. Moving from a list to a detail feels less like jumping to another page.

How to ask an AI:

When the “Ethiopia” card is clicked, widen that same card and reveal one line of description. Use View Transitions where the browser supports them, and fall back to a width change otherwise.

## Detail

### 13. Carousel (カルーセル)

Beans in a row switch when you drag while holding the click. It suits a product detail with about three pictures.

How to ask an AI:

Line up three slides and snap to the neighbor when the pointer drags them. Do not block vertical scrolling.

### 14. Tabs (タブ切替)

Only the contents of the same spot change, by bean detail. Use it to show specs without adding pages.

How to ask an AI:

With three tabs — “Aroma,” “Roast,” and “Delivery” — show only one panel. Set aria-selected to true on the chosen tab, and hide the other panels.

### 15. Icon morph (アイコンモーフィング)

Play turns into pause, and a heart swells once. Use it for video controls or a favorite response.

How to ask an AI:

When the play icon is clicked, change it into a two-bar pause icon. On each click, scale the heart up once and return it. Do not rely on a color change alone to carry the meaning.

## Cart

### 16. Ripple (リップル)

A round wave spreads from the point of the press. A short response that the button was pressed, felt at the fingertip.

How to ask an AI:

From the point where a black button is pressed, expand a translucent white circle and let it disappear. Keep the circle inside the button, and animate it with transform and opacity only.

### 17. Success feedback (成功フィードバック)

Right after the press the label is “Sending,” then it becomes “Received.” Completion of an order or a message is told in words, not by color alone.

How to ask an AI:

When the button is pressed, change the label to “Sending,” and after 0.7 seconds change it to “Received.” Do not rely on a spinner alone; the state must be clear in text.

### 18. Number roll (数字ロール)

A count rolls from 0 to the target. Use it at the moment you show stock or how many people are using something, when you want the eye to stop.

How to ask an AI:

When the button is pressed, show a number that climbs from 0 to 1280 in 0.7 seconds. Use tabular figures so the width does not jitter. If reduced-motion is requested, show 1280 immediately.

### 19. Toast (トースト)

“Added to cart” appears in the corner, and closes when the line underneath shrinks away. The result of an action, without changing pages.

How to ask an AI:

Show “Added to cart” at the bottom right. When the line underneath has shrunk away from the left over 2.4 seconds, close the toast too. Do not stack toasts if the button is pressed again.

### 20. Drawer (ドロワー)

The cart contents slide in from the right. Use it to review contents without a full page change.

How to ask an AI:

“Cart” brings a panel in from the right, and “Close” sends it back. Animate with translateX only.

### 21. Layout animation (レイアウトアニメーション)

When the bags reorder, each card slides from where it was. Use it when the order inside a cart changes.

How to ask an AI:

Move the first of three bags to the end, and let only the moved bag slide with translate from its old coordinates to the new position.

## Footer and checkout

### 22. Accordion (アコーディオン)

Questions stay folded, and only the opened one shows its body. Use it for an FAQ before the footer, or for a note on shipping terms.

How to ask an AI:

Opening “Delivery date” shows the explanation, and pressing it again closes it. The summary must be keyboard-operable as a button.

### 23. Skeleton (スケルトン)

While the contents are on the way, gray bars shine to show the wait. Use it while a product detail or a list is loading.

How to ask an AI:

When the button is pressed, show three gray bars with a light sweeping from left to right, and after 0.9 seconds replace them with the words “Ethiopia Light.” Reserve the bar height from the start.

### 24. Modal (モーダル)

The background blurs and only the confirm window comes forward. Use it for a last check before an order.

How to ask an AI:

“Confirm” covers the frame with a translucent blur, and places a white window with “Continue with this” and “Close.” Until it closes, the background should look as if it cannot be operated.

### 25. Error feedback (エラーフィードバック)

A badly formed field shakes left and right twice, and red words appear. A mistake in checkout or email is not told by color alone.

How to ask an AI:

If the email field is empty or has no @ when it is submitted, shake the field left and right twice and show the red text “Check the email format.” If the format is valid, clear the red text.

### 26. Page transition (ページトランジション)

A dark curtain comes down from the top, the next screen replaces it, and then the curtain opens. In this sample only two screens inside the frame change.

How to ask an AI:

Only inside the frame, lower a black curtain from the top, swap the words between “Bean menu” and “Order review,” then open the curtain. Do not use it for transitions of the whole site.
