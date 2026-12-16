
document.getElementById('copy').addEventListener('click', function () {
  var text = document.getElementById('prompt').textContent.trim();
  if (navigator.clipboard) navigator.clipboard.writeText(text);
});
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

var words=['エチオピア','ブラジル','グアテマラ'], w=0, n=0, out=document.getElementById('out');
setInterval(function(){ if(reduce){out.textContent=words[w]; return} n++; out.textContent=words[w].slice(0,n); if(n>=words[w].length){w=(w+1)%words.length; n=0} }, 140);
