
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){b.parentElement.hidden=true}});
