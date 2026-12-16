
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var sc=document.getElementById('sc'), top=document.getElementById('top');
sc.onscroll=function(){top.classList.toggle('is-on', sc.scrollTop>48)};
top.onclick=function(){sc.scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
