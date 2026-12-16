
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function run(){var el=document.getElementById('n'); if(reduce){el.textContent='1,280';return} var t0=performance.now(); function frame(now){var p=Math.min(1,(now-t0)/900); var v=Math.round(1280*(1-Math.pow(1-p,3))); el.textContent=v.toLocaleString('ja-JP'); if(p<1) requestAnimationFrame(frame)} requestAnimationFrame(frame)}
document.getElementById('go').onclick=run; run();
