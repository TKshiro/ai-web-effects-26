
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var on=false;
document.getElementById('t').onclick=function(){on=!on; document.getElementById('night').style.clipPath=on&&!reduce?'circle(150% at 50% 80%)':'circle(0px at 50% 80%)'; this.setAttribute('aria-pressed', on?'true':'false')};
