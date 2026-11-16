/* Jour 6 · TP Découvrir OSPF : le campus aux 4 LAN (TP_Statique_RIP_OSPF.docx). */
COURS.day("reseaux", {
  id: "j6",
  label: "Jour 6",
  title: "TP : découvrir OSPF",
  summary: "Le Campus Atlas : deux bâtiments reliés par une fibre et une liaison série. RIP partage le trafic sur le câble lent ; OSPF calcule un coût d'après la vitesse et choisit la fibre. Configuration pas à pas, puis panne de la fibre.",
  bricks: [
    {
      id: "j6-campus",
      title: "Le Campus Atlas : topologie et premier relevé",
      learn: [
        "Bâtiment A (**R1**) : Salle info `192.168.1.0/24` (G0/0) et Administration `192.168.2.0/24` (G0/2). Bâtiment B (**R2**) : Bibliothèque `192.168.3.0/24` (G0/0) et Salle des profs `192.168.4.0/24` (G0/2).",
        "Deux câbles entre les bâtiments : une **fibre Gigabit** `10.0.12.0/30` (R1 G0/1 .1, R2 G0/1 .2) et une vieille **liaison série**, lente, gardée en secours, `10.0.21.0/30` (R1 S0/0/0 .1 côté DCE, R2 S0/0/0 .2). Astuce : la fibre porte les numéros dans l'ordre (12), la série à l'envers (21).",
        "Relevé n°1, avant tout routage : R1 a **4 lignes C**, une par câble branché. Aucune ligne pour la Bibliothèque ni la Salle des profs. Donc **PC1 pingue PC2** (deux réseaux connectés à R1), **mais pas PC3**.",
      ],
      code: `Appareil  Interface  Adresse IP    Masque            Relié à
R1        G0/0       192.168.1.1   255.255.255.0     Salle info
R1        G0/1       10.0.12.1     255.255.255.252   R2 (fibre)
R1        G0/2       192.168.2.1   255.255.255.0     Administration
R1        S0/0/0     10.0.21.1     255.255.255.252   R2 (série, côté DCE)
R2        G0/0       192.168.3.1   255.255.255.0     Bibliothèque
R2        G0/1       10.0.12.2     255.255.255.252   R1 (fibre)
R2        G0/2       192.168.4.1   255.255.255.0     Salle des profs
R2        S0/0/0     10.0.21.2     255.255.255.252   R1 (série)`,
      retiens: "Fibre 10.0.12.0, série 10.0.21.0. Sans routage, R1 ne voit que ses 4 réseaux C.",
      ex: [
        { t: "qcm", q: "Relevé n°1 : pourquoi PC1 pingue-t-il PC2 mais pas PC3 ?", o: ["PC3 n'a pas de passerelle", "192.168.1.0 et 192.168.2.0 sont connectés à R1, 192.168.3.0 non", "La fibre est coupée", "PC2 est sur le même switch"], a: 1, why: "R1 relie directement ses deux LAN. La Bibliothèque est derrière R2, inconnue sans routage." },
        { t: "fill", q: "Combien de lignes C sur R1 avant tout routage ? ___", a: ["4", "quatre"], why: "Une par câble branché : 2 LAN, la fibre et la série." },
        { t: "qcm", q: "Quel réseau correspond à la liaison série ?", o: ["10.0.12.0/30", "10.0.21.0/30", "192.168.2.0/24", "10.0.0.0/8"], a: 1, why: "La série porte les numéros à l'envers : 21." },
        { t: "qcm", q: "Sur quel routeur met-on `clock rate 64000` ?", o: ["R2", "R1, côté DCE", "Les deux", "Aucun, la fibre suffit"], a: 1, why: "Dans ce TP, R1 est du côté DCE de la liaison série." },
      ],
    },
    {
      id: "j6-rip-campus",
      title: "Partie 2 : RIP v2 sur le campus",
      learn: [
        "Consignes : RIP version 2 sur R1 et R2, résumé automatique désactivé. Chaque routeur annonce **tous** ses réseaux connectés, y compris les deux liens entre bâtiments. Les 4 PC se pinguent alors tous.",
        "Relevé n°2 : une nouvelle lettre, **R**. Pour la Bibliothèque (192.168.3.0), on voit **deux lignes « via »** : une par la fibre (10.0.12.2), une par la série (10.0.21.2), **chacune à 1 saut**.",
        "À méditer : RIP compte les routeurs traversés, pas la vitesse des câbles. Pour lui, la fibre à 1 Gbit/s et la liaison série valent exactement la même chose : 1 saut. **Il partage donc le trafic entre les deux, y compris sur le câble lent.** Est-ce un bon choix ? Non.",
      ],
      code: `R    192.168.3.0/24 [120/1] via 10.0.12.2, 00:00:05, GigabitEthernet0/1
                    [120/1] via 10.0.21.2, 00:00:05, Serial0/0/0`,
      retiens: "Fibre et série = 1 saut chacune pour RIP : il partage le trafic, même sur le câble lent.",
      ex: [
        { t: "qcm", q: "Relevé n°2 : combien de lignes « via » pour la Bibliothèque ?", o: ["1, par la fibre", "2 : fibre et série", "1, par la série", "0"], a: 1, why: "Deux chemins à 1 saut : RIP garde les deux et partage la charge." },
        { t: "qcm", q: "Pourquoi RIP envoie-t-il une partie du trafic sur la série lente ?", o: ["Elle est configurée en premier", "Pour RIP, fibre et série valent 1 saut chacune", "La fibre est saturée", "Elle a une meilleure distance"], a: 1, why: "RIP ignore la vitesse : même nombre de sauts, même valeur." },
        { t: "fill", q: "Après RIP, la nouvelle lettre dans la table de R1 est ___.", a: ["R"], why: "R = route apprise par RIP." },
      ],
    },
    {
      id: "j6-ospf",
      title: "OSPF, c'est quoi ?",
      learn: [
        "**OSPF** (Open Shortest Path First, « le plus court chemin d'abord ») est un protocole de routage dynamique, comme RIP : les routeurs s'échangent des informations et remplissent leur table tout seuls. C'est **le protocole le plus utilisé dans les réseaux d'entreprise**.",
        "L'image à retenir : **RIP, c'est demander son chemin aux passants** (« La Bibliothèque ? C'est à 1 carrefour d'ici. ») ; on ne sait rien de l'état des routes. **OSPF, c'est un GPS** : chaque routeur reçoit **la carte complète** du réseau, avec la **vitesse de chaque câble**, et calcule lui-même le trajet le plus rapide.",
        "OSPF est un protocole à **état de liens** ; RIP est à vecteur de distance.",
      ],
      retiens: "OSPF = GPS : carte complète, vitesse des câbles, trajet le plus rapide.",
      keys: [["OSPF", "Open Shortest Path First : protocole dynamique à état de liens, qui choisit selon un coût lié à la vitesse."]],
      ex: [
        { t: "qcm", q: "Que signifie OSPF ?", o: ["Open Shortest Path First", "Optimal Static Path Forwarding", "Open Simple Protocol Fast", "Only Shortest Path Found"], a: 0, why: "« Le plus court chemin d'abord »." },
        { t: "qcm", q: "Dans l'image du cours, OSPF est…", o: ["Un passant qui indique les carrefours", "Un GPS avec la carte complète et la vitesse des routes", "Une carte papier", "Un panneau routier"], a: 1, why: "RIP = demander aux passants ; OSPF = GPS ; statique = carte papier." },
        { t: "fill", q: "OSPF est un protocole à état de ___.", a: ["liens", "lien"], why: "Chaque routeur connaît la carte complète. RIP est à vecteur de distance." },
      ],
    },
    {
      id: "j6-rip-ospf",
      title: "RIP v2 et OSPF côte à côte",
      learn: [
        "**Ce qu'il mesure** : RIP v2, le nombre de routeurs traversés (sauts) ; OSPF, le **coût**, calculé d'après la vitesse des câbles. **Ce que sait chaque routeur** : RIP, ce que ses voisins lui racontent ; OSPF, la carte complète du réseau.",
        "**Il envoie** : RIP, toute sa table toutes les 30 secondes ; OSPF, **seulement les changements, dès qu'ils arrivent**. **Après une panne** : RIP peut mettre plusieurs minutes à se corriger ; OSPF **se corrige en quelques secondes**.",
        "**Taille maximale** : RIP, 15 sauts ; OSPF, pas de limite pratique. **Lettre dans la table** : R pour RIP, **O** pour OSPF.",
      ],
      retiens: "OSPF : coût, carte complète, changements seulement, rapide, sans limite de sauts, lettre O.",
      ex: [
        { t: "qcm", q: "Qu'envoie OSPF à ses voisins ?", o: ["Toute sa table toutes les 30 s", "Seulement les changements, dès qu'ils arrivent", "Rien, il est statique", "Sa table toutes les 10 minutes"], a: 1, why: "Toute la table toutes les 30 s, c'est RIP." },
        { t: "qcm", q: "Quelle est la limite de taille d'OSPF ?", o: ["15 sauts", "16 routeurs", "Pas de limite pratique", "4 chemins"], a: 2, why: "La limite de 15 sauts est propre à RIP." },
        { t: "fill", q: "Une route apprise par OSPF commence par la lettre ___.", a: ["O"], why: "O = OSPF, R = RIP." },
        { t: "qcm", q: "Vrai ou faux : OSPF choisit le chemin qui traverse le moins de routeurs.", o: ["Vrai", "Faux"], a: 1, why: "Faux : c'est RIP. OSPF choisit le coût total le plus petit, d'après la vitesse." },
      ],
    },
    {
      id: "j6-cout",
      title: "Le coût : comment OSPF choisit le câble",
      learn: [
        "Chaque câble a un **coût** : **plus il est rapide, plus son coût est petit**. OSPF **additionne** les coûts sur le chemin et prend **le total le plus petit**.",
        "Dans ce TP : fibre Gigabit (G0/1), 1 000 Mbit/s, **coût 1**. Liaison série (S0/0/0), 1,544 Mbit/s, **coût 64**.",
        "Pour aller de R1 à la Bibliothèque : par la fibre, **1 (la fibre) + 1 (le LAN de la Bibliothèque) = 2**. Par la série, **64 + 1 = 65**. OSPF choisit la fibre, sans hésiter.",
      ],
      code: `Chemin R1 → Bibliothèque (192.168.3.0/24)
Par la fibre : 1 (fibre) + 1 (LAN Bibliothèque) = 2    ← choisi
Par la série : 64 (série) + 1 (LAN Bibliothèque) = 65`,
      retiens: "Coût total = somme des coûts des câbles. Fibre 1, série 64. Le plus petit total gagne.",
      keys: [["Coût OSPF", "Valeur d'un câble, d'autant plus petite que le câble est rapide ; OSPF additionne les coûts du chemin."]],
      ex: [
        { t: "qcm", q: "Quel est le coût OSPF de la liaison série du TP ?", o: ["1", "10", "64", "65"], a: 2, why: "Série à 1,544 Mbit/s = coût 64. 65 est le coût total du chemin vers la Bibliothèque." },
        { t: "fill", q: "Par la fibre, le coût de R1 à la Bibliothèque est 1 + 1 = ___.", a: ["2"], why: "La fibre (1) plus le LAN de la Bibliothèque (1)." },
        { t: "fill", q: "Par la série, le coût de R1 à la Bibliothèque est 64 + 1 = ___.", a: ["65"], why: "La série (64) plus le LAN (1). C'est le coût qu'on retrouvera pendant la panne de la fibre." },
        { t: "qcm", q: "Vrai ou faux : dans OSPF, la fibre coûte moins cher que la liaison série.", o: ["Vrai", "Faux"], a: 0, why: "Vrai : plus le câble est rapide, plus son coût est petit (1 contre 64)." },
        { t: "qcm", q: "Pour OSPF, combien de chemins vers la Bibliothèque garde R1 ?", o: ["2, comme RIP", "1 : la fibre, coût 2", "1 : la série, coût 65", "Aucun"], a: 1, why: "Les coûts sont différents (2 contre 65) : seul le meilleur est gardé. RIP, lui, voyait deux chemins égaux." },
      ],
    },
    {
      id: "j6-voisins",
      title: "Voisins, router-ID et zone",
      learn: [
        "**Voisins** : avant d'échanger leur carte, deux routeurs OSPF doivent se reconnaître. Ils s'envoient un petit message **« Hello » toutes les 10 secondes**.",
        "**Router-ID** : le **nom unique** de chaque routeur dans OSPF. Il s'écrit comme une adresse IP. Ici : **1.1.1.1 pour R1**, **2.2.2.2 pour R2**. Deux routeurs ne doivent jamais avoir le même.",
        "**Zone (area)** : OSPF peut découper un grand réseau en zones. Dans ce TP, tout est dans la même zone : **la zone 0**.",
      ],
      retiens: "Hello toutes les 10 s, router-ID unique en forme d'IP, tout le TP en area 0.",
      keys: [
        ["Hello", "Message envoyé toutes les 10 s pour découvrir et garder ses voisins OSPF."],
        ["Router-ID", "Nom unique d'un routeur OSPF, écrit comme une adresse IP (ex. 1.1.1.1)."],
        ["Zone (area)", "Partie d'un réseau OSPF ; ici tout est en zone 0."],
      ],
      ex: [
        { t: "qcm", q: "Toutes les combien de secondes les routeurs OSPF s'envoient-ils un Hello ?", o: ["10", "30", "90", "180"], a: 0, why: "Hello = 10 s. 30 s, c'est l'update de RIP." },
        { t: "qcm", q: "Vrai ou faux : deux routeurs peuvent avoir le même router-ID.", o: ["Vrai", "Faux"], a: 1, why: "Faux : le router-ID est le nom unique du routeur dans OSPF." },
        { t: "fill", q: "Dans ce TP, le router-ID de R2 est ___.", a: ["2.2.2.2"], why: "1.1.1.1 pour R1, 2.2.2.2 pour R2." },
        { t: "fill", q: "Tout le TP est dans la zone (area) ___.", a: ["0", "zero", "zéro"], why: "area 0 à la fin de chaque ligne network." },
      ],
    },
    {
      id: "j6-wildcard",
      title: "Le masque générique (wildcard)",
      learn: [
        "OSPF ne s'écrit pas avec le masque habituel, mais avec son **inverse** : le **masque générique** (wildcard). Pour le trouver : **255 moins chaque nombre du masque**.",
        "`255.255.255.0` → 255−255 . 255−255 . 255−255 . 255−0 → **0.0.0.255**. `255.255.255.252` → … 255−252 → **0.0.0.3**.",
        "Donc un LAN /24 s'annonce avec `0.0.0.255`, un lien /30 avec `0.0.0.3`.",
      ],
      code: `Masque habituel    Calcul                                    Masque générique
255.255.255.0      255−255 . 255−255 . 255−255 . 255−0      0.0.0.255
255.255.255.252    255−255 . 255−255 . 255−255 . 255−252    0.0.0.3`,
      retiens: "Wildcard = 255 − chaque octet du masque. /24 → 0.0.0.255, /30 → 0.0.0.3.",
      keys: [["Masque générique (wildcard)", "Inverse du masque : 255 moins chaque octet. Utilisé dans network d'OSPF."]],
      ex: [
        { t: "qcm", q: "Vrai ou faux : le masque générique de 255.255.255.0 est 0.0.0.255.", o: ["Vrai", "Faux"], a: 0, why: "255 − 0 = 255 sur le dernier octet, 0 ailleurs." },
        { t: "fill", q: "Le masque générique de 255.255.255.252 est 0.0.0.___", a: ["3"], why: "255 − 252 = 3." },
        { t: "qcm", q: "Quel est le masque générique de 255.255.255.192 (/26) ?", o: ["0.0.0.192", "0.0.0.63", "0.0.0.64", "255.255.255.63"], a: 1, why: "255 − 192 = 63. On inverse chaque octet." },
        { t: "fill", q: "Le masque générique de 255.255.0.0 est 0.0.___.255", a: ["255"], why: "255 − 0 = 255 sur les deux derniers octets : 0.0.255.255." },
      ],
    },
    {
      id: "j6-commandes",
      title: "Les trois commandes d'OSPF",
      learn: [
        "`router ospf 1` **démarre OSPF**. Le 1 est un **numéro qui ne sert qu'à ce routeur** : il n'a pas besoin d'être le même sur R2. `router-id 1.1.1.1` **donne son nom** au routeur.",
        "`network 192.168.1.0 0.0.0.255 area 0` **annonce un réseau, dans la zone 0**.",
        "On tape **une ligne network par réseau directement connecté**, exactement comme avec RIP, mais **avec le masque générique** et `area 0` à la fin.",
      ],
      code: `router ospf 1                          <- démarre OSPF
router-id 1.1.1.1                      <- donne son nom au routeur
network 192.168.1.0 0.0.0.255 area 0   <- annonce un réseau, dans la zone 0`,
      retiens: "router ospf 1, router-id, puis network réseau wildcard area 0 pour chaque réseau connecté.",
      keys: [
        ["router ospf 1", "Démarre OSPF ; le numéro de processus est local au routeur."],
        ["network … area 0", "Annonce un réseau connecté (avec son masque générique) dans la zone 0."],
      ],
      ex: [
        { t: "qcm", q: "Dans `router ospf 1`, le 1 doit-il être le même sur R1 et R2 ?", o: ["Oui, sinon pas de voisinage", "Non : il ne sert qu'à ce routeur", "Oui, c'est la zone", "Oui, c'est le router-ID"], a: 1, why: "C'est un numéro de processus local. La zone, elle, doit correspondre (area 0)." },
        { t: "qcm", q: "Quelle ligne annonce correctement la fibre 10.0.12.0/30 ?", o: ["network 10.0.12.0 255.255.255.252 area 0", "network 10.0.12.0 0.0.0.3 area 0", "network 10.0.0.0", "network 10.0.12.0 0.0.0.3"], a: 1, why: "Masque générique 0.0.0.3 et area 0 à la fin. Sans area, la commande est incomplète." },
        { t: "fill", q: "Après le masque générique, la ligne network d'OSPF se termine par area ___.", a: ["0"], why: "Tout le TP est en zone 0." },
        { t: "qcm", q: "Quelle est la différence entre network en RIP et en OSPF ?", o: ["OSPF annonce les réseaux des voisins", "OSPF ajoute le masque générique et la zone", "RIP prend un masque générique", "Aucune"], a: 1, why: "Dans les deux cas, une ligne par réseau connecté. OSPF ajoute wildcard et area." },
      ],
    },
    {
      id: "j6-config-r1",
      title: "Partie 4 : retirer RIP, configurer R1",
      learn: [
        "**Étape 1** : sur R1 et R2, `no router rip`. Dans `show ip route` sur R1, les lignes R ont disparu ; il ne reste que les lignes C, comme au relevé n°1. PC1 ne pingue plus PC3 : plus aucun routage entre les bâtiments.",
        "**Étape 2**, R1 ligne par ligne : `router ospf 1`, `router-id 1.1.1.1`, puis quatre lignes network : Salle info `192.168.1.0 0.0.0.255`, Administration `192.168.2.0 0.0.0.255`, fibre `10.0.12.0 0.0.0.3`, série `10.0.21.0 0.0.0.3`, toutes en `area 0`.",
        "À ce stade, **rien ne se passe** : R1 parle OSPF, mais personne ne lui répond encore.",
      ],
      code: `R1(config)# no router rip
R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# network 192.168.2.0 0.0.0.255 area 0
R1(config-router)# network 10.0.12.0 0.0.0.3 area 0
R1(config-router)# network 10.0.21.0 0.0.0.3 area 0
R1(config-router)# end`,
      retiens: "no router rip efface toute la config RIP. Puis 4 lignes network sur R1, une par réseau connecté.",
      keys: [["no router rip", "Supprime toute la configuration RIP du routeur."]],
      ex: [
        { t: "qcm", q: "Après `no router rip` sur les deux routeurs, PC1 pingue-t-il encore PC3 ?", o: ["Oui, les routes restent", "Non : il ne reste que les lignes C", "Oui, grâce à OSPF", "Seulement par la fibre"], a: 1, why: "Les routes R disparaissent avec RIP ; OSPF n'est pas encore configuré." },
        { t: "qcm", q: "Combien de lignes network sur R1 ?", o: ["2", "3", "4", "1"], a: 2, why: "Une par réseau connecté : 2 LAN, la fibre et la série." },
        { t: "fill", q: "Pour annoncer l'Administration : network 192.168.2.0 ___ area 0", a: ["0.0.0.255"], why: "LAN /24 → masque générique 0.0.0.255." },
        { t: "qcm", q: "R1 est configuré, R2 pas encore. Que se passe-t-il ?", o: ["R1 apprend les LAN de R2", "Rien : personne ne lui répond encore", "R1 envoie en broadcast", "R1 passe en RIP"], a: 1, why: "Sans voisin OSPF, aucune carte n'est échangée." },
      ],
    },
    {
      id: "j6-config-r2",
      title: "Partie 4 : configurer R2 seul",
      learn: [
        "À compléter sur sa feuille, puis à taper sur R2 : `router ospf 1`, `router-id 2.2.2.2`, et une ligne network par réseau connecté de R2 : Bibliothèque `192.168.3.0 0.0.0.255`, Salle des profs `192.168.4.0 0.0.0.255`, fibre `10.0.12.0 0.0.0.3`, série `10.0.21.0 0.0.0.3`, toutes en `area 0`.",
        "Dès que la configuration de R2 est complète, un message s'affiche sur les deux routeurs : `%OSPF-5-ADJCHG: Process 1, Nbr 1.1.1.1 on GigabitEthernet0/1 from LOADING to FULL, Loading Done`. Traduction : « J'ai un nouveau voisin, 1.1.1.1, et nous avons échangé nos cartes (**FULL**). »",
        "Le message apparaît **deux fois** sur chaque routeur : **une fois par câble** (la fibre et la série), car R1 et R2 sont voisins sur chacun des deux liens.",
      ],
      code: `R2(config)# router ospf 1
R2(config-router)# router-id 2.2.2.2
R2(config-router)# network 192.168.3.0 0.0.0.255 area 0
R2(config-router)# network 192.168.4.0 0.0.0.255 area 0
R2(config-router)# network 10.0.12.0 0.0.0.3 area 0
R2(config-router)# network 10.0.21.0 0.0.0.3 area 0`,
      retiens: "FULL = cartes échangées. Un voisinage par câble : deux messages pour deux liens.",
      ex: [
        { t: "fill", q: "R2(config-router)# router-id ___", a: ["2.2.2.2"], why: "Le nom unique de R2 dans OSPF." },
        { t: "fill", q: "R2(config-router)# network ___ 0.0.0.255 area 0 (la Salle des profs)", a: ["192.168.4.0"], why: "La Salle des profs est 192.168.4.0/24, sur G0/2 de R2." },
        { t: "fill", q: "R2(config-router)# network 10.0.12.0 ___ area 0", a: ["0.0.0.3"], why: "La fibre est un /30 : masque générique 0.0.0.3." },
        { t: "qcm", q: "Quelle est la dernière ligne network de R2 ?", o: ["network 10.0.21.0 0.0.0.3 area 0", "network 10.0.12.0 0.0.0.255 area 0", "network 10.0.21.0 255.255.255.252 area 0", "network 10.0.0.0"], a: 0, why: "La série 10.0.21.0/30, masque générique 0.0.0.3, zone 0." },
        { t: "qcm", q: "Pourquoi le message ADJCHG … FULL apparaît-il deux fois ?", o: ["Un bug d'affichage", "R1 et R2 sont voisins sur deux câbles : la fibre et la série", "Il y a deux zones", "R2 a deux router-ID"], a: 1, why: "Un voisinage OSPF se forme sur chaque lien commun." },
      ],
    },
    {
      id: "j6-verifier",
      title: "Vérifier : voisins et table OSPF",
      learn: [
        "`show ip ospf neighbor` sur R1 : le voisin **2.2.2.2 apparaît deux fois**, sur G0/1 (fibre) et S0/0/0 (série). Dans la colonne **State**, les deux lignes commencent par **FULL** : les cartes sont échangées.",
        "Relevé n°3 : la lettre **O** a remplacé le R. Pour la Bibliothèque, **une seule ligne « via »**, par la **fibre** (10.0.12.2). Entre crochets : **[110/2]**, la note de confiance d'OSPF (110) et le **coût total 2** calculé en partie 3.",
        "Ce qu'OSPF a fait que RIP ne faisait pas : **il a écarté la série lente**. Les 4 PC se pinguent tous.",
      ],
      code: `R1# show ip route ospf
O    192.168.3.0/24 [110/2] via 10.0.12.2, 00:01:10, GigabitEthernet0/1
O    192.168.4.0/24 [110/2] via 10.0.12.2, 00:01:10, GigabitEthernet0/1`,
      retiens: "[110/2] = distance d'OSPF / coût total. Une seule route, par la fibre.",
      keys: [["show ip ospf neighbor", "Liste les voisins OSPF et leur état (FULL = cartes échangées)."]],
      ex: [
        { t: "qcm", code: "O    192.168.3.0/24 [110/2] via 10.0.12.2, 00:01:10, GigabitEthernet0/1", q: "Prédis : que signifie le 2 ?", o: ["Le nombre de sauts", "Le coût total du chemin", "Le numéro de zone", "Le nombre de voisins"], a: 1, why: "Premier nombre = distance administrative d'OSPF (110), second = coût total (1 + 1)." },
        { t: "qcm", q: "Sur R1, combien de fois voit-on 2.2.2.2 dans `show ip ospf neighbor` ?", o: ["1", "2", "4", "0"], a: 1, why: "Une adjacence par câble : la fibre et la série." },
        { t: "fill", q: "Dans la colonne State, ___ signifie que les cartes sont échangées.", a: ["FULL"], why: "LOADING → FULL : la base est complète des deux côtés." },
        { t: "qcm", q: "Comparé au relevé n°2 (RIP), qu'a fait OSPF ?", o: ["Il partage le trafic sur les deux câbles", "Il ne garde que la fibre, moins chère", "Il ne garde que la série", "Rien de différent"], a: 1, why: "Coût 2 par la fibre contre 65 par la série : la série est écartée." },
      ],
    },
    {
      id: "j6-panne",
      title: "Partie 5 : mission panne, on coupe la fibre",
      learn: [
        "Une pelleteuse arrache la fibre. Préparation : `tracert 192.168.3.10` depuis PC1 (après R1, le paquet passe par **10.0.12.2**), puis `ping -t 192.168.3.10`, en temps réel. On supprime le câble de fibre (G0/1). On compte les « Request timed out » : c'est le **score de panne**.",
        "Relevé n°4 (fibre coupée) : les routes vers la Bibliothèque et la Salle des profs **existent toujours**, mais passent par la **série** (10.0.21.2), avec le **coût 65** calculé en partie 3. `tracert` passe maintenant par 10.0.21.2. `show ip ospf neighbor` ne montre plus 2.2.2.2 **qu'une fois**.",
        "Réparation : on remet la fibre. Relevé n°5 : le trafic **revient sur la fibre, coût 2**. **Personne n'a tapé de commande.** OSPF a toujours le plan complet : quand la fibre tombe, il recalcule et passe par la série ; quand elle revient, il la reprend parce qu'elle coûte moins cher.",
      ],
      code: `Fibre coupée :
O    192.168.3.0/24 [110/65] via 10.0.21.2, 00:00:04, Serial0/0/0
Fibre réparée :
O    192.168.3.0/24 [110/2] via 10.0.12.2, 00:00:03, GigabitEthernet0/1`,
      retiens: "Fibre coupée : bascule sur la série (coût 65). Fibre revenue : retour sur la fibre (coût 2). Sans intervention.",
      ex: [
        { t: "qcm", q: "Fibre coupée : quel est le nouveau coût vers la Bibliothèque ?", o: ["2", "64", "65", "Infini"], a: 2, why: "Série (64) + LAN (1) = 65, comme calculé en partie 3." },
        { t: "qcm", q: "Fibre coupée : combien de fois voit-on 2.2.2.2 dans `show ip ospf neighbor` ?", o: ["0", "1", "2", "3"], a: 1, why: "Il ne reste que l'adjacence par la série." },
        { t: "fill", q: "Fibre coupée, l'adresse après R1 dans tracert devient 10.0.___.2", a: ["21"], why: "Le trafic passe par la série 10.0.21.0/30 : R2 y a l'adresse .2." },
        { t: "qcm", q: "Fibre réparée : quelqu'un a-t-il dû taper une commande pour que le trafic revienne ?", o: ["Oui, clear ip route *", "Oui, no shutdown sur G0/1", "Non : OSPF reprend la fibre parce qu'elle coûte moins cher", "Oui, network sur R1"], a: 2, why: "OSPF recalcule seul avec la carte complète : coût 2 < 65." },
        { t: "qcm", q: "Avec RIP au lieu d'OSPF, que se serait-il passé avant la panne ?", o: ["Tout le trafic sur la fibre", "Le trafic partagé entre fibre et série", "Tout sur la série", "Aucun trafic"], a: 1, why: "Pour RIP, les deux câbles font 1 saut : il partage le trafic, y compris sur le lien lent." },
      ],
    },
  ],
});
