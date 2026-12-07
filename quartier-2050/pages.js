/* Pages de contenu (espace professeur, ressources, cas d'étude) */
window.P = {};

/* ---------- PRISE EN MAIN DE MINECRAFT EDUCATION ---------- */
P["prise-en-main"] = {titre:"Prendre en main Minecraft Education", prof:true, html:function(){return `
<p class="lead">Ce module s'adresse aux professeurs qui n'ont jamais utilisé Minecraft Education. Comptez environ 1 h 30 en autonomie pour tout parcourir et tester.</p>
<div class="callout info"><h4>Ce qu'il faut retenir</h4>Minecraft Education est une version de Minecraft (famille « Bedrock ») réservée à l'enseignement. Elle ajoute des outils pour la classe : blocs de délimitation, PNJ, appareil photo, portfolio, Code Builder. Les mondes s'échangent sous forme de fichiers <code>.mcworld</code>.</div>

<h2>1. Installer et se connecter</h2>
<ol class="steps">
<li><b>Vérifier les licences.</b> L'établissement doit disposer de licences Minecraft Education associées aux comptes Microsoft 365 Éducation des professeurs et des élèves. Renseignez-vous auprès du référent numérique ou de l'administrateur du tenant Microsoft de l'établissement.</li>
<li><b>Installer l'application</b> sur les postes : Windows, macOS, iPad, Chromebook (et Android/Linux selon les versions). L'installation sur les postes élèves nécessite souvent les droits d'administrateur : anticipez avec le service informatique.</li>
<li><b>Se connecter</b> avec son compte Microsoft 365 Éducation (identifiant de l'établissement).</li>
<li><b>Vérifier la version</b> : en multijoueur, tous les postes doivent avoir la même version de l'application. Mettez-les à jour avant le projet.</li>
</ol>
<div class="callout warn"><h4>Où vérifier les informations à jour ?</h4>Les modalités de licences, les plateformes prises en charge et les prix évoluent. Consultez le site officiel de Minecraft Education (voir la page Sources) au moment de préparer votre projet. Cette page décrit les principes, qui restent stables.</div>

<h2>2. Se déplacer et construire</h2>
<table><tr><th>Action</th><th>Clavier AZERTY (par défaut)</th></tr>
<tr><td>Avancer / reculer / gauche / droite</td><td><kbd>Z</kbd> <kbd>S</kbd> <kbd>Q</kbd> <kbd>D</kbd></td></tr>
<tr><td>Sauter ; en mode Créatif, double appui = voler</td><td><kbd>Espace</kbd></td></tr>
<tr><td>Descendre en vol</td><td><kbd>Maj</kbd></td></tr>
<tr><td>Casser un bloc / poser un bloc</td><td>clic gauche / clic droit</td></tr>
<tr><td>Ouvrir l'inventaire</td><td><kbd>E</kbd></td></tr>
<tr><td>Lâcher un objet</td><td><kbd>A</kbd></td></tr>
<tr><td>Ouvrir le chat (commandes)</td><td><kbd>T</kbd> ou <kbd>/</kbd></td></tr>
<tr><td>Ouvrir le Code Builder</td><td><kbd>C</kbd></td></tr>
<tr><td>Copier le bloc visé dans la barre (Créatif)</td><td>clic molette</td></tr></table>
<p>Vérifiez la disposition du clavier dans <b>Paramètres → Clavier et souris</b> : sur certains postes, les touches sont réglées en QWERTY (W A S D).</p>

<h2>3. Créer et paramétrer un monde pour la classe</h2>
<ol class="steps">
<li><b>Jouer → Créer → Nouveau</b>. Pour s'entraîner, choisissez un <b>monde plat</b> (paramètres avancés : type de monde « Plat »).</li>
<li>Mode de jeu par défaut : <b>Créatif</b> (blocs illimités, vol, pas de dégâts).</li>
<li>Activez <b>Afficher les coordonnées</b> : indispensable pour mesurer et se repérer.</li>
<li>Désactivez le <b>cycle jour/nuit</b>, la <b>météo</b> et <b>l'apparition des monstres</b>, ainsi que les explosions de TNT.</li>
<li>Dans les autorisations, réglez les élèves en <b>membres</b> sans droits de constructeur sur les zones protégées.</li>
</ol>
<h3>Importer et exporter un monde</h3>
<p><b>Importer</b> : double-cliquez sur le fichier <code>.mcworld</code>, ou utilisez <b>Jouer → Importer</b>. <b>Exporter</b> : depuis la liste des mondes, ouvrez les <b>paramètres</b> du monde puis <b>Exporter le monde</b>. Conservez toujours une copie de référence du monde du quartier avant chaque séance.</p>

<h2>4. Les blocs et objets propres à l'éducation</h2>
<table><tr><th>Outil</th><th>Usage en classe</th></tr>
<tr><td><b>Bloc frontière (border)</b></td><td>Mur infranchissable qui délimite la zone de chaque équipe ou le quartier.</td></tr>
<tr><td><b>Blocs autoriser / interdire (allow / deny)</b></td><td>Autorisent ou interdisent la construction au-dessus d'eux : protègent les bâtiments existants.</td></tr>
<tr><td><b>Tableaux (ardoise, affiche, tableau noir)</b></td><td>Afficher des consignes ou des explications dans le monde.</td></tr>
<tr><td><b>PNJ (personnage non joueur)</b></td><td>Guide qui délivre un texte ou un lien : consignes, explication d'une solution.</td></tr>
<tr><td><b>Appareil photo et portfolio</b></td><td>Prendre des captures, les légender, exporter le portfolio : trace de l'activité et évaluation.</td></tr>
<tr><td><b>Livre et plume</b></td><td>Rédiger un compte rendu dans le jeu, exportable.</td></tr></table>
<p>Ces objets se trouvent dans l'inventaire en mode Créatif. Le PNJ se modifie avec les droits de constructeur (commande <code>/wb</code>).</p>

<h2>5. Jouer à plusieurs</h2>
<ol class="steps">
<li>Le professeur ouvre le monde du quartier et choisit <b>Héberger</b> (menu pause → Héberger un monde).</li>
<li>Un <b>code d'accès</b> de 4 images s'affiche. Les élèves choisissent <b>Rejoindre un monde</b> et saisissent ce code.</li>
<li>Tous les postes doivent être sur le même réseau et la même version ; certains pare-feux d'établissement bloquent le multijoueur : testez avant la séance avec le service informatique.</li>
<li>Le poste hôte doit rester allumé et connecté pendant toute la séance. Il sauvegarde le monde commun.</li>
</ol>
<p>Le nombre de joueurs simultanés est limité (de l'ordre d'une trentaine selon les versions et le réseau). Si le multijoueur pose problème, consultez le plan B de la séance 13.</p>

<h2>6. Sauvegarder les productions</h2>
<p>À la fin de chaque séance : <b>Échap → Sauvegarder et quitter</b>, puis exporter le monde ou le portfolio dans l'espace de stockage de la classe (OneDrive, ENT…). Nommez les fichiers avec la classe, l'équipe et la date.</p>
<div class="callout"><h4>Pour aller plus loin</h4>Pages liées : <a href="#/commandes">aide-mémoire des commandes</a>, <a href="#/makecode">Code Builder</a>, <a href="#/arnis">générer le quartier avec ARNIS</a>, <a href="#/classe">gestion de classe</a>, <a href="#/maison">atelier d'initiation « maison ouvrière »</a>.</div>
`;}};

