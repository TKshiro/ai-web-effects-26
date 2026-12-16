
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('go').onclick=function(){var box=document.getElementById('bits'); box.innerHTML=''; if(reduce) return; for(var i=0;i<14;i++){var s=document.createElement('i'); s.style.left=(i*7)+'%'; box.appendChild(s)}};
