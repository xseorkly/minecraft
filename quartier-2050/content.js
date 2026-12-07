/* Contenus de référence : ODD, rôles, quiz, chaînes d'énergie, cycle de vie */
window.Q = window.Q || {};

Q.odd = [
 {n:1, t:"Pas de pauvreté", d:"Éliminer l'extrême pauvreté partout dans le monde.", q:"Comment le quartier peut-il loger et accompagner les personnes sans abri ou en difficulté ?", ex:"Logements écologiques pour sans-abris avec salle de formation ; logements en kit ou en conteneurs reconvertis, peu coûteux.", c:"#a8432f"},
 {n:2, t:"Faim « zéro »", d:"Assurer la sécurité alimentaire et promouvoir une agriculture durable.", q:"Où produire de la nourriture au cœur du quartier ?", ex:"Maraîchage urbain au sol et sur les toits, potagers verticaux sur les murs aveugles, aquaponie.", c:"#b98a2a"},
 {n:3, t:"Bonne santé et bien-être", d:"Permettre à tous de vivre en bonne santé à tout âge.", q:"Quels espaces favorisent l'activité physique et la santé ?", ex:"Centre de santé, espaces publics naturels et gratuits, salle de sport dont les machines produisent de l'électricité.", c:"#3d8c4a"},
 {n:4, t:"Éducation de qualité", d:"Assurer une éducation de qualité et l'apprentissage tout au long de la vie.", q:"Comment le quartier peut-il offrir des lieux pour apprendre ?", ex:"Médiathèque, salle de formation, atelier de réparation où l'on apprend.", c:"#a3323a"},
 {n:5, t:"Égalité entre les sexes", d:"Parvenir à l'égalité des sexes.", q:"Les espaces publics sont-ils sûrs et accueillants pour toutes et tous ?", ex:"Éclairage public bien pensé, espaces de jeux et de sport mixtes.", c:"#c4482d"},
 {n:6, t:"Eau propre et assainissement", d:"Garantir l'accès à l'eau et à l'assainissement, gérer durablement l'eau.", q:"Comment économiser l'eau potable et traiter les eaux usées ?", ex:"Récupération de l'eau de pluie, filtration par les plantes, toilettes sèches, station de traitement écologique.", c:"#2d8fb0"},
 {n:7, t:"Énergie propre et abordable", d:"Garantir l'accès à une énergie fiable, durable et abordable.", q:"Comment le quartier peut-il produire son énergie ?", ex:"Panneaux photovoltaïques, éoliennes, puits canadien, méthanisation, bâtiments à énergie positive.", c:"#c99a1e"},
 {n:8, t:"Travail décent et croissance", d:"Promouvoir le plein emploi et un travail décent pour tous.", q:"Quelles activités créent des emplois dans le quartier ?", ex:"Ateliers de réparation de vélos, commerces de proximité, ferme urbaine.", c:"#8c2f4a"},
 {n:9, t:"Industrie, innovation, infrastructure", d:"Bâtir des infrastructures résistantes et encourager l'innovation.", q:"Quelles infrastructures innovantes pour 2050 ?", ex:"Transports en hauteur sur rail, réseaux intelligents, robots de ramassage des déchets.", c:"#d0662a"},
 {n:10, t:"Inégalités réduites", d:"Réduire les inégalités.", q:"Le quartier est-il accessible à tous, y compris aux personnes à mobilité réduite ?", ex:"Rampes, transports accessibles, logements à prix abordable.", c:"#b8326a"},
 {n:11, t:"Villes et communautés durables", d:"Faire en sorte que les villes soient ouvertes à tous, sûres et durables.", q:"Comment rendre le quartier agréable, sûr et peu polluant ?", ex:"Nature en ville, mobilités douces, prêt de vélos et de voitures électriques, reconversion de friches.", c:"#d08a24"},
 {n:12, t:"Consommation et production responsables", d:"Établir des modes de consommation et de production durables.", q:"Comment réduire et valoriser les déchets du quartier ?", ex:"Centre de compostage, ressourcerie, éclairage automatique pour ne pas gaspiller, puits de lumière.", c:"#9c7a2a"},
 {n:13, t:"Lutte contre le changement climatique", d:"Agir d'urgence contre le changement climatique et ses effets.", q:"Comment émettre moins de CO₂ et mieux résister aux canicules ?", ex:"Toits et murs végétaux (ombre en été), arbres, transports sans moteur thermique.", c:"#3f7a46"},
 {n:14, t:"Vie aquatique", d:"Conserver et exploiter durablement les océans et les ressources marines.", q:"Comment protéger les rivières et mares du quartier ?", ex:"Étangs et mares naturels, piscine écologique, eaux pluviales filtrées avant rejet.", c:"#2a79a8"},
 {n:15, t:"Vie terrestre", d:"Préserver et restaurer les écosystèmes terrestres et la biodiversité.", q:"Comment accueillir la faune et la flore en ville ?", ex:"Zones sauvages, ruches urbaines, corridors verts (voie verte), parcs.", c:"#4d9a3a"},
 {n:16, t:"Paix, justice et institutions efficaces", d:"Promouvoir des sociétés pacifiques et des institutions ouvertes à tous.", q:"Comment les habitants peuvent-ils participer aux décisions du quartier ?", ex:"Maison de quartier, budget participatif, présentation des projets aux élus.", c:"#1f5f8f"},
 {n:17, t:"Partenariats pour les objectifs", d:"Renforcer les partenariats pour atteindre les objectifs.", q:"Avec quels partenaires (ville, associations, entreprises) réaliser le projet ?", ex:"Partenariat avec la mairie, un fablab, des archives municipales, une association de quartier.", c:"#23456b"}
];
Q.oddFocus=[1,6,7,8,11,12,13,15];

