
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('u').onclick=function(){var b=this; b.textContent='送信中'; setTimeout(function(){b.textContent='完了'}, reduce?0:700)};
