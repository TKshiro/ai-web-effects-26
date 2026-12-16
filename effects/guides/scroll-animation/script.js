
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.item').forEach(function(el){if(reduce){el.classList.add('on');return} new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){el.classList.add('on')}}).observe(el)});
