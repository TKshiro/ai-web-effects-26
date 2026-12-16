
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var sc=document.getElementById('sc');
sc.onscroll=function(){var y=sc.scrollTop; document.getElementById('a').style.transform=reduce?'none':'translateY('+(y*0.2)+'px)'; document.getElementById('b').style.transform=reduce?'none':'translateY('+(y*0.5)+'px)'};
