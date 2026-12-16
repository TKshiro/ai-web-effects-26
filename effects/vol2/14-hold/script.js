
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var h=document.getElementById('h'), s=document.getElementById('s'), t=null, n=0;
function step(){n=Math.min(100,n+4); h.style.background='conic-gradient(#0757c2 '+n+'%, #0A0A0A 0)'; if(n>=100){s.textContent='解除しました'; clearInterval(t)} }
h.onpointerdown=function(){if(reduce){s.textContent='解除しました';return} t=setInterval(step,40)};
h.onpointerup=h.onpointerleave=function(){clearInterval(t); if(n<100){n=0; h.style.background='#0A0A0A'; s.textContent='待っています'}};