/* ---------- ARNIS ---------- */
P["arnis"] = {titre:"Générer le quartier de son établissement avec ARNIS", prof:true, html:function(){return `
<p class="lead">ARNIS transforme n'importe quel lieu du monde en monde Minecraft, à partir de données cartographiques ouvertes. C'est l'outil central de la phase Modéliser : chaque professeur peut générer le quartier réel autour de son établissement, en France comme à l'étranger.</p>
<figure class="svgbox">${SVG.arnisFlux()}<figcaption>De la carte au monde Minecraft.</figcaption></figure>

<h2>Fiche d'identité</h2>
<table>
<tr><th>Nature</th><td>Logiciel libre et gratuit (licence Apache 2.0), développé par Louis Erbkamm.</td></tr>
<tr><th>Données</th><td>OpenStreetMap (bâtiments, routes, cours d'eau, végétation) et données d'altitude pour le relief.</td></tr>
<tr><th>Systèmes</th><td>Application de bureau pour Windows, macOS et Linux.</td></tr>
<tr><th>Formats produits</th><td>Monde Java (version 1.17 et suivantes) ou monde Bedrock au format <code>.mcworld</code>.</td></tr>
<tr><th>Minecraft Education</th><td>Le fichier <code>.mcworld</code> Bedrock s'importe directement, sans conversion.</td></tr>
<tr><th>Connexion</th><td>Nécessaire pendant la génération (téléchargement des données). Le monde généré se joue ensuite hors ligne.</td></tr>
<tr><th>Téléchargement</th><td><b>Uniquement</b> depuis les sources officielles : le site arnismc.com ou le dépôt github.com/louis-e/arnis. D'autres sites prétendent distribuer ARNIS et peuvent être malveillants.</td></tr>
<tr><th>Statut</th><td>Produit non officiel, non associé à Mojang ni à Microsoft.</td></tr>
</table>
<div class="callout info"><h4>Pourquoi ARNIS plutôt que « Minecraft à la carte » ?</h4>La séquence originale utilisait le service « Minecraft à la carte » de l'IGN, qui ne couvre que la France et dont la disponibilité est à vérifier. ARNIS fonctionne partout dans le monde : c'est décisif pour les établissements du réseau AEFE.</div>

<h2>Tutoriel pas à pas</h2>
<figure class="svgbox">${SVG.arnisUI()}<figcaption>Schéma pédagogique simplifié : l'interface réelle peut différer selon la version d'ARNIS. Les principes restent les mêmes.</figcaption></figure>
<ol class="steps">
<li><b>Télécharger et installer</b> la dernière version depuis la page « Releases » du dépôt GitHub officiel ou depuis arnismc.com. Sous Windows, un avertissement de sécurité peut apparaître au premier lancement d'un logiciel non signé par un grand éditeur : vérifiez que le fichier vient bien de la source officielle. Si votre poste professionnel n'a pas les droits d'installation, générez le monde sur un ordinateur personnel (voir FAQ).</li>
<li><b>Sélectionner la zone</b> sur la carte : déplacez-vous jusqu'à votre établissement, puis tracez un rectangle autour du quartier étudié. <b>Gardez une emprise raisonnable</b> : quelques centaines de mètres de côté suffisent (par exemple 600 m × 450 m). Une zone trop grande allonge fortement la génération, alourdit le monde et ralentit les postes élèves.</li>
<li><b>Choisir le format Bedrock</b> : c'est celui qu'utilise Minecraft Education.</li>
<li><b>Régler les options utiles</b> (leur nom peut varier) :
 <ul><li><b>Relief / terrain</b> : à activer si le quartier est en pente ; à désactiver pour un monde plat plus simple à exploiter.</li>
 <li><b>Point d'apparition</b> : placez-le devant l'établissement ou au centre du quartier.</li>
 <li><b>Échelle</b> : laissez 1,0 (1 bloc = 1 m) pour que les mesures soient directement exploitables par les élèves.</li></ul></li>
<li><b>Lancer la génération</b> et patienter (de quelques minutes à plus selon la taille de la zone et l'ordinateur). Récupérez le fichier <code>.mcworld</code> dans le dossier de sortie indiqué.</li>
<li><b>Importer dans Minecraft Education</b> : double-clic sur le fichier ou <b>Jouer → Importer</b>.</li>
<li><b>Préparer le monde pour la classe</b> :
 <ul><li>mode Créatif par défaut, coordonnées affichées, pas de monstres, pas de cycle jour/nuit, pas de météo ;</li>
 <li>entourer le quartier de <b>blocs frontière</b> ; protéger les bâtiments existants avec des blocs <b>interdire</b> si nécessaire ;</li>
 <li>installer au point d'apparition un <b>tableau</b> ou un <b>PNJ</b> d'accueil avec les consignes ;</li>
 <li>ajouter l'attribution obligatoire des données sur un panneau : « Données cartographiques © les contributeurs d'OpenStreetMap (licence ODbL) » ;</li>
 <li><b>exporter cette version préparée</b> : c'est votre sauvegarde de référence.</li></ul></li>
</ol>

<h2>FAQ de dépannage</h2>
<details class="hint"><summary>La génération est très longue ou échoue.</summary><p>La zone est sans doute trop grande. Réduisez-la. Vérifiez aussi la connexion Internet : la génération télécharge les données cartographiques et d'altitude.</p></details>
<details class="hint"><summary>Des bâtiments manquent ou sont plats.</summary><p>Le monde est aussi fiable que les données d'OpenStreetMap. Un bâtiment non cartographié n'apparaît pas ; un bâtiment sans hauteur renseignée reçoit une hauteur par défaut. C'est une excellente situation pédagogique (séances 7 et 8) : les élèves diagnostiquent et corrigent le modèle.</p></details>
<details class="hint"><summary>Les toits et les façades sont très simplifiés.</summary><p>C'est normal : OpenStreetMap décrit surtout l'emprise au sol. Les élèves peuvent compléter les façades à partir de leurs photos d'enquête.</p></details>
<details class="hint"><summary>Le réseau de l'établissement bloque le téléchargement des données.</summary><p>Générez le monde depuis une autre connexion (domicile, partage de connexion). Le fichier produit se joue ensuite hors ligne.</p></details>
<details class="hint"><summary>Je n'ai pas les droits d'installation sur mon poste professionnel.</summary><p>Générez le monde sur un ordinateur personnel, puis distribuez le fichier <code>.mcworld</code> aux postes élèves (clé USB, espace partagé). Seule l'application Minecraft Education est nécessaire en classe.</p></details>
<details class="hint"><summary>Le monde est lent sur les postes élèves.</summary><p>Réduisez la zone, désactivez le relief, ou réduisez la distance d'affichage dans les paramètres vidéo de Minecraft.</p></details>
<details class="hint"><summary>L'interface d'ARNIS ne ressemble pas au schéma.</summary><p>Le logiciel évolue souvent. Les principes restent : <b>une emprise</b> (zone), <b>un format</b> (Bedrock), <b>des options</b> (relief, point d'apparition), <b>une génération</b>, <b>un import</b>. Consultez la documentation du dépôt officiel pour votre version.</p></details>

<h2>Exploitation pédagogique</h2>
<div class="grid g2">
<div class="card"><h3>Donnée et modèle</h3><p>Le monde généré est un <b>modèle</b> issu de <b>données</b>. Les élèves le comparent au quartier réel (photos, plan) : qu'est-ce que le modèle simplifie, oublie, déforme ? Une donnée manquante devient un bâtiment absent : c'est la notion de qualité et de fiabilité des données.</p></div>
<div class="card"><h3>Échelle et mesure</h3><p>1 bloc = 1 m. Les élèves vérifient l'échelle par des mesures dans le jeu (coordonnées) et la comparent à un plan ou à une carte.</p></div>
<div class="card"><h3>Repérage</h3><p>Coordonnées X, Y, Z, orientation (le nord dans Minecraft correspond aux Z négatifs), report sur un plan coté.</p>${SVG.coords()}</div>
<div class="card"><h3>Diagnostic, puis prolongement</h3><p>Le monde généré est l'<b>état initial</b> du quartier, sur lequel les élèves conçoivent le quartier de 2050. Prolongement facultatif : découvrir comment OpenStreetMap est alimenté par des contributeurs bénévoles (lien avec la SNT en seconde).</p></div>
</div>
`;}};

