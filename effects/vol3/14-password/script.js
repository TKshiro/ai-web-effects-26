
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var input=document.getElementById('pw'), eye=document.getElementById('eye'), bar=document.getElementById('bar');
eye.onclick=function(){var show=input.type==='password'; input.type=show?'text':'password'; eye.setAttribute('aria-pressed', show?'true':'false'); eye.textContent=show?'隠す':'表示'};
input.oninput=function(){bar.style.width=Math.min(100,input.value.length*25)+'%'};
