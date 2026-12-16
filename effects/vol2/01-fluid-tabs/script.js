
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var pill=document.getElementById('pill');
var texts=['定期便の説明です。','法人向けの説明です。','ギフトの説明です。'];
document.getElementById('tabs').addEventListener('click',function(e){
  var b=e.target.closest('button'); if(!b) return;
  var i=+b.dataset.i;
  pill.style.width=b.offsetWidth+'px';
  pill.style.transform='translateX('+(b.offsetLeft-4)+'px)';
  document.getElementById('out').textContent=texts[i];
});