/* ---------- COMMANDES ---------- */
P["commandes"] = {titre:"Aide-mémoire des commandes", html:function(){return `
<p class="lead">Les commandes se tapent dans le chat (<kbd>T</kbd> ou <kbd>/</kbd>). Elles nécessitent que les « commandes de triche » soient activées dans le monde et que le joueur soit opérateur. Imprimez cette page pour l'afficher en salle.</p>
<p><b>Coordonnées relatives</b> : <code>~</code> signifie « ma position ». <code>~5 ~ ~</code> = 5 blocs vers l'est à partir de moi, même hauteur, même Z.</p>
<table class="cmd"><tr><th>Commande</th><th>Effet</th><th>Exemple</th></tr>
<tr><td>/gamemode</td><td>Change le mode de jeu (creative, survival, adventure).</td><td><code>/gamemode creative</code></td></tr>
<tr><td>/tp</td><td>Téléporte un joueur à des coordonnées.</td><td><code>/tp @s 120 70 -45</code></td></tr>
<tr><td>/time set</td><td>Fixe l'heure du jour.</td><td><code>/time set day</code></td></tr>
<tr><td>/weather</td><td>Change la météo.</td><td><code>/weather clear</code></td></tr>
<tr><td>/gamerule</td><td>Modifie une règle du monde.</td><td><code>/gamerule doDaylightCycle false</code><br><code>/gamerule doMobSpawning false</code><br><code>/gamerule tntexplodes false</code></td></tr>
<tr><td>/setblock</td><td>Pose un bloc à des coordonnées.</td><td><code>/setblock ~ ~ ~2 glass</code></td></tr>
<tr><td>/fill</td><td>Remplit un volume entre deux coins. Option <code>hollow</code> : creux.</td><td><code>/fill ~1 ~ ~1 ~10 ~4 ~8 brick_block hollow</code></td></tr>
<tr><td>/clone</td><td>Copie un volume vers un autre endroit.</td><td><code>/clone 0 64 0 10 70 10 30 64 0</code></td></tr>
<tr><td>/give</td><td>Donne un objet.</td><td><code>/give @s camera</code></td></tr>
<tr><td>/wb</td><td>Active ou désactive les droits de constructeur (Education) : modifier un PNJ, poser des blocs allow/deny/border.</td><td><code>/wb</code></td></tr>
<tr><td>/ability</td><td>Donne ou retire une capacité.</td><td><code>/ability @a worldbuilder false</code></td></tr>
<tr><td>/immutableworld</td><td>Rend le monde non modifiable (Education).</td><td><code>/immutableworld true</code></td></tr>
<tr><td>/setworldspawn</td><td>Définit le point d'apparition du monde.</td><td><code>/setworldspawn ~ ~ ~</code></td></tr>
<tr><td>/clear</td><td>Vide l'inventaire.</td><td><code>/clear @s</code></td></tr>
</table>
<div class="callout warn"><h4>Noms des blocs</h4>Les identifiants de blocs peuvent changer selon les versions (par exemple <code>brick_block</code> ou <code>bricks</code>). Commencez à taper la commande : l'auto-complétion du chat propose les noms valides.</div>
<h3>Sélecteurs</h3>
<table><tr><td><code>@s</code></td><td>moi-même</td></tr><tr><td><code>@p</code></td><td>le joueur le plus proche</td></tr><tr><td><code>@a</code></td><td>tous les joueurs</td></tr><tr><td><code>@e</code></td><td>toutes les entités (à manier avec prudence)</td></tr></table>
`;}};

