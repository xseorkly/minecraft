/* Illustrations SVG intégrées (aucune image externe) */
window.SVG = {};

/* Petit quartier isométrique en blocs */
SVG.hero = function(){
  function cube(x,y,s,top,left,right){
    var h=s*0.5;
    return '<g transform="translate('+x+','+y+')">'+
      '<polygon points="0,'+(-h)+' '+s+',0 0,'+h+' '+(-s)+',0" fill="'+top+'"/>'+
      '<polygon points="'+(-s)+',0 0,'+h+' 0,'+(h+s)+' '+(-s)+','+s+'" fill="'+left+'"/>'+
      '<polygon points="'+s+',0 0,'+h+' 0,'+(h+s)+' '+s+','+s+'" fill="'+right+'"/></g>';
  }
  var s=18, out=[], ox=210, oy=70;
  function iso(i,j,k){return [ox+(i-j)*s, oy+(i+j)*s*0.5 - k*s];}
  // sol
  for(var i=0;i<9;i++)for(var j=0;j<9;j++){
    var g=(i===4||j===2)?["#c9ccc4","#a9ada3","#b7bbb1"]:(i>6&&j>5)?["#6fb3d6","#4f93b6","#5ea3c6"]:["#8cc26b","#6e9f52","#7db15f"];
    var p=iso(i,j,0); out.push(cube(p[0],p[1],s,g[0],g[1],g[2]));
  }
  // bâtiments
  var bats=[[1,1,4,["#e8e2d4","#c3b9a3","#d6ccb6"]],[1,4,3,["#d98c5f","#b06a43","#c47a51"]],[6,1,5,["#f1f1ef","#c9cbc6","#dcdeda"]],[6,4,2,["#e8e2d4","#c3b9a3","#d6ccb6"]],[3,6,3,["#d98c5f","#b06a43","#c47a51"]]];
  bats.forEach(function(b){for(var k=1;k<=b[2];k++){var p=iso(b[0],b[1],k);out.push(cube(p[0],p[1],s,b[3][0],b[3][1],b[3][2]));}});
  // toits verts et panneaux solaires
  [[1,1,5,["#5c9e45","#3f7a30","#4d8c3a"]],[6,1,6,["#2b4f86","#1d3a66","#244576"]],[3,6,4,["#5c9e45","#3f7a30","#4d8c3a"]]].forEach(function(b){var p=iso(b[0],b[1],b[2]);out.push(cube(p[0],p[1],s,b[3][0],b[3][1],b[3][2]));});
  // arbres
  [[0,7],[2,8],[8,2],[5,7]].forEach(function(t){var p=iso(t[0],t[1],1);out.push(cube(p[0],p[1],s*0.5,"#8a6a45","#6d5234","#7a5d3c"));var q=iso(t[0],t[1],2);out.push(cube(q[0],q[1]+6,s*0.9,"#3f8f3a","#2c6d29","#357e31"));});
  // éolienne
  var e=iso(8,0,1);
  out.push('<g transform="translate('+e[0]+','+(e[1]-10)+')"><rect x="-2" y="-70" width="4" height="72" fill="#eef0ec" stroke="#9aa09a"/><g transform="translate(0,-70)"><circle r="4" fill="#9aa09a"/><path d="M0 0 L-4 -32 L4 -32Z M0 0 L30 12 L26 18Z M0 0 L-26 18 L-30 12Z" fill="#f7f8f6" stroke="#9aa09a"/></g></g>');
  return '<svg viewBox="0 0 420 330" role="img" aria-label="Quartier durable en blocs : immeubles à toits végétalisés, panneaux solaires, éolienne, rivière et arbres"><rect width="420" height="330" fill="none"/>'+out.join("")+'</svg>';
};