Q.roles = [
 {k:"expert", nom:"Expert Minecraft", c:"#6a4fa3", mission:"Connaît les possibilités et les contraintes du jeu. Dit si une idée est réalisable et comment.", taches:["Vérifier la faisabilité des solutions dans Minecraft","Montrer les techniques (commandes, redstone, Code Builder)","Veiller à la sauvegarde du monde"], livrable:"Liste des techniques utilisées et des contraintes du jeu"},
 {k:"urbaniste", nom:"Urbaniste", c:"#2b5fa8", mission:"Coordonne l'emplacement des constructions dans le quartier. Fait le lien entre l'équipe et le professeur.", taches:["Placer la solution sur le plan du quartier","Suivre le planning et l'avancement","Présenter l'avancement en revue de projet"], livrable:"Plan d'implantation et planning à jour"},
 {k:"architecte", nom:"Architecte", c:"#c98b2c", mission:"Dessine les croquis et les plans cotés. Guide la construction à partir des plans.", taches:["Réaliser les croquis et plans cotés","Lire le plan pour guider le constructeur","Veiller à l'intégration dans le paysage"], livrable:"Croquis, plans cotés et façades"},
 {k:"chercheur", nom:"Chercheur", c:"#2f7d4f", mission:"Trouve des idées, des exemples réels et des matériaux adaptés. Prépare les explications.", taches:["Chercher des solutions existantes","Choisir les matériaux (cycle de vie)","Rédiger les panneaux et le dialogue du PNJ"], livrable:"Fiche de recherche et textes explicatifs"}
];

/* Chaîne d'énergie : 4 fonctions */
Q.chaines = [
 {k:"lampadaire", nom:"Lampadaire solaire autonome", fn:{alimenter:"Panneau photovoltaïque + batterie", distribuer:"Carte électronique + capteur de luminosité", convertir:"Lampe à LED", transmettre:"— (aucune pièce en mouvement)"},
  formes:"Énergie lumineuse (soleil) → énergie électrique → stockage chimique → énergie électrique → énergie lumineuse"},
 {k:"velo", nom:"Vélo électrique en libre-service", fn:{alimenter:"Batterie (rechargée par la station solaire)", distribuer:"Contrôleur et capteur de pédalage", convertir:"Moteur électrique", transmettre:"Chaîne et pignons vers la roue"},
  formes:"Énergie électrique → énergie mécanique de rotation → énergie mécanique de translation"},
 {k:"fitness", nom:"Vélo de fitness producteur d'électricité", fn:{alimenter:"Énergie musculaire de l'usager", distribuer:"Régulateur de charge", convertir:"Génératrice (alternateur)", transmettre:"Courroie entre le pédalier et la génératrice"},
  formes:"Énergie musculaire → énergie mécanique → énergie électrique stockée"},
 {k:"pompe", nom:"Pompe du récupérateur d'eau de pluie", fn:{alimenter:"Réseau électrique ou panneau solaire", distribuer:"Interrupteur à flotteur (niveau d'eau)", convertir:"Moteur électrique", transmettre:"Accouplement moteur-pompe (arbre)"},
  formes:"Énergie électrique → énergie mécanique → énergie hydraulique (eau en mouvement)"}
];
Q.chainesFonctions=[["alimenter","Alimenter / stocker"],["distribuer","Distribuer"],["convertir","Convertir"],["transmettre","Transmettre"]];