/* ---------- MAKECODE ---------- */
P["makecode"] = {titre:"Code Builder et MakeCode : 5 programmes pour le quartier", html:function(){return `
<p class="lead">Le Code Builder s'ouvre avec la touche <kbd>C</kbd>. Choisissez <b>MakeCode</b>. On peut programmer en blocs, en JavaScript ou en Python : les trois vues sont équivalentes. Les programmes ci-dessous sont donnés en JavaScript ; reconstruisez-les en blocs avec les élèves.</p>
<div class="callout warn"><h4>À savoir</h4>Les noms des blocs en JavaScript (<code>BRICKS</code>, <code>GLASS</code>…) peuvent varier selon les versions. Dans le doute, choisissez le bloc dans la palette visuelle : c'est lui qui fait foi. <code>pos(x, y, z)</code> est une position <b>relative au joueur</b>.</div>

<h2>Programme 1 — Construire un mur (4e : modifier)</h2>
<pre><span class="c">// Taper dans le chat : mur 10 4  → mur de 10 blocs de long et 4 de haut</span>
player.onChat("mur", function (longueur, hauteur) {
    blocks.fill(
        BRICKS,
        pos(1, 0, 2),
        pos(longueur, hauteur - 1, 2),
        FillOperation.Replace
    )
})</pre>
<p><b>Défis 4e</b> : changer le matériau ; construire le mur 3 blocs plus loin ; ajouter un troisième paramètre pour l'épaisseur.</p>

<h2>Programme 2 — Remplacer un matériau (4e : modifier)</h2>
<pre><span class="c">// Taper : vitres  → remplace les planches de chêne par du verre dans un cube de 21 blocs autour du joueur</span>
player.onChat("vitres", function () {
    blocks.replace(
        GLASS,          <span class="c">// nouveau bloc</span>
        PLANKS_OAK,     <span class="c">// bloc à remplacer</span>
        pos(-10, 0, -10),
        pos(10, 10, 10)
    )
})</pre>
<p>C'est exactement l'usage de la séquence originale : changer rapidement les matériaux d'un bâtiment reproduit. <b>Défi</b> : végétaliser un toit en remplaçant les blocs de pierre du dernier niveau par de l'herbe.</p>

<h2>Programme 3 — L'agent pose une rangée de panneaux solaires (4e/3e)</h2>
<pre><span class="c">// Taper : solaire 8  → l'agent pose 8 capteurs, un bloc sur deux</span>
player.onChat("solaire", function (nombre) {
    agent.teleportToPlayer()
    agent.setItem(DAYLIGHT_DETECTOR, 64, 1)
    agent.setSlot(1)
    for (let i = 0; i < nombre; i++) {
        agent.place(DOWN)
        agent.move(FORWARD, 2)
    }
})</pre>
<p>Notions : <b>boucle</b> (répéter <i>nombre</i> fois), <b>variable</b> <code>i</code>. L'agent doit voler au-dessus du toit : déplacez-le d'abord vers le haut avec <code>agent.move(UP, 1)</code> si nécessaire.</p>

<h2>Programme 4 — Fonction construireBatiment (3e : concevoir)</h2>
<p><b>Algorithme</b> (à écrire d'abord en français) :</p>
<ol><li>Remplir un parallélépipède creux de longueur × hauteur × largeur avec le matériau choisi.</li><li>Pour chaque bloc de la façade avant, si sa position est un multiple de 3, poser une vitre au niveau 1 (fenêtres).</li><li>Poser une porte au milieu de la façade.</li></ol>
<pre>function construireBatiment (longueur: number, largeur: number, hauteur: number, materiau: number) {
    <span class="c">// 1. murs, sol et plafond (creux)</span>
    blocks.fill(materiau, pos(1, 0, 1), pos(longueur, hauteur - 1, largeur), FillOperation.Hollow)
    <span class="c">// 2. fenêtres tous les 3 blocs sur la façade avant</span>
    for (let x = 2; x < longueur; x++) {
        if (x % 3 == 0) {
            blocks.place(GLASS, pos(x, 1, 1))
        }
    }
    <span class="c">// 3. ouverture de porte (2 blocs d'air) au milieu</span>
    blocks.fill(AIR, pos(Math.idiv(longueur, 2), 1, 1), pos(Math.idiv(longueur, 2), 2, 1), FillOperation.Replace)
}

player.onChat("batiment", function (l, w, h) {
    construireBatiment(l, w, h, PLANKS_OAK)
})</pre>
<h3>Tableau de tests attendu</h3>
<table><tr><th>Test</th><th>Valeurs</th><th>Résultat attendu</th><th>Résultat obtenu</th></tr>
<tr><td>1</td><td>batiment 8 6 4</td><td>Bâtiment 8 × 6 × 4, 2 fenêtres, 1 porte</td><td></td></tr>
<tr><td>2</td><td>batiment 12 8 5</td><td>4 fenêtres, porte au milieu</td><td></td></tr>
<tr><td>3</td><td>batiment 3 3 2</td><td>Cas limite : la porte est-elle possible avec une hauteur de 2 ?</td><td></td></tr></table>
<p>Le test 3 fait apparaître un <b>dysfonctionnement</b> (la porte perce le plafond ou il n'y a pas de place) : demandez aux élèves d'ajouter une condition qui vérifie que la hauteur est au moins 4.</p>

<h2>Programme 5 — Éclairage public automatique (chaîne d'information)</h2>
<p>Sans programme : un <b>capteur de lumière du jour inversé</b> (clic droit dessus pour l'inverser) relié par de la poudre de redstone à une <b>lampe de redstone</b> allume la lampe la nuit. Faites identifier aux élèves : <b>acquérir</b> (capteur), <b>traiter</b> (inversion), <b>communiquer</b> (redstone), puis côté énergie <b>convertir</b> (lampe). Test : <code>/time set night</code> puis <code>/time set day</code>.</p>
`;}};

/* ---------- GESTION DE CLASSE ---------- */
P["classe"] = {titre:"Gérer la classe avec Minecraft", prof:true, html:function(){return `
<h2>Avant le projet</h2>
<ul><li>Tester l'installation, la connexion et le multijoueur <b>sur les postes élèves</b> avec le service informatique.</li>
<li>Générer et préparer le monde du quartier (<a href="#/arnis">ARNIS</a>), en garder une copie de référence.</li>
<li>Prévoir une séance d'initiation (<a href="#/maison">atelier maison ouvrière</a>) pour les élèves qui ne connaissent pas Minecraft.</li></ul>
<h2>Charte de l'équipe (à afficher)</h2>
<ol><li>Je construis uniquement dans la zone de mon équipe.</li><li>Je ne détruis jamais la construction d'une autre équipe.</li><li>Quand le professeur dit « mains levées », je lâche la souris.</li><li>Je sauvegarde avant de quitter.</li><li>Je note dans mon carnet ce que j'ai fait à chaque séance.</li></ol>
<h2>Pendant les séances</h2>
<table><tr><th>Situation</th><th>Réponse</th></tr>
<tr><td>Élève qui « joue » au lieu de travailler</td><td>Rôle précis et livrable de fin de séance ; vérification du carnet ; mode Aventure si besoin.</td></tr>
<tr><td>Destruction volontaire</td><td>Blocs <i>deny</i> autour des zones, droits retirés (<code>/ability</code>), restauration depuis la sauvegarde.</td></tr>
<tr><td>Élève bloqué ou perdu</td><td><code>/tp</code> vers le point d'apparition ou vers l'équipe.</td></tr>
<tr><td>Un élève monopolise la souris</td><td>Rotation des rôles constructeur / lecteur de plan à chaque étape (principe du guide de S. Cloâtre).</td></tr>
<tr><td>Temps d'écran</td><td>Alterner : 20 à 30 min dans le jeu, puis temps de plan, de calcul ou d'écrit hors écran.</td></tr>
<tr><td>Panne réseau ou multijoueur</td><td>Mondes individuels par équipe, assemblés ensuite par le professeur.</td></tr></table>
<h2>Différenciation</h2>
<ul><li>Élèves experts de Minecraft : rôle d'expert, tutorat, défis de programmation.</li><li>Élèves débutants : guide pas à pas, binôme avec un expert, tâches de construction guidées par le plan.</li><li>Élèves à besoins particuliers : consignes courtes et numérotées (déjà dans l'espace élève), aide-mémoire imprimé, carnet à trous.</li></ul>
<h2>Évaluer</h2>
<p>Trois sources de traces : le <b>carnet de bord</b> (export JSON ou texte), le <b>portfolio</b> Minecraft (photos légendées), la <b>présentation au jury</b>. Voir <a href="#/evaluation">la grille d'évaluation</a>.</p>
`;}};

