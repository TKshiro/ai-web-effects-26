
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var b=document.getElementById('b'), d=document.getElementById('d');
function set(on){b.setAttribute('aria-expanded',on?'true':'false'); d.classList.toggle('on',on)}
b.onclick=function(){set(b.getAttribute('aria-expanded')!=='true')};
document.getElementById('c').onclick=function(){set(false); b.focus()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false); b.focus()}});
