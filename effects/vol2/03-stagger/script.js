
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('go').onclick=function(){
  document.querySelectorAll('.item').forEach(function(el,i){el.classList.remove('on'); setTimeout(function(){el.classList.add('on')}, reduce?0:i*80)});
};
