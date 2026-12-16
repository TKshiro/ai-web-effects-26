
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var list=document.getElementById('list'), drag=null;
list.addEventListener('dragstart',function(e){drag=e.target.closest('li')});
list.addEventListener('dragover',function(e){e.preventDefault();var li=e.target.closest('li'); if(!li||li===drag)return; var r=li.getBoundingClientRect(); list.insertBefore(drag, e.clientY<r.top+r.height/2?li:li.nextSibling)});
list.addEventListener('click',function(e){if(!e.target.dataset.up)return; var li=e.target.closest('li'); if(li.previousElementSibling) list.insertBefore(li, li.previousElementSibling)});
