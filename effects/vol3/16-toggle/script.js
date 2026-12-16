
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var sw=document.getElementById('sw');
sw.onclick=function(){sw.setAttribute('aria-checked', sw.getAttribute('aria-checked')==='true'?'false':'true')};
