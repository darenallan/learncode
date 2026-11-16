/* Jour 1 · L'adresse IPv4, le masque et le VLSM
   (Cours_Adressage_IP_Routage_Statique.pptx, parties 01 et 02, exercices corrigés 1 à 4). */
COURS.day("reseaux", {
  id: "j1",
  label: "Jour 1",
  title: "Adresse IPv4, masque et VLSM",
  summary: "Lire une adresse en binaire, trouver réseau, plage et broadcast avec le nombre magique, savoir si deux machines sont dans le même réseau, découper un réseau en VLSM.",
  bricks: [
    {
      id: "j1-ipv4",
      title: "Une adresse IPv4 : 32 bits, 4 octets",
      learn: [
        "Une adresse IPv4 fait **32 bits**, rangés en **4 octets** de 8 bits. On l'écrit en décimal pointé : `192.168.1.10`. Chaque octet vaut de 0 à 255.",
        "L'adresse a deux parties. La **partie réseau** est identique pour toutes les machines d'un même LAN. La **partie hôte** est unique pour chaque PC. Dans `192.168.1.10/24`, `192.168.1` est la partie réseau et `10` la partie hôte.",
        "La frontière entre les deux n'est pas écrite dans l'adresse : c'est le **masque** qui la donne. Même partie réseau : les machines se parlent directement. Partie réseau différente : il faut passer par un **routeur**.",
      ],
      code: `192      .168      .1        .10
11000000 .10101000 .00000001 .00001010
|------ partie réseau (/24) ------| hôte`,
      retiens: "Même partie réseau : on se parle directement. Partie réseau différente : il faut un routeur.",
      keys: [
        ["Adresse IPv4", "32 bits écrits en 4 octets décimaux (0 à 255)."],
        ["Partie réseau", "Bits communs à toutes les machines d'un même réseau."],
        ["Partie hôte", "Bits qui identifient une machine dans son réseau."],
      ],
      ex: [
        { t: "qcm", q: "Combien de bits contient une adresse IPv4 ?", o: ["8", "32", "64", "128"], a: 1, why: "4 octets de 8 bits = 32 bits. 128 bits, c'est IPv6 ; 8 bits, c'est un seul octet." },
        { t: "qcm", q: "Qu'est-ce qui fixe la frontière entre partie réseau et partie hôte ?", o: ["La classe de l'adresse, toujours", "Le masque", "Le dernier octet", "Le routeur qui a donné l'adresse"], a: 1, why: "La frontière n'est pas dans l'adresse elle-même : c'est le masque qui la donne. Les classes ne servent plus qu'au vocabulaire." },
        { t: "fill", q: "Deux machines dont la partie réseau est différente doivent passer par un ___ pour communiquer.", a: ["routeur"], why: "Un routeur relie des réseaux différents. Un switch ne relie que les machines d'un même LAN." },
        { t: "qcm", q: "Dans `192.168.1.10/24`, quelle est la partie hôte ?", o: ["192.168.1", "10", "1.10", "192"], a: 1, why: "/24 = les 3 premiers octets sont la partie réseau. Il reste le 4e octet, 10, pour l'hôte." },
      ],
    },
    {
      id: "j1-binaire",
      title: "Convertir un octet en binaire",
      learn: [
        "Les 8 bits d'un octet ont chacun un **poids** : `128 64 32 16 8 4 2 1`, de gauche à droite. Un octet vaut la somme des poids des bits à 1.",
        "Pour convertir un nombre en binaire, on prend les poids de gauche à droite et on retire ceux qui tiennent. Exemple du cours : **168 = 128 + 32 + 8**, donc `10101000`.",
        "Quelques valeurs reviennent tout le temps : 192 = `11000000` (128 + 64), 1 = `00000001`, 10 = `00001010` (8 + 2), 255 = `11111111`.",
      ],
      code: `Poids :  128  64  32  16   8   4   2   1
168   :    1   0   1   0   1   0   0   0   → 128 + 32 + 8
10    :    0   0   0   0   1   0   1   0   → 8 + 2`,
      retiens: "Poids d'un octet : 128 64 32 16 8 4 2 1. On additionne ceux qui sont à 1.",
      keys: [["Poids des bits", "128, 64, 32, 16, 8, 4, 2, 1 de gauche à droite dans un octet."]],
      ex: [
        { t: "qcm", q: "Que vaut `11000000` en décimal ?", o: ["128", "192", "224", "96"], a: 1, why: "128 + 64 = 192. 224 serait 11100000 (trois bits à 1)." },
        { t: "qcm", q: "Quelle est l'écriture binaire de 168 ?", o: ["10101000", "10100100", "11001000", "10011000"], a: 0, why: "168 = 128 + 32 + 8 : bits de poids 128, 32 et 8 à 1, soit 10101000." },
        { t: "fill", q: "En binaire, 10 s'écrit 0000___ (complète les 4 derniers bits).", a: ["1010"], why: "10 = 8 + 2 : bits de poids 8 et 2 à 1, donc 00001010." },
        { t: "qcm", q: "Que vaut `11100000` ?", o: ["192", "240", "224", "248"], a: 2, why: "128 + 64 + 32 = 224. C'est l'octet du masque /27." },
        { t: "fill", q: "Convertis 130 en binaire (8 bits) : ___", a: ["10000010", "1000 0010"], why: "130 = 128 + 2 : seuls les bits de poids 128 et 2 sont à 1. C'est l'octet de l'exemple 172.16.45.130." },
      ],
    },
    {
      id: "j1-classes",
      title: "Les classes d'adresses",
      learn: [
        "Avant le CIDR, le **premier octet** d'une adresse disait sa classe, et donc son masque par défaut.",
        "**A** : 1 à 126, masque /8. **B** : 128 à 191, masque /16. **C** : 192 à 223, masque /24. **D** : 224 à 239, multicast. **E** : 240 à 255, expérimental.",
        "Aujourd'hui le masque est libre (**CIDR**) : les classes ne servent plus qu'au vocabulaire. Mais RIP v1 raisonne encore en classes : il faut donc les connaître (jour 3).",
      ],
      retiens: "A 1-126 (/8), B 128-191 (/16), C 192-223 (/24), D multicast, E expérimental.",
      keys: [
        ["Classe A", "1er octet 1 à 126, masque par défaut 255.0.0.0 (/8)."],
        ["Classe B", "1er octet 128 à 191, masque par défaut 255.255.0.0 (/16)."],
        ["Classe C", "1er octet 192 à 223, masque par défaut 255.255.255.0 (/24)."],
        ["CIDR", "Masque libre, écrit /n : les classes ne fixent plus le masque."],
      ],
      ex: [
        { t: "qcm", q: "De quelle classe est `172.16.0.0` ?", o: ["A", "B", "C", "D"], a: 1, why: "172 est entre 128 et 191 : classe B, masque par défaut /16." },
        { t: "qcm", q: "Quel est le masque par défaut d'une adresse en 10.x.x.x ?", o: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "Il n'y en a pas"], a: 0, why: "10 est entre 1 et 126 : classe A, donc /8 = 255.0.0.0." },
        { t: "qcm", q: "À quoi sert la classe D (224 à 239) ?", o: ["Aux réseaux privés", "À la boucle locale", "Au multicast", "Aux tests expérimentaux"], a: 2, why: "D = multicast. RIP v2 utilise justement 224.0.0.9. E est la classe expérimentale." },
        { t: "fill", q: "Une adresse dont le 1er octet est 200 est de classe ___.", a: ["C"], why: "200 est entre 192 et 223 : classe C, masque /24." },
      ],
    },
    {
      id: "j1-speciales",
      title: "Adresses privées et adresses spéciales",
      learn: [
        "La RFC 1918 réserve trois plages **privées**, utilisables dans un réseau interne mais pas sur Internet : `10.0.0.0/8`, `172.16.0.0/12` (de 172.16.0.0 à 172.31.255.255) et `192.168.0.0/16`.",
        "Quelques adresses ont un sens spécial. `127.0.0.1` : la **boucle locale** (la machine elle-même). `169.254.x.x` : la machine **n'a pas reçu de réponse DHCP**. `0.0.0.0` : toute adresse, utilisée pour la **route par défaut**. `255.255.255.255` : la **diffusion locale**.",
      ],
      retiens: "Privées : 10/8, 172.16/12, 192.168/16. Une adresse en 169.254 = pas de DHCP.",
      keys: [
        ["Adresses privées", "10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 (RFC 1918)."],
        ["127.0.0.1", "Boucle locale : la machine elle-même."],
        ["169.254.x.x", "Adresse prise par une machine qui n'a pas eu de réponse DHCP."],
        ["255.255.255.255", "Diffusion locale (broadcast)."],
      ],
      ex: [
        { t: "qcm", q: "Laquelle de ces adresses n'est PAS privée ?", o: ["10.200.1.1", "172.20.5.5", "172.32.0.1", "192.168.50.2"], a: 2, why: "La plage privée en 172 va de 172.16 à 172.31 seulement. 172.32.0.1 est hors du /12." },
        { t: "qcm", q: "Un PC affiche l'adresse 169.254.12.7. Que s'est-il passé ?", o: ["Il est sur Internet", "Il n'a pas reçu de réponse DHCP", "Il est en boucle locale", "Il fait du multicast"], a: 1, why: "169.254.x.x est l'adresse que prend une machine quand aucun serveur DHCP ne lui répond." },
        { t: "fill", q: "La route par défaut utilise l'adresse ___ avec le masque 0.0.0.0.", a: ["0.0.0.0"], why: "0.0.0.0 0.0.0.0 correspond à toute destination : c'est la route par défaut (jour 2)." },
        { t: "qcm", q: "À quoi correspond `127.0.0.1` ?", o: ["La passerelle par défaut", "Le broadcast local", "La machine elle-même", "Le premier routeur"], a: 2, why: "127.0.0.1 est la boucle locale : un ping vers elle teste la pile réseau de la machine, sans sortir." },
      ],
    },
    {
      id: "j1-masque",
      title: "Le masque et la notation CIDR",
      learn: [
        "Le **masque** est une suite de 1 (partie réseau) puis de 0 (partie hôte), **sans jamais les mélanger**. En décimal : `255.255.255.0`. En **CIDR** : `/24`, le nombre de bits à 1.",
        "Avec **h** bits d'hôte, on a **2^h − 2** hôtes utilisables. On retire l'adresse du réseau (la première) et celle du broadcast (la dernière).",
        "Chaque bit de plus au masque divise le bloc par deux : /24 = 256 adresses (254 hôtes), /25 = 128 (126), /26 = 64 (62), /27 = 32 (30), /28 = 16 (14), /29 = 8 (6), /30 = 4 (2).",
      ],
      code: `CIDR  Masque            Bloc  Hôtes
/24   255.255.255.0     256   254
/25   255.255.255.128   128   126
/26   255.255.255.192    64    62
/27   255.255.255.224    32    30
/28   255.255.255.240    16    14
/29   255.255.255.248     8     6
/30   255.255.255.252     4     2`,
      retiens: "Hôtes utilisables = 2^h − 2 (on retire réseau et broadcast).",
      keys: [
        ["Masque", "Suite de 1 puis de 0 qui sépare réseau et hôtes."],
        ["Notation CIDR", "/n = nombre de bits à 1 dans le masque."],
        ["2^h − 2", "Nombre d'hôtes utilisables avec h bits d'hôte."],
      ],
      ex: [
        { t: "qcm", q: "Quel masque correspond à /26 ?", o: ["255.255.255.128", "255.255.255.192", "255.255.255.224", "255.255.255.240"], a: 1, why: "/26 = 24 + 2 bits : le 4e octet vaut 128 + 64 = 192." },
        { t: "qcm", q: "Combien d'hôtes utilisables dans un /27 ?", o: ["32", "30", "27", "62"], a: 1, why: "5 bits d'hôte : 2^5 − 2 = 30. 32 est la taille du bloc, réseau et broadcast compris." },
        { t: "fill", q: "Le masque d'un /30 s'écrit 255.255.255.___", a: ["252"], why: "/30 = 6 bits à 1 dans le dernier octet : 128+64+32+16+8+4 = 252. Erreur fréquente : écrire 255.255.255.0 sur un lien /30." },
        { t: "qcm", q: "Lequel de ces masques est invalide ?", o: ["255.255.240.0", "255.255.255.248", "255.255.0.255", "255.192.0.0"], a: 2, why: "Un masque, c'est des 1 puis des 0, sans mélange. 255.255.0.255 remet des 1 après des 0." },
        { t: "fill", q: "Avec 12 bits d'hôte, on a 2^12 − 2 = ___ hôtes utilisables (sans espace).", a: ["4094"], why: "2^12 = 4096, moins le réseau et le broadcast. C'est le /20 de l'exemple 10.20.75.9/20." },
      ],
    },
    {
      id: "j1-quatre-adresses",
      title: "Les quatre adresses d'un réseau",
      learn: [
        "Tout réseau a quatre adresses à connaître. **L'adresse réseau** : bits d'hôte tous à 0, elle nomme le réseau. **La première utilisable** : adresse réseau + 1, souvent le routeur.",
        "**La dernière utilisable** : broadcast − 1. **Le broadcast** : bits d'hôte tous à 1, il atteint tout le réseau.",
        "L'adresse réseau et le broadcast ne se donnent jamais à un PC : c'est pour cela qu'on retire 2 au nombre d'adresses du bloc.",
      ],
      retiens: "Réseau = hôte à 0, broadcast = hôte à 1 ; la plage est entre les deux.",
      keys: [
        ["Adresse réseau", "Bits d'hôte tous à 0 : nomme le réseau."],
        ["Broadcast", "Bits d'hôte tous à 1 : atteint toutes les machines du réseau."],
        ["Plage utilisable", "De réseau + 1 à broadcast − 1."],
      ],
      ex: [
        { t: "qcm", q: "Dans un réseau, les bits d'hôte sont tous à 1. Quelle adresse est-ce ?", o: ["L'adresse réseau", "La passerelle", "Le broadcast", "La dernière utilisable"], a: 2, why: "Hôte tout à 1 = broadcast. Hôte tout à 0 = adresse réseau. La dernière utilisable est broadcast − 1." },
        { t: "qcm", q: "Le réseau 192.168.1.0/24 a pour broadcast 192.168.1.255. Quelle est la dernière adresse utilisable ?", o: ["192.168.1.255", "192.168.1.254", "192.168.1.253", "192.168.1.1"], a: 1, why: "Dernière utilisable = broadcast − 1 = .254." },
        { t: "fill", q: "La première adresse utilisable vaut l'adresse réseau + ___.", a: ["1", "un"], why: "Exemple : réseau 192.168.1.0, première utilisable 192.168.1.1, souvent donnée au routeur." },
        { t: "qcm", q: "Pourquoi un /30 n'a-t-il que 2 hôtes alors que son bloc fait 4 ?", o: ["Le routeur en garde deux", "Le réseau et le broadcast ne sont pas utilisables", "Les deux premières sont réservées au DHCP", "C'est une limite de Cisco"], a: 1, why: "4 adresses − l'adresse réseau − le broadcast = 2. Juste assez pour un lien entre deux routeurs." },
      ],
    },
    {
      id: "j1-et-logique",
      title: "Méthode 1 : le ET logique",
      learn: [
        "Pour trouver l'adresse réseau, on fait un **ET logique** bit à bit entre l'adresse et le masque. Règle : **1 ET 1 = 1**, tout le reste donne 0.",
        "Exemple du cours : `172.16.45.130/26`. Les trois premiers octets du masque valent 255, ils ne changent rien : seul le 4e octet est à calculer. 130 = `1000 0010`, 192 = `1100 0000`, le ET donne `1000 0000` = **128**. Adresse réseau : **172.16.45.128**.",
        "Pour le broadcast, on met les bits d'hôte à 1 : `1011 1111` = **191**, donc 172.16.45.191. Plage : .129 à .190, soit **62 hôtes**.",
      ],
      code: `Adresse  130 = 1000 0010
Masque   192 = 1100 0000
---------------------------
ET           = 1000 0000 = 128   → réseau 172.16.45.128
Hôte à 1     = 1011 1111 = 191   → broadcast 172.16.45.191`,
      retiens: "Adresse ET masque = adresse réseau. Bits d'hôte à 1 = broadcast.",
      keys: [["ET logique", "Opération bit à bit : 1 ET 1 = 1, sinon 0. Adresse ET masque = adresse réseau."]],
      ex: [
        { t: "qcm", q: "Que vaut 1 ET 0 ?", o: ["1", "0", "10", "Ça dépend du masque"], a: 1, why: "Seul 1 ET 1 donne 1. Tout le reste donne 0." },
        { t: "qcm", q: "Pour 172.16.45.130/26, pourquoi ne calcule-t-on que le 4e octet ?", o: ["Parce que c'est une classe B", "Parce que les 3 premiers octets du masque valent 255", "Parce que 130 est pair", "Parce qu'on cherche le broadcast"], a: 1, why: "255 = 11111111 : le ET recopie l'octet tel quel. Seul l'octet où le masque n'est pas 255 change." },
        { t: "fill", q: "130 ET 192 = ___ (en décimal).", a: ["128"], why: "1000 0010 ET 1100 0000 = 1000 0000 = 128." },
        { t: "qcm", q: "Calcule l'adresse réseau de `192.168.1.100/26` avec le ET (100 = 0110 0100).", o: ["192.168.1.0", "192.168.1.64", "192.168.1.96", "192.168.1.100"], a: 1, why: "0110 0100 ET 1100 0000 = 0100 0000 = 64. Réseau 192.168.1.64, broadcast .127." },
      ],
    },
    {
      id: "j1-nombre-magique",
      title: "Méthode 2 : le nombre magique",
      learn: [
        "C'est la méthode à utiliser en examen : plus rapide et moins d'erreurs que le binaire. **1.** Repérer l'**octet intéressant** : le premier octet du masque qui n'est ni 255 ni 0. **2.** **Nombre magique = 256 − cet octet** : c'est la taille du bloc.",
        "**3.** Lister ses multiples : les réseaux commencent là. **4.** Réseau = le multiple juste en dessous de l'adresse ; broadcast = le multiple suivant − 1.",
        "Exemple : `172.16.45.130/26`. Masque 255.255.255.192, octet intéressant le 4e. 256 − 192 = **64**. Multiples : 0, 64, 128, 192. 130 tombe dans le bloc qui commence à **128**. Réseau .128, plage .129 à .190, broadcast .191, 62 hôtes.",
      ],
      code: `172.16.45.130/26   masque 255.255.255.192
256 − 192 = 64      blocs : 0 | 64 | 128 | 192
130 est dans [128 ; 191]
Réseau 172.16.45.128   plage .129 à .190   broadcast .191`,
      retiens: "Nombre magique = 256 − octet du masque. Réseau = multiple juste en dessous.",
      keys: [
        ["Octet intéressant", "Premier octet du masque qui n'est ni 255 ni 0."],
        ["Nombre magique", "256 − octet intéressant du masque : la taille du bloc."],
      ],
      ex: [
        { t: "qcm", q: "Quel est le nombre magique d'un masque 255.255.255.224 ?", o: ["32", "24", "224", "16"], a: 0, why: "256 − 224 = 32. Les réseaux commencent à 0, 32, 64, 96…" },
        { t: "fill", q: "Exercice corrigé 1 : pour 192.168.5.77/27, l'adresse réseau est 192.168.5.___", a: ["64"], why: "Magique 32 : 64 ≤ 77 < 96. Réseau .64, broadcast .95, plage .65 à .94, 30 hôtes." },
        { t: "fill", q: "Toujours 192.168.5.77/27 : le broadcast est 192.168.5.___", a: ["95"], why: "Multiple suivant 96, moins 1 = 95." },
        { t: "qcm", q: "Pour 192.168.5.77/27, combien d'hôtes utilisables ?", o: ["32", "30", "62", "14"], a: 1, why: "/27 = 5 bits d'hôte : 2^5 − 2 = 30." },
        { t: "qcm", q: "Applique la méthode à `10.1.1.200/28`. Quelle est la plage utilisable ?", o: ["10.1.1.193 à 10.1.1.206", "10.1.1.201 à 10.1.1.214", "10.1.1.192 à 10.1.1.207", "10.1.1.197 à 10.1.1.210"], a: 0, why: "Masque .240, magique 16. Multiples : …, 192, 208. 200 est dans le bloc 192. Réseau .192, broadcast .207, plage .193 à .206." },
      ],
    },
    {
      id: "j1-octet-milieu",
      title: "Quand l'octet intéressant est au milieu",
      learn: [
        "Le nombre magique marche aussi quand l'octet intéressant n'est pas le dernier. Exemple du cours : `10.20.75.9/20`. Masque 255.255.**240**.0, octet intéressant le **3e**. Magique 256 − 240 = **16**. Multiples : 0, 16, 32, 48, 64, 80… 75 est entre 64 et 80.",
        "**Le piège** : les octets à droite de l'octet intéressant passent à **0 pour le réseau** et à **255 pour le broadcast**. Réseau 10.20.64.0, première 10.20.64.1, dernière 10.20.79.254, broadcast 10.20.79.255.",
        "Hôtes : 32 − 20 = 12 bits d'hôte, donc 2^12 − 2 = **4 094**.",
      ],
      code: `10.20.75.9/20     masque 255.255.240.0  (octet intéressant : le 3e)
256 − 240 = 16    75 est dans [64 ; 79]
Réseau      10.20.64.0
Première    10.20.64.1
Dernière    10.20.79.254
Broadcast   10.20.79.255     Hôtes : 2^12 − 2 = 4 094`,
      retiens: "À droite de l'octet intéressant : 0 pour le réseau, 255 pour le broadcast.",
      ex: [
        { t: "qcm", q: "Pour 10.20.75.9/20, quel est le broadcast ?", o: ["10.20.75.255", "10.20.79.255", "10.20.80.255", "10.20.64.255"], a: 1, why: "Bloc 64 à 79 sur le 3e octet, puis 255 sur le 4e : 10.20.79.255. 10.20.75.255 oublie le bloc." },
        { t: "fill", q: "Exercice corrigé 2 : pour 172.20.130.5/18, l'adresse réseau est 172.20.___.0", a: ["128"], why: "/18 : 3e octet du masque = 192, magique 64. Multiples 0, 64, 128, 192 : 130 est dans le bloc 128." },
        { t: "qcm", q: "Toujours 172.20.130.5/18 : quel est le broadcast ?", o: ["172.20.191.255", "172.20.130.255", "172.20.192.255", "172.20.128.255"], a: 0, why: "Multiple suivant 192, moins 1 = 191 sur le 3e octet, puis 255 sur le 4e." },
        { t: "fill", q: "172.20.130.5/18 a 14 bits d'hôte, soit ___ hôtes utilisables (sans espace).", a: ["16382"], why: "2^14 = 16 384, moins 2 = 16 382." },
        { t: "qcm", q: "Quelle est la première adresse utilisable de 10.20.75.9/20 ?", o: ["10.20.75.1", "10.20.64.0", "10.20.64.1", "10.20.0.1"], a: 2, why: "Réseau 10.20.64.0, donc première = 10.20.64.1. Le .0 est l'adresse réseau elle-même." },
      ],
    },
    {
      id: "j1-meme-reseau",
      title: "Même réseau ou pas ?",
      learn: [
        "Pour savoir si deux machines se parlent sans routeur, on **calcule l'adresse réseau de chacune** et on les compare. Si elles sont égales : même réseau. Sinon : il faut un routeur.",
        "Exemple du cours : `172.16.45.130/26` et `172.16.45.200/26`. Blocs de 64 : 130 est dans le bloc .128, 200 dans le bloc .192. Deux réseaux différents : il faut un routeur entre elles.",
        "Le piège : deux adresses qui se ressemblent (même début, nombres proches) peuvent être dans deux blocs différents dès que le masque est plus long que /24.",
      ],
      retiens: "On compare les adresses réseau calculées, pas les adresses elles-mêmes.",
      ex: [
        { t: "qcm", q: "Exercice corrigé 3 : 10.0.0.14/29 et 10.0.0.17/29 communiquent-ils sans routeur ?", o: ["Oui, ils sont proches", "Non : .14 est dans 10.0.0.8/29, .17 dans 10.0.0.16/29", "Oui, c'est le même /24", "Non, une adresse /29 ne peut pas communiquer"], a: 1, why: "Blocs de 8 : 8 à 15, puis 16 à 23. Les deux adresses sont dans deux blocs différents." },
        { t: "qcm", q: "172.16.45.130/26 et 172.16.45.150/26 sont-ils dans le même réseau ?", o: ["Oui, tous deux dans le bloc .128", "Non, 150 est dans le bloc .192", "Non, il faut un /24", "On ne peut pas savoir"], a: 0, why: "Blocs de 64 : 128 à 191. 130 et 150 y sont tous les deux." },
        { t: "fill", q: "Pour savoir si deux machines sont dans le même réseau, on compare leurs adresses ___.", a: ["reseau", "réseau", "de reseau", "de réseau"], why: "Ce sont les adresses réseau calculées qui comptent, pas la ressemblance des adresses." },
        { t: "qcm", q: "PC1 = 192.168.1.60/26 et PC2 = 192.168.1.70/26. Que se passe-t-il quand PC1 envoie à PC2 ?", o: ["Il envoie directement, même réseau", "Il envoie à sa passerelle, réseaux différents", "Il diffuse en broadcast", "L'envoi est impossible"], a: 1, why: "Blocs de 64 : 60 est dans le bloc 0, 70 dans le bloc 64. Réseaux différents : PC1 passe par sa passerelle." },
      ],
    },
    {
      id: "j1-decoupage-fixe",
      title: "Le découpage à masque fixe",
      learn: [
        "Emprunter **n bits** à la partie hôte donne **2^n sous-réseaux** de même taille. Exemple du cours : 192.168.1.0/24 découpé en 4 → 2 bits empruntés → **/26**, blocs de 64.",
        "On obtient 192.168.1.0/26 (.1 à .62, broadcast .63), .64/26 (.65 à .126, .127), .128/26 (.129 à .190, .191) et .192/26 (.193 à .254, .255).",
        "**La limite** : tous les blocs font 62 hôtes. Un lien entre deux routeurs n'a besoin que de 2 adresses : il en gaspille 60. La solution : donner à chaque sous-réseau un masque adapté à sa taille. C'est le **VLSM**.",
      ],
      code: `192.168.1.0/24 en 4 sous-réseaux → /26
1  192.168.1.0/26     .1   à .62    broadcast .63
2  192.168.1.64/26    .65  à .126   broadcast .127
3  192.168.1.128/26   .129 à .190   broadcast .191
4  192.168.1.192/26   .193 à .254   broadcast .255`,
      retiens: "n bits empruntés = 2^n sous-réseaux, tous de la même taille.",
      keys: [["Sous-réseau", "Morceau d'un réseau obtenu en empruntant des bits à la partie hôte."]],
      ex: [
        { t: "qcm", q: "On découpe un /24 en 8 sous-réseaux égaux. Quel masque obtient-on ?", o: ["/25", "/26", "/27", "/28"], a: 2, why: "8 = 2^3 : 3 bits empruntés, 24 + 3 = /27." },
        { t: "fill", q: "Emprunter n bits à la partie hôte donne 2^___ sous-réseaux.", a: ["n"], why: "Chaque bit emprunté double le nombre de sous-réseaux." },
        { t: "qcm", q: "Quel est le défaut du découpage à masque fixe ?", o: ["Il ne marche qu'en classe C", "Tous les blocs ont la même taille et on gaspille des adresses", "Il interdit le routage", "Il demande un routeur par hôte"], a: 1, why: "Un lien WAN qui a besoin de 2 adresses reçoit 62 adresses en /26 : 60 sont perdues." },
        { t: "qcm", q: "192.168.1.0/24 découpé en 4. Quel est le broadcast du 3e sous-réseau ?", o: ["192.168.1.127", "192.168.1.191", "192.168.1.190", "192.168.1.255"], a: 1, why: "3e bloc de 64 : 128 à 191. Le broadcast est .191, la dernière utilisable .190." },
      ],
    },
    {
      id: "j1-vlsm-methode",
      title: "Le VLSM en quatre étapes",
      learn: [
        "Le **VLSM** donne à chaque sous-réseau un masque adapté à son besoin. Méthode : **1. Lister** les besoins en hôtes. **2. Trier** du plus grand au plus petit (la règle d'or). **3. Choisir** le plus petit bloc où bloc − 2 ≥ besoin. **4. Placer** à la première adresse libre, puis passer au suivant.",
        "Pourquoi trier ? Si on place les petits blocs d'abord, les gros ne tombent plus sur une frontière valide : un /25 doit commencer à .0 ou .128, pas n'importe où.",
        "Tailles de bloc à connaître (hôtes utilisables entre parenthèses) : /30 = 4 (2), /29 = 8 (6), /28 = 16 (14), /27 = 32 (30), /26 = 64 (62), /25 = 128 (126), /24 = 256 (254).",
      ],
      retiens: "VLSM : trier du plus grand au plus petit, puis donner à chacun le plus petit bloc suffisant.",
      keys: [["VLSM", "Masque de longueur variable : chaque sous-réseau reçoit un masque adapté à sa taille."]],
      ex: [
        { t: "qcm", q: "Quelle est la règle d'or du VLSM ?", o: ["Placer les liens WAN en premier", "Trier les besoins du plus grand au plus petit", "Utiliser le même masque partout", "Commencer par la fin de la plage"], a: 1, why: "Les gros blocs d'abord : sinon ils ne tombent plus sur une frontière valide." },
        { t: "qcm", q: "Un LAN a besoin de 25 hôtes. Quel masque choisir ?", o: ["/26", "/27", "/28", "/29"], a: 1, why: "/28 = 14 hôtes, trop peu. /27 = 30 hôtes ≥ 25 : c'est le plus petit bloc suffisant." },
        { t: "fill", q: "Un lien entre deux routeurs (2 hôtes) prend un masque /___", a: ["30"], why: "/30 : bloc de 4, 2 hôtes utilisables. Exactement ce qu'il faut." },
        { t: "qcm", q: "Un LAN a besoin de 62 hôtes. Quel masque ?", o: ["/25", "/26", "/27", "/24"], a: 1, why: "/26 = 2^6 − 2 = 62 hôtes : pile assez. Le test est bloc − 2 ≥ besoin." },
        { t: "qcm", q: "Un LAN a besoin de 14 hôtes, un autre de 15. Quels masques ?", o: ["/28 et /28", "/28 et /27", "/27 et /27", "/29 et /28"], a: 1, why: "/28 donne 14 hôtes : bon pour 14, trop juste pour 15. Le second passe en /27 (30)." },
      ],
    },
    {
      id: "j1-vlsm-exemple",
      title: "Exemple VLSM : 192.168.10.0/24",
      learn: [
        "Besoins de l'exemple : **Ventes 100**, **Admin 50**, **Tech 20**, et deux liens **WAN** à 2 hôtes. On place du plus grand au plus petit.",
        "Ventes : /25, 192.168.10.0, plage .1 à .126, broadcast .127. Admin : /26, 192.168.10.128, .129 à .190, broadcast .191. Tech : /27, 192.168.10.192, .193 à .222, broadcast .223.",
        "WAN 1 : /30, 192.168.10.224, .225 à .226, broadcast .227. WAN 2 : /30, 192.168.10.228, .229 à .230, broadcast .231. Il reste **24 adresses libres** (.232 à .255). Avec un masque fixe /25, on n'aurait pu créer que 2 réseaux.",
      ],
      code: `Réseau  Besoin  Masque  Adresse réseau    Plage          Broadcast
Ventes   100    /25     192.168.10.0      .1 à .126      .127
Admin     50    /26     192.168.10.128    .129 à .190    .191
Tech      20    /27     192.168.10.192    .193 à .222    .223
WAN 1      2    /30     192.168.10.224    .225 à .226    .227
WAN 2      2    /30     192.168.10.228    .229 à .230    .231
Libre : .232 à .255`,
      retiens: "Chaque bloc commence juste après le broadcast du précédent.",
      ex: [
        { t: "qcm", q: "Dans l'exemple, pourquoi Ventes (100 hôtes) reçoit-il un /25 ?", o: ["/26 ne donne que 62 hôtes", "C'est le premier de la liste", "/25 est le masque par défaut", "Pour garder de la place"], a: 0, why: "/26 = 62 < 100. /25 = 126 ≥ 100 : c'est le plus petit bloc suffisant." },
        { t: "fill", q: "Le réseau Admin commence en 192.168.10.___", a: ["128"], why: "Ventes occupe .0 à .127 ; le bloc suivant commence à .128." },
        { t: "qcm", q: "Quelle est l'adresse réseau du WAN 2 ?", o: ["192.168.10.224", "192.168.10.228", "192.168.10.232", "192.168.10.230"], a: 1, why: "WAN 1 occupe .224 à .227. WAN 2 commence à .228." },
        { t: "qcm", q: "Combien d'adresses restent libres après le plan ?", o: ["24", "32", "16", "0"], a: 0, why: "Le dernier broadcast est .231 : il reste .232 à .255, soit 24 adresses." },
      ],
    },
    {
      id: "j1-vlsm-exercice",
      title: "Exercice VLSM : 172.16.0.0/24",
      learn: [
        "Exercice corrigé 4 : à partir de **172.16.0.0/24**, adresser **LAN A (60 hôtes)**, **LAN B (25)**, **LAN C (10)** et **trois liens WAN** entre routeurs. Fais-le sur papier avant de lire la suite.",
        "Corrigé, du plus grand au plus petit. LAN A : /26, 172.16.0.0, .1 à .62, broadcast .63. LAN B : /27, 172.16.0.64, .65 à .94, broadcast .95. LAN C : /28, 172.16.0.96, .97 à .110, broadcast .111.",
        "WAN 1 : /30, 172.16.0.112 (.113 à .114, broadcast .115). WAN 2 : 172.16.0.116 (.117 à .118, .119). WAN 3 : 172.16.0.120 (.121 à .122, .123). Il reste 172.16.0.124 à .255 de libre.",
      ],
      code: `Réseau  Besoin  Masque  Adresse réseau  Plage         Broadcast
LAN A     60    /26     172.16.0.0      .1 à .62      .63
LAN B     25    /27     172.16.0.64     .65 à .94     .95
LAN C     10    /28     172.16.0.96     .97 à .110    .111
WAN 1      2    /30     172.16.0.112    .113 à .114   .115
WAN 2      2    /30     172.16.0.116    .117 à .118   .119
WAN 3      2    /30     172.16.0.120    .121 à .122   .123`,
      retiens: "Toujours : trier, choisir le plus petit bloc, placer juste après le précédent.",
      ex: [
        { t: "qcm", q: "Quel masque pour LAN C (10 hôtes) ?", o: ["/27", "/28", "/29", "/30"], a: 1, why: "/29 = 6 hôtes, trop peu. /28 = 14 ≥ 10." },
        { t: "fill", q: "LAN B commence en 172.16.0.___", a: ["64"], why: "LAN A (/26) occupe .0 à .63 ; LAN B commence juste après, à .64." },
        { t: "fill", q: "Le broadcast de LAN C est 172.16.0.___", a: ["111"], why: "LAN C = 172.16.0.96/28, bloc de 16 : .96 à .111." },
        { t: "qcm", q: "Quelle est la plage utilisable du WAN 3 ?", o: ["172.16.0.117 à .118", "172.16.0.121 à .122", "172.16.0.120 à .123", "172.16.0.125 à .126"], a: 1, why: "WAN 3 = 172.16.0.120/30 : réseau .120, broadcast .123, utilisables .121 et .122." },
        { t: "qcm", q: "Erreur d'un élève : il place les 3 WAN d'abord (.0, .4, .8), puis LAN A à .12/26. Pourquoi c'est faux ?", o: ["Un /26 doit commencer sur un multiple de 64", "Les WAN doivent être en /29", "LAN A n'a besoin que d'un /27", "Rien, c'est correct"], a: 0, why: "Un /26 commence à .0, .64, .128 ou .192. En plaçant les petits blocs d'abord, LAN A ne tombe plus sur une frontière valide." },
      ],
    },
  ],
});
