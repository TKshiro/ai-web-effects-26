
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var pad=document.getElementById('pad'), orb=document.getElementById('orb'), x=40,y=40,tx=40,ty=40,raf=0;
function frame(){var k=reduce?1:.18; x+=(tx-x)*k; y+=(ty-y)*k; orb.style.left=x+'px'; orb.style.top=y+'px'; raf=(Math.abs(tx-x)>0.5)?requestAnimationFrame(frame):0}
pad.addEventListener('pointermove',function(e){var r=pad.getBoundingClientRect(); tx=e.clientX-r.left; ty=e.clientY-r.top; if(!raf) raf=requestAnimationFrame(frame)});
