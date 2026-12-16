import { useEffect, useRef } from "react";

const css = `:root{--ink:#0A0A0A;--blue:#0757c2;--line:#e4e4e7}
*{box-sizing:border-box}
body{margin:0;font-family:"Hiragino Sans","Noto Sans JP",system-ui,sans-serif;color:var(--ink);background:#f6f8fb;line-height:1.6}
main{max-width:40rem;margin:0 auto;padding:1.25rem}
a{color:var(--blue)}
.stage{position:relative;min-height:180px;overflow:hidden;border-radius:16px;padding:14px;background:#dfeaf6;background-image:radial-gradient(rgba(0,70,160,.22) 1.1px,transparent 1.1px);background-size:16px 16px}
.panel{background:#fff;border-radius:12px;padding:12px;min-height:120px}
button,summary{min-height:44px;border:0;border-radius:999px;background:#0A0A0A;color:#fff;font:inherit;font-weight:700;padding:0 .9rem;cursor:pointer}
pre{overflow-x:auto;background:#f4f8ff;padding:12px;border-radius:12px;white-space:pre-wrap}
h1{font-size:1.6rem;line-height:1.3}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.band{overflow:hidden}.track{display:flex;gap:16px;width:max-content;animation:slide 12s linear infinite}@keyframes slide{to{transform:translateX(-50%)}}.band:hover .track,.band:focus-within .track{animation-play-state:paused}
`;
const html = `<div class="stage"><div class="band" tabindex="0"><div class="track"><span>北の机</span><span>西東京デスク</span><span>午後の鍋</span><span>北の机</span><span>西東京デスク</span><span>午後の鍋</span></div></div></div>`;
const script = `
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;


`;

export function InfiniteSlider() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    root.innerHTML = html;
    const style = document.createElement("style");
    style.setAttribute("data-protech-fx", "infinite-slider");
    style.textContent = css;
    document.head.appendChild(style);
    try { (new Function(script))(); } catch (e) { /* sample script */ }
    return () => style.remove();
  }, []);
  return <div ref={ref} />;
}
