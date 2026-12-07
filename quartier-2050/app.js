/* Mon quartier durable en 2050 — application (JavaScript sans bibliothèque, fonctionne hors ligne) */
(function(){
"use strict";

/* ---------- Stockage local sécurisé ---------- */
var PREFIX="q2050:", mem={};
var Store={
  get:function(k,d){try{var v=localStorage.getItem(PREFIX+k);return v===null?(k in mem?mem[k]:d):JSON.parse(v);}catch(e){return k in mem?mem[k]:d;}},
  set:function(k,v){mem[k]=v;try{localStorage.setItem(PREFIX+k,JSON.stringify(v));}catch(e){}},
  del:function(k){delete mem[k];try{localStorage.removeItem(PREFIX+k);}catch(e){}},
  all:function(){var o={};Object.keys(mem).forEach(function(k){o[k]=mem[k];});try{for(var i=0;i<localStorage.length;i++){var key=localStorage.key(i);if(key&&key.indexOf(PREFIX)===0){o[key.slice(PREFIX.length)]=JSON.parse(localStorage.getItem(key));}}}catch(e){}return o;}
};

function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function toast(t){var el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(function(){el.classList.remove("show");},1800);}
function download(name,text,type){var b=new Blob([text],{type:type||"text/plain;charset=utf-8"});var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function phaseOf(key){return Q.phases.filter(function(p){return p.key===key;})[0];}

/* ---------- Mode professeur / élève ---------- */
function setMode(m){document.body.classList.remove("mode-prof","mode-eleve");document.body.classList.add("mode-"+m);Store.set("mode",m);$$(".modeswitch button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.mode===m?"true":"false");});}
function getMode(){return Store.get("mode","prof");}

/* ---------- Champs du carnet ---------- */
function field(id,label,rows){
  var v=Store.get("f:"+id,"");
  return '<label for="f_'+id+'">'+esc(label)+'<span class="field-saved" id="sv_'+id+'"></span></label><textarea id="f_'+id+'" data-fid="'+id+'" rows="'+(rows||4)+'">'+esc(v)+'</textarea>';
}
function bindFields(root){$$("textarea[data-fid],input[data-fid],select[data-fid]",root).forEach(function(el){el.addEventListener("input",function(){Store.set("f:"+el.dataset.fid,el.value);var s=$("#sv_"+el.dataset.fid);if(s){s.textContent="✓ enregistré";clearTimeout(s._t);s._t=setTimeout(function(){s.textContent="";},1200);}});});}
function inputField(id,label,ph){return '<label for="f_'+id+'">'+esc(label)+'</label><input type="text" id="f_'+id+'" data-fid="'+id+'" value="'+esc(Store.get("f:"+id,""))+'" placeholder="'+esc(ph||"")+'">';}

/* ---------- Navigation ---------- */
function buildNav(){
  var h='<a href="../index.html">← Portail Minecraft</a><h5>Le projet</h5><a href="#/" data-r="">🏠 Accueil</a><a href="#/parcours" data-r="parcours">🗺️ Vue d\'ensemble</a>';
  Q.phases.forEach(function(p){
    h+='<details data-phase="'+p.key+'"><summary>'+p.n+'. '+p.nom+'</summary><a href="#/phase/'+p.key+'" data-r="phase/'+p.key+'"><span class="num">●</span>Présentation</a>';
    Q.seances.filter(function(s){return s.phase===p.key;}).forEach(function(s){h+='<a href="#/seance/'+s.id+'" data-r="seance/'+s.id+'"><span class="num">S'+s.id+'</span>'+esc(s.titre)+'</a>';});
    h+='</details>';
  });
  h+='<h5>Laboratoires et outils</h5>'+
   '<a href="#/carnet" data-r="carnet">📒 Carnet de bord</a><a href="#/observation" data-r="observation">🔎 Grille d\'observation</a><a href="#/modele" data-r="modele">🧭 Modèle vs réalité</a><a href="#/plan" data-r="plan">🗺️ Plan interactif</a><a href="#/numeratie" data-r="numeratie">📐 Laboratoire de numératie</a><a href="#/odd" data-r="odd">🎯 Laboratoire des ODD</a><a href="#/energie" data-r="energie">⚡ Chaîne d\'énergie</a><a href="#/cdv" data-r="cdv">♻️ Cycle de vie des matériaux</a><a href="#/roles" data-r="roles">👥 Rôles de l\'équipe</a><a href="#/evaluation" data-r="evaluation">✅ Évaluation</a><a href="#/quiz" data-r="quiz">❓ Quiz</a>'+
   '<h5>Minecraft</h5><a href="#/maison" data-r="maison">🏚️ Atelier d\'initiation</a><a href="#/commandes" data-r="commandes">⌨️ Commandes</a><a href="#/makecode" data-r="makecode">🧩 Code Builder</a><a href="#/arnis" data-r="arnis" class="prof-only">🌍 ARNIS : générer le quartier</a>'+
   '<h5 class="prof-only">Espace professeur</h5><a class="prof-only" href="#/prise-en-main" data-r="prise-en-main">🎓 Prendre en main Minecraft</a><a class="prof-only" href="#/classe" data-r="classe">🧑‍🏫 Gérer la classe</a><a class="prof-only" href="#/formation" data-r="formation">🕕 Formation de 6 h</a><a class="prof-only" href="#/programme" data-r="programme">📘 Programme 2024</a>'+
   '<h5>Ressources</h5><a href="#/fougeres" data-r="fougeres">🏰 Cas d\'étude : Fougères</a><a href="#/sources" data-r="sources">📚 Sources et crédits</a>';
  $("#nav").innerHTML=h;
}
function markNav(r){$$("#nav a").forEach(function(a){a.classList.toggle("active",a.dataset.r===r);});var act=$('#nav a.active');if(act){var d=act.closest("details");if(d)d.open=true;}}

/* ---------- Pages ---------- */
var OUTILS={fougeres:["🏰 Cas d'étude Fougères","#/fougeres"],carnet:["📒 Carnet de bord","#/carnet"],quiz:["❓ Quiz","#/quiz"],odd:["🎯 Laboratoire des ODD","#/odd"],"svg-mei":["🔎 Grille d'observation","#/observation"],modele:["🧭 Modèle vs réalité","#/modele"],arnis:["🌍 ARNIS","#/arnis"],commandes:["⌨️ Commandes","#/commandes"],numeratie:["📐 Numératie","#/numeratie"],makecode:["🧩 Code Builder","#/makecode"],roles:["👥 Rôles","#/roles"],plan:["🗺️ Plan interactif","#/plan"],energie:["⚡ Chaîne d'énergie","#/energie"],cdv:["♻️ Cycle de vie","#/cdv"],evaluation:["✅ Évaluation","#/evaluation"]};

function pageAccueil(){
  var c=Q.check();
  return '<section class="hero"><div><span class="tag g">Technologie · cycle 4 · 4e et 3e</span><span class="tag v">Minecraft Education</span><span class="tag b">ARNIS</span>'+
  '<h1>Mon quartier durable en 2050</h1><p class="lead">Observer, comprendre, imaginer, concevoir et construire avec Minecraft Education. Les élèves reproduisent leur quartier réel, puis inventent et défendent devant un jury des solutions techniques pour le rendre durable.</p>'+
  '<div class="stat"><div><b>17</b>séances</div><div><b>'+fmt(c.seances)+'</b>en classe</div><div><b>'+fmt(c.formation)+'</b>de formation</div><div><b>9</b>compétences du programme</div></div>'+
  '<div class="btnrow"><a class="btn" href="#/parcours">Découvrir le parcours</a><a class="btn ghost prof-only" href="#/prise-en-main">Je débute avec Minecraft</a><a class="btn ghost eleve-only" href="#/seance/1">Commencer la séance 1</a></div></div>'+
  '<div class="svgbox" style="border:0;background:transparent">'+SVG.hero()+'</div></section>'+
  '<h2>Le parcours en six phases</h2><div class="timeline">'+Q.phases.map(function(p){return '<a class="phase-card" style="--c:'+p.color+'" href="#/phase/'+p.key+'"><span class="k">Phase '+p.n+' · '+fmt(p.classe)+'</span><b>'+p.nom+'</b><span class="t">'+esc(p.titre)+'</span></a>';}).join("")+'</div>'+
  '<div class="grid g2"><div class="card prof-only"><h3>🎓 Espace professeur</h3><p>Ce site forme d\'abord les professeurs de technologie qui débutent avec Minecraft Education. Chaque séance comporte, en mode professeur, l\'intention pédagogique, le déroulé minuté, les phrases clés, les points de vigilance, les erreurs fréquentes, la différenciation et un plan B sans ordinateur.</p><ol><li><a href="#/prise-en-main">Prendre en main Minecraft Education</a></li><li><a href="#/arnis">Générer le quartier de son établissement avec ARNIS</a></li><li><a href="#/maison">Faire l\'atelier d\'initiation</a></li><li><a href="#/formation">Suivre le parcours de formation de 6 h</a></li></ol></div>'+
  '<div class="card"><h3>🧑‍🎓 Espace élève</h3><p>Basculez en <b>mode élève</b> (en haut à droite) pour n\'afficher que ce qui concerne les élèves : situation de départ, problème à résoudre, consignes numérotées en version 4e et 3e, critères de réussite, trace écrite à compléter et coup de pouce.</p><p>Les réponses sont enregistrées <b>sur cet appareil</b> dans le carnet de bord, que l\'on peut exporter et imprimer.</p></div></div>'+
  '<div class="callout"><h4>D\'où vient ce parcours ?</h4>Il reprend la démarche de la séquence <b>« Mon quartier durable en 2050 »</b> de Stéphane Cloâtre (technologie et arts plastiques, collège Jeanne-d\'Arc de Fougères), dont les élèves ont présenté les projets au Conseil départemental d\'Ille-et-Vilaine en 2019. Il l\'adapte à la 4e et à la 3e, au programme de 2024, et remplace le service de l\'IGN par ARNIS pour pouvoir générer n\'importe quel quartier du monde. <a href="#/sources">Crédits complets</a>.</div>'+
  '<div class="callout info no-print"><h4>Un site 100 % hors ligne</h4>Aucune ressource extérieure n\'est nécessaire : textes, fiches, schémas et outils sont dans le site. Il fonctionne ouvert directement depuis une clé USB ou le disque.</div>';
}

function pageParcours(){
  var h='<h1>Vue d\'ensemble du parcours</h1><p class="lead">6 phases, 17 séances, '+fmt(Q.check().seances)+' en classe. Les six phases suivent la séquence originale ; le découpage en séances, les versions 4e / 3e et les outils sont des ajouts.</p><table><tr><th>Phase</th><th>N°</th><th>Séance</th><th>Durée</th><th>Compétences</th></tr>';
  Q.phases.forEach(function(p){var ss=Q.seances.filter(function(s){return s.phase===p.key;});ss.forEach(function(s,i){h+='<tr>'+(i===0?'<td rowspan="'+ss.length+'" style="border-left:6px solid '+p.color+'"><b>'+p.n+'. '+p.nom+'</b><br><small>'+fmt(p.classe)+'</small></td>':'')+'<td>S'+s.id+'</td><td><a href="#/seance/'+s.id+'">'+esc(s.titre)+'</a></td><td>'+fmt(s.duree)+'</td><td>'+s.comp.map(function(c){return 'C'+c;}).join(", ")+'</td></tr>';});});
  h+='<tr><th colspan="3">Total</th><th>'+fmt(Q.check().seances)+'</th><th></th></tr></table>';
  h+='<div class="callout prof prof-only"><h4>Organisation conseillée</h4>En 4e comme en 3e, le projet peut occuper un trimestre à raison de 1 h 30 par semaine. Les séances de 2 h de la phase Réaliser peuvent être scindées. Une co-intervention avec les arts plastiques (intégration paysagère) ou l\'histoire-géographie (évolution de la ville) enrichit le projet, comme dans la séquence originale.</div>';
  return h;
}

function pagePhase(key){
  var p=phaseOf(key);if(!p)return pageNotFound();
  var ss=Q.seances.filter(function(s){return s.phase===key;});
  var h='<div class="crumbs"><a href="#/">Accueil</a> › Phase '+p.n+'</div><h1 style="color:'+p.color+'">Phase '+p.n+' — '+esc(p.titre)+'</h1>'+
  '<p><span class="tag">En classe : '+fmt(p.classe)+'</span><span class="tag prof-only">En formation : '+fmt(p.formation)+'</span></p><p class="lead">'+esc(p.resume)+'</p><div class="question">Problématique de la phase : '+esc(p.pb)+'</div><div class="grid g2">';
  ss.forEach(function(s){h+='<a class="phase-card" style="--c:'+p.color+'" href="#/seance/'+s.id+'"><span class="k">Séance '+s.id+' · '+fmt(s.duree)+'</span><b>'+esc(s.titre)+'</b><span class="t">'+esc(s.q)+'</span></a>';});
  h+='</div>';
  if(key==="modeliser")h+='<div class="callout prof prof-only"><h4>Avant cette phase</h4>Générer le monde du quartier avec <a href="#/arnis">ARNIS</a>, le préparer et le tester sur les postes élèves.</div>';
  return h;
}

function pageSeance(id){
  var s=Q.seances.filter(function(x){return x.id===+id;})[0];if(!s)return pageNotFound();
  var p=phaseOf(s.phase), lvl=Store.get("niveau","both");
  var prev=Q.seances.filter(function(x){return x.id===s.id-1;})[0], next=Q.seances.filter(function(x){return x.id===s.id+1;})[0];
  var h='<div class="crumbs"><a href="#/">Accueil</a> › <a href="#/phase/'+p.key+'">Phase '+p.n+' · '+p.nom+'</a> › Séance '+s.id+'</div>'+
  '<div class="progress" aria-label="Progression dans le parcours"><span style="width:'+Math.round(s.id/17*100)+'%;background:'+p.color+'"></span></div>'+
  '<h1>Séance '+s.id+' — '+esc(s.titre)+'</h1><div class="seance-head"><span class="tag" style="background:'+p.color+';color:#fff;border-color:'+p.color+'">Phase '+p.n+' · '+p.nom+'</span><span class="tag">⏱ '+fmt(s.duree)+'</span>'+s.comp.map(function(c){return '<span class="tag '+(c<4?'b':c<7?'v':'s')+'" title="'+esc(Q.competences[c])+'">C'+c+' · '+Q.themes[c]+'</span>';}).join("")+'</div>'+
  '<div class="question">❓ '+esc(s.q)+'</div><h2>La situation</h2>'+s.situation+
  (s.id===4?'<figure class="svgbox">'+SVG.reseaux()+'<figcaption>Coupe d\'une rue : les réseaux visibles et enterrés.</figcaption></figure>':'')+
  (s.id===12?'<figure class="svgbox">'+SVG.chaine()+'<figcaption>Les quatre fonctions de la chaîne d\'énergie.</figcaption></figure>':'')+
  '<h2>Ce que tu dois faire</h2><div class="btnrow no-print" role="group" aria-label="Niveau affiché">'+[["both","4e et 3e"],["4e","Je suis en 4e"],["3e","Je suis en 3e"]].map(function(o){return '<button class="btn small '+(lvl===o[0]?'':'ghost')+'" data-lvl="'+o[0]+'">'+o[1]+'</button>';}).join("")+'</div>'+
  '<div class="versions" style="'+(lvl!=="both"?'grid-template-columns:1fr':'')+'">'+
  (lvl!=="3e"?'<div class="card"><h3>Version 4e</h3><ol class="steps">'+s.c4.map(function(c){return '<li>'+c+'</li>';}).join("")+'</ol></div>':'')+
  (lvl!=="4e"?'<div class="card v3"><h3>Version 3e</h3><ol class="steps">'+s.c3.map(function(c){return '<li>'+c+'</li>';}).join("")+'</ol></div>':'')+'</div>'+
  '<div class="grid g2"><div class="card"><h3>🎯 Production attendue</h3><p>'+esc(s.production)+'</p></div><div class="card"><h3>✅ Critères de réussite</h3><ul>'+s.criteres.map(function(c){return '<li>'+esc(c)+'</li>';}).join("")+'</ul></div></div>'+
  '<h3>🧰 Ressources de la séance</h3><div class="btnrow">'+s.outils.filter(function(o){return OUTILS[o];}).map(function(o){return '<a class="btn ghost small" href="'+OUTILS[o][1]+'">'+OUTILS[o][0]+'</a>';}).join("")+'</div>'+
  '<details class="hint"><summary>💡 Coup de pouce</summary>'+s.hint+'</details>'+
  '<h2>📒 Trace écrite (carnet de bord)</h2><div class="card">'+s.trace.map(function(t){return field(t.id,t.label,4);}).join("")+'</div>'+
  '<div class="prof-block prof-only"><h3>🎓 Fiche professeur</h3>'+
  '<p><b>Intention pédagogique.</b> '+esc(s.prof.intention)+'</p>'+
  '<h4>Déroulé minuté</h4><table><tr><th style="width:80px">Durée</th><th>Activité</th></tr>'+s.prof.deroule.map(function(d){return '<tr><td>'+d[0]+' min</td><td>'+esc(d[1])+'</td></tr>';}).join("")+'</table>'+
  '<p><b>À dire.</b> <i>'+esc(s.prof.dire)+'</i></p><p><b>Vigilance didactique.</b> '+esc(s.prof.vigilance)+'</p><p><b>Erreurs fréquentes.</b> '+esc(s.prof.erreurs)+'</p><p><b>Différenciation.</b> '+esc(s.prof.diff)+'</p><p><b>Plan B sans ordinateur.</b> '+esc(s.prof.planB)+'</p>'+
  '<p><span class="legend-orig">Origine</span> '+esc(s.orig)+'</p>'+
  '<p><b>Compétences visées :</b></p><ul>'+s.comp.map(function(c){return '<li>C'+c+' — '+esc(Q.competences[c])+'</li>';}).join("")+'</ul></div>'+
  '<div class="pager">'+(prev?'<a class="btn ghost" href="#/seance/'+prev.id+'">← S'+prev.id+' '+esc(prev.titre)+'</a>':'<span></span>')+(next?'<a class="btn" href="#/seance/'+next.id+'">S'+next.id+' '+esc(next.titre)+' →</a>':'<a class="btn" href="#/evaluation">Évaluation →</a>')+'</div>';
  return h;
}

function pageNotFound(){return '<h1>Page introuvable</h1><p><a href="#/">Retour à l\'accueil</a></p>';}

/* ---------- OUTIL : Carnet de bord ---------- */
function pageCarnet(){
  var h='<h1>📒 Carnet de bord</h1><p class="lead">Toutes tes réponses sont enregistrées automatiquement <b>sur cet appareil</b>. Pense à exporter ton carnet à la fin de chaque séance si tu changes d\'ordinateur.</p>'+
  '<div class="card grid g3">'+inputField("nom","Nom(s)")+inputField("classe","Classe")+inputField("equipe","Équipe / quartier")+'</div>'+
  '<div class="btnrow no-print"><button class="btn" id="exJson">⬇ Exporter (JSON)</button><button class="btn ghost" id="exTxt">⬇ Exporter (texte)</button><label class="btn ghost" style="margin:0;font-weight:400">⬆ Importer<input type="file" id="imJson" accept=".json,application/json" hidden></label><button class="btn ghost" onclick="window.print()">🖨 Imprimer</button><button class="btn danger" id="reset">Effacer le carnet</button></div>';
  Q.phases.forEach(function(p){h+='<h2 style="color:'+p.color+'">Phase '+p.n+' — '+esc(p.nom)+'</h2>';Q.seances.filter(function(s){return s.phase===p.key;}).forEach(function(s){h+='<div class="card"><h3><a href="#/seance/'+s.id+'">S'+s.id+' · '+esc(s.titre)+'</a></h3>'+s.trace.map(function(t){return field(t.id,t.label,3);}).join("")+'</div>';});});
  h+='<h2>Autres productions</h2><div class="card">'+field("cdv_arg","Choix argumenté des matériaux (cycle de vie)",3)+field("energie_3e","Schéma-bloc de notre chaîne d\'énergie (3e)",3)+'</div>';
  return h;
}
function bindCarnet(){
  $("#exJson").onclick=function(){download("carnet-quartier-2050.json",JSON.stringify(Store.all(),null,2),"application/json");};
  $("#exTxt").onclick=function(){download("carnet-quartier-2050.txt",carnetTexte());};
  $("#imJson").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);Object.keys(o).forEach(function(k){if(k!=="mode")Store.set(k,o[k]);});toast("Carnet importé");route();}catch(err){toast("Fichier invalide");}};r.readAsText(f);};
  $("#reset").onclick=function(){if(confirmLite("Effacer toutes les réponses de cet appareil ?")){Object.keys(Store.all()).forEach(function(k){if(k!=="mode")Store.del(k);});route();toast("Carnet effacé");}};
}
function confirmLite(msg){var b=$("#reset");if(b.dataset.armed){delete b.dataset.armed;return true;}b.dataset.armed="1";b.textContent="Cliquer à nouveau pour confirmer";setTimeout(function(){if(b){delete b.dataset.armed;b.textContent="Effacer le carnet";}},3000);return false;}
function carnetTexte(){
  var t="MON QUARTIER DURABLE EN 2050 — CARNET DE BORD\nNom(s) : "+Store.get("f:nom","")+"\nClasse : "+Store.get("f:classe","")+"\nÉquipe : "+Store.get("f:equipe","")+"\n\n";
  Q.seances.forEach(function(s){t+="=== Séance "+s.id+" — "+s.titre+" ===\n";s.trace.forEach(function(x){t+="> "+x.label+"\n"+(Store.get("f:"+x.id,"")||"(vide)")+"\n\n";});});
  t+="=== Matériaux ===\n"+Store.get("f:cdv_arg","")+"\n\n=== Chaîne d'énergie ===\n"+Store.get("f:energie_3e","")+"\n";
  return t;
}

/* ---------- OUTIL : Grille d'observation ---------- */
function pageObservation(){
  var rows="";for(var i=1;i<=6;i++){rows+='<tr>'+["obs","fonc","imp","amel","photo"].map(function(c){return '<td><textarea data-fid="obs_'+c+i+'" rows="2" aria-label="'+c+' '+i+'">'+esc(Store.get("f:obs_"+c+i,""))+'</textarea></td>';}).join("")+'</tr>';}
  return '<h1>🔎 Grille d\'observation du quartier</h1><p class="lead">Séance 6. Chaque binôme observe un thème. Note ce que tu vois avant de donner ton avis.</p>'+
  '<div class="card"><label for="f_obs_theme">Mon thème</label><select id="f_obs_theme" data-fid="obs_theme">'+["","Transports et mobilité","Énergie","Eau (potable, usée, pluviale)","Nature et biodiversité","Bâtiments et logements"].map(function(o){return '<option'+(Store.get("f:obs_theme","")===o?' selected':'')+'>'+o+'</option>';}).join("")+'</select>'+
  '<p><span class="tag">Matière</span><span class="tag">Énergie</span><span class="tag">Information</span> Pour chaque observation, demande-toi ce qui circule : de la matière, de l\'énergie ou de l\'information ?</p></div>'+
  '<div style="overflow:auto"><table><tr><th>Ce que j\'observe (et où)</th><th>À quoi ça sert (fonction)</th><th>Impact (positif ou négatif)</th><th>Amélioration possible</th><th>N° photo</th></tr>'+rows+'</table></div>'+
  '<div class="card">'+field("obs_ost","(3e) Le système technique étudié : entrées, sorties, interactions avec les usagers et l\'environnement",4)+field("obs_mesure","(3e) Une mesure ou une estimation chiffrée",2)+'</div><div class="btnrow no-print"><button class="btn ghost" onclick="window.print()">🖨 Imprimer la grille</button></div>';
}

/* ---------- OUTIL : Modèle vs réalité ---------- */
function pageModele(){
  var rows="";for(var i=1;i<=6;i++){rows+='<tr>'+["el","monde","reel","ecart"].map(function(c){return '<td><textarea data-fid="mod_'+c+i+'" rows="2" aria-label="'+c+' '+i+'">'+esc(Store.get("f:mod_"+c+i,""))+'</textarea></td>';}).join("")+'</tr>';}
  return '<h1>🧭 Modèle vs réalité</h1><p class="lead">Séance 7. Le monde généré par ARNIS est un <b>modèle</b> calculé à partir de données. Compare-le à ce que tu as observé.</p>'+
  '<div class="card grid g3">'+[1,2,3].map(function(i){return inputField("coord"+i,"Lieu "+i+" : nom et coordonnées X Y Z","ex. : entrée du collège — 112 / 68 / −40");}).join("")+'</div>'+
  '<div style="overflow:auto"><table><tr><th>Élément</th><th>Dans le monde Minecraft</th><th>Dans la réalité (enquête, photo, plan)</th><th>Écart et explication</th></tr>'+rows+'</table></div>'+
  '<div class="callout"><h4>Pour t\'aider à expliquer les écarts</h4><ul><li><b>Absent</b> : la donnée n\'existe pas dans OpenStreetMap.</li><li><b>Simplifié</b> : la carte décrit surtout l\'emprise au sol, pas les façades ni les toits.</li><li><b>Hauteur fausse</b> : la hauteur n\'est pas renseignée, le logiciel en choisit une par défaut.</li><li><b>Changement récent</b> : la carte n\'est pas à jour.</li></ul></div>'+
  '<figure class="svgbox">'+SVG.coords()+'</figure>';
}

/* ---------- OUTIL : Plan interactif ---------- */
var PLAN_T=[
 {k:"vide",n:"Terrain nu",c:"#efe9d8",perm:true},{k:"voirie",n:"Voirie, parking",c:"#9aa09a"},{k:"douce",n:"Mobilité douce (piste, voie verte)",c:"#d9a3c6"},
 {k:"logement",n:"Logements",c:"#d98c5f"},{k:"equip",n:"Équipement public",c:"#7d93c9"},{k:"commerce",n:"Commerces, activités",c:"#c9a24a"},
 {k:"friche",n:"Friche, bâtiment désaffecté",c:"#6e6259"},{k:"vert",n:"Espace vert, parc",c:"#6fb35a",perm:true},{k:"agri",n:"Agriculture urbaine",c:"#a8c94a",perm:true},
 {k:"eau",n:"Eau (rivière, mare)",c:"#5aa7d6",perm:true},{k:"energie",n:"Production d'énergie",c:"#f2c94c"}];
var PW=48, PH=32, CELL_M=10;
function planInitial(){
  var g=[],x,y;for(y=0;y<PH;y++){g.push([]);for(x=0;x<PW;x++)g[y].push("vide");}
  function r(x0,y0,x1,y1,t){for(var yy=y0;yy<=y1;yy++)for(var xx=x0;xx<=x1;xx++)if(g[yy]&&g[yy][xx]!==undefined)g[yy][xx]=t;}
  r(0,13,47,14,"voirie");r(20,0,21,31,"voirie");
  for(x=0;x<PW;x++){var yr=26+Math.round(2*Math.sin(x/6));r(x,yr,x,yr+2,"eau");}
  r(26,2,40,10,"friche");r(42,3,46,9,"commerce");r(2,2,16,10,"logement");r(4,16,14,23,"equip");r(16,16,18,23,"voirie");
  for(var i=0;i<6;i++){r(24+i*4,17,26+i*4,19,"logement");r(24+i*4,21,26+i*4,23,"logement");}
  r(0,24,47,24,"vide");r(8,25,12,25,"vert");r(0,30,47,31,"vert");
  return g;
}
function pagePlan(){
  return '<h1>🗺️ Plan interactif du quartier</h1><p class="lead">Quartier fictif « Les Tilleuls » (secours si ARNIS n\'est pas disponible) ou base pour reporter le plan de ton propre quartier. 1 case = '+CELL_M+' m × '+CELL_M+' m = '+(CELL_M*CELL_M)+' m². Choisis un usage dans la palette, puis clique ou glisse sur le plan.</p>'+
  '<div class="plan-wrap"><div><canvas id="planCanvas" width="960" height="640" aria-label="Plan du quartier, grille de 48 par 32 cases"></canvas>'+
  '<div class="btnrow no-print"><button class="btn ghost small" id="pReset">↺ État initial</button><button class="btn ghost small" id="pSnap">📌 Mémoriser comme « avant »</button><button class="btn ghost small" id="pPng">⬇ Image PNG</button></div></div>'+
  '<div><div class="palette" id="palette">'+PLAN_T.map(function(t,i){return '<button data-t="'+t.k+'" aria-pressed="'+(i===3?'true':'false')+'"><i style="background:'+t.c+'"></i>'+t.n+'</button>';}).join("")+'</div>'+
  '<div class="card" style="margin-top:.8rem"><h3 style="margin-top:0">Indicateurs</h3><div class="kpi" id="kpi"></div></div></div></div>'+
  '<h2>Avant / après</h2><div id="compare"></div>'+
  '<div class="callout"><h4>Questions pour la conception (séances 11 et 16)</h4><ul><li>Quelle part du quartier est imperméabilisée (voirie, bâtiments) ? Pourquoi est-ce un problème quand il pleut fort ?</li><li>Où placer les espaces verts pour qu\'ils profitent au plus grand nombre de logements ?</li><li>Que faire de la friche industrielle ? (À Fougères, des usines ont été reconverties en logements, cinéma, maison de retraite.)</li></ul></div>';
}
function bindPlan(){
  var cv=$("#planCanvas"),ctx=cv.getContext("2d"),cur="logement",down=false;
  var g=Store.get("plan",null)||planInitial();
  var col={};PLAN_T.forEach(function(t){col[t.k]=t.c;});
  function draw(){var cw=cv.width/PW,ch=cv.height/PH;for(var y=0;y<PH;y++)for(var x=0;x<PW;x++){ctx.fillStyle=col[g[y][x]]||"#fff";ctx.fillRect(x*cw,y*ch,cw,ch);}ctx.strokeStyle="rgba(0,0,0,.08)";for(var i=0;i<=PW;i++){ctx.beginPath();ctx.moveTo(i*cw,0);ctx.lineTo(i*cw,cv.height);ctx.stroke();}for(var j=0;j<=PH;j++){ctx.beginPath();ctx.moveTo(0,j*ch);ctx.lineTo(cv.width,j*ch);ctx.stroke();}
    ctx.fillStyle="#222";ctx.font="bold 16px system-ui";ctx.fillText("N ↑",cv.width-48,22);ctx.fillRect(12,cv.height-18,cw*10,5);ctx.font="13px system-ui";ctx.fillText("100 m",12,cv.height-24);kpi();}
  function stats(grid){var c={};PLAN_T.forEach(function(t){c[t.k]=0;});grid.forEach(function(r){r.forEach(function(v){c[v]++;});});return c;}
  function kpi(){var c=stats(g),tot=PW*PH,perm=0;PLAN_T.forEach(function(t){if(t.perm)perm+=c[t.k];});
    $("#kpi").innerHTML=PLAN_T.map(function(t){return '<span><i style="display:inline-block;width:10px;height:10px;background:'+t.c+'"></i> '+t.n+'</span><b>'+(c[t.k]*CELL_M*CELL_M).toLocaleString("fr-FR")+' m²</b>';}).join("")+'<span><b>Surface perméable</b></span><b>'+Math.round(perm/tot*100)+' %</b><span><b>Espaces verts + agriculture</b></span><b>'+Math.round((c.vert+c.agri)/tot*100)+' %</b>';
    Store.set("plan",g);compare();}
  function compare(){var b=Store.get("planAvant",null);if(!b){$("#compare").innerHTML='<p>Clique sur « Mémoriser comme avant » pour garder l\'état initial de ton quartier et comparer ensuite avec ton projet 2050.</p>';return;}
    var ca=stats(b),cn=stats(g);$("#compare").innerHTML='<table><tr><th>Usage</th><th>Avant (m²)</th><th>2050 (m²)</th><th>Évolution</th></tr>'+PLAN_T.map(function(t){var d=(cn[t.k]-ca[t.k])*CELL_M*CELL_M;return '<tr><td>'+t.n+'</td><td>'+(ca[t.k]*100).toLocaleString("fr-FR")+'</td><td>'+(cn[t.k]*100).toLocaleString("fr-FR")+'</td><td>'+(d>0?"+":"")+d.toLocaleString("fr-FR")+'</td></tr>';}).join("")+'</table>';}
  function paint(e){var r=cv.getBoundingClientRect();var x=Math.floor((e.clientX-r.left)/r.width*PW),y=Math.floor((e.clientY-r.top)/r.height*PH);if(x>=0&&y>=0&&x<PW&&y<PH&&g[y][x]!==cur){g[y][x]=cur;draw();}}
  cv.addEventListener("pointerdown",function(e){down=true;cv.setPointerCapture(e.pointerId);paint(e);});
  cv.addEventListener("pointermove",function(e){if(down)paint(e);});
  cv.addEventListener("pointerup",function(){down=false;});
  $$("#palette button").forEach(function(b){b.onclick=function(){cur=b.dataset.t;$$("#palette button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});};});
  $("#pReset").onclick=function(){g=planInitial();draw();toast("Plan réinitialisé");};
  $("#pSnap").onclick=function(){Store.set("planAvant",JSON.parse(JSON.stringify(g)));compare();toast("État « avant » mémorisé");};
  $("#pPng").onclick=function(){var a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="plan-quartier-2050.png";document.body.appendChild(a);a.click();a.remove();};
  draw();
}

/* ---------- OUTIL : Numératie ---------- */
var BUDGET=[["Panneau photovoltaïque (1 m²)",250],["Mètre carré de toit végétalisé",100],["Arbre planté",400],["Récupérateur d'eau de pluie (10 m³)",3000],["Station de 10 vélos électriques",25000],["Mètre carré de logement neuf",2000],["Mètre carré de réhabilitation de friche",1200],["Composteur collectif",1500],["Éolienne de toit",8000],["Mètre de piste cyclable",300]];
function pageNumeratie(){
  return '<h1>📐 Laboratoire de numératie</h1><p class="lead">Échelles, conversions, quantités de blocs et budget. Rappel : dans Minecraft, <b>1 bloc = 1 m</b>.</p>'+
  '<div class="grid g2">'+
  '<div class="card"><h3>1. Du plan à la réalité</h3><label>Longueur mesurée sur le plan (cm)</label><input type="number" id="n1a" value="12" step="0.1"><label>Échelle 1 / …</label><input type="number" id="n1b" value="1000"><p id="n1r" class="score"></p><p>Calcul : longueur réelle = longueur sur le plan × échelle.</p></div>'+
  '<div class="card"><h3>2. Hauteur estimée avec une porte</h3><label>Nombre de hauteurs de porte dans la façade</label><input type="number" id="n2a" value="5" step="0.5"><label>Hauteur d\'une porte (m)</label><input type="number" id="n2b" value="2.3" step="0.05"><p id="n2r" class="score"></p><p>C\'est un raisonnement de <b>proportionnalité</b>.</p></div>'+
  '<div class="card"><h3>3. Mesurer avec les coordonnées</h3><div class="grid g2"><div><label>X₁</label><input type="number" id="n3a" value="10"></div><div><label>X₂</label><input type="number" id="n3b" value="24"></div></div><p id="n3r" class="score"></p><p>Longueur = |X₂ − X₁| + 1 (on compte les deux blocs des extrémités).</p></div>'+
  '<div class="card"><h3>4. Combien de blocs pour les murs ?</h3><div class="grid g3"><div><label>Longueur</label><input type="number" id="n4a" value="12"></div><div><label>Largeur</label><input type="number" id="n4b" value="8"></div><div><label>Hauteur</label><input type="number" id="n4c" value="5"></div></div><p id="n4r"></p></div>'+
  '<div class="card"><h3>5. Emprise d\'une zone ARNIS</h3><div class="grid g2"><div><label>Largeur (m)</label><input type="number" id="n5a" value="600"></div><div><label>Longueur (m)</label><input type="number" id="n5b" value="450"></div></div><p id="n5r"></p></div>'+
  '<div class="card"><h3>6. Écart de mesure</h3><div class="grid g2"><div><label>Mesure réelle (m)</label><input type="number" id="n6a" value="15"></div><div><label>Mesure dans Minecraft (blocs)</label><input type="number" id="n6b" value="14"></div></div><p id="n6r" class="score"></p></div>'+
  '</div><h2>7. Budget fictif du projet</h2><p>Prix <b>fictifs et arrondis</b>, pour raisonner sur des ordres de grandeur. Budget alloué à l\'équipe : <input type="number" id="bTot" value="'+Store.get("bTot",500000)+'" style="width:140px;display:inline-block"> €</p>'+
  '<table><tr><th>Élément</th><th>Prix unitaire</th><th>Quantité</th><th>Sous-total</th></tr>'+BUDGET.map(function(b,i){return '<tr><td>'+b[0]+'</td><td>'+b[1].toLocaleString("fr-FR")+' €</td><td><input type="number" min="0" class="bq" data-i="'+i+'" value="'+(Store.get("bq"+i,0))+'" style="width:100px"></td><td id="bs'+i+'"></td></tr>';}).join("")+'<tr><th colspan="3">Total</th><th id="bT"></th></tr></table><p id="bMsg"></p>';
}
function bindNumeratie(){
  function v(id){return parseFloat($("#"+id).value)||0;}
  function nf(x,d){return x.toLocaleString("fr-FR",{maximumFractionDigits:d==null?2:d});}
  function up(){
    var r1=v("n1a")*v("n1b")/100;$("#n1r").textContent=nf(r1)+" m = "+Math.round(r1)+" blocs";
    $("#n2r").textContent="≈ "+nf(v("n2a")*v("n2b"))+" m ≈ "+Math.round(v("n2a")*v("n2b"))+" blocs";
    $("#n3r").textContent=(Math.abs(v("n3b")-v("n3a"))+1)+" blocs";
    var L=v("n4a"),l=v("n4b"),h=v("n4c"),murs=Math.max(0,(2*L+2*l-4)*h),boite=L*l*h-Math.max(0,L-2)*Math.max(0,l-2)*Math.max(0,h-2);
    $("#n4r").innerHTML="Murs seuls : <b>"+nf(murs,0)+" blocs</b> ((2L + 2l − 4) × h)<br>Avec sol et plafond (boîte creuse) : <b>"+nf(boite,0)+" blocs</b><br>Soit environ "+Math.ceil(murs/64)+" piles de 64 pour les murs.";
    var s=v("n5a")*v("n5b");$("#n5r").innerHTML="<b>"+nf(v("n5a"),0)+" × "+nf(v("n5b"),0)+" blocs</b> au sol · surface "+nf(s/10000,1)+" ha ("+nf(s/1e6,3)+" km²)<br>"+(s>1e6?'<span style="color:#b4442f">⚠ Zone très grande : génération longue et monde lourd. Réduisez l\'emprise.</span>':'<span style="color:#2f7d4f">✓ Emprise raisonnable pour la classe.</span>');
    var re=v("n6a"),mc=v("n6b");$("#n6r").textContent=re?("Écart : "+nf(mc-re)+" m ("+nf((mc-re)/re*100,1)+" %)"):"";
    var tot=0;BUDGET.forEach(function(b,i){var q=parseFloat($('.bq[data-i="'+i+'"]').value)||0;Store.set("bq"+i,q);var st=q*b[1];tot+=st;$("#bs"+i).textContent=st.toLocaleString("fr-FR")+" €";});
    var B=v("bTot");Store.set("bTot",B);$("#bT").textContent=tot.toLocaleString("fr-FR")+" €";$("#bMsg").innerHTML=tot>B?'<b style="color:#b4442f">Dépassement de '+(tot-B).toLocaleString("fr-FR")+' € : il faut faire des choix ou trouver des partenaires.</b>':'<b style="color:#2f7d4f">Budget respecté. Reste : '+(B-tot).toLocaleString("fr-FR")+' €.</b>';
  }
  $$("main input").forEach(function(i){i.addEventListener("input",up);});up();
}

/* ---------- OUTIL : ODD ---------- */
function pageODD(){
  return '<h1>🎯 Laboratoire des ODD</h1><p class="lead">Les 17 objectifs de développement durable adoptés par l\'ONU en 2015, avec une question de conception pour ton quartier. Les objectifs entourés d\'un cadre sont ceux retenus dans la séquence originale de Fougères.</p>'+
  '<div class="odd-grid">'+Q.odd.map(function(o){return '<button class="odd'+(Q.oddFocus.indexOf(o.n)>=0?' focus':'')+'" style="background:'+o.c+'" data-n="'+o.n+'"><b>'+o.n+'</b><span>'+esc(o.t)+'</span></button>';}).join("")+'</div>'+
  '<div class="card" id="oddDetail" style="margin-top:1rem"><p>Clique sur un objectif pour l\'explorer.</p></div>'+
  '<div class="callout"><h4>La légende du colibri</h4>Lors d\'un immense incendie de forêt, tous les animaux regardent, impuissants. Seul un petit colibri fait des allers-retours pour jeter quelques gouttes d\'eau sur le feu. Le tatou se moque : « Ce n\'est pas avec ces gouttes que tu vas éteindre le feu ! » Le colibri répond : « Je le sais, mais je fais ma part. »</div>'+
  '<div class="card">'+field("s5a","Mes 3 ODD et mes idées ou questions (séance 5)",4)+'</div>';
}
function bindODD(){$$(".odd").forEach(function(b){b.onclick=function(){var o=Q.odd[+b.dataset.n-1];$("#oddDetail").innerHTML='<h2 style="margin-top:0;color:'+o.c+'">ODD '+o.n+' — '+esc(o.t)+'</h2><p><b>Objectif :</b> '+esc(o.d)+'</p><p class="question">Question de conception : '+esc(o.q)+'</p><p><b>Exemples de solutions :</b> '+esc(o.ex)+'</p>';$("#oddDetail").scrollIntoView({behavior:"smooth",block:"nearest"});};});}

/* ---------- OUTIL : Chaîne d'énergie ---------- */
function pageEnergie(){
  var k=Store.get("chaine","lampadaire");
  return '<h1>⚡ Constructeur de chaîne d\'énergie</h1><p class="lead">Séance 12. Choisis une solution, puis place chaque élément dans la bonne fonction : <b>glisse-dépose</b> l\'étiquette, ou clique sur l\'étiquette puis sur la case (sur tablette).</p>'+
  '<figure class="svgbox">'+SVG.chaine()+'</figure>'+
  '<label for="chSel">Solution étudiée</label><select id="chSel">'+Q.chaines.map(function(c){return '<option value="'+c.k+'"'+(c.k===k?' selected':'')+'>'+esc(c.nom)+'</option>';}).join("")+'</select>'+
  '<div id="chTiles" class="card" style="margin-top:.8rem" aria-label="Étiquettes à placer"></div><div class="chain" id="chSlots"></div>'+
  '<div class="btnrow"><button class="btn" id="chCheck">Vérifier</button><button class="btn ghost" id="chReset">Recommencer</button></div><div id="chRes"></div>'+
  '<div class="card">'+field("energie_3e","(3e) Le schéma-bloc de la chaîne d\'énergie de NOTRE solution, avec les formes d\'énergie entre les blocs",4)+'</div>';
}
function bindEnergie(){
  var sel=null;
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function build(){
    var c=Q.chaines.filter(function(x){return x.k===$("#chSel").value;})[0];Store.set("chaine",c.k);
    var tiles=Q.chainesFonctions.map(function(f){return c.fn[f[0]];});
    var others=Q.chaines.filter(function(x){return x.k!==c.k;});var d=others[Math.floor(Math.random()*others.length)];tiles.push(d.fn.convertir);
    $("#chTiles").innerHTML='<b>Étiquettes :</b><br>'+shuffle(tiles).map(function(t){return '<span class="tile" draggable="true">'+esc(t)+'</span>';}).join("");
    $("#chSlots").innerHTML=Q.chainesFonctions.map(function(f){return '<div><div class="head">'+f[1]+'</div><div class="slot" data-f="'+f[0]+'" tabindex="0">déposer ici</div></div>';}).join("");
    $("#chRes").innerHTML="";
    $$(".tile").forEach(function(t){t.addEventListener("dragstart",function(e){e.dataTransfer.setData("text/plain",t.textContent);sel=t;});t.onclick=function(){$$(".tile").forEach(function(x){x.classList.remove("sel");});t.classList.add("sel");sel=t;};});
    $$(".slot").forEach(function(s){s.addEventListener("dragover",function(e){e.preventDefault();});s.addEventListener("drop",function(e){e.preventDefault();put(s);});s.onclick=function(){if(sel)put(s);};});
    function put(s){if(!sel)return;if(s.dataset.v){var back=document.createElement("span");back.className="tile";back.draggable=true;back.textContent=s.dataset.v;$("#chTiles").appendChild(back);back.onclick=function(){$$(".tile").forEach(function(x){x.classList.remove("sel");});back.classList.add("sel");sel=back;};back.addEventListener("dragstart",function(e){e.dataTransfer.setData("text/plain",back.textContent);sel=back;});}
      s.dataset.v=sel.textContent;s.textContent=sel.textContent;s.classList.remove("ok","ko");sel.remove();sel=null;}
    $("#chCheck").onclick=function(){var ok=0;$$(".slot").forEach(function(s){var good=s.dataset.v===c.fn[s.dataset.f];s.classList.toggle("ok",good);s.classList.toggle("ko",!good);if(good)ok++;});
      $("#chRes").innerHTML='<div class="callout '+(ok===4?'':'warn')+'"><h4>'+ok+' / 4 bien placés</h4>'+(ok===4?'<p><b>Formes d\'énergie :</b> '+esc(c.formes)+'</p>':'<p>Indice : « convertir » transforme une forme d\'énergie en une autre ; « transmettre » transporte une énergie mécanique sans la transformer.</p>')+'</div>';};
  }
  $("#chSel").onchange=build;$("#chReset").onclick=build;build();
}

/* ---------- OUTIL : Cycle de vie ---------- */
function pageCdv(){
  var a=Store.get("cdvA","beton"),b=Store.get("cdvB","bois");
  function opt(v){return Q.materiaux.map(function(m){return '<option value="'+m.k+'"'+(m.k===v?' selected':'')+'>'+esc(m.nom)+'</option>';}).join("");}
  return '<h1>♻️ Comparateur de cycle de vie des matériaux</h1><p class="lead">Séance 12. Compare deux matériaux étape par étape. Plus la barre est longue, plus l\'impact environnemental de l\'étape est fort.</p>'+
  '<div class="callout warn">Indices <b>qualitatifs et pédagogiques</b> (faible, moyen, fort), destinés à raisonner. Ce ne sont pas des résultats d\'analyse de cycle de vie certifiés : l\'impact réel dépend de l\'origine, du transport et de l\'usage.</div>'+
  '<div class="grid g2"><div><label for="cA">Matériau A</label><select id="cA">'+opt(a)+'</select></div><div><label for="cB">Matériau B</label><select id="cB">'+opt(b)+'</select></div></div><div id="cdvOut"></div>'+
  '<div class="card">'+field("cdv_arg","Notre choix de matériaux, argumenté à partir du cycle de vie",4)+'</div>';
}
function bindCdv(){
  function up(){var A=Q.materiaux.filter(function(m){return m.k===$("#cA").value;})[0],B=Q.materiaux.filter(function(m){return m.k===$("#cB").value;})[0];Store.set("cdvA",A.k);Store.set("cdvB",B.k);
    var lab=["","faible","moyen","fort"];
    var h='<table><tr><th>Étape</th><th>'+esc(A.nom)+'</th><th>'+esc(B.nom)+'</th></tr>'+Q.etapesCdv.map(function(e,i){return '<tr><td>'+e+'</td><td><div class="bar" style="width:'+(A.v[i]*33)+'%;background:'+(A.v[i]===3?'#b4442f':A.v[i]===2?'#c98b2c':'#2f7d4f')+'"></div><small>'+lab[A.v[i]]+'</small></td><td><div class="bar" style="width:'+(B.v[i]*33)+'%;background:'+(B.v[i]===3?'#b4442f':B.v[i]===2?'#c98b2c':'#2f7d4f')+'"></div><small>'+lab[B.v[i]]+'</small></td></tr>';}).join("");
    var sa=A.v.reduce(function(x,y){return x+y;},0),sb=B.v.reduce(function(x,y){return x+y;},0);
    h+='<tr><th>Indice total (5 = faible, 15 = fort)</th><th>'+sa+'</th><th>'+sb+'</th></tr></table><div class="grid g2"><div class="card"><b>'+esc(A.nom)+'</b><p>'+esc(A.note)+'</p></div><div class="card"><b>'+esc(B.nom)+'</b><p>'+esc(B.note)+'</p></div></div>';
    $("#cdvOut").innerHTML=h;}
  $("#cA").onchange=up;$("#cB").onchange=up;up();
}

/* ---------- OUTIL : Rôles ---------- */
function pageRoles(){
  return '<h1>👥 Les rôles dans l\'équipe</h1><p class="lead">Chaque équipe compte quatre rôles complémentaires (d\'après la séquence originale de S. Cloâtre). Dans une équipe de plus de quatre, un rôle peut être tenu à deux ; dans une équipe plus petite, un élève cumule deux rôles.</p>'+
  '<div class="grid g2">'+Q.roles.map(function(r){return '<div class="role" style="border-top:6px solid '+r.c+'"><h3 style="color:'+r.c+'">'+esc(r.nom)+'</h3><p>'+esc(r.mission)+'</p><ul>'+r.taches.map(function(t){return '<li>'+esc(t)+'</li>';}).join("")+'</ul><p><b>Livrable :</b> '+esc(r.livrable)+'</p>'+inputField("role_"+r.k,"Qui tient ce rôle dans mon équipe ?")+'</div>';}).join("")+'</div>'+
  '<div class="callout"><h4>Règle d\'or</h4>Pendant la construction, celui qui construit et celui qui lit le plan <b>échangent leurs rôles à chaque étape</b>.</div>';
}

/* ---------- OUTIL : Évaluation ---------- */
var CRIT=[["Démarche : diagnostic et cahier des charges",3],["Solution technique : pertinence au regard des ODD choisis",4],["Énergie et matériaux : chaîne d'énergie, cycle de vie",3],["Réalisation dans Minecraft et tests",4],["Arguments pertinents, clairs, bien construits, vocabulaire adapté",3],["Présentation : images pertinentes, message clair et percutant, originalité",3]];
var NIV=[["Insuffisant",0.25],["Fragile",0.5],["Satisfaisant",0.75],["Très bien",1]];
function pageEvaluation(){
  function grid(who){return '<table><tr><th>Critère</th><th>Points</th>'+NIV.map(function(n){return '<th>'+n[0]+'</th>';}).join("")+'</tr>'+CRIT.map(function(c,i){var cur=Store.get("ev_"+who+i,-1);return '<tr><td>'+esc(c[0])+'</td><td>/'+c[1]+'</td>'+NIV.map(function(n,j){return '<td style="text-align:center"><input type="radio" name="ev_'+who+i+'" value="'+j+'"'+(cur===j?' checked':'')+' aria-label="'+n[0]+'"></td>';}).join("")+'</tr>';}).join("")+'</table><p>Note : <span class="score" id="sc_'+who+'">–</span> / 20</p>';}
  return '<h1>✅ Évaluation du projet</h1><p class="lead">Compte rendu de l\'équipe (d\'après la grille d\'analyse de la séquence originale), auto-évaluation et grille du jury.</p>'+
  '<h2>1. Compte rendu de l\'équipe</h2><div class="card">'+inputField("ev_nomc","Nom de notre construction")+field("ev_desc","Décrivez votre construction en quelques mots",3)+field("ev_theme","En quoi est-elle en adéquation avec le thème « un quartier plus durable en 2050 » ?",3)+
  '<p><b>Objectifs de développement durable abordés :</b></p><div class="grid g3">'+Q.odd.map(function(o){return '<label style="font-weight:400"><input type="checkbox" class="evodd" data-n="'+o.n+'"'+(Store.get("evodd"+o.n,false)?' checked':'')+'> '+o.n+'. '+esc(o.t)+'</label>';}).join("")+'</div>'+
  field("ev_expl","Expliquez en quoi votre construction respecte chacun des objectifs cochés",5)+'</div>'+
  '<h2>2. Auto-évaluation de l\'équipe</h2><div class="card">'+grid("auto")+'</div>'+
  '<h2>3. Grille du jury</h2><div class="card prof-only">'+grid("jury")+field("ev_jury","Appréciation du jury",3)+'</div><p class="eleve-only">La grille du jury est remplie par le professeur et le jury.</p>'+
  '<div class="btnrow no-print"><button class="btn" id="evExp">⬇ Exporter l\'évaluation (texte)</button><button class="btn ghost" onclick="window.print()">🖨 Imprimer</button></div>';
}
function bindEvaluation(){
  function score(who){var t=0,all=true;CRIT.forEach(function(c,i){var v=Store.get("ev_"+who+i,-1);if(v<0)all=false;else t+=c[1]*NIV[v][1];});var el=$("#sc_"+who);if(el)el.textContent=all?t.toLocaleString("fr-FR",{maximumFractionDigits:1}):(t?t.toLocaleString("fr-FR",{maximumFractionDigits:1})+" (partiel)":"–");return t;}
  $$('input[type=radio][name^="ev_"]').forEach(function(r){r.onchange=function(){Store.set(r.name,+r.value);score("auto");score("jury");};});
  $$(".evodd").forEach(function(c){c.onchange=function(){Store.set("evodd"+c.dataset.n,c.checked);};});
  score("auto");score("jury");
  $("#evExp").onclick=function(){var t="ÉVALUATION — MON QUARTIER DURABLE EN 2050\nÉquipe : "+Store.get("f:equipe","")+"\nConstruction : "+Store.get("f:ev_nomc","")+"\n\nDescription : "+Store.get("f:ev_desc","")+"\n\nAdéquation au thème : "+Store.get("f:ev_theme","")+"\n\nODD : "+Q.odd.filter(function(o){return Store.get("evodd"+o.n,false);}).map(function(o){return o.n+" "+o.t;}).join(", ")+"\n\nExplications : "+Store.get("f:ev_expl","")+"\n\n";
    ["auto","jury"].forEach(function(w){t+=(w==="auto"?"AUTO-ÉVALUATION":"JURY")+"\n";CRIT.forEach(function(c,i){var v=Store.get("ev_"+w+i,-1);t+="- "+c[0]+" (/"+c[1]+") : "+(v<0?"non évalué":NIV[v][0]+" → "+(c[1]*NIV[v][1]))+"\n";});t+="Note : "+score(w)+" / 20\n\n";});
    t+="Appréciation du jury : "+Store.get("f:ev_jury","")+"\n";download("evaluation-quartier-2050.txt",t);};
}

/* ---------- OUTIL : Quiz ---------- */
function pageQuiz(){
  var ph=Store.get("quizPh","comprendre");
  return '<h1>❓ Quiz de fin de phase</h1><div class="btnrow">'+Q.phases.map(function(p){return '<button class="btn small '+(p.key===ph?'':'ghost')+'" data-qp="'+p.key+'">'+p.n+'. '+p.nom+'</button>';}).join("")+'</div><div id="quizBox"></div>';
}
function bindQuiz(){
  function show(ph){Store.set("quizPh",ph);$$("[data-qp]").forEach(function(b){b.classList.toggle("ghost",b.dataset.qp!==ph);});
    var qs=Q.quiz[ph]||[];$("#quizBox").innerHTML=qs.map(function(q,i){return '<div class="quiz-q" data-i="'+i+'"><p><b>'+(i+1)+'. '+esc(q.q)+'</b></p>'+q.r.map(function(r,j){return '<label><input type="radio" name="qq'+i+'" value="'+j+'"> '+esc(r)+'</label>';}).join("")+'<p class="expl">'+esc(q.e)+'</p></div>';}).join("")+'<div class="btnrow"><button class="btn" id="qCheck">Corriger</button></div><p id="qScore" class="score"></p>';
    $("#qCheck").onclick=function(){var s=0;qs.forEach(function(q,i){var box=$('.quiz-q[data-i="'+i+'"]');box.classList.add("done");var ch=$('input[name="qq'+i+'"]:checked',box);$$("label",box).forEach(function(l,j){l.classList.remove("good","bad");if(j===q.a)l.classList.add("good");else if(ch&&+ch.value===j)l.classList.add("bad");});if(ch&&+ch.value===q.a)s++;});$("#qScore").textContent=s+" / "+qs.length;};}
  $$("[data-qp]").forEach(function(b){b.onclick=function(){show(b.dataset.qp);};});show(Store.get("quizPh","comprendre"));
}

/* ---------- Routeur ---------- */
var ROUTES={
  "":[pageAccueil],"parcours":[pageParcours],"carnet":[pageCarnet,bindCarnet],"observation":[pageObservation],"modele":[pageModele],"plan":[pagePlan,bindPlan],
  "numeratie":[pageNumeratie,bindNumeratie],"odd":[pageODD,bindODD],"energie":[pageEnergie,bindEnergie],"cdv":[pageCdv,bindCdv],"roles":[pageRoles],"evaluation":[pageEvaluation,bindEvaluation],"quiz":[pageQuiz,bindQuiz]
};
function route(){
  var hash=(location.hash||"#/").replace(/^#\/?/,""), parts=hash.split("/"), main=$("#main"), html, bind;
  if(parts[0]==="seance"){html=pageSeance(parts[1]);}
  else if(parts[0]==="phase"){html=pagePhase(parts[1]);}
  else if(ROUTES[parts[0]]){html=ROUTES[parts[0]][0]();bind=ROUTES[parts[0]][1];}
  else if(P[parts[0]]){var pg=P[parts[0]];html=(pg.prof?'<div class="callout prof eleve-only">Cette page fait partie de l\'espace professeur.</div>':'')+'<div class="crumbs"><a href="#/">Accueil</a> › '+esc(pg.titre)+'</div><h1>'+esc(pg.titre)+'</h1>'+pg.html();}
  else html=pageNotFound();
  main.innerHTML=html+footer();
  bindFields(main);
  $$("[data-lvl]",main).forEach(function(b){b.onclick=function(){Store.set("niveau",b.dataset.lvl);route();};});
  if(bind)bind();
  markNav(hash);document.body.classList.remove("nav-open");
  var h1=$("h1",main);var t=h1?h1.textContent:"";document.title=(t&&t!=="Mon quartier durable en 2050"?t+" · ":"")+"Mon quartier durable en 2050";
  window.scrollTo(0,0);
}
function footer(){return '<footer class="footer"><p><b>Mon quartier durable en 2050</b> — EF2D Technologie Fehmi KLABI.</p><p>Séquence originale : Stéphane Cloâtre (contenus adaptés sous licence CC BY-NC-SA). Génération des mondes : ARNIS (Louis Erbkamm). Données cartographiques © les contributeurs d\'OpenStreetMap. Minecraft est une marque de Mojang / Microsoft ; site non officiel.</p></footer>';}

/* ---------- Démarrage ---------- */
document.addEventListener("DOMContentLoaded",function(){
  buildNav();setMode(getMode());
  $$(".modeswitch button").forEach(function(b){b.onclick=function(){setMode(b.dataset.mode);};});
  $("#menuBtn").onclick=function(){document.body.classList.toggle("nav-open");};
  window.addEventListener("hashchange",route);route();
});
})();