/* Réseaux d'un quartier (matière / énergie / information) */
SVG.reseaux = function(){
  return '<svg viewBox="0 0 760 330" role="img" aria-label="Coupe d\'une rue montrant les réseaux">'+
  '<rect x="0" y="0" width="760" height="150" fill="#eaf3fb"/>'+
  '<rect x="40" y="40" width="150" height="110" fill="#e8e2d4" stroke="#8d846f"/><rect x="60" y="60" width="25" height="25" fill="#bfe0f5"/><rect x="110" y="60" width="25" height="25" fill="#bfe0f5"/><rect x="85" y="110" width="25" height="40" fill="#7b5e3d"/>'+
  '<polygon points="40,40 115,8 190,40" fill="#3f7a30"/><text x="115" y="32" text-anchor="middle" font-size="11" fill="#fff">toit végétal</text>'+
  '<rect x="560" y="30" width="160" height="120" fill="#f1f1ef" stroke="#8d846f"/><rect x="575" y="45" width="130" height="10" fill="#2b4f86"/><text x="640" y="72" text-anchor="middle" font-size="11">panneaux solaires</text>'+
  '<line x1="300" y1="150" x2="300" y2="40" stroke="#555" stroke-width="4"/><path d="M300 40 h30" stroke="#555" stroke-width="4"/><circle cx="332" cy="46" r="7" fill="#ffd54a"/><text x="345" y="40" font-size="11">éclairage public</text>'+
  '<path d="M230 120 q0 -30 30 -30 h40" fill="none" stroke="#2d8fb0" stroke-width="3" stroke-dasharray="4 3"/><text x="232" y="85" font-size="11" fill="#2d8fb0">gouttière → récupérateur</text><rect x="210" y="120" width="30" height="30" fill="#2d8fb0" opacity=".8"/>'+
  '<rect x="0" y="150" width="760" height="22" fill="#9aa09a"/><text x="380" y="166" text-anchor="middle" font-size="12" fill="#fff">chaussée · piste cyclable · trottoir (transport : matière)</text>'+
  '<rect x="0" y="172" width="760" height="158" fill="#c8b48f"/>'+
  '<g font-size="12">'+
  '<line x1="20" y1="195" x2="740" y2="195" stroke="#1f6fd1" stroke-width="7"/><text x="30" y="212" fill="#123">eau potable (matière)</text>'+
  '<line x1="20" y1="230" x2="740" y2="230" stroke="#6d5234" stroke-width="9"/><text x="30" y="250" fill="#123">eaux usées → station d\'épuration (matière)</text>'+
  '<line x1="20" y1="265" x2="740" y2="265" stroke="#2d8fb0" stroke-width="9" stroke-dasharray="10 4"/><text x="30" y="285" fill="#123">eaux pluviales (matière)</text>'+
  '<line x1="400" y1="300" x2="740" y2="300" stroke="#e0a400" stroke-width="5"/><text x="410" y="320" fill="#123">électricité (énergie)</text>'+
  '<line x1="20" y1="300" x2="380" y2="300" stroke="#7a4fd0" stroke-width="3"/><text x="30" y="320" fill="#123">fibre optique : données (information)</text>'+
  '</g></svg>';
};

/* Chaîne d'énergie générique */
SVG.chaine = function(){
  var b=function(x,t,c){return '<rect x="'+x+'" y="40" width="150" height="60" rx="8" fill="'+c+'" stroke="#333"/><text x="'+(x+75)+'" y="75" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">'+t+'</text>';};
  var a=function(x,t){return '<path d="M'+x+' 70 h36" stroke="#333" stroke-width="2.5" marker-end="url(#ar)"/><text x="'+(x+18)+'" y="58" text-anchor="middle" font-size="10">'+t+'</text>';};
  return '<svg viewBox="0 0 760 140" role="img" aria-label="Chaîne d\'énergie : alimenter, distribuer, convertir, transmettre"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333"/></marker></defs>'+
  '<text x="0" y="75" font-size="11">énergie</text><text x="0" y="88" font-size="11">d\'entrée</text>'+a(48,"")+b(88,"Alimenter","#2b5fa8")+a(240,"élec.")+b(280,"Distribuer","#2f7d4f")+a(432,"élec.")+b(472,"Convertir","#c98b2c")+a(624,"méca.")+
  '<rect x="664" y="40" width="94" height="60" rx="8" fill="#b4442f" stroke="#333"/><text x="711" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Transmettre</text>'+
  '<text x="380" y="128" text-anchor="middle" font-size="12" fill="#444">Ordres et informations (capteurs, interrupteurs) viennent de la chaîne d\'information et agissent sur « Distribuer ».</text></svg>';
};