/* ---------- FORMATION 6 H ---------- */
P["formation"] = {titre:"Parcours de formation des enseignants (6 h)", prof:true, html:function(){return `
<p class="lead">Les professeurs vivent chaque phase en posture d'élève, sur une version condensée, puis prennent du recul sur les apprentissages, les gestes professionnels et les adaptations à leur contexte.</p>
<table><tr><th>Phase</th><th>Formation</th><th>En classe</th></tr>
${Q.phases.map(function(p){return '<tr><td>'+p.n+'. '+p.nom+'</td><td>'+fmt(p.formation)+'</td><td>'+fmt(p.classe)+'</td></tr>';}).join("")}
<tr><th>Total</th><th>${fmt(Q.check().formation)}</th><th>${fmt(Q.check().phases)}</th></tr></table>

<h2>Déroulé détaillé</h2>
<div class="card"><h3>1. Comprendre — 45 min</h3><ul><li>15 min — Accueil, enjeux, présentation du projet de Fougères (5 classes, 135 élèves, présentation aux élus).</li><li>20 min — En posture élève : séance 2 condensée (une époque par binôme à partir de la fiche Fougères), frise collective.</li><li>10 min — Recul : besoin / contrainte / solution ; adapter la phase à l'histoire de sa propre ville.</li></ul></div>
<div class="card"><h3>2. Observer — 35 min</h3><ul><li>10 min — Laboratoire des ODD : choisir 3 ODD.</li><li>15 min — Enquête documentaire express sur le quartier de l'établissement de formation (ou vue de rue vidéoprojetée).</li><li>10 min — Recul : organiser une sortie, droit à l'image, plan B documentaire.</li></ul></div>
<div class="card"><h3>3. Modéliser — 1 h 05</h3><ul><li>15 min — Prise en main de Minecraft Education (déplacements, mode Créatif, coordonnées).</li><li>20 min — Démonstration d'ARNIS : génération du quartier de l'établissement (un monde généré à l'avance sert de secours), import.</li><li>15 min — Exploration et fiche « modèle vs réalité » ; mesure d'un bâtiment.</li><li>10 min — Code Builder : programme « mur », modification.</li><li>5 min — Recul : notion de modèle et de données, attendus 4e / 3e en programmation.</li></ul></div>
<div class="card"><h3>4. Concevoir — 1 h 15</h3><ul><li>10 min — Rôles et cahier des charges.</li><li>25 min — Carte mentale, comparaison de solutions, croquis.</li><li>25 min — Chaîne d'énergie et comparateur de cycle de vie.</li><li>15 min — Recul : rattacher le projet aux 9 compétences et aux repères de progressivité ; ne pas laisser le jeu effacer la technologie.</li></ul></div>
<div class="card"><h3>5. Réaliser — 1 h 40</h3><ul><li>10 min — Multijoueur : héberger, rejoindre, zones protégées.</li><li>60 min — Construction en équipe dans le monde du quartier, avec un test (éclairage automatique, récupération d'eau…).</li><li>15 min — Revue de projet simulée, fiche dysfonctionnement.</li><li>15 min — Recul : gestion de classe, sauvegardes, différenciation, planning en 4e et en 3e.</li></ul></div>
<div class="card"><h3>6. Communiquer — 40 min</h3><ul><li>20 min — Présentations éclair (3 min par équipe) devant un jury de formateurs.</li><li>10 min — Grille d'évaluation sur 20, auto-évaluation.</li><li>10 min — Bilan : planifier le projet dans sa progression annuelle, partenariats (mairie, archives, fablab).</li></ul></div>
<div class="callout prof"><h4>Matériel du formateur</h4>Un monde ARNIS déjà généré et préparé (secours), une connexion Internet pour la démonstration, un poste hôte, les fiches imprimées (grille d'observation, cahier des charges, grille d'évaluation), le site hors ligne sur chaque poste.</div>
`;}};

