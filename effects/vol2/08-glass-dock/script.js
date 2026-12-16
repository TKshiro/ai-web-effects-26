
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('dock').addEventListener('pointerover',function(e){var b=e.target.closest('button'); if(!b)return; document.querySelectorAll('#dock button').forEach(function(x){x.classList.toggle('on',x===b)})});
