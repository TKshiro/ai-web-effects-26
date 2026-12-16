
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var box=document.getElementById('box');
document.getElementById('t').onclick=function(){var on=!box.classList.contains('dark'); box.classList.toggle('dark',on); this.setAttribute('aria-pressed', on?'true':'false')};