/* ---------- PROGRAMME ---------- */
P["programme"] = {titre:"Correspondances avec le programme de technologie (cycle 4)", prof:true, html:function(){
 var rows=Q.seances.map(function(s){var ph=Q.phases.find(function(p){return p.key===s.phase});return '<tr><td>'+s.id+'</td><td>'+ph.nom+'</td><td>'+s.titre+'</td><td>'+s.comp.map(function(c){return '<span class="tag '+(c<4?'b':c<7?'v':'s')+'">C'+c+'</span>';}).join(" ")+'</td></tr>';}).join("");
 return `
<p class="lead">Programme de technologie du cycle 4 publié au BO n° 9 du 29 février 2024, en vigueur en 4e et, depuis la rentrée 2026, en 3e. Il s'organise en trois thèmes et neuf compétences, autour du triptyque matière, énergie, information.</p>
<h2>Les trois thèmes</h2>
<table><tr><th>OST</th><td>Les objets et les systèmes techniques : leurs usages et leurs interactions à découvrir et analyser (compétences 1 à 3).</td></tr>
<tr><th>SFC</th><td>Structure, fonctionnement, comportement : des objets et des systèmes techniques à comprendre (compétences 4 à 6).</td></tr>
<tr><th>CCRI</th><td>Création, conception, réalisation, innovations : des objets à concevoir et à réaliser (compétences 7 à 9).</td></tr></table>
<h2>Les neuf compétences</h2>
<table>${Object.keys(Q.competences).map(function(k){return '<tr><th>C'+k+'</th><td>'+Q.competences[k]+'</td><td>'+Q.themes[k]+'</td></tr>';}).join("")}</table>
<h2>Séances × compétences</h2>
<table><tr><th>N°</th><th>Phase</th><th>Séance</th><th>Compétences</th></tr>${rows}</table>
<h2>Repères de progressivité mobilisés</h2>
<table><tr><th>Domaine</th><th>4e</th><th>3e</th><th>Séances</th></tr>
<tr><td>Énergie</td><td>Comparer des sources d'énergie ; identifier les constituants d'une chaîne d'énergie et les flux.</td><td>Choisir une source d'énergie ; élaborer la chaîne d'énergie en schéma-bloc.</td><td>4, 12, 14</td></tr>
<tr><td>Cycle de vie</td><td>Identifier les étapes influencées par le choix des matériaux et de l'énergie.</td><td>Choisir et argumenter en tenant compte du cycle de vie.</td><td>12, 15</td></tr>
<tr><td>Développement durable</td><td>Exprimer dans un argumentaire court l'incidence des contraintes.</td><td>Choisir en s'appuyant sur les trois piliers.</td><td>4, 11, 16</td></tr>
<tr><td>Modélisation</td><td>Modifier une forme à l'aide d'une modélisation.</td><td>Modéliser une forme voulue.</td><td>7, 8, 11</td></tr>
<tr><td>Programmation</td><td>Modifier un programme ou un algorithme fourni.</td><td>Concevoir un algorithme, le traduire en programme structuré (fonctions), le tester.</td><td>9, 13</td></tr>
<tr><td>Démarche de projet</td><td>Organiser un processus de conception et de réalisation.</td><td>Élaborer un planning (tâches, durées, jalons).</td><td>10, 13, 14, 15</td></tr>
<tr><td>Données</td><td>Données d'entrée d'un modèle, qualité des données.</td><td>Analyser des données pour en déduire des modifications.</td><td>7, 8</td></tr></table>
<p class="callout warn">Les intitulés ont été établis à partir de l'annexe du BO. Vérifiez-les sur le texte officiel pour vos documents institutionnels.</p>
`;}};

