// ==============================================================
//  REDSTONE ROAD — La route intelligente (Technologie 4e)
//  Programme Code Builder : construit le monde de la séquence.
//  À coller dans Code Builder (touche C) > Nouveau projet > JavaScript.
//
//  Commandes à taper dans le chat (touche T) :
//    construire      construit tout le monde devant toi (vers le sud-est)
//    effacer         efface la zone construite
//    aller_accueil   aller_labo   aller_logique   aller_missions   aller_pannes
//                    téléportent le professeur vers une zone
//    classe_accueil  téléporte TOUS les joueurs à l'accueil
//
//  Plan (x = vers l'est, z = vers le sud, à partir de ta position) :
//    Accueil S2 ............ x 0-22,  z 4-22
//    Laboratoire libre S2 .. x 26-62, z 4-22
//    Stations logiques S3 .. x 0-30,  z 26-40
//    Parcelles S4 (A, B, C)  x 0-60,  z 44-60  (15 x 15 blocs chacune)
//    Pannes S5 ............. x 0-40,  z 64-74
// ==============================================================

let X = 0
let Y = 0
let Z = 0

function cmd(c: string) {
    player.execute(c)
}

function p(dx: number, dy: number, dz: number): string {
    return (X + dx) + " " + (Y + dy) + " " + (Z + dz)
}

function setb(dx: number, dy: number, dz: number, bloc: string) {
    cmd("setblock " + p(dx, dy, dz) + " " + bloc)
}

function fillb(dx1: number, dy1: number, dz1: number, dx2: number, dy2: number, dz2: number, bloc: string) {
    cmd("fill " + p(dx1, dy1, dz1) + " " + p(dx2, dy2, dz2) + " " + bloc)
}

// Étiquette flottante (support d'armure nommé)
function etiquette(dx: number, dz: number, texte: string) {
    cmd("summon armor_stand \"" + texte + "\" " + p(dx, 0, dz))
}

// Composants orientés
function levier(dx: number, dz: number) {
    setb(dx, 0, dz, "lever [\"lever_direction\"=\"up_east_west\"]")
}

function poudre(dx: number, dz: number) {
    setb(dx, 0, dz, "redstone_wire")
}

function lampe(dx: number, dy: number, dz: number) {
    setb(dx, dy, dz, "redstone_lamp")
}

function torcheDessus(dx: number, dy: number, dz: number) {
    setb(dx, dy, dz, "redstone_torch [\"torch_facing_direction\"=\"top\"]")
}

// Porte en fer orientée nord-sud (deux syntaxes selon la version du jeu)
function porteFer(dx: number, dz: number) {
    setb(dx, 0, dz, "iron_door [\"minecraft:cardinal_direction\"=\"south\",\"upper_block_bit\"=false]")
    setb(dx, 1, dz, "iron_door [\"minecraft:cardinal_direction\"=\"south\",\"upper_block_bit\"=true]")
    setb(dx, 0, dz, "iron_door [\"direction\"=0,\"upper_block_bit\"=false]")
    setb(dx, 1, dz, "iron_door [\"direction\"=0,\"upper_block_bit\"=true]")
}

// Sol coloré (béton)
function solCouleur(dx1: number, dz1: number, dx2: number, dz2: number, couleur: string) {
    fillb(dx1, -1, dz1, dx2, -1, dz2, "concrete [\"color\"=\"" + couleur + "\"]")
}

// ---------------------------------------------------------------
function preparerTerrain() {
    cmd("kill @e[type=armor_stand," + "x=" + X + ",y=" + (Y - 2) + ",z=" + Z + ",dx=100,dy=10,dz=80]")
    for (let i = 0; i <= 100; i += 20) {
        let fin = Math.min(i + 19, 100)
        fillb(i, 0, 0, fin, 12, 76, "air")
        fillb(i, -1, 0, fin, -1, 76, "grass")
        fillb(i, -2, 0, fin, -2, 76, "dirt")
    }
    // Repère de départ (sert aussi aux téléportations)
    etiquette(0, 0, "RedstoneRoad")
    setb(0, -1, 0, "gold_block")
}

function reglagesMonde() {
    cmd("gamerule sendcommandfeedback false")
    cmd("gamerule dodaylightcycle false")
    cmd("gamerule doweathercycle false")
    cmd("gamerule domobspawning false")
    cmd("gamerule showcoordinates true")
    cmd("time set day")
    cmd("weather clear")
    cmd("setworldspawn " + p(0, 0, 2))
}

