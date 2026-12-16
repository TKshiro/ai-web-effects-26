
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var n=6; document.getElementById('f').onclick=function(){n=(n+1)%10; document.getElementById('n').textContent=String(n)};
