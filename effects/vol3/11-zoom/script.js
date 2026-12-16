
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var o=document.getElementById('open'), d=document.getElementById('dlg');
o.onclick=function(){d.showModal()}; d.addEventListener('close', function(){o.focus()});