// ---------------------------------------------------------------
// S2 — Accueil : deux installations à observer sans les modifier
function accueil() {
    fillb(0, -1, 4, 22, -1, 22, "smooth_stone")
    fillb(0, -1, 4, 22, -1, 22, "deny")
    etiquette(11, 5, "S2 – Installations à observer (ne pas modifier)")

    // Installation 1 : éclairage commandé par un levier
    etiquette(4, 8, "Installation 1 : éclairage à levier")
    levier(4, 10)
    for (let x = 5; x <= 8; x++) poudre(x, 10)
    lampe(9, 0, 10)

    // Installation 2 : porte à plaque de pression
    etiquette(16, 11, "Installation 2 : porte à plaque de pression")
    fillb(12, 0, 14, 20, 2, 14, "quartz_block")
    fillb(16, 0, 14, 16, 1, 14, "air")
    porteFer(16, 14)
    setb(16, 0, 13, "stone_pressure_plate")
    setb(16, 0, 15, "stone_pressure_plate")
}

// S2 — Laboratoire libre : défis 1 à 4
function laboratoire() {
    fillb(26, -1, 4, 62, -1, 22, "smooth_stone")
    etiquette(44, 5, "S2 – Laboratoire libre (défis 1 à 4)")
    // Défi 3 : piste graduée pour transmettre le signal
    solCouleur(28, 9, 28, 9, "red")
    etiquette(28, 8, "Défi 3 : place la source ici")
    for (let k = 1; k <= 20; k++) setb(28 + k, -1, 9, "concrete [\"color\"=\"white\"]")
    let reperes = [5, 10, 15, 20]
    for (let r of reperes) {
        setb(28 + r, -1, 10, "gold_block")
        etiquette(28 + r, 11, "" + r + " segments")
    }
    // Zone de construction libre
    solCouleur(30, 14, 60, 20, "light_gray")
    etiquette(45, 13, "Défis 1, 2 et 4 : construis ici")
}

// S3 — Stations logiques OU, NON, ET (protégées)
function stationsLogiques() {
    fillb(0, -1, 26, 30, -1, 40, "smooth_stone")
    fillb(0, -1, 26, 30, -1, 40, "deny")
    etiquette(15, 27, "S3 – Stations logiques (teste sans modifier)")

    // OU : deux leviers vers une même ligne
    etiquette(3, 29, "Station OU")
    levier(2, 31); etiquette(1, 31, "A")
    levier(2, 33); etiquette(1, 33, "B")
    poudre(3, 31); poudre(3, 32); poudre(3, 33); poudre(4, 32)
    lampe(5, 0, 32)

    // NON : la torche s'éteint quand son bloc est alimenté
    etiquette(11, 29, "Station NON")
    levier(10, 32); etiquette(9, 32, "A")
    poudre(11, 32)
    setb(12, 0, 32, "stone")
    torcheDessus(12, 1, 32)
    lampe(12, 2, 32)

    // ET : deux inversions, réunion, puis inversion de sortie
    etiquette(21, 29, "Station ET")
    levier(18, 32); etiquette(17, 32, "A")
    poudre(19, 32)
    setb(20, 0, 32, "stone")      // bloc d'entrée A
    setb(21, 0, 32, "stone")      // bloc central
    setb(22, 0, 32, "stone")      // bloc d'entrée B
    poudre(23, 32)
    levier(24, 32); etiquette(25, 32, "B")
    torcheDessus(20, 1, 32)
    torcheDessus(22, 1, 32)
    setb(21, 1, 32, "redstone_wire")
    setb(21, 0, 33, "stone")
    setb(21, 1, 33, "redstone_wire")
    setb(21, 1, 34, "stone")      // bloc de sortie
    torcheDessus(21, 2, 34)
    lampe(21, 3, 34)
}

// S4 — Trois parcelles de 15 x 15 blocs avec l'installation manuelle de départ
function parcelle(x0: number, couleur: string, titre: string) {
    solCouleur(x0, 44, x0 + 16, 60, couleur)
    fillb(x0 + 1, -1, 45, x0 + 15, -1, 59, "smooth_stone")
    etiquette(x0 + 8, 43, titre)
}

