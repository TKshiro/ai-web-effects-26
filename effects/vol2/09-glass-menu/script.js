
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var b=document.getElementById('b'), nav=document.getElementById('nav');
b.onclick=function(){var on=nav.hidden; nav.hidden=!on; b.setAttribute('aria-expanded', on?'true':'false')};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){nav.hidden=true;b.setAttribute('aria-expanded','false');b.focus()}});
