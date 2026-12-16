
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var s=document.getElementById('stack'); s.classList.add('off');
document.getElementById('go').onclick=function(){s.classList.toggle('off')};
