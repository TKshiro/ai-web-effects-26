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

.box{background:#fff;color:#0A0A0A;border-radius:12px;padding:12px}.box.dark{background:#0A0A0A;color:#fff}.box.dark button{background:#fff;color:#0A0A0A}`;
const html = `<div class="stage"><div class="box" id="box"><p>昼のメモ</p><button type="button" id="t" aria-pressed="false">切り替える</button></div></div>`;
const script = `
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var box=document.getElementById('box');
document.getElementById('t').onclick=function(){var on=!box.classList.contains('dark'); box.classList.toggle('dark',on); this.setAttribute('aria-pressed', on?'true':'false')};
`;

export function DarkModeToggle() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    root.innerHTML = html;
    const style = document.createElement("style");
    style.setAttribute("data-protech-fx", "dark-mode-toggle");
    style.textContent = css;
    document.head.appendChild(style);
    try { (new Function(script))(); } catch (e) { /* sample script */ }
    return () => style.remove();
  }, []);
  return <div ref={ref} />;
}
