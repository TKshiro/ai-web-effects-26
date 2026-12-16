
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('c').onclick=function(){var t=document.getElementById('code').textContent.trim(); var b=this; if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){b.textContent='コピーしました'})};