/* ---------- CAS D'ÉTUDE FOUGÈRES ---------- */
P["fougeres"] = {titre:"Cas d'étude : Fougères, de la ville fortifiée au quartier de 2050", html:function(){return `
<p class="lead">Cette page rassemble les ressources de la séquence originale de Stéphane Cloâtre, menée au collège Jeanne-d'Arc – La Salle de Fougères (Ille-et-Vilaine). Elle sert de modèle : chaque professeur peut construire la même étude pour sa propre ville.</p>
<p><span class="legend-orig">Contenu issu de la séquence originale</span> Fiches de S. Cloâtre diffusées sous licence Creative Commons BY-NC-SA, adaptées ici.</p>
<h2>Le site de Fougères</h2>
<p>Fougères s'est installée sur le rebord d'un plateau granitique, au-dessus d'un vaste bassin agricole traversé par le Couesnon. Le château occupe un méandre encaissé de la vallée du Nançon, une position stratégique pour contrôler un passage. La ville haute, entourée de remparts, s'étire sur la ligne de crête entre le château et l'église Saint-Léonard ; la ville basse, plus artisanale, se loge dans une boucle du Nançon. Le relief explique encore aujourd'hui les belvédères, comme celui du jardin public, et l'organisation des quartiers.</p>
<figure class="svgbox">${SVG.frise()}<figcaption>Frise de l'évolution urbaine de Fougères.</figcaption></figure>

<h2>L'évolution de la ville : besoins et solutions</h2>
<table><tr><th>Période</th><th>Événements et contexte</th><th>Besoins liés à l'habitat</th><th>Solutions trouvées</th></tr>
<tr><td>Moyen Âge (XIIe s.)</td><td>Guerres, invasions</td><td>Se protéger des ennemis</td><td>Château ; ville fortifiée avec remparts et quatre portes (Rillé, Chêne, Saint-Léonard, Roger) ; premiers faubourgs aux sorties de la ville.</td></tr>
<tr><td>Temps modernes (XVIe-XVIIIe s.)</td><td>Paix, population en hausse</td><td>Construire plus de logements, circuler plus facilement</td><td>Destruction d'une partie des portes et des remparts ; nouvelles rues.</td></tr>
<tr><td>XIXe siècle</td><td>Arrivée du train (1867), essor de l'industrie de la chaussure</td><td>Loger les ouvriers, construire des usines</td><td>Nouveaux quartiers comme Bonabry, nouvelles rues.</td></tr>
<tr><td>Années 1950-1960</td><td>Bombardements de la Seconde Guerre mondiale, population en hausse</td><td>Reconstruire vite des logements</td><td>Quartiers HLM en périphérie (la Chattière, l'Écartelée, la Madeleine).</td></tr>
<tr><td>Années 1970</td><td>Population en hausse</td><td>Loger davantage de personnes</td><td>ZUP des Cotterêts : environ 1 000 logements avec commerces, sur 25 hectares.</td></tr>
<tr><td>Années 1980</td><td>Croissance plus lente ; les grands immeubles ne plaisent plus</td><td>Des quartiers plus agréables</td><td>Quartier de la Forairie : petites places, maisons jumelées ou en bande, végétation, commerces de proximité.</td></tr>
<tr><td>Fin XXe – XXIe s.</td><td>Fermeture des usines de chaussures puis de la gare (1991)</td><td>Donner un nouvel usage aux bâtiments et aux voies</td><td>Usines reconverties en logements, cinéma, maison de retraite ; ancienne voie ferrée devenue voie verte ; médiathèque, cinéma et forum commercial sur le site de la gare.</td></tr></table>
<div class="callout"><h4>Pour le professeur</h4>Pour construire la même étude dans votre ville : archives municipales, service d'urbanisme, office de tourisme, atlas des paysages de la région, cartes postales anciennes, photos aériennes anciennes (comparaison avant / après).</div>

<h2>Le projet « Fougères 2050 »</h2>
<div class="grid g2">
<div class="card"><h3>Le contexte</h3><ul><li>Inspiré du règlement du concours national « Villes et Territoires de demain » du ministère de la Cohésion des territoires.</li><li>5 classes de 5e, soit 135 élèves, en technologie et en arts plastiques.</li><li>Deux quartiers transformés étudiés : l'annexe Duguesclin (ancienne caserne devenue logements) et le quartier de l'ancienne usine de chaussures Minelli.</li><li>Outils : Minecraft Education, le service « Minecraft à la carte » de l'IGN, le Géoportail.</li><li>Projet précédent (2016-2018) : la reconstitution de Fougères en 1450, avec des ressources historiques authentiques, impressions 3D et visites en réalité virtuelle.</li></ul></div>
<div class="card"><h3>Les étapes</h3><ol><li>Observation du quartier.</li><li>Découverte du quartier généré par l'IGN dans Minecraft.</li><li>Reproduction du quartier actuel.</li><li>Recherche de solutions en technologie et en arts plastiques.</li><li>Construction en équipes de 2 à 8 élèves.</li><li>Mise en valeur : impression 3D des constructions, visite en réalité virtuelle, affichage.</li><li>Présentation en séance plénière du Conseil départemental d'Ille-et-Vilaine (juin 2019), puis au Conseil municipal.</li></ol></div></div>
<p>Équipe enseignante : M. Olivier Daval (arts plastiques) et M. Stéphane Cloâtre (technologie). Partenaires remerciés par les élèves : le Conseil départemental, les archives municipales, le service de l'urbanisme de la ville, le fablab du pays de Fougères et l'IGN.</p>

<h2>Des solutions imaginées par les élèves</h2>
<div class="grid g3">
<div class="card"><h3>Logement pour sans-abris</h3><p>Bâtiment écologique avec salle de formation, ordinateurs et bibliothèque ; toits végétalisés ; grandes vitres pour la lumière naturelle et le chauffage solaire.</p><span class="tag">ODD 1</span><span class="tag">ODD 4</span><span class="tag">ODD 11</span></div>
<div class="card"><h3>Centre de prêt de vélos électriques</h3><p>Alimenté par des panneaux solaires sur le toit ; atelier de réparation et de formation ; salles de détente.</p><span class="tag">ODD 7</span><span class="tag">ODD 8</span><span class="tag">ODD 11</span></div>
<div class="card"><h3>Immeubles écologiques</h3><p>Fenêtres qui captent la chaleur du soleil, immeuble en forme d'arbre, végétation pour absorber le CO₂, panneaux solaires, méthanisation.</p><span class="tag">ODD 7</span><span class="tag">ODD 13</span></div>
<div class="card"><h3>Ferme et potagers</h3><p>Ferme avec potager partagé et étang ; maraîchage sur les toits ; potagers verticaux sur les murs sans fenêtres ; aquaponie.</p><span class="tag">ODD 2</span><span class="tag">ODD 12</span></div>
<div class="card"><h3>Eau</h3><p>Récupération et partage de l'eau de pluie, filtration par les plantes, toilettes sèches, usine de traitement écologique, micro-turbines dans les gouttières.</p><span class="tag">ODD 6</span></div>
<div class="card"><h3>Et aussi…</h3><p>Centre de compostage, robots de ramassage des déchets, prêt de voitures électriques, transports aériens sur rail, bus à eau, piscine écologique, parc sauvage, salles de sport qui produisent de l'énergie, ruches urbaines.</p></div>
</div>
<h3>Synthèse des pistes par objectif</h3>
<table><tr><th>Objectif</th><th>Pistes de solutions</th></tr>
<tr><td>Loger les plus démunis</td><td>Logements à énergie positive (presque plus besoin de chauffer), logements en kit rapides et peu coûteux, conteneurs transformés.</td></tr>
<tr><td>Se nourrir localement</td><td>Maraîchage au sol et sur les toits, aquaponie (les déjections des poissons fertilisent les cultures), potagers verticaux.</td></tr>
<tr><td>Santé et bien-être</td><td>Machines de sport qui produisent de l'électricité, centre de santé, espaces publics naturels et gratuits.</td></tr>
<tr><td>Eau</td><td>Filtration naturelle, toilettes sèches, récupération de l'eau de pluie, toitures plantées.</td></tr>
<tr><td>Énergie</td><td>Puits canadien (chaleur du sol), éoliennes, panneaux photovoltaïques, orientation des vitrages, méthanisation : objectif bâtiments à énergie positive, qui produisent plus qu'ils ne consomment.</td></tr>
<tr><td>Consommer moins de ressources</td><td>Éclairage automatique, puits de lumière, récupération de l'eau, compostage.</td></tr>
<tr><td>Climat</td><td>Ne pas émettre de CO₂ (transports sans essence), l'absorber (plantes, murs et toits végétaux, qui font aussi de l'ombre en été), vélos et voitures électriques partagés.</td></tr>
<tr><td>Biodiversité</td><td>Mares et étangs naturels, zones sauvages, toits et murs végétaux, ruches pour la pollinisation.</td></tr></table>
<div class="callout"><h4>Atelier d'initiation</h4>Les élèves de Fougères ont commencé par reproduire des maisons ouvrières du quartier de Bonabry : <a href="#/maison">voir l'atelier adapté</a>.</div>
`;}};

