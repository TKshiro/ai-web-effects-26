
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var line=document.getElementById('line'), text=line.textContent; line.textContent='';
text.split('').forEach(function(ch,i){var s=document.createElement('span'); s.textContent=ch; s.style.transitionDelay=(reduce?0:i*40)+'ms'; line.appendChild(s)});
requestAnimationFrame(function(){line.classList.add('is-on')});