/* Repère des coordonnées Minecraft */
SVG.coords = function(){
  return '<svg viewBox="0 0 420 260" role="img" aria-label="Axes X, Y, Z dans Minecraft">'+
  '<defs><marker id="ax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333"/></marker></defs>'+
  '<polygon points="210,190 330,130 210,70 90,130" fill="#8cc26b" opacity=".5"/>'+
  '<line x1="210" y1="130" x2="340" y2="195" stroke="#b4442f" stroke-width="3" marker-end="url(#ax)"/><text x="345" y="208" font-size="14" fill="#b4442f" font-weight="700">X (est)</text>'+
  '<line x1="210" y1="130" x2="80" y2="195" stroke="#2b5fa8" stroke-width="3" marker-end="url(#ax)"/><text x="20" y="210" font-size="14" fill="#2b5fa8" font-weight="700">Z (sud)</text>'+
  '<line x1="210" y1="130" x2="210" y2="20" stroke="#2f7d4f" stroke-width="3" marker-end="url(#ax)"/><text x="218" y="25" font-size="14" fill="#2f7d4f" font-weight="700">Y (altitude)</text>'+
  '<text x="210" y="245" text-anchor="middle" font-size="12" fill="#444">1 bloc = 1 m · longueur = |X₂ − X₁| + 1 blocs</text></svg>';
};

