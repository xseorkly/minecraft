/* Redstone Road — application (JavaScript sans bibliothèque, fonctionne hors ligne) */
(function(){
"use strict";
var E=window.RR_ELEVE, ENC=window.RR_PROF_ENC, PROF=null;
var PREFIX="rr:", mem={};
var Store={
  get:function(k,d){try{var v=localStorage.getItem(PREFIX+k);return v===null?(k in mem?mem[k]:d):JSON.parse(v);}catch(e){return k in mem?mem[k]:d;}},
  set:function(k,v){mem[k]=v;try{localStorage.setItem(PREFIX+k,JSON.stringify(v));}catch(e){}},
  del:function(k){delete mem[k];try{localStorage.removeItem(PREFIX+k);}catch(e){}},
  keys:function(){var o={};Object.keys(mem).forEach(function(k){o[k]=1;});try{for(var i=0;i<localStorage.length;i++){var key=localStorage.key(i);if(key&&key.indexOf(PREFIX)===0)o[key.slice(PREFIX.length)]=1;}}catch(e){}return Object.keys(o);}
};
var Sess={get:function(k){try{return sessionStorage.getItem(PREFIX+k);}catch(e){return mem["s:"+k]||null;}},set:function(k,v){mem["s:"+k]=v;try{sessionStorage.setItem(PREFIX+k,v);}catch(e){}}};
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function toast(t){var el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(function(){el.classList.remove("show");},2000);}
function download(name,text,type){var b=new Blob([text],{type:type||"text/html;charset=utf-8"});var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);}

/* ---------------- SHA-256 (pour la porte enseignant) ---------------- */
var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function sha256(bytes){
  var h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  var l=bytes.length, n=((l+9+63)>>6)<<6, m=new Uint8Array(n); m.set(bytes); m[l]=0x80;
  var bl=l*8; m[n-4]=(bl>>>24)&255; m[n-3]=(bl>>>16)&255; m[n-2]=(bl>>>8)&255; m[n-1]=bl&255;
  var w=new Uint32Array(64);
  for(var o=0;o<n;o+=64){
    for(var i=0;i<16;i++)w[i]=(m[o+i*4]<<24)|(m[o+i*4+1]<<16)|(m[o+i*4+2]<<8)|m[o+i*4+3];
    for(i=16;i<64;i++){var x=w[i-15],y=w[i-2];var s0=((x>>>7)|(x<<25))^((x>>>18)|(x<<14))^(x>>>3);var s1=((y>>>17)|(y<<15))^((y>>>19)|(y<<13))^(y>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
    var a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for(i=0;i<64;i++){var S1=((e>>>6)|(e<<26))^((e>>>11)|(e<<21))^((e>>>25)|(e<<7));var ch=(e&f)^(~e&g);var t1=(h+S1+ch+K[i]+w[i])|0;var S0=((a>>>2)|(a<<30))^((a>>>13)|(a<<19))^((a>>>22)|(a<<10));var mj=(a&b)^(a&c)^(b&c);var t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;}
    h0=(h0+a)|0;h1=(h1+b)|0;h2=(h2+c)|0;h3=(h3+d)|0;h4=(h4+e)|0;h5=(h5+f)|0;h6=(h6+g)|0;h7=(h7+h)|0;
  }
  var out=new Uint8Array(32),hs=[h0,h1,h2,h3,h4,h5,h6,h7];
  for(i=0;i<8;i++){out[i*4]=(hs[i]>>>24)&255;out[i*4+1]=(hs[i]>>>16)&255;out[i*4+2]=(hs[i]>>>8)&255;out[i*4+3]=hs[i]&255;}
  return out;
}
function utf8(s){return new TextEncoder().encode(s);}
function hex(b){var s="";for(var i=0;i<b.length;i++)s+=(b[i]<16?"0":"")+b[i].toString(16);return s;}
function b64dec(s){var bin=atob(s),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}
function decrypt(pw){
  if(!ENC)return null;
  if(hex(sha256(utf8("check|"+pw)))!==ENC.v)return null;
  var key=sha256(utf8("RR|"+pw)), data=b64dec(ENC.d), out=new Uint8Array(data.length), blk=new Uint8Array(36);
  blk.set(key,0);
  for(var i=0;i<data.length;i+=32){
    var c=i/32; blk[32]=(c>>>24)&255;blk[33]=(c>>>16)&255;blk[34]=(c>>>8)&255;blk[35]=c&255;
    var ks=sha256(blk);
    for(var j=0;j<32&&i+j<data.length;j++)out[i+j]=data[i+j]^ks[j];
  }
  try{return JSON.parse(new TextDecoder().decode(out));}catch(e){return null;}
}
function tryUnlock(pw){var p=decrypt(pw);if(p){PROF=p;Sess.set("pw",pw);return true;}return false;}

/* ---------------- Pages et navigation ---------------- */
function allPages(){return E.pages.concat(PROF?PROF.pages:[]);}
function findPage(id){var a=allPages();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
function buildNav(espace,cur){
  var list=espace==="p"?(PROF?PROF.pages:[]):E.pages, h="", g=null;
  if(espace==="p"&&!PROF){h='<h3>Espace enseignant</h3><a href="#/p/accueil" class="courant">🔒 Se connecter</a><h3>Espace élève</h3><a href="#/e/accueil">Aller à l\'espace élève</a>';}
  list.forEach(function(p){
    if(p.groupe!==g){g=p.groupe;h+='<h3>'+esc(g)+'</h3>';}
    h+='<a href="#/'+p.id+'"'+(p.id===cur?' class="courant" aria-current="page"':'')+'>'+esc(p.titre)+'</a>';
  });
  if(espace==="e")h+='<h3>Enseignant</h3><a href="#/p/accueil">🔒 Espace enseignant</a>';
  if(espace==="p"&&PROF)h+='<h3>Espace élève</h3><a href="#/e/accueil">Voir l\'espace élève</a><a href="#" data-act="logout">🔓 Se déconnecter</a>';
  $("#nav").innerHTML=h;
  $$(".espace a").forEach(function(a){a.classList.toggle("actif",a.dataset.esp===espace);});
}
function landing(){
  return '<div class="hero"><div><p class="kicker">Technologie · cycle 4 · Minecraft Education</p><h1>Redstone Road</h1><p>Deux séquences de technologie pour la 4e et la 3e : concevoir une passerelle éclairée automatiquement, puis automatiser un pont mobile en toute sécurité. Des essais réels, des schémas, des algorithmes, des programmes… et un monde Minecraft pour prototyper.</p></div>'+heroSVG()+'</div>'+
  '<div class="cartes"><a class="carte" href="#/e/accueil"><span class="tag" style="background:#fbe9e7;color:#7f1a14">Élèves</span><h3>Espace élève</h3><p>Missions, fiches de séances, défis Redstone, composants, carnet de bord.</p></a><a class="carte" href="#/p/accueil"><span class="tag">Enseignants 🔒</span><h3>Espace enseignant</h3><p>Séquences détaillées, ancrage dans les programmes, guide technique, corrigés, évaluations.</p></a></div>'+
  '<p class="muted">Ressource indépendante conçue pour le réseau de l\'enseignement français à l\'étranger. Aucune donnée n\'est envoyée sur Internet : les réponses restent sur l\'appareil.</p>';
}
function heroSVG(){return '<svg viewBox="0 0 220 140" width="220" aria-hidden="true"><rect x="0" y="100" width="60" height="40" fill="#5b8c3a"/><rect x="160" y="100" width="60" height="40" fill="#5b8c3a"/><rect x="60" y="112" width="100" height="28" fill="#4f8fd6"/><path d="M50 100Q110 40 170 100" fill="none" stroke="#8d9599" stroke-width="10"/><rect x="40" y="92" width="140" height="8" fill="#c49a5a"/><circle cx="70" cy="80" r="7" fill="#ffd84a"/><circle cx="110" cy="80" r="7" fill="#ffd84a"/><circle cx="150" cy="80" r="7" fill="#ffd84a"/><path d="M70 87V92M110 87V92M150 87V92" stroke="#444" stroke-width="3"/><path d="M20 100h20" stroke="#ff2b1c" stroke-width="4"/><circle cx="196" cy="30" r="12" fill="#dde6ff"/><circle cx="201" cy="26" r="11" fill="#4a2622"/></svg>';}
function gate(){
  return '<div class="gate"><p class="kicker">Espace enseignant</p><h1>Accès réservé</h1><p>Saisissez le mot de passe communiqué en formation.</p><form id="gateForm"><label for="pw">Mot de passe</label><input type="password" id="pw" autocomplete="current-password" required><p class="err" id="gateErr" role="alert"></p><button class="btn" type="submit">Entrer</button></form><p class="muted" style="margin-top:14px">Élève ? <a href="#/e/accueil">Retour à l\'espace élève</a>.</p></div>';
}
function render(){
  var hash=location.hash.replace(/^#\/?/,"");
  document.body.classList.remove("menu-ouvert");
  var main=$("#main");
  if(!hash){buildNav("e","");main.innerHTML=landing();document.title="Redstone Road · Technologie et Minecraft Education";return;}
  var espace=hash.charAt(0)==="p"?"p":"e";
  if(espace==="p"&&!PROF){
    var pw=Sess.get("pw"); if(pw)tryUnlock(pw);
  }
  buildNav(espace,hash);
  if(espace==="p"&&!PROF){main.innerHTML=gate();bindGate();window.scrollTo(0,0);return;}
  var p=findPage(hash);
  if(!p){main.innerHTML='<h1>Page introuvable</h1><p><a href="#/">Retour à l\'accueil</a></p>';return;}
  main.innerHTML=(espace==="p"?'<p class="fil">Espace enseignant · '+esc(p.groupe)+'</p>':'<p class="fil">Espace élève · '+esc(p.groupe)+'</p>')+p.html;
  document.title=p.titre+" · Redstone Road";
  hydrate(main);
  if(hash==="e/outils/carnet")renderCarnet();
  window.scrollTo(0,0); main.focus({preventScroll:true});
}
function bindGate(){
  var f=$("#gateForm"); if(!f)return;
  $("#pw").focus();
  f.addEventListener("submit",function(ev){ev.preventDefault();var pw=$("#pw").value.trim();
    $("#gateErr").textContent="Vérification…";
    setTimeout(function(){if(tryUnlock(pw)){toast("Espace enseignant ouvert");render();}else{$("#gateErr").textContent="Mot de passe incorrect.";}},20);});
}

/* ---------------- Champs, impression, simulateurs ---------------- */
function hydrate(root){
  $$("[data-fid]",root).forEach(function(el){
    var id=el.dataset.fid, v=Store.get("f:"+id,"");
    if(v)el.value=v;
    el.addEventListener("input",function(){Store.set("f:"+id,el.value);var s=$("#sv_"+id);if(s){s.textContent="✓ enregistré";clearTimeout(s._t);s._t=setTimeout(function(){s.textContent="";},1500);}});
  });
  $$("[data-sim]",root).forEach(function(el){var f=SIMS[el.dataset.sim];if(f)f(el);});
}
document.addEventListener("click",function(ev){
  var b=ev.target.closest("[data-act]"); if(!b)return;
  var a=b.dataset.act;
  if(a==="print"){ev.preventDefault();window.print();}
  else if(a==="logout"){ev.preventDefault();PROF=null;Sess.set("pw","");location.hash="#/";}
  else if(a==="export"){exportCarnet();}
  else if(a==="printcarnet"){$("#carnetVue").scrollIntoView();window.print();}
  else if(a==="import"){importCarnet();}
  else if(a==="effacer"){if(window.confirm("Effacer toutes les réponses enregistrées sur cet appareil ? Pensez à exporter avant.")){Store.keys().forEach(function(k){if(k.indexOf("f:")===0)Store.del(k);});toast("Carnet effacé");render();}}
});

/* ---------------- Carnet de bord ---------------- */
function filledPages(){
  var vals={};Store.keys().forEach(function(k){if(k.indexOf("f:")===0){var v=Store.get(k,"");if(v)vals[k.slice(2)]=v;}});
  var res=[];
  E.pages.forEach(function(p){
    if(p.id==="e/outils/carnet")return;
    var ids=(p.html.match(/data-fid="([^"]+)"/g)||[]).map(function(s){return s.slice(10,-1);});
    if(ids.some(function(id){return vals[id];}))res.push(p);
  });
  return {pages:res,vals:vals};
}
function composePage(p,vals){
  var d=document.createElement("div");d.innerHTML=p.html;
  $$("details.aide,.actions,.nav-bas,.sim,.no-print",d).forEach(function(x){x.remove();});
  $$("textarea[data-fid]",d).forEach(function(t){var v=vals[t.dataset.fid]||"";var div=document.createElement("div");div.className="rep";div.innerHTML=v?esc(v).replace(/\n/g,"<br>"):'<span class="muted">—</span>';t.replaceWith(div);});
  $$("input[data-fid]",d).forEach(function(t){var v=vals[t.dataset.fid]||"";var s=document.createElement("span");s.className="rep";s.textContent=v;t.replaceWith(s);});
  $$("label",d).forEach(function(l){if(!l.nextElementSibling||!l.nextElementSibling.classList.contains("rep"))return;});
  return '<section class="carnet-page"><h2 style="border-color:#b3261e">'+esc(p.groupe)+' — '+esc(p.titre)+'</h2>'+d.innerHTML+'</section>';
}
function renderCarnet(){
  var r=filledPages(), v=$("#carnetVue");
  if(!r.pages.length){v.innerHTML='<p class="muted">Ton carnet est encore vide : remplis les fiches des séances.</p>';return;}
  v.innerHTML='<p><b>'+r.pages.length+'</b> fiche(s) contiennent des réponses.</p>'+r.pages.map(function(p){return composePage(p,r.vals);}).join("");
}
function exportCarnet(){
  var r=filledPages(), who=Store.get("f:identite","")||"eleve";
  var css=$("#rrcss")?"":"";
  var html='<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Carnet Redstone Road — '+esc(who)+'</title><style>body{font:15px/1.55 system-ui,Arial,sans-serif;max-width:900px;margin:24px auto;padding:0 16px;color:#1d2124}h1{color:#7f1a14}h2{border-bottom:2px solid #b3261e;margin-top:36px}table{border-collapse:collapse;width:100%;margin:10px 0}td,th{border:1px solid #ccc;padding:5px 7px;vertical-align:top;text-align:left}th{background:#eef1f2}.rep{display:block;background:#fffdf0;border:1px solid #e6dca8;border-radius:6px;padding:6px 9px;min-height:1.4em}td .rep{border:none;background:none;padding:0}.box{border-left:4px solid #1f5f99;background:#f2f7fc;padding:8px 12px;margin:10px 0}.muted{color:#666}svg{max-width:100%;height:auto}label{display:block;font-weight:600;margin-top:10px}.kicker{color:#b3261e;font-weight:700;font-size:.8em;text-transform:uppercase}</style></head><body><h1>Carnet de bord — Redstone Road</h1><p><b>'+esc(who)+'</b> · exporté le '+new Date().toLocaleString("fr-FR")+'</p>'+
    r.pages.map(function(p){return composePage(p,r.vals);}).join("")+
    '<script type="application/json" id="rr-data">'+JSON.stringify(r.vals).replace(/</g,"\\u003c")+'<\/script></body></html>';
  var name="carnet-redstone-road-"+String(who).replace(/[^A-Za-z0-9À-ÿ _-]/g,"").trim().replace(/\s+/g,"-").slice(0,40)+".html";
  download(name,html);toast("Carnet exporté");
}
function importCarnet(){
  var inp=document.createElement("input");inp.type="file";inp.accept=".html,text/html";
  inp.onchange=function(){var f=inp.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){
    var m=String(rd.result).match(/<script type="application\/json" id="rr-data">([\s\S]*?)<\/script>/);
    if(!m){toast("Fichier non reconnu");return;}
    try{var o=JSON.parse(m[1]);Object.keys(o).forEach(function(k){Store.set("f:"+k,o[k]);});toast("Carnet importé");render();}catch(e){toast("Fichier illisible");}
  };rd.readAsText(f);};
  inp.click();
}

/* ---------------- Simulateurs ---------------- */
var SIMS={};
function tog(label,id,on){return '<button type="button" class="tog" data-k="'+id+'" aria-pressed="'+(on?"true":"false")+'">'+label+'</button>';}
SIMS.eclairage=function(el){
  el.innerHTML='<h4 style="margin-top:0">Dans Minecraft : du capteur à la lampe</h4>'+
  '<div class="ctrl"><label style="margin:0">Lumière du ciel (0 = nuit noire, 15 = plein soleil) : <output id="o_l">4</output></label><input type="range" min="0" max="15" value="4" id="s_l" style="width:220px"></div>'+
  '<div class="ctrl">'+tog("Capteur inversé (mode nuit)","inv",true)+tog("Répéteur après le capteur","rep",false)+'<label style="margin:0">Longueur de la ligne : <output id="o_n">8</output> blocs</label><input type="range" min="1" max="20" value="8" id="s_n"></div>'+
  '<div id="r_mc"></div><hr><h4>Dans un vrai lampadaire : mesure, seuil, décision</h4>'+
  '<div class="ctrl"><label style="margin:0">Luminosité mesurée : <output id="o_x">60</output> lux</label><input type="range" min="0" max="400" value="60" id="s_x" style="width:220px"><label style="margin:0">Seuil : <output id="o_s">20</output> lux</label><input type="range" min="5" max="100" value="20" id="s_s"></div><div id="r_reel"></div>';
  var st={inv:true,rep:false};
  function upd(){
    var L=+$("#s_l",el).value,n=+$("#s_n",el).value;$("#o_l",el).textContent=L;$("#o_n",el).textContent=n;
    var cap=st.inv?15-L:L, sig=st.rep?(cap>0?15:0):cap, fin=Math.max(0,sig-(n-1)), on=fin>0;
    var bar="";for(var i=0;i<n;i++){var v=Math.max(0,sig-i);bar+='<span title="bloc '+(i+1)+' : '+v+'" style="display:inline-block;width:14px;height:'+(6+v*2)+'px;margin-right:2px;vertical-align:bottom;background:'+(v?"#ff2b1c":"#5a1610")+'"></span>';}
    $("#r_mc",el).innerHTML='<p>Signal du capteur : <b>'+cap+'</b>'+(st.rep?' → après répéteur : <b>'+sig+'</b>':'')+'. Signal au bout de la ligne : <b>'+fin+'</b>.</p><div aria-hidden="true">'+bar+' <span style="display:inline-block;width:26px;height:26px;border-radius:4px;vertical-align:bottom;background:'+(on?"#ffd84a":"#7a5a3a")+';box-shadow:'+(on?"0 0 14px #ffd84a":"none")+'"></span></div><p>La lampe est <output><b>'+(on?"allumée":"éteinte")+'</b></output>. '+(cap>0&&!on?'⚠ Le capteur détecte la nuit mais le signal s\'épuise avant la lampe.':'')+'</p>';
    var x=+$("#s_x",el).value,s=+$("#s_s",el).value;$("#o_x",el).textContent=x;$("#o_s",el).textContent=s;var nuit=x<s;
    $("#r_reel",el).innerHTML='<p>Grandeur analogique : <b>'+x+' lux</b> → comparaison au seuil ('+s+' lux) → information binaire « nuit » = <b>'+(nuit?1:0)+'</b> → ordre : lampe <b>'+(nuit?"allumée":"éteinte")+'</b>.</p>';
  }
  $$(".tog",el).forEach(function(b){b.addEventListener("click",function(){st[b.dataset.k]=!st[b.dataset.k];b.setAttribute("aria-pressed",st[b.dataset.k]?"true":"false");upd();});});
  $$("input",el).forEach(function(i){i.addEventListener("input",upd);});upd();
};
SIMS.portes=function(el){
  var st={A:0,B:0},F={"NON A":function(a){return a?0:1;},"A ET B":function(a,b){return a&&b?1:0;},"A OU B":function(a,b){return a||b?1:0;},"A ET NON B":function(a,b){return a&&!b?1:0;}};
  el.innerHTML='<div class="ctrl">'+tog("A = 0","A",false)+tog("B = 0","B",false)+'<label style="margin:0" for="fsel">Fonction</label><select id="fsel" style="width:auto">'+Object.keys(F).map(function(k){return '<option>'+k+'</option>';}).join("")+'</select></div><div id="pres"></div>';
  function upd(){var f=$("#fsel",el).value,s=F[f](st.A,st.B);
    var rows=[[0,0],[0,1],[1,0],[1,1]].map(function(r){var cur=r[0]===st.A&&r[1]===st.B;var o=F[f](r[0],r[1]);return '<tr'+(cur?' style="outline:3px solid #b3261e"':'')+'><td class="'+(r[0]?"on":"off")+'">'+r[0]+'</td><td class="'+(r[1]?"on":"off")+'">'+r[1]+'</td><td class="'+(o?"on":"off")+'">'+o+'</td></tr>';}).join("");
    $("#pres",el).innerHTML='<p>Sortie S = '+f+' = <output><b>'+s+'</b></output> — lampe '+(s?"💡 allumée":"⚫ éteinte")+'</p><table class="tv" style="width:auto"><tr><th>A</th><th>B</th><th>S</th></tr>'+rows+'</table>';
    $$(".tog",el).forEach(function(b){b.textContent=b.dataset.k+" = "+st[b.dataset.k];b.setAttribute("aria-pressed",st[b.dataset.k]?"true":"false");});
  }
  $$(".tog",el).forEach(function(b){b.addEventListener("click",function(){st[b.dataset.k]=st[b.dataset.k]?0:1;upd();});});
  $("#fsel",el).addEventListener("change",upd);upd();
};
SIMS.pont=function(el){
  var st={B:0,U:0,M:0,seq:1},state={barr:0,deck:0},timers=[];
  el.innerHTML='<div class="ctrl">'+tog("B : bateau","B",false)+tog("U : usager sur le tablier","U",false)+tog("M : maintenance","M",false)+tog("Séquencement (E8)","seq",true)+'</div><div id="pv"></div><p id="pt" class="muted"></p>';
  function draw(O){
    var ang=state.deck?-55:0;
    $("#pv",el).innerHTML='<svg viewBox="0 0 420 170" width="420" role="img" aria-label="État du pont"><rect x="0" y="110" width="140" height="60" fill="#9a8a6a"/><rect x="280" y="110" width="140" height="60" fill="#9a8a6a"/><rect x="140" y="130" width="140" height="40" fill="#4f8fd6"/>'+
    '<g transform="rotate('+ang+' 140 110)"><rect x="140" y="104" width="140" height="10" fill="#c49a5a" stroke="#6b4a26"/></g>'+
    (st.U?'<circle cx="'+(state.deck?110:200)+'" cy="92" r="9" fill="#1f5f99"/><rect x="'+(state.deck?104:194)+'" y="100" width="12" height="4" fill="#1f5f99"/>':'')+
    (st.B?'<path d="M300 140h60l-8 10h-44z" fill="#fff" stroke="#333"/><rect x="318" y="126" width="18" height="14" fill="#fff" stroke="#333"/>':'')+
    '<rect x="20" y="60" width="6" height="50" fill="#444"/><circle cx="23" cy="56" r="8" fill="'+(O?"#ff2b1c":"#5a1610")+'"/><rect x="394" y="60" width="6" height="50" fill="#444"/><circle cx="397" cy="56" r="8" fill="'+(O?"#ff2b1c":"#5a1610")+'"/>'+
    '<path d="M40 '+(state.barr?100:70)+'L120 100" stroke="#e0a21a" stroke-width="6" stroke-dasharray="10 6"/><path d="M380 '+(state.barr?100:70)+'L300 100" stroke="#e0a21a" stroke-width="6" stroke-dasharray="10 6"/>'+
    '<text x="150" y="20" font-size="14" font-weight="700">O = '+O+(O?" → ouverture":" → pont fermé")+'</text></svg>';
  }
  var lastO=0;
  function upd(){
    timers.forEach(clearTimeout);timers=[];
    var O=(st.B&&!st.U&&!st.M)?1:0;
    $$(".tog",el).forEach(function(b){b.setAttribute("aria-pressed",st[b.dataset.k]?"true":"false");});
    if(!st.seq){state.barr=O;state.deck=O;draw(O);$("#pt",el).textContent="Sans séquencement : barrières et tablier bougent en même temps.";}
    else if(O&&!lastO){state.barr=1;draw(O);$("#pt",el).textContent="Barrières fermées… le tablier bougera dans 1,5 s.";timers.push(setTimeout(function(){state.deck=1;draw(O);$("#pt",el).textContent="Tablier levé, barrières fermées.";},1500));}
    else if(!O&&lastO){state.deck=0;draw(O);$("#pt",el).textContent="Tablier en cours de fermeture… barrières ouvertes dans 1,5 s.";timers.push(setTimeout(function(){state.barr=0;draw(O);$("#pt",el).textContent="Route libérée.";},1500));}
    else{state.barr=O;state.deck=O;draw(O);$("#pt",el).textContent=O?"Pont ouvert.":"Pont fermé, route libre.";}
    lastO=O;
  }
  $$(".tog",el).forEach(function(b){b.addEventListener("click",function(){st[b.dataset.k]=st[b.dataset.k]?0:1;upd();});});
  upd();
};

/* ---------------- Démarrage ---------------- */
$("#menuBtn").addEventListener("click",function(){document.body.classList.toggle("menu-ouvert");});
window.addEventListener("hashchange",render);
render();
})();
