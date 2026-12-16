
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('peel').onclick=function(){document.getElementById('out').textContent='はがれました'; this.setAttribute('aria-pressed','true')};
