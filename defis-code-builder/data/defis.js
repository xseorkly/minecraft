// Fichier généré par construire_site.py : ne pas modifier à la main.
window.PROF = {"sel": "9MP6OwzIyPV3UVACjP60uw==", "iter": 250000};
window.NIVEAUX = {
 "N1": {
  "nom": "Niveau 1",
  "titre": "Niveau 1 : une commande, une action",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants."
 },
 "N2": {
  "nom": "Niveau 2",
  "titre": "Niveau 2 : on répète et on teste",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident."
 },
 "N3": {
  "nom": "Niveau 3",
  "titre": "Niveau 3 : variables et logique",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter)."
 }
};
window.DEFIS = [
 {
  "n": 1,
  "code": "N1D1",
  "niveau": "N1",
  "titre": "Le muret",
  "duree": "55 min",
  "notion": "Coordonnées, bloc « remplir »",
  "situation": "Le jardinier du village veut un muret pour protéger ses semis. Tu poses la première rangée à la main, puis ton programme monte le muret.",
  "route": [
   "Repère le bloc de départ et le bloc de fin dans ta parcelle.",
   "Pose ta rangée de 7 blocs de pierre au-dessus d'eux, entre les deux.",
   "Fais le travail sur cette page (parties a à e).",
   "Ouvre ton programme de départ dans Code Builder (partie e), ajoute le bloc manquant, clique sur ▶, puis tape « muret » dans le chat.",
   "Ajoute les torches, puis complète « Je retiens »."
  ],
  "tp": "/tp @s 8 10 -2 facing 8 10 8",
  "reperes": [
   [
    "Bloc de départ",
    "x = 2, y = 9, z = 8",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 8, y = 9, z = 8",
    "Ta construction s'arrête ici."
   ]
  ],
  "construction": [
   "Pose à la main une rangée de 7 blocs de pierre, à la hauteur y = 10, du bloc de départ au bloc de fin.",
   "Ajoute une torche à chaque extrémité une fois le muret terminé."
  ],
  "prog_but": "Quand tu tapes « muret » dans le chat, le programme ajoute 2 rangées de pierre sur ta rangée.",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants.",
  "mots": [
   [
    "x, y, z",
    "les 3 nombres d'une position. x et z : la place sur le sol ; y : la hauteur (y = 9 : le sol de ta parcelle, y = 10 : juste au-dessus)."
   ],
   [
    "monde (x, y, z)",
    "un morceau de bloc qui donne une position dans le monde."
   ]
  ],
  "encadre": {
   "titre": "Comprendre « monde (x, y, z) » : une adresse fixe dans le monde",
   "lignes": [
    "Chaque case du monde a une adresse de 3 nombres, toujours dans l'ordre x, y, z.",
    "x : vers l'est (x augmente) ou vers l'ouest (x diminue). y : la hauteur (le sol de ta parcelle est à y = 9, juste au-dessus c'est y = 10). z : vers le sud (z augmente) ou vers le nord (z diminue).",
    "Pour trouver l'adresse d'une case, va dessus et lis la position affichée en haut de l'écran. Attention : debout sur un bloc, l'écran donne le y de tes pieds ; le bloc sous toi a un y de 1 de moins.",
    "« monde (2, 11, 8) » désigne toujours la même case, où que soit le joueur : c'est une position absolue.",
    "Pour monter d'une rangée, on ne change que le y : (2, 11, 8) puis (2, 12, 8)."
   ],
   "img": null
  },
  "python": null,
  "depart_img": "img/defi_01_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Explique avec tes mots ce que fait chaque bloc."
   },
   {
    "t": "p",
    "texte": "Le bloc bleu « lors de la commande de chat » : il se déclenche quand ______________________________"
   },
   {
    "t": "p",
    "texte": "Le bloc vert « remplir » : il pose de la ______________ de la position ____________ à la position ____________"
   },
   {
    "t": "p",
    "texte": "Le bloc gris « À compléter » : il m'indique que ______________________________________________"
   }
  ],
  "completer": {
   "consigne": "Voici le 2e bloc « remplir », celui que tu dois ajouter. Écris les nombres qui manquent dans les cases blanches.",
   "img": "img/act_01_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je relie chaque morceau de bloc à son rôle",
   "consigne": "Trace un trait entre chaque morceau du programme (à gauche) et ce qu'il fait (à droite).",
   "elements": [
    {
     "t": "relier",
     "gauche": [
      "« lors de la commande de chat muret »",
      "« remplir avec Pierre »",
      "« de monde 2 11 8 »",
      "« à monde 8 11 8 »"
     ],
     "droite": [
      "indique où le muret s'arrête",
      "lance le programme quand on écrit muret",
      "choisit la matière du muret",
      "indique où le muret commence"
     ]
    },
    {
     "t": "p",
     "texte": "Le 2e bloc « remplir » sera presque le même. Quel nombre vas-tu changer, et pourquoi ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le jardinier veut maintenant un muret 2 fois plus long, qui va jusqu'à x = 14. Quel nombre changes-tu dans chaque bloc « remplir » ? Entoure-le : de monde (2, 11, 8) à monde (8, 11, 8)"
   },
   {
    "t": "p",
    "texte": "Il devient : ______"
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « muret » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "remplir de pierre de (2, 11, 8) à (8, 11, 8)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N1D1 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N1D1 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_muret():\n    blocks.fill(STONE, world(2, 11, 8), world(8, 11, 8), FillOperation.REPLACE)\n    # À COMPLÉTER : ajoute le bloc qui pose la rangée du dessus\nplayer.on_chat(\"muret\", on_chat_muret)\n",
  "deja_la": [
   "« lors de la commande de chat » avec le mot muret",
   "un bloc « remplir » pour la rangée y = 11"
  ],
  "a_ajouter": [
   "un bloc « remplir » pour la rangée y = 12 (copie le premier et change seulement la hauteur y)"
  ],
  "idees": null,
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « muret » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Un bloc « remplir » a besoin de 3 informations : la ____________, le coin de ____________ et le coin de ____________. La hauteur est donnée par la coordonnée ___.",
  "bonus": "Ajoute une 4e rangée (y = 13) dans une autre matière.",
  "criteres": [
   "La rangée posée à la main va du bloc de départ au bloc de fin.",
   "La commande « muret » ajoute 2 rangées.",
   "Le muret fait 3 blocs de haut.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 2,
  "code": "N1D2",
  "niveau": "N1",
  "titre": "Le mur et sa porte",
  "duree": "55 min",
  "notion": "Séquence d'instructions",
  "situation": "Le village a besoin d'un mur d'enceinte avec un passage. Ton programme construit le mur et perce l'ouverture.",
  "route": [
   "Repère les 3 blocs repères : départ, fin et porte.",
   "Fais le travail sur cette page (parties a à e).",
   "Complète le programme, puis tape « mur » dans le chat.",
   "Place la porte en bois dans l'ouverture.",
   "Construis les deux tours."
  ],
  "tp": "/tp @s 28 10 -2 facing 28 10 8",
  "reperes": [
   [
    "Bloc de départ",
    "x = 21, y = 9, z = 8",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 27, y = 9, z = 8",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 24, y = 9, z = 8",
    "La porte se place juste au-dessus de ce bloc."
   ]
  ],
  "construction": [
   "Après avoir lancé le programme, place une porte en bois dans l'ouverture, au-dessus du bloc porte.",
   "Construis une tour (pilier de 2 blocs) au-dessus de chaque extrémité du mur."
  ],
  "prog_but": "La commande « mur » remplit un mur de pierre de 7 × 3 blocs, puis vide l'emplacement de la porte (2 blocs de haut).",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants.",
  "mots": [
   [
    "air",
    "un « bloc vide ». Remplir avec de l'air, c'est creuser."
   ],
   [
    "séquence",
    "des blocs exécutés l'un après l'autre, de haut en bas."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_02_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Explique avec tes mots ce que fait chaque bloc."
   },
   {
    "t": "p",
    "texte": "Le bloc bleu : il se déclenche quand ______________________________"
   },
   {
    "t": "p",
    "texte": "Le bloc vert « remplir » : il construit un mur de ___ blocs de long et ___ blocs de haut, en ______________"
   },
   {
    "t": "p",
    "texte": "Que doit faire le bloc qui manque ? ______________________________________________"
   }
  ],
  "completer": {
   "consigne": "Ce bloc perce la porte. Écris la matière et le nombre qui manquent.",
   "img": "img/act_02_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je prédis le résultat en coloriant",
   "consigne": "Le quadrillage montre le mur vu de face (x de gauche à droite, y de bas en haut). Colorie en gris les cases remplies de pierre par le 1er bloc. Puis fais une croix dans les cases que le bloc « air » doit vider pour faire la porte.",
   "elements": [
    {
     "t": "grille",
     "colonnes": [
      "x = 21",
      "x = 22",
      "x = 23",
      "x = 24",
      "x = 25",
      "x = 26",
      "x = 27"
     ],
     "lignes": [
      "y = 12",
      "y = 11",
      "y = 10"
     ]
    },
    {
     "t": "p",
     "texte": "Combien de blocs de pierre reste-t-il dans le mur à la fin ?  ______"
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Et si on inversait les deux blocs « remplir » (d'abord l'air, puis la pierre) ? Que verrait-on dans le jeu ? Pourquoi ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « mur » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "remplir de pierre de (21, 10, 8) à (27, 12, 8)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N1D2 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N1D2 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_mur():\n    blocks.fill(STONE, world(21, 10, 8), world(27, 12, 8), FillOperation.REPLACE)\n    # À COMPLÉTER : ajoute le bloc qui perce l'emplacement de la porte\nplayer.on_chat(\"mur\", on_chat_mur)\n",
  "deja_la": [
   "« lors de la commande de chat » avec le mot mur",
   "le bloc « remplir » qui construit le mur"
  ],
  "a_ajouter": [
   "1 bloc « remplir » (tu as trouvé sa matière et ses nombres dans les parties b et c)"
  ],
  "idees": null,
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « mur » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Un programme exécute les blocs ____________, de haut en bas : c'est une ____________. Si on change l'ordre, le résultat ____________.",
  "bonus": "Ajoute des créneaux : un bloc sur deux au sommet du mur.",
  "criteres": [
   "Le mur va du bloc de départ au bloc de fin, 3 blocs de haut.",
   "L'ouverture fait 2 blocs de haut, au-dessus du bloc porte.",
   "La porte s'ouvre à la main.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 3,
  "code": "N1D3",
  "niveau": "N1",
  "titre": "La cabane",
  "duree": "55 min",
  "notion": "Séquence : plein puis creux",
  "situation": "Un randonneur cherche un abri pour la nuit. Ton programme construit une cabane en bois, à toi de l'aménager.",
  "route": [
   "Repère les blocs de départ, de fin et le bloc porte.",
   "Fais le travail sur cette page (parties a à e).",
   "Ajoute les 2 blocs « remplir » manquants, puis tape « cabane » dans le chat.",
   "Entre dans la cabane : place la porte, les fenêtres et la torche."
  ],
  "tp": "/tp @s 48 10 -2 facing 48 10 8",
  "reperes": [
   [
    "Bloc de départ",
    "x = 43, y = 9, z = 3",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 47, y = 9, z = 7",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 45, y = 9, z = 3",
    "La porte se place juste au-dessus de ce bloc."
   ]
  ],
  "construction": [
   "Place une porte en bois dans l'ouverture, au-dessus du bloc porte.",
   "Ajoute au moins 2 fenêtres en verre et une torche à l'intérieur."
  ],
  "prog_but": "La commande « cabane » remplit un bloc plein de planches (du départ à la fin, 4 de haut), vide l'intérieur, puis perce la porte.",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants.",
  "mots": [
   [
    "plein / creux",
    "un bloc plein est rempli partout ; un bâtiment creux n'a que des murs, un sol et un toit."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_03_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Explique avec tes mots ce que fait le bloc « remplir » déjà présent."
   },
   {
    "t": "p",
    "texte": "Il remplit de ______________ la zone de (43, 10, 3) à (47, 13, 7). Résultat : une cabane ______________ (pleine ou creuse ?)"
   },
   {
    "t": "p",
    "texte": "Combien de blocs « À compléter » vois-tu ? ___  Que devra faire chacun d'eux ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "completer": {
   "consigne": "Ce bloc perce la porte de la cabane, juste au-dessus du bloc porte. Complète les deux x.",
   "img": "img/act_03_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je choisis le bon bloc",
   "consigne": "Un seul de ces blocs vide l'intérieur de la cabane sans casser les murs. Entoure sa lettre.",
   "elements": [
    {
     "t": "choix",
     "options": [
      [
       "A",
       "img/act_03_choix_A.png"
      ],
      [
       "B",
       "img/act_03_choix_B.png"
      ],
      [
       "C",
       "img/act_03_choix_C.png"
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Pour chacun des deux autres blocs, explique ce qui se passerait :"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le randonneur veut une cabane 2 fois plus haute (8 blocs au lieu de 4). Quel nombre changes-tu dans le 1er bloc « remplir » ? ______ devient ______"
   },
   {
    "t": "p",
    "texte": "Et dans le bloc qui vide l'intérieur ? ______ devient ______"
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « cabane » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "remplir de planches de chêne de (43, 10, 3) à (47, 13, 7)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N1D3 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N1D3 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_cabane():\n    blocks.fill(PLANKS_OAK, world(43, 10, 3), world(47, 13, 7), FillOperation.REPLACE)\n    # À COMPLÉTER : vide l'intérieur de la cabane\n    # À COMPLÉTER : perce la porte\nplayer.on_chat(\"cabane\", on_chat_cabane)\n",
  "deja_la": [
   "« lors de la commande de chat » avec le mot cabane",
   "le bloc « remplir » de planches (le bloc plein)"
  ],
  "a_ajouter": [
   "2 blocs « remplir » : celui que tu as choisi dans la partie c, puis celui de la partie b"
  ],
  "idees": null,
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « cabane » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Pour faire un bâtiment creux, on remplit d'abord un bloc ____________, puis on vide l'intérieur avec de l'____________. L'intérieur commence ___ bloc plus loin que les murs.",
  "bonus": "Ajoute un toit en escalier ou une cheminée.",
  "criteres": [
   "La cabane fait 5 × 5 × 4 et elle est creuse.",
   "La porte est au-dessus du bloc porte.",
   "Il y a 2 fenêtres et une torche.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 4,
  "code": "N1D4",
  "niveau": "N1",
  "titre": "Le jardin fleuri",
  "duree": "55 min",
  "notion": "Placer un bloc à une position (x, y, z)",
  "situation": "La mairie organise un concours de jardins. Tu clôtures ton jardin, puis ton programme le fleurit d'un seul mot.",
  "route": [
   "Construis la clôture d'un angle à l'autre, puis place le portillon au-dessus du bloc porte.",
   "Fais le travail sur cette page (parties a à e).",
   "Complète le programme et tape « fleurs »."
  ],
  "tp": "/tp @s 68 10 -2 facing 68 10 8",
  "reperes": [
   [
    "Bloc de départ",
    "x = 63, y = 9, z = 3",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 69, y = 9, z = 9",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 66, y = 9, z = 3",
    "La porte se place juste au-dessus de ce bloc."
   ]
  ],
  "construction": [
   "Construis une clôture en bois sur tout le tour du jardin : un angle au-dessus du bloc de départ, l'angle opposé au-dessus du bloc de fin.",
   "Place un portillon (porte de clôture) au-dessus du bloc porte."
  ],
  "prog_but": "La commande « fleurs » plante 4 fleurs en carré au centre du jardin. Les 2 premières sont déjà plantées, en z = 5. Les 2 dernières vont en z = 7, aux mêmes x que les 2 premières.",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants.",
  "mots": [
   [
    "placer",
    "pose UN seul bloc à une position (x, y, z)."
   ],
   [
    "remplir",
    "pose beaucoup de blocs d'un coin à l'autre."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_04_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Complète le tableau à partir des 2 blocs « placer »."
   },
   {
    "t": "tableau",
    "entetes": [
     "Bloc",
     "Fleur",
     "x",
     "y",
     "z"
    ],
    "lignes": [
     [
      "1er placer",
      "",
      "",
      "",
      ""
     ],
     [
      "2e placer",
      "",
      "",
      "",
      ""
     ]
    ]
   },
   {
    "t": "p",
    "texte": "Les 2 fleurs ont-elles le même z ? ______  Le même y ? ______"
   }
  ],
  "completer": {
   "consigne": "Complète le bloc qui plante la 3e fleur : écris le nom d'une fleur et sa coordonnée y (la hauteur).",
   "img": "img/act_04_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je trouve l'erreur",
   "consigne": "Léo a écrit ce programme, mais une seule fleur est plantée au bon endroit : l'autre est trop haut. Entoure le nombre faux et écris la bonne valeur.",
   "elements": [
    {
     "t": "blocs",
     "img": "img/act_04_blocs_0.png"
    },
    {
     "t": "p",
     "texte": "Le nombre faux est ______ ; il faut écrire ______, parce que"
    },
    {
     "t": "lignes",
     "n": 1
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Et si on plantait la 3e fleur avec y = 9 ? Que se passerait-il ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « fleurs » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "placer coquelicot en (65, 10, 5)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "placer pissenlit en (67, 10, 5)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N1D4 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N1D4 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_fleurs():\n    blocks.place(POPPY, world(65, 10, 5))\n    blocks.place(YELLOW_FLOWER, world(67, 10, 5))\n    # À COMPLÉTER : plante la 3e fleur\n    # À COMPLÉTER : plante la 4e fleur\nplayer.on_chat(\"fleurs\", on_chat_fleurs)\n",
  "deja_la": [
   "« lors de la commande de chat » avec le mot fleurs",
   "2 blocs « placer » (2 fleurs)"
  ],
  "a_ajouter": [
   "2 blocs « placer » (un par fleur)"
  ],
  "idees": null,
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « fleurs » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Un bloc « placer » pose ____________ bloc. Pour planter sur le sol (y = 9), on place la fleur en y = ___.",
  "bonus": "Ajoute une commande « arbre » qui plante un arbre ou un buisson dans un coin.",
  "criteres": [
   "La clôture fait tout le tour, sans trou.",
   "Le portillon s'ouvre.",
   "La commande « fleurs » plante 4 fleurs.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 5,
  "code": "N1D5",
  "niveau": "N1",
  "titre": "La lampe magique",
  "duree": "55 min",
  "notion": "Événement → actionneur",
  "situation": "Dans cette petite pièce, la lampe s'allume quand on lui parle ! Tu construis la pièce et tu programmes l'interrupteur.",
  "route": [
   "Construis la pièce autour de la lampe.",
   "Fais le travail sur cette page (parties a à e).",
   "Teste « allume » : la lampe s'allume.",
   "Crée la commande « eteins », teste-la, puis vérifie tes réponses du vrai/faux."
  ],
  "tp": "/tp @s 88 10 -2 facing 88 10 8",
  "reperes": [
   [
    "Bloc de départ",
    "x = 85, y = 9, z = 5",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 89, y = 9, z = 9",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 87, y = 9, z = 5",
    "La porte se place juste au-dessus de ce bloc."
   ],
   [
    "Bloc interrupteur",
    "x = 87, y = 9, z = 7",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Lampe (déjà posée)",
    "x = 87, y = 10, z = 7",
    "Ne la déplace pas."
   ]
  ],
  "construction": [
   "Construis les 4 murs de la pièce (3 blocs de haut) du bloc de départ au bloc de fin, autour de la lampe déjà posée.",
   "Laisse une porte au-dessus du bloc porte et place une porte en bois."
  ],
  "prog_but": "« allume » remplace le bloc interrupteur par un bloc de redstone : la lampe, posée juste au-dessus, reçoit l'énergie et s'allume. « eteins » remet un bloc de pierre à la même place : la lampe s'éteint. Attention : les commandes s'écrivent sans accent (eteins).",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants.",
  "mots": [
   [
    "redstone",
    "un bloc qui transporte l'énergie. Une lampe posée dessus s'allume."
   ],
   [
    "commande de chat",
    "un mot tapé après la touche T, sans le signe / et sans accent."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_05_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Explique avec tes mots la commande « allume »."
   },
   {
    "t": "p",
    "texte": "Quand on tape ____________, le programme place un ______________ en (87, 9, 7), c'est-à-dire à la place du bloc ______________."
   },
   {
    "t": "p",
    "texte": "Qu'est-ce qui est à la position (87, 10, 7), juste au-dessus ? ______________"
   }
  ],
  "completer": {
   "consigne": "Voici la commande « eteins » à créer. Complète le mot de la commande et la matière.",
   "img": "img/act_05_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Vrai ou faux : je prédis avant de tester",
   "consigne": "Coche les phrases vraies. Tu vérifieras dans le jeu à la fin.",
   "elements": [
    {
     "t": "cases",
     "items": [
      "Taper « allume » pose un bloc de redstone sous la lampe.",
      "Taper « allume » une 2e fois éteint la lampe.",
      "Si je tape « eteins » avant de créer la commande, la lampe s'éteint.",
      "Pour éteindre, il faut remplacer le bloc de redstone par un autre bloc.",
      "La commande « eteins » doit utiliser les mêmes coordonnées que « allume »."
     ]
    },
    {
     "t": "p",
     "texte": "Écris une phrase pour expliquer comment la lampe s'allume :"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Complète la chaîne de la lampe."
   },
   {
    "t": "p",
    "texte": "Je tape « allume » → le programme remplace le bloc interrupteur par ______________ → la lampe reçoit de l'______________ → elle ______________."
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « allume » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "placer bloc de redstone en (87, 9, 7)",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": null,
     "amorce": [
      "Quand on tape « ",
      " » dans le chat :"
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N1D5 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N1D5 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_allume():\n    blocks.place(REDSTONE_BLOCK, world(87, 9, 7))\nplayer.on_chat(\"allume\", on_chat_allume)\n\n# À COMPLÉTER : crée la commande qui éteint la lampe\n",
  "deja_la": [
   "la commande « allume » complète"
  ],
  "a_ajouter": [
   "1 bloc « lors de la commande de chat »",
   "1 bloc « placer », à mettre dedans (tu l'as complété dans la partie b)"
  ],
  "idees": null,
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « allume », puis « eteins » (sans le signe /) et appuie sur Entrée après chaque commande.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Une commande de chat est un ____________ : elle déclenche le programme. La lampe est un ____________ : elle agit quand elle reçoit de l'énergie.",
  "bonus": "Crée une commande « fete » qui allume et éteint la lampe 3 fois (avec des pauses).",
  "criteres": [
   "La pièce est fermée et a une porte.",
   "« allume » allume la lampe.",
   "« eteins » l'éteint.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 6,
  "code": "N1D6",
  "niveau": "N1",
  "titre": "Projet : la maison éclairée",
  "duree": "1 h 30",
  "notion": "Réinvestissement : construction + événements",
  "situation": "Tu es architecte : construis une maison complète et programme son éclairage.",
  "route": [
   "Construis les murs, la porte, les fenêtres et le toit.",
   "Fais le travail sur cette page (parties a à e), dont ton plan de tests.",
   "Complète « allume », crée « eteins » et « veilleuse », puis fais tes tests.",
   "Aménage l'intérieur."
  ],
  "tp": "/tp @s 108 10 -2 facing 108 10 8",
  "reperes": [
   [
    "Bloc de départ",
    "x = 102, y = 9, z = 2",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 112, y = 9, z = 10",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 107, y = 9, z = 2",
    "La porte se place juste au-dessus de ce bloc."
   ],
   [
    "Bloc interrupteur",
    "x = 105, y = 9, z = 6",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Bloc interrupteur",
    "x = 109, y = 9, z = 6",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Lampe (déjà posée)",
    "x = 105, y = 10, z = 6",
    "Ne la déplace pas."
   ],
   [
    "Lampe (déjà posée)",
    "x = 109, y = 10, z = 6",
    "Ne la déplace pas."
   ]
  ],
  "construction": [
   "Construis les murs de la maison (4 blocs de haut) du bloc de départ au bloc de fin. Les 2 lampes sont déjà posées à l'intérieur.",
   "Place une porte au-dessus du bloc porte, au moins 3 fenêtres et un toit.",
   "Aménage l'intérieur (lit, table, coffre…)."
  ],
  "prog_but": "« allume » allume les 2 lampes, « eteins » les éteint, et « veilleuse » n'allume que la lampe 1 (la lampe 2 doit être éteinte). Comme au défi N1D5, on allume une lampe en remplaçant son bloc interrupteur par un bloc de redstone, et on l'éteint en remettant de la pierre.",
  "part": "Le programme de départ contient environ la moitié des blocs. Tu ajoutes les blocs manquants.",
  "mots": [
   [
    "test",
    "un essai prévu à l'avance : on écrit ce qu'on attend, puis on compare avec ce qu'on observe."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_06_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Le programme de départ ne contient qu'une commande. Réponds :"
   },
   {
    "t": "p",
    "texte": "Combien de lampes « allume » commande-t-elle pour l'instant ? ___  Quelles commandes devras-tu créer en entier ? ______________"
   },
   {
    "t": "p",
    "texte": "D'après le tableau des repères, à quelle position est le bloc interrupteur de la lampe 2 ? (____, ____, ____)"
   }
  ],
  "completer": {
   "consigne": "Complète la commande « allume » pour la 2e lampe.",
   "img": "img/act_06_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je prépare mes tests",
   "consigne": "Avant de programmer, remplis les colonnes « Commande » et « Ce que j'attends ». Tu rempliras « Ce que j'observe » pendant les tests.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Test",
      "Commande",
      "Ce que j'attends",
      "Ce que j'observe"
     ],
     "lignes": [
      [
       "1",
       "allume",
       "",
       ""
      ],
      [
       "2",
       "",
       "les 2 lampes s'éteignent",
       ""
      ],
      [
       "3",
       "veilleuse",
       "",
       ""
      ],
      [
       "4",
       "allume puis veilleuse",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Dans « veilleuse », pourquoi faut-il aussi un bloc pour la lampe 2 ? Pense au test 4."
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le propriétaire ajoute une 3e lampe en (107, 10, 8). Écris le bloc à ajouter dans « allume » :"
   },
   {
    "t": "p",
    "texte": "placer ______________ en (______, ______, ______)"
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « allume » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "placer bloc de redstone en (105, 9, 6)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 0,
     "texte": null,
     "amorce": [
      "Quand on tape « ",
      " » dans le chat :"
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 0,
     "texte": null,
     "amorce": [
      "Quand on tape « ",
      " » dans le chat :"
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N1D6 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N1D6 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_allume():\n    blocks.place(REDSTONE_BLOCK, world(105, 9, 6))\n    # À COMPLÉTER : allume aussi la 2e lampe\nplayer.on_chat(\"allume\", on_chat_allume)\n\n# À COMPLÉTER : crée la commande « eteins » (les 2 lampes s'éteignent)\n\n# À COMPLÉTER : crée la commande « veilleuse » (seule la lampe 1 reste allumée)\n",
  "deja_la": [
   "la commande « allume », avec le bloc « placer » de la lampe 1"
  ],
  "a_ajouter": [
   "1 bloc « placer » dans « allume » (partie b)",
   "la commande « eteins » en entier : 1 bloc « lors de la commande de chat » et 2 blocs « placer »",
   "la commande « veilleuse » en entier : 1 bloc « lors de la commande de chat » et 2 blocs « placer »"
  ],
  "idees": null,
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « allume », puis « eteins », puis « veilleuse » (sans le signe /) et appuie sur Entrée après chaque commande.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Pour tester un programme, j'écris d'abord ce que ____________, puis je compare avec ce que ____________. Un test qui échoue m'aide à ____________ le programme.",
  "bonus": "Crée « bonnenuit » : il fait nuit (bloc « régler l'heure ») et les lampes s'allument.",
  "criteres": [
   "La maison respecte les dimensions (du départ à la fin, 4 de haut).",
   "Porte, 3 fenêtres, toit.",
   "« allume » et « eteins » commandent les 2 lampes.",
   "« veilleuse » laisse seulement la lampe 1 allumée, même juste après « allume ».",
   "La colonne « Ce que j'observe » de mon plan de tests est remplie.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 7,
  "code": "N2D1",
  "niveau": "N2",
  "titre": "Le portail commandé",
  "duree": "55 min",
  "notion": "Reprise du niveau 1 : commande → actionneur, avec message",
  "situation": "Le château a une porte en fer : impossible de l'ouvrir à la main. Seul ton programme peut l'actionner.",
  "route": [
   "Construis le mur et place la porte en fer.",
   "Fais le travail sur cette page (parties a à e) avant d'ouvrir Code Builder.",
   "Complète la commande « ouvre » et teste-la.",
   "Crée la commande « ferme »."
  ],
  "tp": "/tp @s 8 10 24 facing 8 10 34",
  "reperes": [
   [
    "Bloc de départ",
    "x = 4, y = 9, z = 29",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 10, y = 9, z = 29",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 7, y = 9, z = 29",
    "La porte se place juste au-dessus de ce bloc."
   ]
  ],
  "construction": [
   "Construis un mur de château (4 blocs de haut) du bloc de départ au bloc de fin.",
   "Laisse une ouverture au-dessus du bloc porte et place une porte en fer.",
   "Décore avec des créneaux et des torches."
  ],
  "prog_but": "« ouvre » remplace le bloc porte par un bloc de redstone (la porte s'ouvre) et affiche un message. « ferme » remet le bloc porte (béton rouge) et affiche un message. C'est le principe de la lampe magique du niveau 1, appliqué à une porte : seule la commande « ouvre » est commencée, tu écris le reste.",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident.",
  "mots": [
   [
    "actionneur",
    "ce qui agit dans le monde : ici la porte en fer."
   ],
   [
    "dire",
    "affiche un message dans le chat."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_07_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Entoure en bleu le bloc qui déclenche le programme, en gris ce que tu dois ajouter."
   },
   {
    "t": "p",
    "texte": "Quel défi du niveau 1 utilisait déjà ce principe (remplacer un bloc par de la redstone) ? ______________"
   },
   {
    "t": "p",
    "texte": "Qu'est-ce qui est nouveau ici ? ______________________________________________"
   }
  ],
  "completer": {
   "consigne": "Complète la commande « ferme » : la matière à remettre et le message.",
   "img": "img/act_07_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je complète le tableau des états",
   "consigne": "Pour chaque commande, écris ce qu'il y a sous la porte et l'état de la porte.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Commande tapée",
      "Bloc posé sous la porte",
      "Porte",
      "Message affiché"
     ],
     "lignes": [
      [
       "(au départ)",
       "bloc porte",
       "fermée",
       "aucun"
      ],
      [
       "ouvre",
       "",
       "",
       ""
      ],
      [
       "ferme",
       "",
       "",
       ""
      ],
      [
       "ouvre puis ouvre",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Avec un bloc d'air à la place du bloc porte, la porte se fermerait aussi. Pourquoi est-il quand même mieux de remettre le bloc porte ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Complète la chaîne d'information de ce portail."
   },
   {
    "t": "tableau",
    "entetes": [
     "Capteur (ce qui détecte)",
     "Information",
     "Traitement (le programme)",
     "Actionneur (ce qui agit)"
    ],
    "lignes": [
     [
      "",
      "",
      "",
      ""
     ]
    ]
   },
   {
    "t": "p",
    "texte": "Où passe l'énergie qui ouvre la porte ? ______________"
   }
  ],
  "algo": {
   "type": "ordre",
   "aide": "Commence par la commande « ouvre ». Dans chaque commande, l'action (placer) vient avant le message (dire).",
   "items": [
    [
     "A",
     "placer béton rouge en (7, 9, 29)"
    ],
    [
     "B",
     "Quand on tape « ouvre » dans le chat :"
    ],
    [
     "C",
     "dire « Portail fermé »"
    ],
    [
     "D",
     "Quand on tape « ferme » dans le chat :"
    ],
    [
     "E",
     "placer bloc de redstone en (7, 9, 29)"
    ],
    [
     "F",
     "dire « Portail ouvert »"
    ]
   ],
   "n": 6
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N2D1 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N2D1 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_ouvre():\n    # À COMPLÉTER : ouvre la porte, puis affiche un message\n    pass\nplayer.on_chat(\"ouvre\", on_chat_ouvre)\n\n# À COMPLÉTER : crée la commande « ferme » (referme la porte, puis affiche un message)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "lors de la commande de chat",
   "placer [bloc] à [position]",
   "dire [texte]",
   "coordonnées du monde (x, y, z)",
   "remplir avec … de … à …",
   "téléporter vers",
   "pause (ms)"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « ouvre », puis « ferme » (sans le signe /) et appuie sur Entrée après chaque commande.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Un actionneur (porte, lampe) est commandé par le programme : il lui envoie ou lui coupe ____________. Un message permet d'____________ l'utilisateur.",
  "bonus": "Après « ouvre », la porte se referme seule au bout de 3 secondes.",
  "criteres": [
   "La porte en fer est au-dessus du bloc porte.",
   "« ouvre » l'ouvre, « ferme » la ferme.",
   "Un message s'affiche à chaque fois.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 8,
  "code": "N2D2",
  "niveau": "N2",
  "titre": "Le chemin lumineux",
  "duree": "55 min",
  "notion": "Événement du joueur + condition",
  "situation": "Le soir, les visiteurs se perdent. Quand on marche sur l'allée centrale, les dalles s'illuminent sous nos pas.",
  "route": [
   "Construis l'allée et l'arche.",
   "Fais le travail sur cette page (parties a à e) avant d'ouvrir Code Builder.",
   "Complète l'événement « lors du déplacement (marcher) ».",
   "Marche (sans courir ni voler) sur la ligne centrale, puis à côté : seul le centre s'allume."
  ],
  "tp": "/tp @s 28 10 24 facing 28 10 34",
  "reperes": [
   [
    "Bloc de départ",
    "x = 27, y = 9, z = 27",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 27, y = 9, z = 40",
    "Ta construction s'arrête ici."
   ]
  ],
  "construction": [
   "Construis une allée en gravier de 3 blocs de large, du bloc de départ au bloc de fin (le bloc de départ et le bloc de fin sont au milieu de l'allée).",
   "Construis une arche au-dessus de l'allée, près du bloc de fin."
  ],
  "prog_but": "Quand le joueur marche, SI il est sur la ligne du milieu de l'allée, le bloc sous ses pieds devient de la pierre lumineuse. La ligne du milieu passe par le bloc de départ et le bloc de fin : cherche sa valeur de x dans le tableau des repères.",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident.",
  "mots": [
   [
    "condition",
    "une question à laquelle on répond vrai ou faux (« x = 27 ? »)."
   ],
   [
    "~0 ~-1 ~0",
    "une position relative : juste sous les pieds du joueur."
   ]
  ],
  "encadre": {
   "titre": "Comprendre « ~0 ~-1 ~0 » : une position par rapport au joueur",
   "lignes": [
    "Le signe ~ (tilde) veut dire « à partir de l'endroit où se trouve le joueur ». Ce n'est pas une adresse fixe dans le monde, c'est un déplacement à partir du joueur.",
    "Les 3 nombres se lisent toujours dans l'ordre x, y, z : ~0 en x = pas de décalage vers l'est ou l'ouest ; ~-1 en y = un bloc plus bas ; ~0 en z = pas de décalage vers le nord ou le sud.",
    "Donc ~0 ~-1 ~0 = le bloc juste sous les pieds du joueur, où qu'il soit. Quand il avance, cette position avance avec lui : c'est pour ça que la lumière suit ses pas.",
    "Attention : ~0 ~0 ~0 est la case de ses jambes (le bloc apparaîtrait dans le joueur) et ~0 ~1 ~0 celle de sa tête.",
    "À comparer avec monde (27, 9, 31) : une position absolue, toujours la même case, même si le joueur bouge."
   ],
   "img": "img/schema_relatif.png"
  },
  "python": null,
  "depart_img": "img/defi_08_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Ce programme ne démarre pas par une commande de chat. Qu'est-ce qui le déclenche ? ______________"
   },
   {
    "t": "p",
    "texte": "Pourquoi faut-il une condition ? Que se passerait-il sans ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "completer": {
   "consigne": "Complète la condition : quelle valeur de x allume le chemin ?",
   "img": "img/act_08_completer.png",
   "trous": [
    "case"
   ]
  },
  "activite": {
   "titre": "Je prédis où la lumière apparaît",
   "consigne": "Le joueur marche à différentes positions. Pour chacune, la pierre lumineuse apparaît-elle sous ses pieds ?",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Position x du joueur",
      "La condition est-elle vraie ?",
      "Pierre lumineuse ?"
     ],
     "lignes": [
      [
       "26",
       "",
       ""
      ],
      [
       "27",
       "",
       ""
      ],
      [
       "28",
       "",
       ""
      ],
      [
       "27, mais le joueur reste immobile",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "On veut éclairer plutôt le bord de l'allée qui a le plus petit x. Quel nombre changes-tu ?  ______ devient ______"
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le jardinier veut que les 3 lignes de l'allée s'allument. Écris la nouvelle condition (indice : il faut deux comparaisons reliées par « et ») :"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand le joueur marche :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N2D2 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N2D2 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_travelled_walk():\n    # À COMPLÉTER : seulement sur la ligne du milieu de l'allée,\n    #               transformer le bloc sous les pieds du joueur en pierre lumineuse\n    pass\nplayer.on_travelled(WALK, on_travelled_walk)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "si … alors",
   "position du joueur",
   "valeur [x] de la position",
   "comparaison =",
   "placer [bloc] à ~0 ~-1 ~0 (position relative)",
   "dire [texte]",
   "répéter 4 fois"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Ce programme n'a pas de commande à taper : il réagit tout seul. Marche normalement sur l'allée (sans courir ni voler : le programme ne réagit qu'à la marche), d'abord sur la ligne du milieu, puis à côté.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Une condition (« si … alors ») est soit ____________, soit ____________. Les blocs qu'elle contient ne s'exécutent que si elle est ____________.",
  "bonus": "Ajoute une 2e condition : la lumière ne s'allume que si z est entre 27 et 40.",
  "criteres": [
   "L'allée va du bloc de départ au bloc de fin, 3 de large.",
   "Marcher au centre allume les dalles.",
   "Marcher ailleurs ne change rien.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 9,
  "code": "N2D3",
  "niveau": "N2",
  "titre": "Le mur sur mesure",
  "duree": "55 min",
  "notion": "Boucle « répéter », paramètre",
  "situation": "Le seigneur veut un rempart dont il choisit la longueur. Ton programme construit le mur colonne par colonne.",
  "route": [
   "Construis les 2 tours.",
   "Fais le travail sur cette page (parties a à e).",
   "Complète la boucle et teste « mur 5 ».",
   "Tape la commande que tu as trouvée en c) : le mur doit rejoindre exactement la tour de fin."
  ],
  "tp": "/tp @s 48 10 24 facing 48 10 34",
  "reperes": [
   [
    "Bloc de départ",
    "x = 41, y = 9, z = 34",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 54, y = 9, z = 34",
    "Ta construction s'arrête ici."
   ]
  ],
  "construction": [
   "Construis une tour (pilier de 5 blocs) au-dessus du bloc de départ et une autre au-dessus du bloc de fin.",
   "Après le programme, ajoute un chemin de ronde ou des torches."
  ],
  "prog_but": "« mur 5 » construit 5 colonnes de 3 blocs de haut, côte à côte, à partir de x = 42 (juste à côté de la tour de départ). Le nombre tapé après « mur » donne la longueur. À toi de trouver le nombre qui relie exactement les 2 tours.",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident.",
  "mots": [
   [
    "num1",
    "le nombre tapé après la commande (« mur 5 » : num1 = 5)."
   ],
   [
    "i",
    "le compteur de la boucle : il vaut 0 au 1er tour, puis 1, 2, 3…"
   ]
  ],
  "encadre": {
   "titre": "Comprendre « mur 5 » et la boucle « pour i de 0 à num1 »",
   "lignes": [
    "Quand tu tapes « mur 5 », le nombre 5 est rangé dans num1. Avec « mur 8 », num1 vaut 8 : le même programme sert pour toutes les longueurs.",
    "La boucle répète ses blocs num1 fois. À chaque tour, i prend la valeur suivante : 0, puis 1, puis 2… jusqu'à num1 - 1 (i commence à 0, pas à 1).",
    "Dans le bloc « remplir », x = 42 + i : au tour i = 0, la colonne est en x = 42 ; au tour i = 1, en x = 43 ; au tour i = 4, en x = 46. Chaque tour pose une colonne un bloc plus loin.",
    "Astuce : fais un tableau « tour, i, x » pour vérifier où tombe la dernière colonne."
   ],
   "img": null
  },
  "python": null,
  "depart_img": "img/defi_09_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Entoure dans l'image le morceau qui récupère le nombre tapé après « mur »."
   },
   {
    "t": "p",
    "texte": "Que doit faire le programme avec ce nombre ? ______________________________________________"
   }
  ],
  "completer": {
   "consigne": "Complète la fin de la boucle (attention au « - 1 »), puis la hauteur du bas de la colonne.",
   "img": "img/act_09_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je calcule avant de programmer",
   "consigne": "Le programme répète num1 fois. Au 1er tour, i vaut 0, puis i augmente de 1 à chaque tour. À chaque tour, il remplit la colonne x = 42 + i. Complète le tableau.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Commande",
      "Nombre de colonnes",
      "1re colonne (x)",
      "Dernière colonne (x)"
     ],
     "lignes": [
      [
       "mur 1",
       "",
       "42",
       ""
      ],
      [
       "mur 5",
       "",
       "",
       ""
      ],
      [
       "mur 12",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "La tour de fin est en x = 54. Quelle commande faut-il taper pour que le mur la touche, sans l'abîmer ? Explique avec le tableau."
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Sami a écrit « pour i de 0 à num1 » (sans le « - 1 »). Il tape « mur 12 »."
   },
   {
    "t": "p",
    "texte": "Combien de colonnes ? ___  Jusqu'à quel x ? ___  Que devient la tour de fin ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « mur » dans le chat suivi d'un nombre (num1) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Répéter ",
      " fois :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N2D3 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N2D3 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_mur(num1):\n    # À COMPLÉTER : construire num1 colonnes de pierre (3 blocs de haut),\n    #               côte à côte, à partir de la tour de départ\n    pass\nplayer.on_chat(\"mur\", on_chat_mur)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "pour index de 0 à …",
   "remplir avec … de … à …",
   "coordonnées du monde (x, y, z)",
   "addition +",
   "num1 (le nombre tapé)",
   "si … alors",
   "placer [bloc] à …"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « mur 5 » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Une boucle ____________ des blocs. Le compteur i change à chaque tour : il sert à ____________ la construction. « pour i de 0 à n - 1 » fait ___ tours.",
  "bonus": "Ajoute des créneaux : si i est pair (reste de i ÷ 2 = 0), ajoute un bloc à y = 13.",
  "criteres": [
   "Les 2 tours sont sur les blocs repères.",
   "« mur 5 » construit 5 colonnes.",
   "Ma commande relie exactement les 2 tours, sans abîmer la tour de fin.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 10,
  "code": "N2D4",
  "niveau": "N2",
  "titre": "La tour",
  "duree": "55 min",
  "notion": "Boucle avec compteur",
  "situation": "Le village veut une tour de guet. Tu choisis le nombre d'étages et ton programme les empile.",
  "route": [
   "Teste « tour 1 », puis « tour 3 ».",
   "Fais le travail sur cette page (parties a à e) avant d'ouvrir Code Builder.",
   "Place la porte, l'échelle et les fenêtres.",
   "Ajoute les créneaux."
  ],
  "tp": "/tp @s 68 10 24 facing 68 10 34",
  "reperes": [
   [
    "Bloc de départ",
    "x = 65, y = 9, z = 31",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 69, y = 9, z = 35",
    "Ta construction s'arrête ici."
   ]
  ],
  "construction": [
   "Après le programme, place une porte dans l'ouverture du rez-de-chaussée.",
   "Ajoute une échelle à l'intérieur, des fenêtres à chaque étage et des créneaux au sommet."
  ],
  "prog_but": "« tour 3 » empile 3 étages creux de 5 × 5 (du départ à la fin), chacun 4 blocs plus haut que le précédent. Après la boucle, le programme perce la porte une seule fois, au rez-de-chaussée.",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident.",
  "mots": [
   [
    "mode creux",
    "le bloc « remplir » ne pose que les murs, le sol et le plafond."
   ],
   [
    "variable y",
    "une case mémoire qui garde la hauteur calculée à chaque tour."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_10_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Le bloc gris contient deux actions. Laquelle doit être répétée à chaque étage ? Laquelle ne doit être faite qu'une fois ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "completer": {
   "consigne": "Complète le calcul de y : de combien de blocs monte chaque étage ?",
   "img": "img/act_10_completer.png",
   "trous": [
    "case"
   ]
  },
  "activite": {
   "titre": "Je suis la boucle étape par étape",
   "consigne": "Avec « tour 3 », la boucle tourne 3 fois. Complète le tableau avec y = 9 + étage × 4.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Tour de boucle",
      "étage",
      "y du bas",
      "y du haut (y + 4)"
     ],
     "lignes": [
      [
       "1er",
       "0",
       "",
       ""
      ],
      [
       "2e",
       "",
       "",
       ""
      ],
      [
       "3e",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Les étages se touchent-ils ? Explique avec les valeurs de y."
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le village veut des étages plus hauts, de 6 blocs. Quels nombres changes-tu dans le calcul de y et dans le bloc « remplir » ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « tour » dans le chat suivi d'un nombre (num1) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Répéter ",
      " fois :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Après la boucle, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N2D4 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N2D4 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_tour(num1):\n    # À COMPLÉTER : empiler num1 étages creux de 5 × 5,\n    #               chacun 4 blocs plus haut que le précédent\n    # À COMPLÉTER : après la boucle, percer la porte du rez-de-chaussée\n    pass\nplayer.on_chat(\"tour\", on_chat_tour)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "pour index de 0 à …",
   "régler la variable y",
   "multiplication ×",
   "addition +",
   "remplir … (mode creux / hollow)",
   "remplir … (mode remplacer)",
   "dire [texte]",
   "toujours"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « tour 3 » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Dans une boucle, on peut ____________ une position à partir du compteur : y = 9 + étage × 4. Ce qui est placé après la boucle ne s'exécute ____________.",
  "bonus": "Ajoute à chaque étage une fenêtre en verre, sur la même face que la porte.",
  "criteres": [
   "« tour 3 » fait 3 étages creux bien alignés.",
   "La porte est percée.",
   "On peut monter en haut par l'échelle.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 11,
  "code": "N2D5",
  "niveau": "N2",
  "titre": "Le jardin à porte automatique",
  "duree": "55 min",
  "notion": "Capteur → condition → actionneur",
  "situation": "Le jardin botanique veut une entrée sans contact : la porte s'ouvre seule quand un visiteur approche.",
  "route": [
   "Construis le jardin et place la porte en fer.",
   "Fais le travail sur cette page (parties a à e) avant d'ouvrir Code Builder.",
   "Complète le « si … sinon » dans la boucle « toujours ».",
   "Approche-toi de la porte, traverse, éloigne-toi."
  ],
  "tp": "/tp @s 88 10 24 facing 88 10 34",
  "reperes": [
   [
    "Bloc de départ",
    "x = 83, y = 9, z = 29",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 91, y = 9, z = 37",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 87, y = 9, z = 29",
    "La porte se place juste au-dessus de ce bloc."
   ],
   [
    "Bloc capteur",
    "x = 87, y = 9, z = 28",
    "Quand le joueur marche dessus, le programme réagit."
   ]
  ],
  "construction": [
   "Construis une clôture ou un muret autour du jardin, d'un angle (bloc de départ) à l'autre (bloc de fin).",
   "Place une porte en fer au-dessus du bloc porte. Le bloc capteur est devant la porte.",
   "Aménage le jardin (allées, fleurs, bassin)."
  ],
  "prog_but": "En boucle (toujours) : SI le joueur est sur le bloc capteur ou dans le passage de la porte, ALORS la porte s'ouvre, SINON elle se ferme. Tu trouveras les valeurs de x et de z grâce au tableau des repères : le bloc capteur est juste devant le bloc porte.",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident.",
  "mots": [
   [
    "toujours",
    "une boucle sans fin : le programme vérifie la condition sans arrêt."
   ],
   [
    "et",
    "les 2 comparaisons doivent être vraies en même temps."
   ],
   [
    "≥  ≤",
    "plus grand ou égal ; plus petit ou égal."
   ]
  ],
  "encadre": {
   "titre": "Comprendre « toujours », la pause et le « et »",
   "lignes": [
    "Le bloc « toujours » répète ses blocs sans jamais s'arrêter, dès que le programme est lancé : il n'y a pas de commande à taper.",
    "À chaque tour, il relit la position du joueur (x et z), puis il teste la condition. C'est comme un capteur qui regarde sans cesse.",
    "La pause (200 ms = 0,2 seconde) laisse respirer le jeu entre deux tours ; sans elle, le programme peut ralentir Minecraft.",
    "« et » : la condition entière est vraie seulement si TOUTES les parties sont vraies. x = 87 et z ≥ 28 et z ≤ 30 veut dire : sur la bonne ligne ET dans la zone devant la porte.",
    "≥ se lit « plus grand ou égal », ≤ se lit « plus petit ou égal » : z entre 28 et 30, bornes comprises."
   ],
   "img": null
  },
  "python": null,
  "depart_img": "img/defi_11_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Entoure en bleu le bloc qui fait tourner le programme sans arrêt, en vert les blocs qui lisent la position du joueur."
   },
   {
    "t": "p",
    "texte": "Avec le tableau des repères : le bloc capteur est en z = ____, le bloc porte en z = ____. Le passage de la porte va donc de z = ____ à z = ____."
   }
  ],
  "completer": {
   "consigne": "Complète la zone devant la porte : entre quelles valeurs de z le joueur doit-il être ?",
   "img": "img/act_11_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je trouve le bug dans l'algorithme",
   "consigne": "Voici l'algorithme d'un élève. Quand il s'éloigne, la porte reste ouverte. Entoure la ligne qui manque ou qui est fausse et corrige-la.",
   "elements": [
    {
     "t": "blocs",
     "img": "img/act_11_blocs_0.png"
    },
    {
     "t": "p",
     "texte": "Correction :"
    },
    {
     "t": "lignes",
     "n": 2
    },
    {
     "t": "p",
     "texte": "Pourquoi la condition vérifie-t-elle z deux fois (z ≥ … et z ≤ …) ?"
    },
    {
     "t": "lignes",
     "n": 1
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Complète la chaîne d'information de la porte automatique."
   },
   {
    "t": "tableau",
    "entetes": [
     "Capteur (ce qui détecte)",
     "Information",
     "Traitement (le programme)",
     "Actionneur (ce qui agit)"
    ],
    "lignes": [
     [
      "",
      "",
      "",
      ""
     ]
    ]
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Toujours (en boucle, sans arrêt) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre x à position x du joueur",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre z à position z du joueur",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "Sinon :",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "pause de 200 ms",
     "amorce": null
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N2D5 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N2D5 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_forever():\n    x = player.position().get_value(Axis.X)\n    z = player.position().get_value(Axis.Z)\n    # À COMPLÉTER : si le joueur est sur le bloc capteur ou dans le passage de la porte,\n    #               ouvrir la porte ; sinon la fermer\n    loops.pause(200)\nloops.forever(on_forever)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "si … alors … sinon",
   "et",
   "comparaisons = , ≥ , ≤",
   "placer [bloc] à …",
   "variables x et z",
   "dire [texte]",
   "répéter 4 fois"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Ce programme n'a pas de commande à taper : il réagit tout seul. Approche-toi de la porte, traverse le passage, puis éloigne-toi.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "« si … alors … sinon » choisit entre ____________ actions. Placée dans « toujours », la condition est testée ____________.",
  "bonus": "Affiche « Bienvenue au jardin ! » une seule fois quand le visiteur entre.",
  "criteres": [
   "La porte s'ouvre quand on est sur le bloc capteur.",
   "Elle reste ouverte pendant le passage.",
   "Elle se referme quand on s'éloigne.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 12,
  "code": "N2D6",
  "niveau": "N2",
  "titre": "Projet : l'éclairage automatique",
  "duree": "1 h 30",
  "notion": "Si / sinon avec un capteur (l'heure)",
  "situation": "Une maison économe : les lampes s'allument seules à la nuit et s'éteignent au lever du jour.",
  "route": [
   "Construis la maison complète.",
   "Fais le travail sur cette page (parties a à e) avant d'ouvrir Code Builder.",
   "Complète le « si … sinon ».",
   "Tape « nuit » : les lampes s'allument. Tape « jour » : elles s'éteignent."
  ],
  "tp": "/tp @s 108 10 24 facing 108 10 34",
  "reperes": [
   [
    "Bloc de départ",
    "x = 102, y = 9, z = 28",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 112, y = 9, z = 36",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 107, y = 9, z = 28",
    "La porte se place juste au-dessus de ce bloc."
   ],
   [
    "Bloc interrupteur",
    "x = 105, y = 9, z = 32",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Bloc interrupteur",
    "x = 109, y = 9, z = 32",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Lampe (déjà posée)",
    "x = 105, y = 10, z = 32",
    "Ne la déplace pas."
   ],
   [
    "Lampe (déjà posée)",
    "x = 109, y = 10, z = 32",
    "Ne la déplace pas."
   ]
  ],
  "construction": [
   "Construis la maison (4 blocs de haut) du bloc de départ au bloc de fin, autour des 2 lampes.",
   "Porte au-dessus du bloc porte, fenêtres, toit, aménagement."
  ],
  "prog_but": "En boucle : on lit l'heure du jeu. SI il fait nuit, ALORS les 2 lampes s'allument, SINON elles s'éteignent. Les heures de la nuit sont données dans la partie « Je lis l'horloge du jeu ». Les commandes « nuit » et « jour » servent à tester.",
  "part": "Le programme de départ ne contient que le début. Tu ajoutes la plus grande partie des blocs (60 à 70 %). Des idées de blocs t'aident.",
  "mots": [
   [
    "heure du jeu",
    "un nombre de 0 à 24 000. La nuit va de 13 000 à 23 000."
   ],
   [
    "capteur",
    "ce qui donne une information au programme : ici l'heure."
   ]
  ],
  "encadre": null,
  "python": null,
  "depart_img": "img/defi_12_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Entoure les deux commandes qui servent seulement à tester. Puis réponds : que mémorise la variable « heure » à chaque tour ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "completer": {
   "consigne": "Complète les deux nombres de la condition (aide-toi de l'horloge de la partie suivante), puis écris le bloc qui manque dans le « sinon ».",
   "img": "img/act_12_completer.png",
   "trous": [
    "case",
    "case",
    "bloc"
   ]
  },
  "activite": {
   "titre": "Je lis l'horloge du jeu",
   "consigne": "L'heure du jeu va de 0 à 24 000. Les lampes s'allument si heure ≥ 13 000 et heure ≤ 23 000.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Heure du jeu",
      "Jour ou nuit ?",
      "heure ≥ 13 000 ?",
      "heure ≤ 23 000 ?",
      "Lampes"
     ],
     "lignes": [
      [
       "6 000",
       "",
       "",
       "",
       ""
      ],
      [
       "13 500",
       "",
       "",
       "",
       ""
      ],
      [
       "18 000",
       "",
       "",
       "",
       ""
      ],
      [
       "23 500",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Si on remplaçait « et » par « ou », que se passerait-il ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Complète la chaîne d'information de la maison."
   },
   {
    "t": "tableau",
    "entetes": [
     "Capteur (ce qui détecte)",
     "Information",
     "Traitement (le programme)",
     "Actionneur (ce qui agit)"
    ],
    "lignes": [
     [
      "",
      "",
      "",
      ""
     ]
    ]
   },
   {
    "t": "p",
    "texte": "Le propriétaire veut que les lampes s'allument dès le coucher du soleil (12 000). Quel nombre changes-tu ? ______ devient ______"
   },
   {
    "t": "p",
    "texte": "Il ajoute une veilleuse qui ne s'allume qu'en milieu de nuit, entre 17 000 et 19 000. Écris sa condition :"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « nuit » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "régler l'heure sur la nuit",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Quand on tape « jour » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "régler l'heure sur le jour",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Toujours (en boucle, sans arrêt) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre heure à l'heure du jeu",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "Sinon :",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "pause de 1000 ms",
     "amorce": null
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N2D6 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N2D6 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_nuit():\n    gameplay.time_set(gameplay.time(NIGHT))\nplayer.on_chat(\"nuit\", on_chat_nuit)\n\ndef on_chat_jour():\n    gameplay.time_set(gameplay.time(DAY))\nplayer.on_chat(\"jour\", on_chat_jour)\n\ndef on_forever():\n    heure = gameplay.time_query(DAY_TIME)\n    # À COMPLÉTER : s'il fait nuit, allumer les 2 lampes ; sinon les éteindre\n    loops.pause(1000)\nloops.forever(on_forever)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "si … alors … sinon",
   "et",
   "comparaisons ≥ , ≤",
   "placer [bloc] à …",
   "heure du jour (Gameplay)",
   "dire [texte]",
   "pour index de 0 à …"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « nuit », puis « jour » (sans le signe /) et appuie sur Entrée après chaque commande.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "« A et B » est vrai seulement si ____________. Le programme compare l'information du ____________ (l'heure) pour décider s'il commande l'actionneur.",
  "bonus": "Ajoute un message « Bonne nuit ! » uniquement au moment où les lampes s'allument.",
  "criteres": [
   "La maison respecte le cahier des charges.",
   "La nuit, les 2 lampes sont allumées.",
   "Le jour, elles sont éteintes, sans intervention.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 13,
  "code": "N3D1",
  "niveau": "N3",
  "titre": "Le pont mobile",
  "duree": "55 min",
  "notion": "Boucle + séquence temporisée",
  "situation": "Le fort est entouré d'un fossé rempli d'eau. Un pont-levis se déploie planche par planche quand on le commande.",
  "route": [
   "Fais le travail sur cette page (parties a à f) : lis le programme Python, réponds aux questions et écris l'algorithme en français.",
   "Construis les 2 tours de garde.",
   "Complète les blocs de « pont » puis de « leve ».",
   "Teste : le pont doit se construire puis se retirer progressivement."
  ],
  "tp": "/tp @s 8 10 50 facing 8 10 60",
  "reperes": [
   [
    "Bloc de départ",
    "x = 5, y = 9, z = 59",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 10, y = 9, z = 59",
    "Ta construction s'arrête ici."
   ]
  ],
  "construction": [
   "Le fossé est déjà creusé. Construis une tour de garde de chaque côté du passage : l'une derrière le bloc de départ, l'autre derrière le bloc de fin.",
   "Ajoute des torches et un muret le long du fossé."
  ],
  "prog_but": "« pont » remplit le fossé de planches, une colonne de 3 blocs à la fois, toutes les 0,5 s, de x = 6 à 9. « leve » les retire dans l'ordre inverse.",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter).",
  "mots": [
   [
    "for i in range(4)",
    "répéter 4 fois ; i vaut 0, puis 1, 2, 3."
   ],
   [
    "loops.pause(500)",
    "attendre 500 ms, une demi-seconde."
   ],
   [
    "def … / on_chat",
    "on définit ce que fait une commande, puis on la relie au mot tapé."
   ]
  ],
  "encadre": null,
  "python": "def on_chat_pont():\n    for i in range(4):\n        blocks.fill(PLANKS_OAK, world(6 + i, 9, 58), world(6 + i, 9, 60), FillOperation.REPLACE)\n        loops.pause(500)\n    player.say(\"Pont baissé\")\nplayer.on_chat(\"pont\", on_chat_pont)\n\ndef on_chat_leve():\n    for i in range(4):\n        blocks.fill(AIR, world(9 - i, 9, 58), world(9 - i, 9, 60), FillOperation.REPLACE)\n        loops.pause(500)\n    player.say(\"Pont levé\")\nplayer.on_chat(\"leve\", on_chat_leve)\n",
  "depart_img": "img/defi_13_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Dans le programme Python, souligne la ligne qui pose les planches et entoure la ligne qui fait attendre."
   },
   {
    "t": "p",
    "texte": "Quelle ligne de « pont » n'est exécutée qu'une seule fois ? Comment le vois-tu ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "completer": {
   "consigne": "Complète la boucle du pont : nombre de rangées et durée de la pause. Puis écris le bloc qui manque.",
   "img": "img/act_13_completer.png",
   "trous": [
    "case",
    "case",
    "bloc"
   ]
  },
  "activite": {
   "titre": "Je trace l'exécution de la boucle",
   "consigne": "Complète le tableau pour la commande « pont », puis pour « leve ».",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Commande",
      "i",
      "x de la rangée",
      "Matière",
      "Attente"
     ],
     "lignes": [
      [
       "pont",
       "0",
       "6",
       "planches",
       "500 ms"
      ],
      [
       "pont",
       "1",
       "",
       "",
       ""
      ],
      [
       "pont",
       "2",
       "",
       "",
       ""
      ],
      [
       "pont",
       "3",
       "",
       "",
       ""
      ],
      [
       "leve",
       "0",
       "",
       "",
       ""
      ],
      [
       "leve",
       "3",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Pourquoi « leve » utilise-t-il 9 - i et pas 6 + i ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le fossé est élargi à 6 rangées, de x = 6 à x = 11. Quels nombres changes-tu dans « pont » ? Et dans « leve » ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Quand on tape « pont » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Répéter ",
      " fois :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Après la boucle, ",
      ""
     ]
    },
    {
     "niv": 0,
     "texte": "Quand on tape « leve » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Répéter ",
      " fois :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Après la boucle, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N3D1 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N3D1 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_chat_pont():\n    # À COMPLÉTER : poser les 4 rangées de planches une par une,\n    #               avec une pause entre chaque rangée\n    # À COMPLÉTER : prévenir que le pont est baissé\n    pass\nplayer.on_chat(\"pont\", on_chat_pont)\n\ndef on_chat_leve():\n    # À COMPLÉTER : retirer les rangées une par une,\n    #               en commençant par la dernière posée\n    pass\nplayer.on_chat(\"leve\", on_chat_leve)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "pour index de 0 à …",
   "remplir avec … de … à …",
   "pause (ms)",
   "addition + / soustraction −",
   "dire [texte]",
   "toujours",
   "si … alors"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « pont », puis « leve » (sans le signe /) et appuie sur Entrée après chaque commande.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "« range(4) » fait tourner la boucle ___ fois, avec i = 0, 1, 2, 3. La pause sert à ____________ chaque étape. Les lignes ____________ sous le « for » sont répétées.",
  "bonus": "Ajoute une variable « pont_baisse » pour refuser « pont » si le pont est déjà baissé.",
  "criteres": [
   "L'algorithme en français est juste et complet.",
   "« pont » relie les deux rives en 4 étapes visibles.",
   "« leve » retire le pont de la rive d'arrivée vers la rive de départ.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 14,
  "code": "N3D2",
  "niveau": "N3",
  "titre": "La porte à code",
  "duree": "55 min",
  "notion": "Variable, comparaison",
  "situation": "L'entrée du laboratoire est protégée par un digicode. Seul le bon code ouvre la porte, pendant 3 secondes.",
  "route": [
   "Fais le travail sur cette page (parties a à f) : lis le programme Python, réponds aux questions et écris l'algorithme en français.",
   "Construis le mur et la guérite.",
   "Complète les blocs, puis teste un bon et un mauvais code."
  ],
  "tp": "/tp @s 28 10 50 facing 28 10 60",
  "reperes": [
   [
    "Bloc de départ",
    "x = 23, y = 9, z = 56",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 31, y = 9, z = 56",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 27, y = 9, z = 56",
    "La porte se place juste au-dessus de ce bloc."
   ]
  ],
  "construction": [
   "Construis le mur d'entrée (5 blocs de haut) du bloc de départ au bloc de fin.",
   "Place une porte en fer au-dessus du bloc porte et une guérite à côté."
  ],
  "prog_but": "La variable « code_secret » vaut 1234. « code 1234 » : SI le nombre tapé est égal au code secret, la porte s'ouvre 3 s puis se referme, SINON on affiche « Code faux ! ».",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter).",
  "mots": [
   [
    "variable",
    "une case mémoire qui garde une valeur (code_secret = 1234)."
   ],
   [
    "==",
    "« est égal à » en Python (un seul = sert à donner une valeur)."
   ],
   [
    "if / else",
    "si / sinon."
   ]
  ],
  "encadre": {
   "titre": "Comprendre une variable",
   "lignes": [
    "Une variable, c'est une boîte qui porte un nom et qui garde une valeur. Ici, la boîte code_secret contient 1234.",
    "« code_secret = 1234 » RANGE 1234 dans la boîte (un seul =). « num1 == code_secret » COMPARE les deux valeurs (deux =) : la réponse est vrai ou faux.",
    "Si le code change, on modifie seulement la boîte au début du programme : tous les blocs qui l'utilisent suivent.",
    "Quand tu tapes « code 1234 », 1234 est rangé dans num1, puis comparé avec la boîte code_secret."
   ],
   "img": null
  },
  "python": "code_secret = 1234\n\ndef on_chat_code(num1):\n    if num1 == code_secret:\n        player.say(\"Code bon : entrée autorisée\")\n        blocks.place(REDSTONE_BLOCK, world(27, 9, 56))\n        loops.pause(3000)\n        blocks.place(RED_CONCRETE, world(27, 9, 56))\n    else:\n        player.say(\"Code faux !\")\nplayer.on_chat(\"code\", on_chat_code)\n",
  "depart_img": "img/defi_14_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Dans le Python, entoure la ligne qui crée la variable et souligne la ligne qui compare."
   },
   {
    "t": "p",
    "texte": "Que contient num1 quand on tape « code 4321 » ? ______  La comparaison est-elle vraie ? ______"
   }
  ],
  "completer": {
   "consigne": "Complète la condition, puis écris le bloc qui manque après la pause.",
   "img": "img/act_14_completer.png",
   "trous": [
    "case",
    "bloc"
   ]
  },
  "activite": {
   "titre": "J'écris mon jeu de tests",
   "consigne": "Un bon test essaie aussi les cas faux. Complète le tableau, puis invente 2 tests de plus.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Commande",
      "num1 = code_secret ?",
      "Message attendu",
      "Porte"
     ],
     "lignes": [
      [
       "code 1234",
       "",
       "",
       ""
      ],
      [
       "code 1111",
       "",
       "",
       ""
      ],
      [
       "code 4321",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Quelle ligne du programme changes-tu pour que le code devienne 2580 ? Écris-la en Python :"
    },
    {
     "t": "lignes",
     "n": 1
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le directeur veut 2 codes valables : 1234 et 2580. Écris la nouvelle condition en Python :"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Au démarrage : mettre code_secret à 1234",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Quand on tape « code » dans le chat suivi d'un nombre (num1) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "Sinon :",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N3D2 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N3D2 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "code_secret = 1234\n\ndef on_chat_code(num1):\n    # À COMPLÉTER : si le nombre tapé est le bon code, prévenir et ouvrir la porte 3 secondes ;\n    #               sinon prévenir que le code est faux\n    pass\nplayer.on_chat(\"code\", on_chat_code)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "si … alors … sinon",
   "comparaison =",
   "num1 (le nombre tapé)",
   "variable code_secret",
   "placer [bloc] à …",
   "pause (ms)",
   "dire [texte]",
   "toujours"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « code 1234 », puis « code 1111 » (sans le signe /) et appuie sur Entrée après chaque commande.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Une variable est une ____________ qui garde une valeur. Une comparaison comme num1 == code_secret donne ____________ ou ____________.",
  "bonus": "Compte les essais ratés : au 3e code faux, affiche « Alarme ! » et bloque la porte.",
  "criteres": [
   "L'algorithme en français est juste.",
   "Le bon code ouvre la porte 3 s.",
   "Un mauvais code affiche un message et la porte reste fermée.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 15,
  "code": "N3D3",
  "niveau": "N3",
  "titre": "Le sas à deux clés",
  "duree": "55 min",
  "notion": "Logique ET (OU, NON en bonus)",
  "situation": "Pour entrer dans la salle des machines, il faut deux clés : la porte ne s'ouvre que si les deux clés sont posées. Une clé = un bloc de diamant posé sur un emplacement de clé.",
  "route": [
   "Fais le travail sur cette page (parties a à f) : lis le programme Python, réponds aux questions et écris l'algorithme en français.",
   "Construis le sas et la salle.",
   "Complète les blocs et remplis le tableau : 0 clé, clé 1 seule, clé 2 seule, 2 clés."
  ],
  "tp": "/tp @s 48 10 50 facing 48 10 60",
  "reperes": [
   [
    "Bloc de départ",
    "x = 43, y = 9, z = 60",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 51, y = 9, z = 60",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 47, y = 9, z = 60",
    "La porte se place juste au-dessus de ce bloc."
   ],
   [
    "Emplacement de clé",
    "x = 45, y = 9, z = 58",
    "Pose une clé (bloc de diamant) juste au-dessus pour la tester."
   ],
   [
    "Emplacement de clé",
    "x = 49, y = 9, z = 58",
    "Pose une clé (bloc de diamant) juste au-dessus pour la tester."
   ]
  ],
  "construction": [
   "Construis le mur du sas (4 blocs de haut) du bloc de départ au bloc de fin, avec une porte en fer au-dessus du bloc porte.",
   "Construis derrière la porte une petite salle des machines.",
   "Pour tester, pose un bloc de diamant (la clé) au-dessus de chaque emplacement de clé."
  ],
  "prog_but": "En boucle : cle1 = « il y a un bloc de diamant au-dessus du 1er emplacement de clé », cle2 = idem pour le 2e. SI cle1 ET cle2, la porte s'ouvre, SINON elle se ferme.",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter).",
  "mots": [
   [
    "test_for_block",
    "vaut vrai si le bloc demandé est à cette position."
   ],
   [
    "and / or / not",
    "et / ou / non."
   ]
  ],
  "encadre": {
   "titre": "Comprendre « tester un bloc », le ET et le OU",
   "lignes": [
    "« tester si un bloc de diamant est en (x, y, z) » ne pose rien : il regarde la case et répond vrai ou faux.",
    "La réponse est rangée dans une variable : cle1 vaut vrai si la 1re clé est posée, cle2 si la 2e l'est.",
    "cle1 ET cle2 est vrai seulement si les DEUX clés sont posées. cle1 OU cle2 est vrai dès qu'UNE clé (ou les deux) est posée.",
    "Pour vérifier, remplis le tableau : faux/faux, vrai/faux, faux/vrai, vrai/vrai, et regarde ce que donnent ET et OU."
   ],
   "img": null
  },
  "python": "def on_forever():\n    cle1 = blocks.test_for_block(DIAMOND_BLOCK, world(45, 10, 58))\n    cle2 = blocks.test_for_block(DIAMOND_BLOCK, world(49, 10, 58))\n    if cle1 and cle2:\n        blocks.place(REDSTONE_BLOCK, world(47, 9, 60))\n    else:\n        blocks.place(RED_CONCRETE, world(47, 9, 60))\n    loops.pause(500)\nloops.forever(on_forever)\n",
  "depart_img": "img/defi_15_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Dans le Python, à quelle hauteur (y) le programme cherche-t-il les clés ? ___  Pourquoi pas en y = 9 ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "completer": {
   "consigne": "Complète : la position de la 2e clé, puis la condition du sas.",
   "img": "img/act_15_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je remplis la table de vérité",
   "consigne": "cle1 et cle2 valent Vrai quand un bloc de diamant est posé sur l'emplacement de la clé.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "cle1",
      "cle2",
      "cle1 ET cle2",
      "Porte",
      "cle1 OU cle2"
     ],
     "lignes": [
      [
       "Faux",
       "Faux",
       "",
       "",
       ""
      ],
      [
       "Vrai",
       "Faux",
       "",
       "",
       ""
      ],
      [
       "Faux",
       "Vrai",
       "",
       "",
       ""
      ],
      [
       "Vrai",
       "Vrai",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Pour un sas de sécurité, faut-il ET ou OU ? Justifie avec la table."
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Le chef ajoute un passe-partout : posé seul sur un 3e emplacement, il ouvre la porte. On appelle passe la variable qui le teste. Écris la nouvelle condition :"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Toujours (en boucle, sans arrêt) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre cle1 à (il y a un bloc de diamant en (45, 10, 58) ?)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "Sinon :",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "pause de 500 ms",
     "amorce": null
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N3D3 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N3D3 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def on_forever():\n    cle1 = blocks.test_for_block(DIAMOND_BLOCK, world(45, 10, 58))\n    # À COMPLÉTER : tester si la 2e clé est posée\n    # À COMPLÉTER : si les deux clés sont posées, ouvrir la porte ; sinon la fermer\n    loops.pause(500)\nloops.forever(on_forever)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "tester le bloc [bloc] à …",
   "et",
   "ou",
   "non",
   "si … alors … sinon",
   "placer [bloc] à …",
   "variables cle1 / cle2",
   "pause (ms)"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Ce programme n'a pas de commande à taper : il réagit tout seul. Pose puis enlève les blocs de diamant sur les emplacements des clés, et regarde la porte.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "A ET B est vrai seulement si ____________. A OU B est vrai dès que ____________.",
  "bonus": "Version OU (une seule clé suffit), puis version NON : la porte s'ouvre quand aucune clé n'est posée.",
  "criteres": [
   "L'algorithme en français est juste.",
   "La porte ne s'ouvre qu'avec les 2 clés.",
   "Le tableau de vérité ET est rempli correctement.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 16,
  "code": "N3D4",
  "niveau": "N3",
  "titre": "L'alarme du coffre-fort",
  "duree": "55 min",
  "notion": "Variable booléenne, boucle + condition",
  "situation": "La banque protège son coffre : si quelqu'un marche sur la dalle piège, l'alarme se déclenche et les lampes clignotent jusqu'à ce qu'un gardien la coupe.",
  "route": [
   "Fais le travail sur cette page (parties a à f) : lis le programme Python, réponds aux questions et écris l'algorithme en français.",
   "Construis la salle forte.",
   "Complète les blocs, puis marche sur la dalle piège et sors-en : les lampes doivent continuer à clignoter.",
   "Tape « reset » pour couper l'alarme."
  ],
  "tp": "/tp @s 68 10 50 facing 68 10 60",
  "reperes": [
   [
    "Bloc de départ",
    "x = 64, y = 9, z = 56",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 70, y = 9, z = 62",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc porte",
    "x = 67, y = 9, z = 56",
    "La porte se place juste au-dessus de ce bloc."
   ],
   [
    "Bloc capteur",
    "x = 67, y = 9, z = 58",
    "Quand le joueur marche dessus, le programme réagit."
   ],
   [
    "Bloc interrupteur",
    "x = 65, y = 9, z = 61",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Bloc interrupteur",
    "x = 69, y = 9, z = 61",
    "Il est sous la lampe : le programme le remplace par un bloc de redstone pour allumer, puis le remet pour éteindre."
   ],
   [
    "Lampe (déjà posée)",
    "x = 65, y = 10, z = 61",
    "Ne la déplace pas."
   ],
   [
    "Lampe (déjà posée)",
    "x = 69, y = 10, z = 61",
    "Ne la déplace pas."
   ]
  ],
  "construction": [
   "Construis la salle forte (murs épais, 4 blocs de haut) du bloc de départ au bloc de fin, autour des 2 lampes.",
   "Porte au-dessus du bloc porte, un coffre au fond de la salle. Le bloc capteur (dalle piège) est juste derrière la porte."
  ],
  "prog_but": "Une variable « alarme » vaut Faux au départ. En boucle : SI le joueur est sur la dalle piège (le bloc capteur), alarme devient Vrai et un message s'affiche. SI alarme est Vrai, les 2 lampes clignotent. La commande « reset » (le gardien) remet alarme à Faux.",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter).",
  "mots": [
   [
    "booléen",
    "une valeur qui vaut True (vrai) ou False (faux)."
   ],
   [
    "global",
    "permet à la fonction de modifier la variable du programme."
   ],
   [
    "not",
    "non : inverse vrai et faux."
   ]
  ],
  "encadre": null,
  "python": "alarme = False\n\ndef on_forever():\n    global alarme\n    x = player.position().get_value(Axis.X)\n    z = player.position().get_value(Axis.Z)\n    if x == 67 and z == 58 and not alarme:\n        alarme = True\n        player.say(\"Intrusion !\")\n    if alarme:\n        blocks.place(REDSTONE_BLOCK, world(65, 9, 61))\n        blocks.place(REDSTONE_BLOCK, world(69, 9, 61))\n        loops.pause(300)\n        blocks.place(STONE, world(65, 9, 61))\n        blocks.place(STONE, world(69, 9, 61))\n        loops.pause(300)\n    else:\n        loops.pause(200)\nloops.forever(on_forever)\n\ndef on_chat_reset():\n    global alarme\n    alarme = False\n    player.say(\"Alarme coupée\")\nplayer.on_chat(\"reset\", on_chat_reset)\n",
  "depart_img": "img/defi_16_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Dans le Python, entoure les deux endroits où alarme devient True ou False. Qui déclenche chacun d'eux ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "completer": {
   "consigne": "Complète la commande « reset ».",
   "img": "img/act_16_completer.png",
   "trous": [
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je suis la variable « alarme »",
   "consigne": "Voici ce qui se passe dans l'ordre. Écris la valeur de alarme et ce que font les lampes après chaque événement.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Événement",
      "alarme",
      "Lampes",
      "Message"
     ],
     "lignes": [
      [
       "Début du programme",
       "Faux",
       "",
       ""
      ],
      [
       "Le joueur marche sur la dalle piège",
       "",
       "",
       ""
      ],
      [
       "Il quitte la dalle",
       "",
       "",
       ""
      ],
      [
       "Il remarche sur la dalle",
       "",
       "",
       ""
      ],
      [
       "Il tape « reset »",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Pourquoi tester « non alarme » dans la 1re condition ? Que se passerait-il sans ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Un clignotement complet dure 2 pauses de 300 ms. Combien de temps dure-t-il ? ______ Que changes-tu pour un clignotement 2 fois plus lent ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Au démarrage : mettre alarme à faux",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Toujours (en boucle, sans arrêt) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre x à position x du joueur",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre z à position z du joueur",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": "placer bloc de redstone en (65, 9, 61)",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": "placer bloc de redstone en (69, 9, 61)",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": "pause de 300 ms",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": "placer pierre en (65, 9, 61)",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": "placer pierre en (69, 9, 61)",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": "pause de 300 ms",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "Sinon :",
     "amorce": null
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 0,
     "texte": "Quand on tape « reset » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N3D4 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N3D4 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "alarme = False\n\ndef on_forever():\n    global alarme\n    # À COMPLÉTER : si le joueur est sur la dalle piège et que l'alarme n'est pas déjà déclenchée,\n    #               déclencher l'alarme et prévenir\n    # À COMPLÉTER : tant que l'alarme est déclenchée, faire clignoter les 2 lampes\n    pass\nloops.forever(on_forever)\n\ndef on_chat_reset():\n    global alarme\n    # À COMPLÉTER : couper l'alarme et prévenir\n    pass\nplayer.on_chat(\"reset\", on_chat_reset)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "régler la variable alarme à vrai / faux",
   "si … alors … sinon",
   "et",
   "non",
   "position du joueur, valeur x / z",
   "placer [bloc] à …",
   "pause (ms)",
   "répéter 4 fois"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Marche sur la dalle piège, puis sors-en : les lampes doivent continuer à clignoter.",
   "Appuie sur T pour ouvrir le chat, tape « reset » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Une variable booléenne vaut ____________ ou ____________. Elle permet au programme de se ____________ qu'un événement a eu lieu.",
  "bonus": "Ajoute un compteur d'intrusions affiché à chaque déclenchement.",
  "criteres": [
   "L'algorithme en français est juste.",
   "Marcher sur la dalle déclenche l'alarme.",
   "Les lampes clignotent même après être sorti de la dalle.",
   "« reset » arrête tout.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 17,
  "code": "N3D5",
  "niveau": "N3",
  "titre": "Le compteur de visiteurs",
  "duree": "55 min",
  "notion": "Variable qui augmente (compteur)",
  "situation": "Le musée veut savoir combien de visiteurs passent sous son portique d'entrée.",
  "route": [
   "Fais le travail sur cette page (parties a à f) : lis le programme Python, réponds aux questions et écris l'algorithme en français.",
   "Construis le portique et le hall.",
   "Complète les blocs, puis passe 3 fois sous le portique."
  ],
  "tp": "/tp @s 88 10 50 facing 88 10 60",
  "reperes": [
   [
    "Bloc de départ",
    "x = 85, y = 9, z = 58",
    "Ta construction commence ici."
   ],
   [
    "Bloc de fin",
    "x = 89, y = 9, z = 58",
    "Ta construction s'arrête ici."
   ],
   [
    "Bloc capteur",
    "x = 87, y = 9, z = 58",
    "Quand le joueur marche dessus, le programme réagit."
   ]
  ],
  "construction": [
   "Construis le portique : un pilier de 4 blocs au-dessus du bloc de départ, un autre au-dessus du bloc de fin, et une poutre qui les relie en haut.",
   "Construis derrière le portique le hall du musée."
  ],
  "prog_but": "Une variable « visiteurs » vaut 0. En boucle : quand le joueur arrive sur le bloc capteur, visiteurs augmente de 1 et le nombre s'affiche. Une 2e variable « deja_compte » évite de compter plusieurs fois la même personne. « zero » remet le compteur à 0.",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter).",
  "mots": [
   [
    "+= 1",
    "augmente la variable de 1."
   ],
   [
    "str()",
    "transforme un nombre en texte pour l'afficher."
   ]
  ],
  "encadre": null,
  "python": "visiteurs = 0\ndeja_compte = False\n\ndef on_forever():\n    global visiteurs, deja_compte\n    x = player.position().get_value(Axis.X)\n    z = player.position().get_value(Axis.Z)\n    sur_capteur = x == 87 and z == 58\n    if sur_capteur and not deja_compte:\n        visiteurs += 1\n        deja_compte = True\n        player.say(\"Visiteurs : \" + str(visiteurs))\n    if not sur_capteur:\n        deja_compte = False\n    loops.pause(100)\nloops.forever(on_forever)\n\ndef on_chat_zero():\n    global visiteurs\n    visiteurs = 0\n    player.say(\"Compteur remis à zéro\")\nplayer.on_chat(\"zero\", on_chat_zero)\n",
  "depart_img": "img/defi_17_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Dans le Python, entoure la ligne qui fait monter le compteur. Puis réponds : que vaut sur_capteur quand le joueur est à côté du portique ? ______"
   }
  ],
  "completer": {
   "consigne": "Complète le comptage : la variable testée, le pas, et la valeur donnée à deja_compte.",
   "img": "img/act_17_completer.png",
   "trous": [
    "case",
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "Je prédis le bug",
   "consigne": "Un élève a oublié la variable deja_compte. Voici sa boucle.",
   "elements": [
    {
     "t": "blocs",
     "img": "img/act_17_blocs_0.png"
    },
    {
     "t": "p",
     "texte": "La boucle tourne toutes les 100 ms. Le joueur reste 2 secondes sur le capteur. Combien de visiteurs le compteur affiche-t-il ? Explique le calcul."
    },
    {
     "t": "lignes",
     "n": 2
    },
    {
     "t": "p",
     "texte": "À quoi sert deja_compte dans le vrai programme ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Complète la chaîne d'information du compteur."
   },
   {
    "t": "tableau",
    "entetes": [
     "Capteur (ce qui détecte)",
     "Information",
     "Traitement (le programme)",
     "Actionneur (ce qui agit)"
    ],
    "lignes": [
     [
      "",
      "",
      "",
      ""
     ]
    ]
   },
   {
    "t": "p",
    "texte": "Un 2e capteur est installé à la sortie du musée. Quelle instruction doit-il exécuter sur visiteurs ?"
   },
   {
    "t": "lignes",
    "n": 1
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Au démarrage : mettre visiteurs à 0",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Au démarrage : mettre deja_compte à faux",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Toujours (en boucle, sans arrêt) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre x à position x du joueur",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre z à position z du joueur",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "mettre sur_capteur à x = 87 et z = 58",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Si ",
      " alors :"
     ]
    },
    {
     "niv": 2,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": "pause de 100 ms",
     "amorce": null
    },
    {
     "niv": 0,
     "texte": "Quand on tape « zero » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "D'abord, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N3D5 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N3D5 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "visiteurs = 0\ndeja_compte = False\n\ndef on_forever():\n    global visiteurs, deja_compte\n    x = player.position().get_value(Axis.X)\n    z = player.position().get_value(Axis.Z)\n    sur_capteur = x == 87 and z == 58\n    # À COMPLÉTER : quand le joueur arrive sur le bloc capteur, compter ce visiteur une seule fois\n    #               et afficher le total\n    # À COMPLÉTER : quand il quitte le bloc capteur, se préparer à compter le visiteur suivant\n    loops.pause(100)\nloops.forever(on_forever)\n\ndef on_chat_zero():\n    global visiteurs\n    # À COMPLÉTER : remettre le compteur à zéro et prévenir\n    pass\nplayer.on_chat(\"zero\", on_chat_zero)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "modifier visiteurs de 1",
   "régler la variable … à …",
   "si … alors",
   "et",
   "non",
   "joindre (texte + nombre)",
   "dire [texte]",
   "pour index de 0 à …"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Passe 3 fois sur le bloc capteur, puis reste dessus 2 secondes : le compteur ne doit monter que de 1 à chaque passage.",
   "Appuie sur T pour ouvrir le chat, tape « zero » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Un compteur est une variable qui ____________ de 1 à chaque événement. Il faut le ____________ au départ, et éviter de compter ____________ fois le même passage.",
  "bonus": "À partir de 5 visiteurs, affiche « Musée complet ! ».",
  "criteres": [
   "L'algorithme en français est juste.",
   "Chaque passage ajoute exactement 1.",
   "Rester sur le bloc capteur ne fait pas monter le compteur.",
   "« zero » remet à 0.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 },
 {
  "n": 18,
  "code": "N3D6",
  "niveau": "N3",
  "titre": "Projet : la rue de maisons",
  "duree": "1 h 30",
  "notion": "Fonction avec paramètres",
  "situation": "Un nouveau quartier sort de terre. Plutôt que de construire 4 fois la même maison, tu écris UNE fonction et tu l'appelles 4 fois.",
  "route": [
   "Fais le travail sur cette page (parties a à f) : lis le programme Python, réponds aux questions et écris l'algorithme en français.",
   "Complète la fonction maison, puis les appels dans « rue ».",
   "Tape « rue » : 4 maisons apparaissent.",
   "Aménage le quartier."
  ],
  "tp": "/tp @s 108 10 50 facing 108 10 60",
  "reperes": [
   [
    "Bloc de départ",
    "x = 101, y = 9, z = 53",
    "Ta construction commence ici."
   ],
   [
    "Bloc de départ",
    "x = 109, y = 9, z = 53",
    "Ta construction commence ici."
   ],
   [
    "Bloc de départ",
    "x = 101, y = 9, z = 61",
    "Ta construction commence ici."
   ],
   [
    "Bloc de départ",
    "x = 109, y = 9, z = 61",
    "Ta construction commence ici."
   ]
  ],
  "construction": [
   "Chaque bloc de départ marque l'angle d'une maison.",
   "Après le programme, trace les rues entre les maisons, ajoute jardins et lampadaires.",
   "Personnalise chaque maison (toit, couleur, décoration)."
  ],
  "prog_but": "La fonction maison(x, z) construit une maison 5 × 5 creuse à partir de l'angle (x, z), perce la porte et pose 2 fenêtres. La commande « rue » appelle la fonction 4 fois, une fois par bloc de départ.",
  "part": "Tu lis d'abord le programme Python complet et tu écris l'algorithme en français. Ensuite, tu complètes le programme en blocs (60 à 70 % à ajouter).",
  "mots": [
   [
    "fonction",
    "un groupe de blocs qui porte un nom (maison)."
   ],
   [
    "paramètre",
    "une valeur donnée à la fonction quand on l'appelle (x, z)."
   ],
   [
    "appel",
    "maison(101, 53) : on exécute la fonction avec ces valeurs."
   ]
  ],
  "encadre": {
   "titre": "Comprendre une fonction et ses paramètres",
   "lignes": [
    "Une fonction, c'est une recette qu'on écrit une seule fois et à laquelle on donne un nom : ici « maison ».",
    "Les paramètres x et z sont les cases vides de la recette : ils disent OÙ construire. Dans la recette, tout est calculé à partir de x et z (le coin opposé est en x + 4, z + 4 ; la porte en x + 2).",
    "Un appel, c'est utiliser la recette avec des nombres : « maison(101, 53) » construit une maison dont le coin est en x = 101, z = 53.",
    "4 appels avec 4 coins différents donnent 4 maisons. Pour corriger toutes les maisons, on corrige la recette une seule fois."
   ],
   "img": null
  },
  "python": "def maison(x, z):\n    blocks.fill(PLANKS_OAK, world(x, 10, z), world(x + 4, 13, z + 4), FillOperation.HOLLOW)\n    blocks.fill(AIR, world(x + 2, 11, z), world(x + 2, 12, z), FillOperation.REPLACE)\n    blocks.place(GLASS, world(x, 12, z + 2))\n    blocks.place(GLASS, world(x + 4, 12, z + 2))\n\ndef on_chat_rue():\n    maison(101, 53)\n    maison(109, 53)\n    maison(101, 61)\n    maison(109, 61)\nplayer.on_chat(\"rue\", on_chat_rue)\n",
  "depart_img": "img/defi_18_depart.png",
  "decouvre": [
   {
    "t": "p",
    "texte": "Dans le Python, entoure la définition de la fonction et souligne les 4 appels. Combien de fois la fonction est-elle écrite ? ___  Exécutée ? ___"
   }
  ],
  "completer": {
   "consigne": "Complète la fonction : la taille de la maison, puis la position de la porte au milieu de la façade.",
   "img": "img/act_18_completer.png",
   "trous": [
    "case",
    "case",
    "case"
   ]
  },
  "activite": {
   "titre": "J'utilise les paramètres de la fonction",
   "consigne": "La fonction maison(x, z) construit une maison de 5 × 5 à partir du coin (x, z). Pour chaque appel, calcule les positions avec les valeurs de x et de z.",
   "elements": [
    {
     "t": "tableau",
     "entetes": [
      "Appel",
      "Coin de départ (x, z)",
      "Coin opposé (x + 4, z + 4)",
      "Porte en (x + 2, z)",
      "Fenêtres en (x, z + 2) et (x + 4, z + 2)"
     ],
     "lignes": [
      [
       "maison(101, 53)",
       "",
       "",
       "",
       ""
      ],
      [
       "maison(109, 53)",
       "",
       "",
       "",
       ""
      ],
      [
       "maison(101, 61)",
       "",
       "",
       "",
       ""
      ],
      [
       "maison(109, 61)",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "t": "p",
     "texte": "Pourquoi une fonction est-elle plus pratique que de recopier 4 fois les blocs ?"
    },
    {
     "t": "lignes",
     "n": 2
    }
   ]
  },
  "transfert": [
   {
    "t": "p",
    "texte": "Que se passe-t-il si on ajoute l'appel maison(101, 57) ? Aide-toi du tableau de d)."
   },
   {
    "t": "lignes",
    "n": 1
   },
   {
    "t": "p",
    "texte": "Le maire veut des maisons 2 fois plus larges (10 blocs en x). Quels nombres changes-tu dans la fonction ?"
   },
   {
    "t": "lignes",
    "n": 2
   }
  ],
  "algo": {
   "type": "trous",
   "lignes": [
    {
     "niv": 0,
     "texte": "Fonction maison (x, z) :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "remplir de planches de chêne de (x, 10, z) à (x + 4, 13, z + 4) (mode creux)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 0,
     "texte": "Quand on tape « rue » dans le chat :",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": "appeler maison avec (101, 53)",
     "amorce": null
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    },
    {
     "niv": 1,
     "texte": null,
     "amorce": [
      "Ensuite, ",
      ""
     ]
    }
   ]
  },
  "ouvrir": {
   "etapes": [
    "Dans le jeu, appuie sur la touche C, choisis MakeCode, puis « Nouveau projet ». Nomme-le « Défi N3D6 » et valide.",
    "En haut de Code Builder, clique sur l'onglet « Python ».",
    "Clique dans le code, puis appuie sur Ctrl + A pour tout sélectionner.",
    "Appuie sur Ctrl + V pour coller ton programme de départ (copié avec le bouton « Copier le programme ») : il remplace tout le code.",
    "Clique sur l'onglet « Blocs » : ton programme apparaît en blocs. Compare-le avec le texte Python, puis lis-le avant de le compléter."
   ],
   "secours": "Le collage est abîmé. Reviens dans l'onglet « Python », Ctrl + A, puis recolle le programme sans rien modifier.",
   "suite": "touche C, MakeCode, puis ouvre « Défi N3D6 » dans « Mes projets » (sur le même ordinateur seulement ; sinon, recommence le copier-coller)."
  },
  "depart_py": "def maison(x, z):\n    blocks.fill(PLANKS_OAK, world(x, 10, z), world(x + 4, 13, z + 4), FillOperation.HOLLOW)\n    # À COMPLÉTER : percer la porte au milieu de la façade\n    # À COMPLÉTER : poser 2 fenêtres en verre sur les côtés\n\ndef on_chat_rue():\n    maison(101, 53)\n    # À COMPLÉTER : construire une maison sur chacun des 3 autres blocs de départ\nplayer.on_chat(\"rue\", on_chat_rue)\n",
  "deja_la": null,
  "a_ajouter": null,
  "idees": [
   "appeler la fonction maison(x, z)",
   "remplir … (mode creux)",
   "remplir … (mode remplacer)",
   "placer [bloc] à …",
   "addition +",
   "pour index de 0 à …",
   "dire [texte]"
  ],
  "tester": [
   "Clique sur le bouton vert ▶ (en bas à gauche de Code Builder) pour lancer le programme. Code Builder se ferme et tu reviens dans le jeu (sinon, appuie sur Échap).",
   "Appuie sur T pour ouvrir le chat, tape « rue » (sans le signe /) et appuie sur Entrée.",
   "Observe ce qui se passe dans ta parcelle. Si le résultat n'est pas bon : appuie sur C, corrige les blocs, clique de nouveau sur ▶ et refais le test."
  ],
  "retiens": "Une fonction regroupe des blocs sous un ____________. Ses paramètres permettent de la ____________ à des endroits différents. On l'écrit ___ fois et on l'appelle autant qu'on veut.",
  "bonus": "Ajoute un 3e paramètre « matiere » pour que chaque maison ait un bloc différent.",
  "criteres": [
   "L'algorithme en français est juste.",
   "La fonction est écrite une seule fois.",
   "« rue » construit 4 maisons sur les 4 blocs de départ.",
   "Le quartier est aménagé.",
   "J'ai répondu aux questions de cette page et complété « Je retiens »."
  ]
 }
];
