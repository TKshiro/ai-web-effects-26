
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var on=false;
document.getElementById('n').onclick=function(){on=!on; document.getElementById('a').hidden=on; document.getElementById('b').hidden=!on};
