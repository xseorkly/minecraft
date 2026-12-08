(function(){
var P='edb:';
function g(k){try{return JSON.parse(localStorage.getItem(P+k));}catch(e){return null;}}
function s(k,o){try{localStorage.setItem(P+k,JSON.stringify(o));}catch(e){}}
function keys(){var r=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(P)===0)r.push(k.slice(P.length));}}catch(e){}return r.sort();}
var titre=(document.querySelector('h1')||{}).textContent||'';
document.querySelectorAll('[data-k]').forEach(function(el){
  var k=el.getAttribute('data-k'),o=g(k);
  if(o){if(el.type==='checkbox')el.checked=!!o.v;else el.value=o.v||'';}
  el.addEventListener(el.type==='checkbox'?'change':'input',function(){s(k,{l:el.getAttribute('data-l'),v:el.type==='checkbox'?el.checked:el.value,p:titre});});
});
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function vue(){var ks=keys().filter(function(k){return k!=='identite';}),h='',last='';
  ks.forEach(function(k){var o=g(k);if(!o||o.v===''||o.v===false)return;var grp=k.split('-')[0];
    if(grp!==last){h+='<div class="carnet-def"><h3>'+esc(o.p||grp)+'</h3></div>';last=grp;}
    var isImg=typeof o.v==='string'&&o.v.indexOf('data:image')===0;h+='<p class="q">'+esc(o.l||k)+'</p>'+(isImg?'<img class="croquis" src="'+o.v+'" alt="'+esc(o.l||'croquis')+'">':'<div class="r">'+(o.v===true?'✔':esc(o.v))+'</div>');});
  return h||'<p class="muted">Ton carnet est encore vide.</p>';}
window.EDB={carnet:function(){
  var v=document.getElementById('vue');v.innerHTML=vue();
  document.getElementById('exp').onclick=function(){var id=(g('identite')||{}).v||'eleve',d={};keys().forEach(function(k){d[k]=g(k);});
    var html='<!doctype html><html lang="fr"><meta charset="utf-8"><title>Carnet École des blocs — '+esc(id)+'</title><style>body{font:15px/1.5 sans-serif;max-width:860px;margin:20px auto;padding:0 14px}.q{font-weight:700;margin:10px 0 2px}.r{white-space:pre-wrap;border:1px solid #ccc;border-radius:6px;padding:6px}</style><h1>Carnet — '+esc(id)+'</h1><p>Exporté le '+new Date().toLocaleString('fr-FR')+'</p>'+vue()+'<script type="application/json" id="edb-data">'+JSON.stringify(d).replace(/</g,'\\u003c')+'<\/script></html>';
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='carnet-ecole-des-blocs-'+String(id).replace(/[^A-Za-z0-9À-ÿ_-]+/g,'-').slice(0,40)+'.html';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},500);};
  document.getElementById('imp').onclick=function(){var i=document.createElement('input');i.type='file';i.accept='.html';i.onchange=function(){var r=new FileReader();r.onload=function(){var m=String(r.result).match(/<script type="application\/json" id="edb-data">([\s\S]*?)<\/script>/);if(!m){alert('Fichier non reconnu.');return;}var d=JSON.parse(m[1]);Object.keys(d).forEach(function(k){s(k,d[k]);});location.reload();};r.readAsText(i.files[0]);};i.click();};
  document.getElementById('raz').onclick=function(){if(confirm('Effacer toutes les réponses de cet appareil ? Pense à exporter avant.')){keys().forEach(function(k){try{localStorage.removeItem(P+k);}catch(e){}});location.reload();}};
}};
})();