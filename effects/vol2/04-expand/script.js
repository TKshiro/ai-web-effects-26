
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var card=document.getElementById('card'), more=document.getElementById('more');
card.onclick=function(){more.hidden=!more.hidden};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){more.hidden=true;card.focus()}});
