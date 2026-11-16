/* Jour 3 · Routage dynamique : les principes de RIP, RIP v1 et RIP v2
   (Cours_RIP_v1_v2.pptx, parties 01 à 03 et quiz final). */
COURS.day("reseaux", {
  id: "j3",
  label: "Jour 3",
  title: "RIP : principes, v1 et v2",
  summary: "Les limites du statique, l'idée du routage dynamique, la métrique en sauts, la convergence, les minuteries, les boucles et leurs protections, puis ce que RIP v2 change par rapport à RIP v1.",
  bricks: [
    {
      id: "j3-limites-statique",
      title: "Les limites du routage statique",
      learn: [
        "Rappel : `R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.0.2` veut dire « pour aller au réseau 192.168.20.0/24, passe par 10.0.0.2 ». La route apparaît avec la lettre **S**.",
        "Les limites : un **travail énorme** (plus de **100 routes** à taper pour une entreprise de 10 routeurs et 20 réseaux, et chaque nouveau réseau oblige à repasser sur tous les routeurs) ; un **risque d'erreur** (une faute de frappe, et un réseau devient injoignable).",
        "Surtout, **aucune réaction aux pannes** : si un câble est coupé, le routeur continue d'envoyer vers le chemin mort, même si un autre chemin existe.",
      ],
      retiens: "Le statique ne passe pas à l'échelle et ne réagit pas aux pannes.",
      ex: [
        { t: "qcm", q: "Un câble est coupé, un autre chemin existe. Que fait un routeur configuré en statique ?", o: ["Il prend l'autre chemin", "Il continue d'envoyer vers le chemin mort", "Il prévient l'administrateur", "Il passe en RIP"], a: 1, why: "Le statique n'a aucune réaction aux pannes : la route reste écrite telle quelle." },
        { t: "qcm", q: "On ajoute un réseau dans une entreprise de 10 routeurs en statique. Que faut-il faire ?", o: ["Rien, les routeurs l'apprennent", "Repasser sur les autres routeurs pour ajouter la route", "Redémarrer tous les routeurs", "Changer les masques"], a: 1, why: "Chaque nouveau réseau oblige à repasser sur tous les routeurs qui doivent le joindre." },
        { t: "fill", q: "Dans la table de routage, une route statique apparaît avec la lettre ___.", a: ["S"], why: "S = statique. Les routes RIP auront la lettre R." },
      ],
    },
    {
      id: "j3-dynamique",
      title: "L'idée du dynamique : de la carte au GPS",
      learn: [
        "**Routage statique = carte papier** : imprimée une fois pour toutes. Si une route est bloquée, la carte ne le sait pas. **Routage dynamique = GPS** : il reçoit des nouvelles en permanence et change d'itinéraire quand une route est coupée.",
        "Comment ça marche ? Chaque routeur dit à ses voisins : « voici les réseaux que je connais ». Les voisins répètent l'information plus loin : en quelques secondes, tout le monde connaît tout le réseau. **L'administrateur ne déclare que ses propres réseaux.**",
        "Le statique reste utile pour une **route par défaut vers Internet** ou un **petit site à un seul chemin**. Dans la vraie vie, on mélange souvent les deux. Lettres dans la table : S (statique), R (RIP), O (OSPF), D (EIGRP).",
      ],
      retiens: "En dynamique, chaque routeur déclare seulement ses réseaux ; les voisins se racontent le reste.",
      ex: [
        { t: "qcm", q: "En routage dynamique, que déclare l'administrateur sur un routeur ?", o: ["Toutes les routes du réseau", "Seulement ses propres réseaux", "Les réseaux de ses voisins", "Rien du tout"], a: 1, why: "Il ne déclare que les réseaux du routeur ; les échanges entre voisins font le reste." },
        { t: "qcm", q: "Qui crée les routes en routage dynamique ?", o: ["L'administrateur, à la main", "Les routeurs, entre eux", "Les PC", "Le switch"], a: 1, why: "Statique : l'administrateur. Dynamique : les routeurs s'échangent leurs routes." },
        { t: "qcm", q: "Dans quel cas le statique reste-t-il un bon choix ?", o: ["Un réseau de 30 routeurs maillés", "Une route par défaut vers Internet", "Un réseau qui change souvent", "Un réseau avec beaucoup de liens de secours"], a: 1, why: "Route par défaut vers Internet ou petit site à un seul chemin : le statique y est simple. On mélange souvent les deux." },
        { t: "fill", q: "Une route apprise par RIP apparaît avec la lettre ___.", a: ["R"], why: "R = RIP, O = OSPF, D = EIGRP, S = statique." },
      ],
    },
    {
      id: "j3-familles",
      title: "Deux familles de protocoles dynamiques",
      learn: [
        "**Vecteur de distance** (RIP, EIGRP) : chaque routeur ne connaît que ce que lui racontent ses voisins, comme un **bouche-à-oreille**. C'est simple.",
        "**État de liens** (OSPF, IS-IS) : chaque routeur dessine la **carte complète** du réseau. C'est plus précis, mais plus complexe.",
        "RIP est le plus simple de tous : c'est pour cela qu'on commence par lui. OSPF viendra au jour 6.",
      ],
      retiens: "Vecteur de distance = bouche-à-oreille (RIP). État de liens = carte complète (OSPF).",
      keys: [
        ["Vecteur de distance", "Famille de protocoles où chaque routeur ne sait que ce que disent ses voisins (RIP, EIGRP)."],
        ["État de liens", "Famille de protocoles où chaque routeur connaît la carte complète du réseau (OSPF, IS-IS)."],
      ],
      ex: [
        { t: "qcm", q: "À quelle famille appartient RIP ?", o: ["État de liens", "Vecteur de distance", "Statique", "Hybride"], a: 1, why: "RIP (comme EIGRP) est à vecteur de distance : il ne connaît que ce que disent ses voisins." },
        { t: "qcm", q: "Quel protocole dessine la carte complète du réseau ?", o: ["RIP v1", "RIP v2", "OSPF", "Aucun"], a: 2, why: "OSPF et IS-IS sont à état de liens : carte complète, plus précis, plus complexe." },
        { t: "fill", q: "Un protocole à vecteur de distance fonctionne comme un bouche-à-___.", a: ["oreille"], why: "Chaque routeur répète ce que lui ont dit ses voisins, sans voir la carte." },
      ],
    },
    {
      id: "j3-metrique",
      title: "La métrique de RIP : le nombre de sauts",
      learn: [
        "Un **saut** (hop), c'est un **routeur traversé**. RIP compte les sauts et garde le chemin le plus court.",
        "Exemple : R1 possède le réseau N. R1 voit N à 0 saut, R2 à 1 saut, R3 à 2 sauts, R4 à 3 sauts.",
        "**15 sauts au maximum**. **16 = « infini »** : réseau injoignable. Conséquence : RIP ne convient qu'aux **petits réseaux**, au plus 15 routeurs à la suite entre deux réseaux.",
      ],
      retiens: "Métrique RIP = nombre de sauts. 15 maximum, 16 = injoignable.",
      keys: [
        ["Saut (hop)", "Un routeur traversé : la métrique de RIP."],
        ["Métrique", "Valeur qui sert à choisir le meilleur chemin."],
        ["Métrique 16", "« Infini » pour RIP : réseau injoignable."],
      ],
      ex: [
        { t: "qcm", q: "Quelle est la métrique de RIP ?", o: ["La bande passante", "Le nombre de sauts", "Le délai", "Le coût"], a: 1, why: "RIP compte les routeurs traversés. Le coût basé sur la vitesse, c'est OSPF." },
        { t: "fill", q: "Pour RIP, une métrique de ___ signifie « réseau injoignable ».", a: ["16", "seize"], why: "15 est le maximum utilisable ; 16 vaut l'infini." },
        { t: "qcm", q: "Dans la chaîne R1–R2–R3–R4, R1 possède le réseau N. À combien de sauts R4 voit-il N ?", o: ["1", "2", "3", "4"], a: 2, why: "R1 : 0, R2 : 1, R3 : 2, R4 : 3. Chaque routeur ajoute 1." },
        { t: "qcm", q: "Pourquoi RIP est-il réservé aux petits réseaux ?", o: ["Il ne gère pas le VLSM", "Il est limité à 15 sauts", "Il est payant", "Il ne marche qu'en série"], a: 1, why: "Au-delà de 15 routeurs à la suite, la métrique atteint 16 : injoignable." },
      ],
    },
    {
      id: "j3-vitesse",
      title: "Le défaut de RIP : il ignore la vitesse",
      learn: [
        "RIP ne regarde **pas la vitesse des liens**. Entre A et C, un lien direct à **64 kbit/s** fait 1 saut ; un chemin par B en **1 Gbit/s** fait 2 sauts. RIP choisit le lien à 64 kbit/s, pourtant bien plus lent.",
        "Comme un GPS qui compterait les **carrefours** au lieu des kilomètres : il préfère la vieille route de campagne à l'autoroute.",
        "Autre conséquence : deux chemins au même nombre de sauts valent la même chose pour RIP, même si l'un est une fibre et l'autre une vieille liaison série (TP du jour 6).",
      ],
      retiens: "RIP choisit le moins de routeurs traversés, sans regarder la vitesse.",
      ex: [
        { t: "qcm", q: "A–C en direct à 64 kbit/s (1 saut), ou A–B–C en 1 Gbit/s (2 sauts). Que choisit RIP ?", o: ["A–B–C, plus rapide", "A–C, moins de sauts", "Les deux en partage", "Aucun"], a: 1, why: "RIP ne compte que les sauts : 1 < 2. Il prend le lien lent." },
        { t: "qcm", q: "Une fibre Gigabit et une liaison série relient directement R1 et R2. Pour RIP, ces deux chemins…", o: ["La fibre est meilleure", "Valent la même chose : 1 saut", "La série est meilleure", "Ne sont pas comparables"], a: 1, why: "1 saut chacun. RIP partage même le trafic entre les deux, y compris sur le câble lent." },
        { t: "fill", q: "RIP compte les carrefours au lieu des ___ : il ignore la vitesse des liens.", a: ["kilometres", "kilomètres"], why: "L'analogie du cours : un GPS qui préfère la route de campagne à l'autoroute." },
      ],
    },
    {
      id: "j3-convergence",
      title: "Comment les routeurs apprennent : la convergence",
      learn: [
        "Trois routeurs A – B – C en ligne. A possède N1, C possède N3. Un échange a lieu au plus toutes les 30 secondes.",
        "**Au démarrage** : A connaît N1 (0), B ses liens seulement, C connaît N3 (0). **Après le 1er échange** : B apprend N1 (1 via A) et N3 (1 via C). **Après le 2e échange** : A apprend N3 (2 via B), C apprend N1 (2 via B).",
        "Le principe : quand un routeur reçoit une route d'un voisin, il **ajoute 1** au nombre de sauts et l'inscrit dans sa table **si elle est meilleure**. Quand tout le monde connaît tout, le réseau a **convergé**.",
      ],
      code: `Moment               Table de A          Table de B             Table de C
Au démarrage         N1 (0)              ses liens seulement    N3 (0)
Après 1er échange    N1 (0)              N1 (1 via A), N3 (1)   N3 (0)
Après 2e échange     N1 (0), N3 (2)      N1 (1), N3 (1)         N3 (0), N1 (2)`,
      retiens: "Route reçue d'un voisin : +1 saut, gardée si elle est meilleure. Tout le monde sait tout = convergé.",
      keys: [["Convergence", "État où tous les routeurs connaissent tous les réseaux et ont la même vision."]],
      ex: [
        { t: "qcm", q: "B reçoit de A la route N1 à 0 saut. Comment l'inscrit-il ?", o: ["N1 à 0 saut", "N1 à 1 saut via A", "N1 à 2 sauts", "Il ne l'inscrit pas"], a: 1, why: "Le routeur ajoute 1 au nombre de sauts annoncé : 0 + 1 = 1, via A." },
        { t: "qcm", q: "Après combien d'échanges A connaît-il N3 ?", o: ["0", "1", "2", "3"], a: 2, why: "Au 1er échange, seul B apprend N3. Au 2e, B le répète à A : N3 à 2 sauts via B." },
        { t: "fill", q: "Quand tous les routeurs connaissent tous les réseaux, on dit que le réseau a ___.", a: ["converge", "convergé"], why: "La convergence est l'état stable du routage dynamique." },
        { t: "qcm", q: "B connaît N1 à 1 saut via A. C lui annonce N1 à 3 sauts. Que fait B ?", o: ["Il remplace par 4 sauts via C", "Il garde sa route à 1 saut", "Il garde les deux", "Il supprime N1"], a: 1, why: "La route de C ferait 4 sauts : moins bonne. Elle n'est inscrite que si elle est meilleure." },
      ],
    },
    {
      id: "j3-minuteries",
      title: "Les minuteries de RIP",
      learn: [
        "**Update : 30 s**. Envoi de la table complète aux voisins. **Invalid : 180 s**. Sans nouvelles d'une route, elle est marquée invalide (métrique 16).",
        "**Hold-down : 180 s**. Le routeur se méfie des nouvelles sur une route tombée. **Flush : 240 s**. La route est supprimée de la table.",
        "Ces délais rendent RIP **lent** : après une panne silencieuse, il peut falloir plusieurs minutes pour tout corriger. On peut les modifier avec `timers basic 30 180 180 240` (valeurs par défaut).",
      ],
      code: `R1(config-router)# timers basic 30 180 180 240
!                                update invalid hold-down flush`,
      retiens: "30 s update, 180 s invalid, 180 s hold-down, 240 s flush.",
      keys: [
        ["Update (30 s)", "Intervalle d'envoi de la table complète aux voisins."],
        ["Invalid (180 s)", "Sans nouvelles, la route passe en métrique 16."],
        ["Hold-down (180 s)", "Période de méfiance envers les nouvelles d'une route tombée."],
        ["Flush (240 s)", "Délai avant suppression de la route."],
      ],
      ex: [
        { t: "qcm", q: "Toutes les combien de secondes RIP envoie-t-il ses mises à jour ?", o: ["10", "30", "90", "180"], a: 1, why: "Update = 30 s. 10 s, c'est le Hello d'OSPF." },
        { t: "fill", q: "Après ___ secondes sans nouvelles, une route RIP est supprimée de la table (flush).", a: ["240"], why: "Invalid à 180 s (métrique 16), flush à 240 s (suppression)." },
        { t: "qcm", q: "Que se passe-t-il au bout de 180 s sans nouvelles d'une route ?", o: ["Elle est supprimée", "Elle est marquée invalide (métrique 16)", "Elle passe à 15 sauts", "Elle devient statique"], a: 1, why: "Invalid = 180 s : métrique 16. La suppression vient à 240 s." },
        { t: "qcm", q: "Pourquoi RIP peut-il mettre plusieurs minutes à corriger une panne silencieuse ?", o: ["À cause de ses minuteries longues", "Parce qu'il ignore la vitesse", "Parce qu'il est en broadcast", "Parce qu'il n'a pas de masque"], a: 0, why: "Sans annonce de la panne, il faut attendre invalid (180 s) puis flush (240 s)." },
      ],
    },
    {
      id: "j3-boucles",
      title: "Le danger : le comptage à l'infini",
      learn: [
        "**1. N1 tombe** : A le sait, mais B n'a pas encore reçu la nouvelle. **2. B se trompe** : B dit à A « je connais N1 à 1 saut ! ».",
        "**3. A le croit** : A note N1 à 2 sauts via B, puis B croit A… **4. Jusqu'à 16** : la métrique monte de 1 à chaque échange ; les paquets **tournent en rond**.",
        "Ce phénomène s'appelle le **comptage à l'infini**. RIP a quatre protections contre lui (brique suivante).",
      ],
      retiens: "Comptage à l'infini : deux routeurs se renvoient une route morte, la métrique monte jusqu'à 16.",
      keys: [["Comptage à l'infini", "Boucle où deux routeurs se renvoient une route morte en augmentant la métrique jusqu'à 16."]],
      ex: [
        { t: "qcm", q: "Pourquoi A croit-il B quand N1 est tombé ?", o: ["B ment volontairement", "B n'a pas encore appris la panne et annonce encore N1", "A a une route statique", "B a une meilleure métrique"], a: 1, why: "B répète l'ancienne information ; A, qui a perdu N1, prend cette route à 2 sauts via B." },
        { t: "fill", q: "Ce phénomène s'appelle le comptage à l'___.", a: ["infini"], why: "La métrique monte d'échange en échange jusqu'à 16, l'infini de RIP." },
        { t: "qcm", q: "Pendant le comptage à l'infini, que deviennent les paquets vers N1 ?", o: ["Ils sont livrés", "Ils tournent en rond entre A et B", "Ils partent vers Internet", "Ils sont mis en file d'attente"], a: 1, why: "A envoie à B, B renvoie à A : c'est une boucle de routage." },
      ],
    },
    {
      id: "j3-protections",
      title: "Les quatre protections contre les boucles",
      learn: [
        "**Maximum de 16 sauts** : le comptage s'arrête forcément à 16, la route est alors déclarée morte. **Split horizon** : on ne renvoie **jamais une route au voisin qui nous l'a apprise**. Comme ne pas raconter une rumeur à celui qui vous l'a racontée.",
        "**Poison reverse** : variante plus franche, B annonce N1 à A avec la **métrique 16**, pour dire « ne passe pas par moi ». **Mise à jour déclenchée** (triggered update) : dès qu'un changement arrive, le routeur prévient ses voisins **tout de suite**, sans attendre 30 s.",
      ],
      retiens: "16 max, split horizon, poison reverse, mise à jour déclenchée.",
      keys: [
        ["Split horizon", "Ne jamais renvoyer une route au voisin qui l'a apprise."],
        ["Poison reverse", "Renvoyer la route au voisin qui l'a apprise, mais avec la métrique 16."],
        ["Mise à jour déclenchée", "Prévenir les voisins immédiatement après un changement, sans attendre 30 s."],
      ],
      ex: [
        { t: "qcm", q: "Que fait la règle du split horizon ?", o: ["Elle coupe le réseau en deux", "Elle interdit de renvoyer une route au voisin qui l'a apprise", "Elle limite RIP à 15 sauts", "Elle envoie les mises à jour en multicast"], a: 1, why: "Comme ne pas raconter une rumeur à celui qui vous l'a racontée." },
        { t: "qcm", q: "B annonce N1 à A avec la métrique 16. Quelle protection est-ce ?", o: ["Split horizon", "Poison reverse", "Hold-down", "Mise à jour déclenchée"], a: 1, why: "Le poison reverse renvoie la route empoisonnée (16) pour dire « ne passe pas par moi ». Le split horizon, lui, ne la renvoie pas du tout." },
        { t: "fill", q: "La mise à jour ___ prévient les voisins dès qu'un changement arrive.", a: ["declenchee", "déclenchée", "triggered"], why: "Sans attendre la prochaine update à 30 s. C'est elle qui fait disparaître vite une route coupée (TP 1, partie E)." },
        { t: "qcm", q: "Laquelle n'est PAS une protection de RIP contre les boucles ?", o: ["Le maximum de 16 sauts", "Le split horizon", "Le calcul du coût par la vitesse", "La mise à jour déclenchée"], a: 2, why: "Le coût par la vitesse est le principe d'OSPF. RIP ne regarde pas la vitesse." },
      ],
    },
    {
      id: "j3-chiffres",
      title: "Les chiffres clés de RIP",
      learn: [
        "Métrique : les **sauts**. Maximum : **15 sauts**. Port : **UDP 520**. Distance administrative : **120**.",
        "La distance administrative est la note de confiance d'une source : plus elle est basse, plus le routeur fait confiance. Si une route statique (1) et RIP (120) annoncent le même réseau, le routeur garde **la statique**. Connecté 0, statique 1, OSPF 110, RIP 120.",
        "Sur Cisco, RIP partage le trafic sur **4 chemins de même coût** au maximum par défaut (équilibrage de charge).",
      ],
      retiens: "Sauts, 15 max, UDP 520, distance 120, 4 chemins égaux.",
      keys: [
        ["UDP 520", "Port utilisé par RIP."],
        ["Distance 120", "Distance administrative de RIP sur Cisco."],
        ["Équilibrage de charge", "Partage du trafic entre plusieurs chemins de même coût (4 max par défaut pour RIP)."],
      ],
      ex: [
        { t: "qcm", q: "Quel port utilise RIP ?", o: ["TCP 520", "UDP 520", "UDP 89", "TCP 179"], a: 1, why: "RIP utilise UDP 520, en v1 comme en v2." },
        { t: "fill", q: "La distance administrative de RIP sur Cisco est ___.", a: ["120"], why: "RIP 120, OSPF 110, statique 1, connecté 0." },
        { t: "qcm", q: "RIP et une route statique annoncent le même réseau 192.168.2.0/24. Lequel est utilisé ?", o: ["RIP, qui se met à jour", "La statique, distance 1 < 120", "Les deux en partage", "Le premier configuré"], a: 1, why: "Même réseau : la distance administrative tranche. 1 est plus fiable que 120." },
        { t: "qcm", q: "Deux chemins vers un réseau font chacun 1 saut. Que fait RIP sur Cisco ?", o: ["Il prend le plus rapide", "Il garde les deux et partage le trafic", "Il prend le premier appris", "Il les ignore"], a: 1, why: "Chemins de même coût : RIP en garde jusqu'à 4 et équilibre la charge." },
      ],
    },
    {
      id: "j3-ripv1",
      title: "RIP v1 : un protocole classful",
      learn: [
        "**RIP v1** (RFC 1058, 1988) date d'une époque où les adresses étaient rangées en **classes**, chacune avec un masque implicite : A (1 à 126) /8, B (128 à 191) /16, C (192 à 223) /24.",
        "Le problème : RIP v1 annonce « 172.16.2.0 » **sans le masque**. Le voisin doit le deviner… et il devine mal dès que le réseau est découpé finement.",
        "Analogie : c'est donner une adresse sans le numéro d'appartement. Le facteur trouve l'immeuble, pas la bonne porte.",
      ],
      retiens: "RIP v1 est classful : il n'envoie pas le masque.",
      keys: [["Classful", "Qui raisonne en classes A/B/C et n'envoie pas le masque (RIP v1)."]],
      ex: [
        { t: "qcm", q: "Que manque-t-il dans une annonce RIP v1 ?", o: ["L'adresse du réseau", "Le masque", "Le nombre de sauts", "Le port"], a: 1, why: "RIP v1 n'envoie que l'adresse ; le voisin devine le masque d'après la classe." },
        { t: "fill", q: "RIP v1 est un protocole ___ : il raisonne en classes.", a: ["classful"], why: "Classful = masque implicite selon la classe. RIP v2 est classless." },
        { t: "qcm", q: "RIP v1 annonce 172.16.2.0. Quel masque le voisin suppose-t-il ?", o: ["/24", "/16, car 172 est de classe B", "/25", "/8"], a: 1, why: "172 est entre 128 et 191 : classe B, masque implicite /16. Faux si le réseau est en /25." },
        { t: "qcm", q: "En quelle année et par quelle RFC est défini RIP v1 ?", o: ["RFC 2453, 1998", "RFC 1058, 1988", "RFC 1918, 1996", "RFC 2328, 1998"], a: 1, why: "RIP v1 : RFC 1058 (1988). RIP v2 : RFC 2453 (1998). La RFC 1918 définit les adresses privées." },
      ],
    },
    {
      id: "j3-faiblesses-v1",
      title: "Les cinq faiblesses de RIP v1",
      learn: [
        "**Pas de VLSM** : impossible d'utiliser des masques différents (/25, /26, /30…) dans un même grand réseau. **Résumé automatique forcé** : à la frontière de deux grands réseaux, il annonce « 172.16.0.0 » au lieu de « 172.16.2.0/25 ».",
        "**Réseaux discontinus impossibles** : deux morceaux de 172.16.0.0 séparés par du 10.x, et le routeur du milieu ne sait plus où envoyer.",
        "**Broadcast** : les mises à jour vont vers 255.255.255.255, même les PC les reçoivent. **Pas d'authentification** : un routeur pirate peut injecter de fausses routes.",
      ],
      retiens: "RIP v1 : pas de VLSM, résumé forcé, pas de discontinu, broadcast, pas d'authentification.",
      keys: [
        ["Résumé automatique", "Annonce du réseau de classe entier (ex. 172.16.0.0) au lieu des sous-réseaux, à la frontière de deux grands réseaux."],
        ["Réseau discontinu", "Morceaux d'un même grand réseau de classe séparés par un autre réseau (ex. 172.16.x séparés par du 10.x)."],
      ],
      ex: [
        { t: "qcm", q: "À quelle adresse RIP v1 envoie-t-il ses mises à jour ?", o: ["224.0.0.9", "255.255.255.255", "224.0.0.5", "À chaque voisin en unicast"], a: 1, why: "RIP v1 utilise le broadcast : même les PC reçoivent ces paquets inutiles." },
        { t: "qcm", q: "Deux LAN en 172.16.x sont séparés par des liens en 10.x. Comment appelle-t-on ce réseau ?", o: ["Un réseau résumé", "Un réseau discontinu", "Un réseau flottant", "Un réseau VLSM"], a: 1, why: "Les morceaux de 172.16.0.0 ne se touchent pas : c'est un réseau discontinu, impossible en RIP v1." },
        { t: "fill", q: "Sans authentification, un routeur ___ peut injecter de fausses routes.", a: ["pirate"], why: "RIP v1 accepte toute annonce. RIP v2 ajoute l'authentification (texte ou MD5)." },
        { t: "qcm", q: "À la frontière de deux grands réseaux, RIP v1 annonce 172.16.0.0 au lieu de 172.16.2.0/25. Comment s'appelle ce comportement ?", o: ["Split horizon", "Résumé automatique", "Poison reverse", "Route flottante"], a: 1, why: "Le résumé automatique est forcé en v1 : il n'annonce que le réseau de classe entier." },
      ],
    },
    {
      id: "j3-ripv2",
      title: "RIP v2 : un protocole classless",
      learn: [
        "**RIP v2** (RFC 2453, 1998) **transmet le masque** avec chaque route. C'est la différence principale : **VLSM et CIDR fonctionnent**.",
        "Il envoie en **multicast 224.0.0.9** : seuls les routeurs RIP v2 écoutent. Il permet l'**authentification** (texte clair ou MD5) entre voisins. Son **résumé automatique est désactivable** avec `no auto-summary`, pour les réseaux discontinus.",
        "**Ce qui ne change pas** : la métrique (sauts), la limite de 15 sauts, les minuteries, le port UDP 520 et la distance administrative 120. RIP v2 reste lent et réservé aux petits réseaux.",
      ],
      retiens: "RIP v2 envoie le masque, en multicast 224.0.0.9, avec authentification possible.",
      keys: [
        ["Classless", "Qui envoie le masque avec chaque route : VLSM et CIDR possibles (RIP v2, OSPF)."],
        ["224.0.0.9", "Adresse multicast des mises à jour RIP v2."],
        ["no auto-summary", "Désactive le résumé automatique : les vrais masques sont annoncés."],
      ],
      ex: [
        { t: "qcm", q: "Quelle adresse utilise RIP v2 pour ses mises à jour ?", o: ["255.255.255.255", "224.0.0.9", "224.0.0.5", "0.0.0.0"], a: 1, why: "224.0.0.9 = multicast RIP v2. 255.255.255.255 est le broadcast de RIP v1. 224.0.0.5 est OSPF." },
        { t: "qcm", q: "Qu'est-ce qui ne change PAS entre RIP v1 et RIP v2 ?", o: ["L'envoi du masque", "La limite de 15 sauts", "L'adresse de destination des mises à jour", "L'authentification"], a: 1, why: "Métrique, 15 sauts, minuteries, UDP 520 et distance 120 sont les mêmes." },
        { t: "fill", q: "Pour annoncer les vrais masques en RIP v2, on désactive le résumé avec no ___.", a: ["auto-summary", "auto summary", "autosummary"], why: "Le résumé automatique est actif par défaut en v2 ; no auto-summary le coupe." },
        { t: "qcm", q: "Pourquoi RIP v2 permet-il le VLSM et pas RIP v1 ?", o: ["Il compte mieux les sauts", "Il transmet le masque avec chaque route", "Il utilise TCP", "Il a une distance plus faible"], a: 1, why: "Avec le masque dans l'annonce, le voisin n'a plus à le deviner : /25, /26, /30 passent." },
      ],
    },
    {
      id: "j3-v1-v2",
      title: "RIP v1 contre RIP v2",
      learn: [
        "**Norme** : RFC 1058 (1988) contre RFC 2453 (1998). **Type** : classful contre classless. **Masque dans les annonces** : non / oui. **VLSM / CIDR** : non / oui.",
        "**Envoi** : broadcast 255.255.255.255 / multicast 224.0.0.9. **Authentification** : non / oui (texte ou MD5). **Résumé automatique** : toujours actif / actif par défaut, désactivable. **Réseaux discontinus** : non / oui, avec `no auto-summary`. **Métrique et limite** : sauts, 15 max, pour les deux. **Port** : UDP 520 pour les deux.",
        "**À retenir avant de configurer** : sur un routeur Cisco, si on ne précise rien, RIP **envoie en v1 et accepte v1 et v2**. Il faut donc toujours taper `version 2` et `no auto-summary` sur **tous** les routeurs du réseau.",
      ],
      code: `R1(config-router)# version 2
R1(config-router)# no auto-summary`,
      retiens: "Par défaut Cisco envoie en v1 : taper version 2 et no auto-summary partout.",
      ex: [
        { t: "qcm", q: "Sans `version 2`, comment se comporte RIP sur Cisco ?", o: ["Il envoie et accepte seulement v2", "Il envoie en v1 et accepte v1 et v2", "Il envoie en v2 et accepte v1", "Il refuse tout"], a: 1, why: "Mode par défaut : envoi en v1, réception des deux versions." },
        { t: "qcm", q: "Citez la bonne paire de différences entre v1 et v2.", o: ["v2 envoie le masque et utilise le multicast", "v2 compte la vitesse et n'a pas de limite", "v2 utilise TCP et la distance 110", "v2 interdit le résumé et utilise le broadcast"], a: 0, why: "Masque transmis, multicast, authentification, VLSM : ce sont les apports de v2. Métrique et limite ne changent pas." },
        { t: "fill", q: "Sur Cisco, il faut taper version ___ sur tous les routeurs RIP.", a: ["2", "deux"], why: "Sinon le routeur envoie en v1, sans masque." },
        { t: "qcm", q: "Les réseaux discontinus sont-ils possibles en RIP v2 ?", o: ["Non, jamais", "Oui, avec no auto-summary", "Oui, automatiquement", "Seulement en classe C"], a: 1, why: "Le résumé est actif par défaut en v2 aussi : il faut no auto-summary pour annoncer les vrais sous-réseaux." },
      ],
    },
  ],
});
