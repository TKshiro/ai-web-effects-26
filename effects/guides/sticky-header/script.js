
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var sc=document.getElementById('sc'), head=document.getElementById('head'), last=0;
sc.onscroll=function(){var y=sc.scrollTop; head.classList.toggle('is-hide', !reduce && y>last && y>12); last=y};
