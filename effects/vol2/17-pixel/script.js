
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var px=document.getElementById('px'); for(var i=0;i<12;i++) px.appendChild(document.createElement('i'));
document.getElementById('go').onclick=function(){px.classList.toggle('off')};
