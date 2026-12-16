
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var b=document.getElementById('btn'), p=document.getElementById('panel');
b.onclick=function(){var on=b.getAttribute('aria-expanded')!=='true'; b.setAttribute('aria-expanded', on?'true':'false'); p.classList.toggle('is-on', on)};