function missions() {
    // Mission A : éclairage automatique (lampe à levier)
    parcelle(0, "yellow", "Mission A – Éclairage automatique (15 × 15)")
    etiquette(3, 47, "Installation de départ : lampe à levier")
    levier(3, 46)
    for (let x = 4; x <= 6; x++) poudre(x, 46)
    lampe(7, 0, 46)

    // Mission B : accès automatisé (porte commandée par un levier)
    parcelle(20, "light_blue", "Mission B – Accès automatisé (15 × 15)")
    fillb(23, 0, 50, 31, 2, 50, "quartz_block")
    fillb(27, 0, 50, 27, 1, 50, "air")
    porteFer(27, 50)
    levier(27, 49)
    etiquette(25, 47, "Installation de départ : porte à levier")

    // Mission C : signalisation intelligente (voyant à levier)
    parcelle(40, "red", "Mission C – Signalisation intelligente (15 × 15)")
    etiquette(43, 47, "Installation de départ : voyant rouge à levier")
    levier(43, 46)
    for (let x = 44; x <= 46; x++) poudre(x, 46)
    lampe(47, 0, 46)
    setb(48, 0, 46, "concrete [\"color\"=\"red\"]")
    solCouleur(47, 48, 47, 48, "lime")
    etiquette(47, 49, "Emplacement du voyant vert")
}

// S5 — Stations de panne (les élèves les réparent)
function pannes() {
    fillb(0, -1, 64, 40, -1, 74, "smooth_stone")
    etiquette(20, 63, "S5 – Stations de panne : diagnostique et répare")

    // Panne 1 : liaison interrompue
    etiquette(2, 65, "Panne 1 : la lampe doit s'allumer avec le levier")
    levier(2, 67)
    for (let x = 3; x <= 9; x++) {
        if (x != 6) poudre(x, 67)
    }
    lampe(10, 0, 67)

    // Panne 2 : ligne trop longue (18 segments, aucun répéteur)
    etiquette(2, 70, "Panne 2 : la lampe doit s'allumer avec le levier")
    levier(2, 72)
    for (let x = 3; x <= 20; x++) poudre(x, 72)
    lampe(21, 0, 72)

    // Panne 3 : OU à la place de ET
    etiquette(31, 65, "Panne 3 : doit s'allumer seulement si A ET B")
    levier(30, 67); etiquette(29, 67, "A")
    levier(30, 69); etiquette(29, 69, "B")
    poudre(31, 67); poudre(31, 68); poudre(31, 69); poudre(32, 68)
    lampe(33, 0, 68)
}

// ---------------------------------------------------------------
player.onChat("construire", function () {
    let pos = player.position()
    X = pos.getValue(Axis.X)
    Y = pos.getValue(Axis.Y)
    Z = pos.getValue(Axis.Z)
    player.say("Redstone Road : construction en cours…")
    preparerTerrain()
    reglagesMonde()
    accueil()
    laboratoire()
    stationsLogiques()
    missions()
    pannes()
    cmd("gamerule sendcommandfeedback true")
    player.say("Construction terminée. Vérifie chaque zone avec la liste de contrôle.")
})

player.onChat("effacer", function () {
    let o = "execute at @e[type=armor_stand,name=RedstoneRoad] run "
    for (let i = 0; i <= 100; i += 20) {
        let fin = Math.min(i + 19, 100)
        cmd(o + "fill ~" + i + " ~-1 ~ ~" + fin + " ~-1 ~76 grass")
        cmd(o + "fill ~" + i + " ~ ~ ~" + fin + " ~12 ~76 air")
    }
    cmd(o + "kill @e[type=armor_stand,r=130]")
    player.say("Zone Redstone Road effacée.")
})

function allerA(dx: number, dz: number) {
    cmd("execute at @e[type=armor_stand,name=RedstoneRoad] run tp @s ~" + dx + " ~ ~" + dz)
}

player.onChat("aller_accueil", function () { allerA(11, 2) })
player.onChat("aller_labo", function () { allerA(44, 3) })
player.onChat("aller_logique", function () { allerA(15, 25) })
player.onChat("aller_missions", function () { allerA(28, 42) })
player.onChat("aller_pannes", function () { allerA(20, 62) })
player.onChat("classe_accueil", function () {
    cmd("execute at @e[type=armor_stand,name=RedstoneRoad] run tp @a ~11 ~ ~2")
})
