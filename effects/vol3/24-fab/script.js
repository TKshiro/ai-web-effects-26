
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var m=document.getElementById('main'), fab=document.getElementById('fab');
m.onclick=function(){var on=m.getAttribute('aria-expanded')!=='true'; m.setAttribute('aria-expanded', on?'true':'false'); fab.classList.toggle('is-on', on)};
