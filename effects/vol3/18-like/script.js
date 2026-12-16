
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var b=document.getElementById('like'), n=document.getElementById('n');
b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed', on?'true':'false'); n.textContent=String(12+(on?1:0))};