/* Flux ARNIS */
SVG.arnisFlux = function(){
  var box=function(x,y,w,t1,t2,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="70" rx="10" fill="'+c+'" stroke="#333"/><text x="'+(x+w/2)+'" y="'+(y+30)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">'+t1+'</text><text x="'+(x+w/2)+'" y="'+(y+50)+'" text-anchor="middle" font-size="11" fill="#fff">'+t2+'</text>';};
  var ar=function(x){return '<path d="M'+x+' 75 h30" stroke="#333" stroke-width="2.5" marker-end="url(#af)"/>';};
  return '<svg viewBox="0 0 780 150" role="img" aria-label="De la carte au monde Minecraft avec ARNIS"><defs><marker id="af" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333"/></marker></defs>'+
  box(0,40,140,"OpenStreetMap","bâtiments, routes, eau","#2f7d4f")+ar(142)+box(176,40,140,"Données d\'altitude","relief du terrain","#6d5234")+ar(318)+box(352,40,140,"ARNIS","calcul bloc par bloc","#6a4fa3")+ar(494)+box(528,40,110,"Fichier",".mcworld (Bedrock)","#2b5fa8")+ar(640)+box(674,40,104,"Minecraft","Education","#c98b2c")+
  '<text x="390" y="135" text-anchor="middle" font-size="12" fill="#444">Génération : connexion Internet nécessaire · Jeu en classe : hors ligne possible</text></svg>';
};

/* Interface ARNIS simulée (schématique, non officielle) */
SVG.arnisUI = function(){
  return '<svg viewBox="0 0 760 420" role="img" aria-label="Schéma simplifié de l\'interface d\'ARNIS">'+
  '<rect x="1" y="1" width="758" height="418" rx="10" fill="#f4f5f2" stroke="#888"/>'+
  '<rect x="1" y="1" width="758" height="34" rx="10" fill="#3a3f47"/><circle cx="20" cy="18" r="5" fill="#e06c5c"/><circle cx="36" cy="18" r="5" fill="#e0b45c"/><circle cx="52" cy="18" r="5" fill="#6cbf6c"/><text x="380" y="23" text-anchor="middle" fill="#fff" font-size="13">Application ARNIS (schéma pédagogique simplifié)</text>'+
  '<rect x="16" y="48" width="500" height="356" fill="#e7efe2" stroke="#9aa"/>'+
  '<path d="M16 260 C120 230 200 300 300 270 S460 240 516 255" stroke="#6fb3d6" stroke-width="14" fill="none"/>'+
  '<path d="M16 160 H516 M250 48 V404 M100 48 L420 404" stroke="#fff" stroke-width="7"/>'+
  [[60,80,40,30],[120,90,50,40],[290,90,60,30],[300,140,40,50],[380,80,70,40],[60,300,50,40],[330,310,60,50],[420,300,50,40]].map(function(r){return '<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" fill="#d6ccb6" stroke="#8d846f"/>';}).join("")+
  '<rect x="150" y="110" width="250" height="200" fill="rgba(106,79,163,.15)" stroke="#6a4fa3" stroke-width="3" stroke-dasharray="8 5"/>'+
  '<circle cx="270" cy="200" r="9" fill="#b4442f"/><text x="282" y="204" font-size="11" fill="#b4442f">point d\'apparition</text>'+
  '<text x="160" y="128" font-size="12" fill="#6a4fa3" font-weight="700">① zone sélectionnée</text>'+
  '<g font-size="12"><rect x="530" y="48" width="214" height="356" rx="8" fill="#fff" stroke="#bbb"/>'+
  '<text x="545" y="74" font-weight="700">② Format du monde</text><rect x="545" y="84" width="85" height="26" rx="5" fill="#eee" stroke="#aaa"/><text x="587" y="102" text-anchor="middle">Java</text><rect x="640" y="84" width="90" height="26" rx="5" fill="#2b5fa8"/><text x="685" y="102" text-anchor="middle" fill="#fff">Bedrock</text>'+
  '<text x="545" y="140" font-weight="700">③ Options</text>'+
  '<rect x="545" y="150" width="14" height="14" fill="#2f7d4f"/><text x="566" y="162">Relief (terrain)</text>'+
  '<text x="545" y="188">Échelle</text><rect x="600" y="176" width="60" height="20" fill="#fff" stroke="#aaa"/><text x="630" y="191" text-anchor="middle">1.0</text>'+
  '<text x="545" y="218">Point d\'apparition</text><rect x="660" y="206" width="70" height="20" fill="#eee" stroke="#aaa"/><text x="695" y="221" text-anchor="middle">choisir</text>'+
  '<text x="545" y="248">Taille de la zone</text><text x="545" y="266" fill="#b4442f">≈ 600 × 450 m</text>'+
  '<rect x="545" y="330" width="185" height="44" rx="8" fill="#2f7d4f"/><text x="637" y="358" text-anchor="middle" fill="#fff" font-weight="700">④ Lancer la génération</text>'+
  '<rect x="545" y="384" width="185" height="8" rx="4" fill="#ddd"/><rect x="545" y="384" width="110" height="8" rx="4" fill="#6a4fa3"/></g>'+
  '</svg>';
};

/* Plan du rez-de-chaussée des maisons ouvrières (simplifié, d'après le guide de S. Cloâtre) */
SVG.maison = function(){
  var u=22, ox=30, oy=30, W=16, H=7, out=[];
  for(var x=0;x<=W;x++)out.push('<line x1="'+(ox+x*u)+'" y1="'+oy+'" x2="'+(ox+x*u)+'" y2="'+(oy+H*u)+'" stroke="#e3e6df"/>');
  for(var y=0;y<=H;y++)out.push('<line x1="'+ox+'" y1="'+(oy+y*u)+'" x2="'+(ox+W*u)+'" y2="'+(oy+y*u)+'" stroke="#e3e6df"/>');
  function wall(x,y,w,h,c){out.push('<rect x="'+(ox+x*u)+'" y="'+(oy+y*u)+'" width="'+(w*u)+'" height="'+(h*u)+'" fill="'+c+'" stroke="#555" stroke-width=".5"/>');}
  // murs extérieurs en pierre
  wall(0,0,W,1,"#9b9b93");wall(0,H-1,W,1,"#9b9b93");wall(0,0,1,H,"#9b9b93");wall(W-1,0,1,H,"#9b9b93");
  // mur mitoyen en briques
  wall(7.5,0,1,H,"#b5653f");
  // cloisons
  wall(1,3,6.5,.4,"#d9c9a6");wall(8.5,3,6.5,.4,"#d9c9a6");
  // fenêtres et portes
  [[2,0],[5,0],[10,0],[13,0]].forEach(function(p){wall(p[0],p[1],1,1,"#bfe0f5");});
  wall(3.5,H-1,1,1,"#7b5e3d");wall(11.5,H-1,1,1,"#7b5e3d");
  out.push('<g font-size="12" fill="#333"><text x="'+(ox+4*u)+'" y="'+(oy+2*u)+'" text-anchor="middle">Salle à manger</text><text x="'+(ox+4*u)+'" y="'+(oy+5*u)+'" text-anchor="middle">Cuisine · Entrée</text><text x="'+(ox+12*u)+'" y="'+(oy+2*u)+'" text-anchor="middle">Salle à manger</text><text x="'+(ox+12*u)+'" y="'+(oy+5*u)+'" text-anchor="middle">Cuisine · Entrée</text></g>');
  out.push('<g font-size="11"><rect x="'+ox+'" y="'+(oy+H*u+14)+'" width="14" height="14" fill="#9b9b93"/><text x="'+(ox+20)+'" y="'+(oy+H*u+26)+'">pierre</text><rect x="'+(ox+80)+'" y="'+(oy+H*u+14)+'" width="14" height="14" fill="#b5653f"/><text x="'+(ox+100)+'" y="'+(oy+H*u+26)+'">briques (mur mitoyen)</text><rect x="'+(ox+240)+'" y="'+(oy+H*u+14)+'" width="14" height="14" fill="#bfe0f5"/><text x="'+(ox+260)+'" y="'+(oy+H*u+26)+'">vitre</text><rect x="'+(ox+310)+'" y="'+(oy+H*u+14)+'" width="14" height="14" fill="#7b5e3d"/><text x="'+(ox+330)+'" y="'+(oy+H*u+26)+'">porte</text></g>');
  out.push('<text x="'+(ox+W*u/2)+'" y="18" text-anchor="middle" font-size="12" fill="#444">1 carreau = 1 bloc = 1 m · 16 m × 7 m (schéma simplifié)</text>');
  return '<svg viewBox="0 0 420 240" role="img" aria-label="Plan simplifié du rez-de-chaussée de deux maisons ouvrières mitoyennes">'+out.join("")+'</svg>';
};

/* Frise de l'évolution de Fougères */
SVG.frise = function(){
  var ep=[["XIIe s.","Ville fortifiée","#2b5fa8"],["XVIe-XVIIIe","Remparts ouverts","#3f7a9a"],["XIXe s.","Train, usines, Bonabry","#6a4fa3"],["1950-60","Reconstruction, HLM","#b4442f"],["1970","ZUP des Cotterêts","#c98b2c"],["1980","La Forairie","#9c7a2a"],["XXe-XXIe","Reconversions","#2f7d4f"],["2050","Ton quartier durable","#1f5c39"]];
  var out=['<line x1="20" y1="60" x2="740" y2="60" stroke="#555" stroke-width="3"/>'];
  ep.forEach(function(e,i){var x=40+i*96;out.push('<circle cx="'+x+'" cy="60" r="10" fill="'+e[2]+'"/><text x="'+x+'" y="38" text-anchor="middle" font-size="12" font-weight="700">'+e[0]+'</text><text x="'+x+'" y="92" text-anchor="middle" font-size="11">'+e[1]+'</text>');});
  return '<svg viewBox="0 0 760 110" role="img" aria-label="Frise de l\'évolution urbaine de Fougères">'+out.join("")+'</svg>';
};

/* Icône de phase */
SVG.phaseIcon=function(n,c){return '<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><rect x="4" y="10" width="32" height="26" fill="'+c+'"/><polygon points="4,10 20,2 36,10" fill="'+c+'" opacity=".7"/><text x="20" y="31" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">'+n+'</text></svg>';};
