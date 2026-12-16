
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var drop=document.getElementById('drop'), list=document.getElementById('list');
drop.onclick=function(){var p=document.createElement('p'); p.textContent='見本.pdf'; list.appendChild(p)};
drop.ondragover=function(e){e.preventDefault(); drop.classList.add('is-on')};
drop.ondrop=function(e){e.preventDefault(); drop.classList.remove('is-on'); var p=document.createElement('p'); p.textContent=(e.dataTransfer.files[0]||{name:'見本.pdf'}).name; list.appendChild(p)};
