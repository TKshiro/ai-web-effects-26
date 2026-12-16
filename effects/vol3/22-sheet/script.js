
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var s=document.getElementById('sheet');
s.onclick=function(){var on=s.getAttribute('aria-expanded')!=='true'; s.setAttribute('aria-expanded', on?'true':'false'); s.classList.toggle('is-on', on)};
s.onkeydown=function(e){if(e.key==='Escape'){s.setAttribute('aria-expanded','false'); s.classList.remove('is-on')}};
