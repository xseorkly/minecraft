/* École des blocs — atelier de dessin (croquis) : crayon, blocs, formes, texte, gomme, annuler.
   Chaque zone <div class="dessin" data-k="..." data-l="..."> devient un petit logiciel de dessin.
   Le dessin est gardé sur l'appareil (même stockage que le carnet). */
(function(){
"use strict";
var W=900,Hh=440,G=20,P='edb:';
var COUL=[['#1d2b36','Noir'],['#8b98a5','Pierre'],['#e8bd45','Or'],['#86cfe5','Verre'],['#c39b60','Planches'],['#e7e5df','Quartz'],['#80b86a','Herbe'],['#4f8fd6','Eau'],['#87613f','Bûche'],['#ffdc78','Lumineuse'],['#c8241a','Rouge'],['#7753ae','Violet']];
var OUTILS=[['crayon','✏️','Crayon (dessin libre)'],['bloc','🧱','Bloc : colorie une case de la grille'],['ligne','╱','Ligne droite'],['fleche','↔','Cote / flèche'],['rect','▭','Rectangle'],['cercle','◯','Cercle / ellipse'],['texte','T','Texte (clique puis écris)'],['gomme','🧽','Gomme']];
function get(k){try{return JSON.parse(localStorage.getItem(P+k));}catch(e){return null;}}
function put(k,o){try{localStorage.setItem(P+k,JSON.stringify(o));return true;}catch(e){return false;}}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}

function Atelier(box){
  var key=box.getAttribute('data-k'),label=box.getAttribute('data-l')||'Croquis',titre=(document.querySelector('h1')||{}).textContent||'';
  var st={outil:'crayon',coul:'#1d2b36',ep:3,plein:false,grille:true,repere:true};
  var bar=el('div','d-bar'),zone=el('div','d-zone'),cv=el('canvas','d-cv'),info=el('div','d-info');
  cv.width=W;cv.height=Hh;cv.setAttribute('aria-label',label);cv.setAttribute('role','img');
  var ctx=cv.getContext('2d');ctx.lineCap='round';ctx.lineJoin='round';
  var rep=el('div','d-repere');
  function repSVG(mode){if(mode==='aucun')return '';var dessus=mode==='dessus';
    return '<svg viewBox="0 0 900 440" preserveAspectRatio="none" aria-hidden="true"><g stroke="#2f6fb3" stroke-width="2.5" fill="#2f6fb3" font-family="system-ui,sans-serif" font-size="15" font-weight="700">'+
    (dessus?'<path d="M60 40H220M60 40V180" fill="none"/><path d="M220 34l12 6-12 6z"/><path d="M54 180l6 12 6-12z"/><text x="238" y="45" stroke="none">+X</text><text x="48" y="212" stroke="none">+Z</text><circle cx="60" cy="40" r="7"/><text x="72" y="30" stroke="none" font-size="13">joueur (0, 0)</text><text x="640" y="430" stroke="none" font-size="13" fill="#6a8591">Vue de dessus · 1 carreau = 1 bloc</text>'
    :'<path d="M60 400H220M60 400V260" fill="none"/><path d="M220 394l12 6-12 6z"/><path d="M54 260l6-12 6 12z"/><text x="238" y="405" stroke="none">+X</text><text x="48" y="240" stroke="none">+Y</text><circle cx="60" cy="400" r="7"/><text x="72" y="425" stroke="none" font-size="13">pieds du joueur (0, 0)</text><text x="640" y="25" stroke="none" font-size="13" fill="#6a8591">Vue de face · 1 carreau = 1 bloc</text>')+'</g></svg>';}
  var modes=['dessus','face','aucun'],mi=0;rep.innerHTML=repSVG('dessus');
  zone.appendChild(cv);zone.appendChild(rep);
  // barre d'outils
  var gOut=el('div','d-grp');OUTILS.forEach(function(o){var b=el('button','d-btn',o[1]);b.type='button';b.title=o[2];b.setAttribute('aria-label',o[2]);b.dataset.o=o[0];b.onclick=function(){st.outil=o[0];maj();};gOut.appendChild(b);});
  var gCol=el('div','d-grp d-cols');COUL.forEach(function(c){var b=el('button','d-col');b.type='button';b.style.background=c[0];b.title=c[1];b.setAttribute('aria-label','Couleur '+c[1]);b.dataset.c=c[0];b.onclick=function(){st.coul=c[0];if(st.outil==='gomme')st.outil='crayon';maj();};gCol.appendChild(b);});
  var gOpt=el('div','d-grp');
  var ep=el('select','d-sel','<option value="2">Fin</option><option value="4" selected>Moyen</option><option value="8">Épais</option>');ep.title='Épaisseur du trait';ep.onchange=function(){st.ep=+ep.value;};st.ep=4;
  var plein=el('button','d-btn d-txt','Contour');plein.type='button';plein.title='Rectangles et cercles : contour ou plein';plein.onclick=function(){st.plein=!st.plein;plein.textContent=st.plein?'Plein':'Contour';};
  var gr=el('button','d-btn d-txt on','Grille');gr.type='button';gr.onclick=function(){st.grille=!st.grille;gr.classList.toggle('on',st.grille);zone.classList.toggle('nogrid',!st.grille);};
  var rp=el('button','d-btn d-txt on','Vue de dessus');rp.type='button';rp.title='Changer le repère : vue de dessus, vue de face, sans repère';rp.onclick=function(){mi=(mi+1)%3;rep.innerHTML=repSVG(modes[mi]);rp.textContent=['Vue de dessus','Vue de face','Sans repère'][mi];rp.classList.toggle('on',mi<2);};
  gOpt.appendChild(ep);gOpt.appendChild(plein);gOpt.appendChild(gr);gOpt.appendChild(rp);
  var gAct=el('div','d-grp');
  function act(t,ti,f){var b=el('button','d-btn d-txt',t);b.type='button';b.title=ti;b.onclick=f;gAct.appendChild(b);}
  act('↶','Annuler',function(){if(undo.length>1){redo.push(undo.pop());restaure(undo[undo.length-1]);sauve();}});
  act('↷','Rétablir',function(){if(redo.length){var i=redo.pop();undo.push(i);restaure(i);sauve();}});
  act('🗑','Tout effacer',function(){ctx.clearRect(0,0,W,Hh);pousse();sauve();});
  act('⬇ PNG','Enregistrer le dessin en image',function(){var c2=document.createElement('canvas');c2.width=W;c2.height=Hh;var x=c2.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,Hh);if(st.grille){x.strokeStyle='#dbe6ea';x.lineWidth=1;for(var i=0;i<=W;i+=G){x.beginPath();x.moveTo(i+.5,0);x.lineTo(i+.5,Hh);x.stroke();}for(var j=0;j<=Hh;j+=G){x.beginPath();x.moveTo(0,j+.5);x.lineTo(W,j+.5);x.stroke();}}x.drawImage(cv,0,0);var a=document.createElement('a');a.href=c2.toDataURL('image/png');a.download=(key||'croquis')+'.png';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},300);});
  bar.appendChild(gOut);bar.appendChild(gCol);bar.appendChild(gOpt);bar.appendChild(gAct);
  box.appendChild(bar);box.appendChild(zone);box.appendChild(info);
  function maj(){bar.querySelectorAll('[data-o]').forEach(function(b){b.classList.toggle('on',b.dataset.o===st.outil);});bar.querySelectorAll('[data-c]').forEach(function(b){b.classList.toggle('on',b.dataset.c===st.coul&&st.outil!=='gomme');});
    var aide={crayon:'Dessine librement.',bloc:'Clique ou glisse sur les cases : chaque case coloriée = un bloc. Pour effacer, prends la gomme.',ligne:'Glisse pour tracer une ligne droite (elle s’accroche à la grille).',fleche:'Glisse pour tracer une cote : une flèche à chaque bout. Ajoute ensuite le nombre avec l’outil Texte.',rect:'Glisse pour tracer un rectangle (accroché à la grille).',cercle:'Glisse pour tracer un cercle ou une ellipse.',texte:'Clique à l’endroit voulu, écris, puis appuie sur Entrée.',gomme:'Glisse pour effacer.'};
    info.textContent='Outil : '+aide[st.outil]+' 1 carreau = 1 bloc.';cv.style.cursor=st.outil==='texte'?'text':'crosshair';}
  // historique
  var undo=[],redo=[];
  function pousse(){undo.push(ctx.getImageData(0,0,W,Hh));if(undo.length>40)undo.shift();redo=[];}
  function restaure(im){ctx.putImageData(im,0,0);}
  function sauve(){var ok=put(key,{l:label,v:cv.toDataURL('image/png'),p:titre});if(!ok)info.textContent='⚠ Mémoire pleine : exporte ton carnet puis efface les anciens dessins.';}
  // chargement
  var o=get(key);
  if(o&&o.v&&String(o.v).indexOf('data:image')===0){var im=new Image();im.onload=function(){ctx.drawImage(im,0,0);pousse();};im.src=o.v;}else pousse();
  // coordonnées
  function pt(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*Hh/r.height};}
  function snap(p){return {x:Math.round(p.x/G)*G,y:Math.round(p.y/G)*G};}
  function trait(){ctx.globalCompositeOperation='source-over';ctx.strokeStyle=st.coul;ctx.fillStyle=st.coul;ctx.lineWidth=st.ep;}
  function bloc(p){var cx=Math.floor(p.x/G)*G,cy=Math.floor(p.y/G)*G;ctx.globalCompositeOperation='source-over';ctx.fillStyle=st.coul;ctx.fillRect(cx+1,cy+1,G-2,G-2);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.strokeRect(cx+1.5,cy+1.5,G-3,G-3);}
  function fleche(a,b){var an=Math.atan2(b.y-a.y,b.x-a.x),L=10+st.ep*1.5;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();[[b,an],[a,an+Math.PI]].forEach(function(t){ctx.beginPath();ctx.moveTo(t[0].x,t[0].y);ctx.lineTo(t[0].x-L*Math.cos(t[1]-.45),t[0].y-L*Math.sin(t[1]-.45));ctx.lineTo(t[0].x-L*Math.cos(t[1]+.45),t[0].y-L*Math.sin(t[1]+.45));ctx.closePath();ctx.fill();});}
  function forme(a,b){trait();
    if(st.outil==='ligne'){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
    else if(st.outil==='fleche')fleche(a,b);
    else if(st.outil==='rect'){var x=Math.min(a.x,b.x),y=Math.min(a.y,b.y),w=Math.abs(b.x-a.x),h=Math.abs(b.y-a.y);if(st.plein){ctx.globalAlpha=.85;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;}ctx.strokeRect(x,y,w,h);}
    else if(st.outil==='cercle'){ctx.beginPath();ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2||1,Math.abs(b.y-a.y)/2||1,0,0,Math.PI*2);if(st.plein){ctx.globalAlpha=.85;ctx.fill();ctx.globalAlpha=1;}ctx.stroke();}}
  var down=false,a0=null,last=null,base=null;
  cv.addEventListener('pointerdown',function(e){
    if(st.outil==='texte'){texte(pt(e),e);return;}
    e.preventDefault();cv.setPointerCapture(e.pointerId);down=true;var p=pt(e);
    if(st.outil==='ligne'||st.outil==='fleche'||st.outil==='rect'){p=snap(p);}
    a0=p;last=p;base=ctx.getImageData(0,0,W,Hh);
    if(st.outil==='bloc')bloc(p);
    if(st.outil==='crayon'||st.outil==='gomme'){trait();if(st.outil==='gomme'){ctx.globalCompositeOperation='destination-out';ctx.lineWidth=st.ep*4;}ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+.1,p.y+.1);ctx.stroke();}
  });
  cv.addEventListener('pointermove',function(e){if(!down)return;var p=pt(e);
    if(st.outil==='crayon'||st.outil==='gomme'){ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;}
    else if(st.outil==='bloc')bloc(p);
    else{if(st.outil!=='cercle')p=snap(p);ctx.putImageData(base,0,0);forme(a0,p);}
  });
  function fin(e){if(!down)return;down=false;ctx.globalCompositeOperation='source-over';pousse();sauve();}
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  function texte(p,e){var r=cv.getBoundingClientRect(),zr=zone.getBoundingClientRect();var inp=el('input','d-txtin');inp.type='text';inp.placeholder='Écris puis Entrée';
    inp.style.left=(e.clientX-zr.left)+'px';inp.style.top=(e.clientY-zr.top-14)+'px';inp.style.color=st.coul;zone.appendChild(inp);e.preventDefault();inp.focus({preventScroll:true});
    var fait=false;function ok(){if(fait)return;fait=true;var t=inp.value.trim();inp.remove();if(!t)return;ctx.globalCompositeOperation='source-over';ctx.fillStyle=st.coul;ctx.font='600 '+(14+st.ep*2)+'px system-ui, sans-serif';ctx.fillText(t,p.x,p.y+6);pousse();sauve();}
    inp.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();ok();}if(ev.key==='Escape'){fait=true;inp.remove();}});inp.addEventListener('blur',ok);}
  maj();
}
document.querySelectorAll('.dessin[data-k]').forEach(Atelier);
})();