/* ---------- ATELIER MAISON OUVRIÈRE ---------- */
P["maison"] = {titre:"Atelier d'initiation : reproduire une maison ouvrière", html:function(){return `
<p><span class="legend-orig">Adapté du guide de Stéphane Cloâtre</span> (CC BY-NC-SA). Durée : environ 1 h. Idéal pour la séance d'initiation des élèves débutants et pour la formation des professeurs.</p>
<div class="grid g2"><div>
<h2>Le bâtiment</h2>
<p><b>Maisons ouvrières, rue de Bonabry, Fougères</b>, construites à la fin du XIXe siècle. Le quartier s'est développé avec l'industrie de la chaussure : au début du XXe siècle, Fougères comptait une quarantaine d'usines et environ 12 000 ouvriers à loger. Pour réduire les coûts, on répétait le même plan de maison.</p>
<h3>Caractéristiques</h3><ul><li>Matériaux peu coûteux et disponibles sur place : moellons de grès et de schiste, ardoises de schiste, briques.</li><li>Façade simple, peu décorée.</li><li>Ouvertures rares, toujours plus hautes que larges.</li><li>Lucarnes dans le prolongement du mur du rez-de-chaussée.</li></ul>
</div><figure class="svgbox">${SVG.maison()}<figcaption>Plan schématique du rez-de-chaussée (deux maisons séparées par un mur de briques).</figcaption></figure></div>

<h2>Préparer avant d'entrer dans Minecraft</h2>
<ol class="steps"><li><b>Mesurer</b> : une porte mesure environ 2,30 m ; par proportionnalité on estime la hauteur de la façade. Longueur et largeur se mesurent sur une carte (Géoportail en France, ou toute carte en ligne).</li><li><b>Dessiner un croquis</b>, puis le <b>plan Minecraft</b> : 1 carreau = 1 bloc = 1 m, avec la légende des matériaux.</li></ol>

<h2>À vous de jouer (en binôme)</h2>
<p>Un élève <b>construit</b>, l'autre <b>lit le plan et donne les instructions</b> (architecte). <b>On inverse les rôles à chaque étape.</b></p>
<ol class="steps">
<li><b>Démarrer</b> : ouvrir Minecraft Education, se connecter, vérifier le clavier, créer un monde plat. Ouvrir l'inventaire (<kbd>E</kbd>) et placer dans la barre du bas les matériaux du rez-de-chaussée.</li>
<li><b>Tracer le rez-de-chaussée</b> sur un seul bloc de hauteur, sans portes ni escaliers. Les deux maisons sont séparées par un mur de briques. Remplacer l'herbe par un sol différent pour chaque pièce. Ajouter les portes.</li>
<li><b>Monter la façade</b> en suivant le plan de façade et la vue de droite : hauteurs 2 à 5, puis les pignons de 6 à 9.</li>
<li><b>Le plancher de l'étage</b> : poser des dalles de bois en haut de la hauteur 4, en laissant un trou pour l'escalier. Construire les cloisons intérieures du rez-de-chaussée (une dalle en haut des murs pour toucher le plafond) et les portes intérieures.</li>
<li><b>L'escalier</b> en pierre taillée, et un placard dessous fermé par des trappes en bois.</li>
<li><b>L'étage</b> : cloisons intérieures (1 bloc de haut) et portes.</li>
<li><b>Le toit</b> en escaliers. Astuce : poser d'abord des blocs de laine comme support, poser les escaliers dessus, puis casser la laine. Pour poser un escalier contre un autre, viser l'angle inférieur, sinon il se pose à l'envers.</li>
<li><b>Photographier et sauvegarder</b> : prendre des photos avec l'appareil photo, les nommer dans l'album (extérieur, entrée, cuisine…), exporter l'album ; <i>Échap → Sauvegarder et quitter</i>, puis exporter le monde depuis ses paramètres et le déposer dans l'espace de la classe.</li>
</ol>
<h3>Pour aller plus loin (options)</h3>
<ul><li>Aménager et décorer le rez-de-chaussée, puis l'étage ; ajouter les cheminées.</li>
<li><b>Question d'évolution</b> : ces maisons du XIXe siècle sont toujours habitées. Quelles pièces manquent par rapport à aujourd'hui (salle de bain, toilettes intérieures…) ? Comment faisait-on à l'époque ? Proposez un nouveau plan, modifiez la maison, photographiez et expliquez vos choix dans un livre.</li>
<li><b>Créer un PNJ guide</b> : <code>/wb</code> pour activer les droits de constructeur, poser un œuf de PNJ, régler apparence, nom et dialogue (l'histoire des maisons ouvrières), puis <code>/wb</code> pour désactiver ; tester le PNJ.</li></ul>
`;}};

/* ---------- SOURCES ---------- */
P["sources"] = {titre:"Sources, crédits et pour aller plus loin", html:function(){return `
<p class="lead">Tout le contenu nécessaire au projet est intégré dans ce site. Les liens ci-dessous ne servent qu'à approfondir ; chacun est résumé pour que l'on puisse s'en passer.</p>
<h2>Crédits</h2>
<ul>
<li><b>Séquence originale « Mon quartier durable en 2050 »</b> : Stéphane Cloâtre, professeur de technologie au collège Jeanne-d'Arc – La Salle de Fougères, formateur, Minecraft Global Mentor ; en collaboration avec Olivier Daval (arts plastiques). Fiches diffusées sous licence Creative Commons BY-NC-SA ; les contenus adaptés ici sont diffusés sous la même licence, sans usage commercial.</li>
<li><b>Apports de ce site</b> <span class="legend-add">ajouts</span> : découpage en 17 séances, versions 4e et 3e, correspondances avec le programme 2024, intégration d'ARNIS, laboratoires interactifs, parcours de formation de 6 h, programmes MakeCode.</li>
<li><b>ARNIS</b> : Louis Erbkamm, licence Apache 2.0.</li>
<li><b>Données cartographiques</b> des mondes générés : © les contributeurs d'OpenStreetMap, licence ODbL.</li>
<li>Minecraft est une marque de Mojang / Microsoft. Ce site n'est ni officiel ni associé à Mojang ou Microsoft.</li>
</ul>
<h2>Pour aller plus loin</h2>
<table><tr><th>Ressource</th><th>Ce qu'on y trouve (résumé)</th></tr>
<tr><td>Page de la séquence originale de S. Cloâtre<br><small>http://budwhite72.legtux.org/fr/mon-quartier-durable-en-2050/</small></td><td>Description de la séquence (phases et durées, rôles, ODD retenus, exemples de solutions), documents téléchargeables et mondes réalisés par les élèves. Tout l'essentiel est repris dans ce site.</td></tr>
<tr><td>ARNIS — site officiel et dépôt<br><small>https://arnismc.com · https://github.com/louis-e/arnis</small></td><td>Téléchargement du logiciel (seules sources officielles), documentation, guides d'usage en classe.</td></tr>
<tr><td>OpenStreetMap<br><small>https://www.openstreetmap.org</small></td><td>Carte libre et collaborative ; on peut vérifier et compléter les données de son quartier.</td></tr>
<tr><td>Minecraft Education<br><small>https://education.minecraft.net</small></td><td>Téléchargement de l'application, licences, plans de cours, aide technique.</td></tr>
<tr><td>Programme de technologie du cycle 4<br><small>BO n° 9 du 29 février 2024 — education.gouv.fr</small></td><td>Texte officiel : thèmes, 9 compétences, repères de progressivité 5e / 4e / 3e.</td></tr>
<tr><td>Ressources d'accompagnement (Éduscol)<br><small>https://eduscol.education.gouv.fr</small></td><td>Guide d'accompagnement du programme de technologie et exemples de séquences.</td></tr>
<tr><td>Objectifs de développement durable (ONU)<br><small>https://www.un.org/sustainabledevelopment/fr/</small></td><td>Les 17 ODD et leurs cibles ; résumés dans le laboratoire des ODD.</td></tr>
<tr><td>Géoportail (IGN)<br><small>https://www.geoportail.gouv.fr</small></td><td>Cartes, photos aériennes actuelles et anciennes, outils de mesure (France).</td></tr>
<tr><td>Atlas des paysages d'Ille-et-Vilaine<br><small>http://www.paysages-ille-et-vilaine.fr</small></td><td>Analyse du site et de l'évolution urbaine de Fougères ; résumée dans le cas d'étude.</td></tr>
</table>
`;}};

function fmt(min){var h=Math.floor(min/60),m=min%60;return (h?h+" h":"")+(m?(h?" ":"")+(m<10&&h?"0":"")+m+(h?"":" min"):"");}
