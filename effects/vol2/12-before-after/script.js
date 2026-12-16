
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var r=document.getElementById('r'), top=document.getElementById('top');
r.addEventListener('input',function(){top.style.width=r.value+'%'});
