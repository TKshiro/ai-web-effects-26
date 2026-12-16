
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

setTimeout(function(){document.querySelector('.cup').hidden=true; document.getElementById('after').hidden=false}, reduce?0:1400);