/* Cycle de vie : indice qualitatif d'impact par étape (1 faible – 3 fort). Valeurs pédagogiques indicatives. */
Q.etapesCdv=["Extraction","Fabrication","Transport","Utilisation","Fin de vie"];
Q.materiaux = [
 {k:"bois", nom:"Bois local (structure)", v:[1,1,1,1,1], note:"Ressource renouvelable si la forêt est gérée durablement ; stocke du carbone ; transport faible s'il est local ; réutilisable ou valorisable en fin de vie."},
 {k:"beton", nom:"Béton", v:[2,3,2,1,2], note:"La fabrication du ciment est très émettrice de CO₂ ; très durable en utilisation ; recyclable partiellement en granulats."},
 {k:"acier", nom:"Acier", v:[3,3,2,1,1], note:"Extraction du minerai et fabrication très énergivores ; très bien recyclable en fin de vie."},
 {k:"verre", nom:"Verre", v:[1,3,2,1,2], note:"Matière première abondante (sable) mais fusion très énergivore ; recyclable ; apporte de la lumière et de la chaleur solaire."},
 {k:"brique", nom:"Brique de terre cuite", v:[1,2,2,1,2], note:"Argile abondante ; cuisson énergivore ; bonne inertie thermique ; réemploi possible."},
 {k:"paille", nom:"Paille / chanvre (isolants biosourcés)", v:[1,1,1,1,1], note:"Coproduits agricoles renouvelables, peu transformés ; bons isolants ; compostables ou valorisables."},
 {k:"polystyrene", nom:"Polystyrène (isolant)", v:[2,2,1,1,3], note:"Issu du pétrole ; léger donc transport faible ; difficile à recycler, fin de vie problématique."},
 {k:"granit", nom:"Granit local", v:[2,1,1,1,1], note:"Pierre locale à Fougères ; extraction en carrière ; très durable ; réemployable."}
];

