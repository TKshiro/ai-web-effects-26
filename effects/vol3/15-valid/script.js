
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var f=document.getElementById('mail'), m=document.getElementById('msg');
f.oninput=function(){var ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value); m.textContent=f.value&&!ok?'メールの形を確認してください。':(ok?'形は合っています。':''); m.className=ok?'ok':'bad'};
