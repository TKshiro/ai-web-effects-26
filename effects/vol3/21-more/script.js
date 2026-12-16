
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var rest=['限定','ギフト','法人'], b=document.getElementById('more');
b.onclick=function(){var n=rest.shift(); if(!n){b.hidden=true; return} var li=document.createElement('li'); li.textContent=n; document.getElementById('list').appendChild(li); if(!rest.length) b.hidden=true};