/* Quiz par phase */
Q.quiz = {
 comprendre:[
  {q:"Pourquoi Fougères a-t-elle été fortifiée au Moyen Âge ?", r:["Pour embellir la ville","Pour se protéger des guerres et des invasions","Pour attirer des touristes"], a:1, e:"Le besoin de se protéger, dans un contexte de guerres, a conduit à construire un château et des remparts avec quatre portes."},
  {q:"Quel événement du XIXe siècle a fait naître le quartier ouvrier de Bonabry ?", r:["L'arrivée du train et l'essor de l'industrie de la chaussure","La construction des remparts","La création de la voie verte"], a:0, e:"L'arrivée du train (1867) et le développement de l'industrie de la chaussure ont nécessité des logements pour les ouvriers et des usines."},
  {q:"Dans la phrase « Les habitants ont besoin de se déplacer », quel est le besoin ?", r:["La voiture","Se déplacer","La route"], a:1, e:"Un besoin s'exprime avec un verbe. La voiture et la route sont des solutions."},
  {q:"Les eaux pluviales sont…", r:["les eaux sales des logements","les eaux de pluie","l'eau potable du robinet"], a:1, e:"Les eaux pluviales sont les eaux de pluie ; on peut les récupérer pour économiser l'eau potable."},
  {q:"Le réseau de fibre optique transporte surtout…", r:["de la matière","de l'énergie","de l'information"], a:2, e:"Dans le triptyque matière / énergie / information, la fibre transporte des données : de l'information."}
 ],
 observer:[
  {q:"Combien d'objectifs de développement durable l'ONU a-t-elle adoptés en 2015 ?", r:["7","17","27"], a:1, e:"17 ODD, à atteindre à l'horizon 2030."},
  {q:"Une porte mesure environ 2,30 m. Une façade fait 6 hauteurs de porte. Sa hauteur est d'environ…", r:["9,2 m","13,8 m","23 m"], a:1, e:"6 × 2,30 = 13,8 m."},
  {q:"Pendant l'enquête, que faut-il éviter sur les photos ?", r:["Les bâtiments","Les personnes reconnaissables","Les arbres"], a:1, e:"Le droit à l'image interdit de diffuser des photos de personnes identifiables sans leur accord."}
 ],
 modeliser:[
  {q:"D'où viennent les données utilisées par ARNIS pour générer le quartier ?", r:["De photos satellite retouchées à la main","D'OpenStreetMap, une carte libre alimentée par des contributeurs","Du cadastre uniquement"], a:1, e:"ARNIS utilise principalement les données d'OpenStreetMap (bâtiments, routes, eau, végétation) et des données d'altitude."},
  {q:"Un mur va de X = 10 à X = 24. Combien de blocs mesure-t-il ?", r:["14","15","24"], a:1, e:"24 − 10 + 1 = 15 blocs, car on compte les deux blocs des extrémités."},
  {q:"Dans Minecraft, la coordonnée Y représente…", r:["la direction est-ouest","l'altitude (hauteur)","la direction nord-sud"], a:1, e:"Y est l'axe vertical. X et Z repèrent la position au sol."},
  {q:"Un bâtiment est absent du monde généré. La cause la plus probable est…", r:["un bug de Minecraft","une donnée manquante dans OpenStreetMap","un problème d'écran"], a:1, e:"Le modèle dépend de la qualité des données : si le bâtiment n'est pas cartographié, il n'apparaît pas."},
  {q:"Dans une fonction construireBatiment(longueur, largeur, hauteur, materiau), longueur est…", r:["un paramètre","une boucle","une condition"], a:0, e:"Les valeurs données à une fonction lors de son appel sont ses paramètres."}
 ],
 concevoir:[
  {q:"Dans une chaîne d'énergie, une lampe à LED assure la fonction…", r:["Alimenter","Distribuer","Convertir"], a:2, e:"Elle convertit l'énergie électrique en énergie lumineuse."},
  {q:"Quelle étape du cycle de vie de l'acier est la plus favorable ?", r:["L'extraction","La fabrication","La fin de vie (recyclage)"], a:2, e:"L'acier se recycle très bien ; son extraction et sa fabrication sont en revanche très énergivores."},
  {q:"Les trois piliers du développement durable sont…", r:["environnemental, social, économique","eau, air, sol","matière, énergie, information"], a:0, e:"Un projet durable cherche l'équilibre entre ces trois piliers."},
  {q:"« Produire au moins 50 % de l'énergie consommée » est…", r:["un besoin","un critère mesurable du cahier des charges","une solution technique"], a:1, e:"C'est une exigence avec un critère et un niveau, que l'on peut vérifier."}
 ],
 realiser:[
  {q:"À quoi sert une revue de projet ?", r:["À noter les élèves","À faire le point sur l'avancement et décider des suites","À terminer le projet"], a:1, e:"Elle permet de comparer le réalisé au prévu et d'ajuster le planning ou la solution."},
  {q:"Un test valable comporte toujours…", r:["un résultat attendu écrit avant le test","une photo","un PNJ"], a:0, e:"Sans résultat attendu, on ne peut pas conclure si le test est réussi."},
  {q:"Quelle commande active les droits de constructeur dans Minecraft Education ?", r:["/wb","/give","/tp"], a:0, e:"/wb (world builder) active ou désactive les droits de constructeur."}
 ],
 communiquer:[
  {q:"Un bon argument suit l'ordre…", r:["preuve → conséquence → affirmation","affirmation → preuve → conséquence","conséquence → affirmation"], a:1, e:"On affirme, on prouve (chiffres, tests), puis on montre la conséquence pour le quartier."},
  {q:"Sur un diaporama de présentation, il vaut mieux…", r:["écrire tout le texte à dire","des mots-clés et des images","aucune image"], a:1, e:"Le support appuie l'oral ; on ne le lit pas."}
 ]
};
