
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var pad=document.getElementById('pad'), btn=document.getElementById('btn');
pad.addEventListener('pointermove',function(e){if(reduce)return;var r=btn.getBoundingClientRect();var x=Math.max(-8,Math.min(8,e.clientX-(r.left+r.width/2)));var y=Math.max(-8,Math.min(8,e.clientY-(r.top+r.height/2)));btn.style.transform='translate('+x+'px,'+y+'px)'});
pad.addEventListener('pointerleave',function(){btn.style.transform='none'});
