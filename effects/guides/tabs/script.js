
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var texts=['花のような香り。','ナッツの香り。'];
document.getElementById('tabs').addEventListener('click',function(e){var b=e.target.closest('[role=tab]'); if(!b)return; var all=[].slice.call(document.querySelectorAll('[role=tab]')); var i=all.indexOf(b); document.getElementById('line').style.width=b.offsetWidth+'px'; document.getElementById('line').style.transform='translateX('+b.offsetLeft+'px)'; document.getElementById('p').textContent=texts[i]});
