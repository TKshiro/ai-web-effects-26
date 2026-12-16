
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var p=document.getElementById('p');
if(reduce) p.style.strokeDashoffset='0'; else new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting}))p.classList.add('on')}).observe(p);
