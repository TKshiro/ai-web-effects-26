
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var i=0, arts=[].slice.call(document.querySelectorAll('.ring article'));
function paint(){arts.forEach(function(el,n){var rel=(n-i+3)%3; if(rel===2) rel=-1; el.style.transform='translateX('+(rel*80)+'px) rotateY('+(rel*-28)+'deg) scale('+(rel?0.84:1)+')'})}
document.getElementById('n').onclick=function(){i=(i+1)%3;paint()}; paint();
