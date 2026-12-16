<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
const root = ref(null);
let style;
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

.tabs{display:flex;position:relative;border-bottom:1px solid #e4e4e7}.tabs button{background:transparent;color:#0A0A0A;border-radius:0}.tabs i{position:absolute;left:0;bottom:0;height:2px;width:40px;background:#0757c2}`;
const html = `<div class="stage"><div class="tabs" id="tabs"><i id="line"></i><button type="button" role="tab">浅煎り</button><button type="button" role="tab">定番</button></div><p id="p">花のような香り。</p></div>`;
const script = `
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var texts=['花のような香り。','ナッツの香り。'];
document.getElementById('tabs').addEventListener('click',function(e){var b=e.target.closest('[role=tab]'); if(!b)return; var all=[].slice.call(document.querySelectorAll('[role=tab]')); var i=all.indexOf(b); document.getElementById('line').style.width=b.offsetWidth+'px'; document.getElementById('line').style.transform='translateX('+b.offsetLeft+'px)'; document.getElementById('p').textContent=texts[i]});
`;
onMounted(() => {
  root.value.innerHTML = html;
  style = document.createElement("style");
  style.setAttribute("data-protech-fx", "tabs");
  style.textContent = css;
  document.head.appendChild(style);
  try { (new Function(script))(); } catch (e) { /* sample script */ }
});
onBeforeUnmount(() => { if (style) style.remove(); });
</script>
<template><div ref="root"></div></template>
