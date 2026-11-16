/* Jour 2 · LAN, passerelle et routage statique
   (Cours_Adressage_IP_Routage_Statique.pptx, parties 03 à 05, exercices corrigés 5 et 6). */
COURS.day("reseaux", {
  id: "j2",
  label: "Jour 2",
  title: "LAN et routage statique",
  summary: "Switch ou routeur, passerelle par défaut, trajet d'un paquet, lecture de la table de routage, commande ip route sur 2 puis 3 routeurs Cisco, vérification et dépannage.",
  bricks: [
    {
      id: "j2-switch-routeur",
      title: "Commutateur ou routeur ?",
      learn: [
        "Le **commutateur (switch)** travaille en **couche 2** (liaison). Il lit l'adresse **MAC** et relie les machines d'un même LAN. Sa table : **port ↔ adresse MAC**. Il transmet un broadcast sur tous ses ports.",
        "Le **routeur** travaille en **couche 3** (réseau). Il lit l'adresse **IP** et relie des **réseaux différents**. Sa table de routage : **réseau ↔ sortie**. Il **bloque** le broadcast : chaque interface est un domaine séparé.",
        "**À retenir** : une interface de routeur = un réseau IP. Deux interfaces d'un même routeur ne sont jamais dans le même réseau.",
      ],
      retiens: "Switch : MAC, même LAN. Routeur : IP, réseaux différents. Une interface de routeur = un réseau.",
      keys: [
        ["Commutateur (switch)", "Équipement de couche 2 : relie les machines d'un même LAN grâce aux adresses MAC."],
        ["Routeur", "Équipement de couche 3 : relie des réseaux IP différents."],
        ["Table MAC", "Table du switch : port ↔ adresse MAC."],
      ],
      ex: [
        { t: "qcm", q: "Quelle adresse lit un switch pour transmettre une trame ?", o: ["L'adresse IP", "L'adresse MAC", "Le masque", "Le nom d'hôte"], a: 1, why: "Le switch est en couche 2 : il lit la MAC. Le routeur, en couche 3, lit l'IP." },
        { t: "qcm", q: "Que fait un routeur d'un broadcast reçu sur une interface ?", o: ["Il le recopie sur toutes ses interfaces", "Il le bloque", "Il l'envoie à sa passerelle", "Il le transforme en multicast"], a: 1, why: "Chaque interface de routeur est un domaine de broadcast séparé. Le switch, lui, le transmet sur tous ses ports." },
        { t: "fill", q: "Un routeur travaille en couche ___ du modèle OSI.", a: ["3", "trois", "reseau", "réseau"], why: "Couche 3 = réseau (IP). Le switch est en couche 2 (liaison)." },
        { t: "qcm", q: "Un élève configure G0/0 = 192.168.1.1/24 et G0/1 = 192.168.1.2/24 sur le même routeur. Est-ce correct ?", o: ["Oui, deux interfaces peuvent partager un réseau", "Non : une interface de routeur = un réseau IP", "Oui, si on ajoute une route statique", "Non, il faut un /30"], a: 1, why: "Deux interfaces d'un même routeur ne sont jamais dans le même réseau. Cisco refuse d'ailleurs l'adresse (chevauchement)." },
      ],
    },
    {
      id: "j2-passerelle",
      title: "La passerelle par défaut",
      learn: [
        "Chaque machine reçoit une **adresse**, un **masque** et l'adresse de sa **passerelle** : l'interface du routeur qui touche son LAN.",
        "Avant chaque envoi, la machine compare. **Même réseau** : envoi direct au destinataire. **Réseau différent** : envoi à la passerelle, qui s'occupe de la suite.",
        "Configuration IP de PC1 dans l'exemple : adresse 192.168.1.10, masque 255.255.255.0, passerelle **192.168.1.1**, c'est-à-dire l'interface G0/0 de R1. Sans passerelle, un PC ne peut parler qu'à son propre réseau.",
      ],
      code: `Configuration IP de PC1
Adresse IP   192.168.1.10
Masque       255.255.255.0
Passerelle   192.168.1.1   (= interface G0/0 de R1)`,
      retiens: "La passerelle est l'interface du routeur côté LAN. Sans elle, le PC reste enfermé dans son réseau.",
      keys: [["Passerelle par défaut", "Adresse de l'interface du routeur sur le LAN du PC ; le PC lui envoie tout ce qui sort de son réseau."]],
      ex: [
        { t: "qcm", q: "Quelle adresse donne-t-on comme passerelle à PC1 (192.168.1.10/24) ?", o: ["L'adresse du switch", "L'interface du routeur sur 192.168.1.0/24", "L'adresse de PC2", "L'interface série du routeur"], a: 1, why: "La passerelle est l'interface du routeur qui touche le LAN du PC : ici 192.168.1.1 (G0/0 de R1)." },
        { t: "qcm", q: "PC1 veut joindre 192.168.1.20 (même /24). À qui envoie-t-il ?", o: ["À sa passerelle", "Directement à 192.168.1.20", "En broadcast à tout le monde", "Au routeur R2"], a: 1, why: "Même réseau : envoi direct. La passerelle ne sert que pour un réseau différent." },
        { t: "fill", q: "Un PC envoie à sa ___ tout paquet destiné à un autre réseau.", a: ["passerelle", "passerelle par defaut", "passerelle par défaut", "gateway"], why: "Sans passerelle (ou avec une passerelle fausse), le PC ne sort pas de son réseau. C'est une erreur fréquente du dépannage." },
        { t: "qcm", q: "Le routeur pingue PC2, mais PC2 ne pingue rien hors de son LAN. Cause la plus probable ?", o: ["Route statique manquante sur R1", "Passerelle absente ou fausse sur PC2", "Interface du routeur en shutdown", "Masque /30 faux"], a: 1, why: "Le routeur joint PC2, donc le lien et l'adresse marchent. Si PC2 ne sort pas, c'est sa passerelle." },
      ],
    },
    {
      id: "j2-trajet",
      title: "Le trajet d'un paquet de PC1 à PC2",
      learn: [
        "Topologie : PC1 (192.168.1.10) — R1 — lien 10.0.0.0/30 — R2 — PC2 (192.168.2.10). **1.** PC1 voit que 192.168.2.10 n'est pas dans son réseau : il envoie à sa passerelle R1, dont il trouve la MAC par **ARP**.",
        "**2.** R1 lit l'IP de destination et cherche dans sa table un réseau qui la contient. **3.** R1 trouve 192.168.2.0/24 via 10.0.0.2 et transmet à R2. **4.** R2 a ce réseau en direct sur G0/0 : il livre le paquet à PC2.",
        "**5.** PC2 répond : **R2 doit aussi connaître le chemin vers 192.168.1.0/24**. Les adresses IP restent les mêmes de bout en bout, alors que les adresses MAC changent à chaque saut.",
      ],
      retiens: "L'IP reste la même de bout en bout ; la MAC change à chaque saut. Et le retour doit aussi être routé.",
      keys: [["ARP", "Protocole qui trouve l'adresse MAC correspondant à une adresse IP du même réseau."]],
      ex: [
        { t: "qcm", q: "Comment PC1 trouve-t-il l'adresse MAC de sa passerelle ?", o: ["Par DHCP", "Par ARP", "Par la table de routage", "Par le switch"], a: 1, why: "ARP traduit une IP du même réseau en adresse MAC." },
        { t: "qcm", q: "Pendant le trajet de PC1 à PC2, qu'est-ce qui change à chaque saut ?", o: ["L'IP de destination", "L'IP source", "Les adresses MAC", "Rien du tout"], a: 2, why: "Les IP source et destination restent les mêmes de bout en bout. Les MAC sont refaites à chaque lien." },
        { t: "qcm", q: "R1 a une route vers 192.168.2.0/24, mais R2 n'en a pas vers 192.168.1.0/24. Que donne un ping de PC1 vers PC2 ?", o: ["Il marche", "La requête arrive mais la réponse ne revient pas", "La requête ne part pas", "Il marche une fois sur deux"], a: 1, why: "R1 sait aller vers PC2, mais R2 ne sait pas renvoyer la réponse vers 192.168.1.0/24. Le retour n'est pas automatique." },
        { t: "fill", q: "Quand R2 a 192.168.2.0/24 en direct sur G0/0, on dit que ce réseau est directement ___.", a: ["connecte", "connecté"], why: "Un réseau branché sur une interface est « directly connected » : lettre C dans la table." },
      ],
    },
    {
      id: "j2-statique-dynamique",
      title: "Routage statique ou dynamique",
      learn: [
        "Un routeur ne connaît au départ que les **réseaux branchés sur ses interfaces**. Une **route statique** lui indique, à la main, par quel voisin joindre un réseau distant.",
        "**Statique** : configuration manuelle, route par route. Adapté aux petits réseaux, réseaux d'extrémité, accès Internet. Pas de bascule automatique en cas de panne. Charge nulle (CPU, bande passante). Aucune annonce sur le réseau.",
        "**Dynamique** (OSPF, RIP…) : les routeurs échangent leurs tables automatiquement. Adapté aux réseaux moyens et grands, avec liens redondants. Recalcul automatique du chemin après une panne. Charge faible mais présente. Annonces à protéger.",
      ],
      retiens: "Statique : simple, sans charge, mais aveugle aux pannes. Dynamique : automatique et réactif.",
      keys: [
        ["Route statique", "Route tapée à la main par l'administrateur (commande ip route)."],
        ["Routage dynamique", "Les routeurs s'échangent leurs routes automatiquement (RIP, OSPF, EIGRP)."],
      ],
      ex: [
        { t: "qcm", q: "Que sait un routeur Cisco juste après avoir adressé ses interfaces ?", o: ["Tous les réseaux de l'entreprise", "Seulement ses réseaux directement connectés", "Rien du tout", "La route par défaut"], a: 1, why: "Il ne connaît seul que ses réseaux connectés. Il faut lui apprendre les autres, à la main ou par un protocole." },
        { t: "qcm", q: "Un lien tombe. Que fait une route statique ?", o: ["Elle bascule seule sur un autre chemin", "Rien : pas de bascule automatique", "Elle se supprime et en crée une autre", "Elle prévient les voisins"], a: 1, why: "Le statique ne réagit pas aux pannes (sauf route flottante préparée à l'avance, voir plus loin). Le dynamique recalcule." },
        { t: "qcm", q: "Pour quel cas le routage statique est-il le mieux adapté ?", o: ["Un grand réseau avec liens redondants", "Un petit site avec une seule sortie vers Internet", "Un réseau de 50 routeurs", "Un réseau qui change chaque jour"], a: 1, why: "Petits réseaux, réseaux d'extrémité, accès Internet : le statique y est simple et sans charge." },
        { t: "fill", q: "Le routage statique a une charge CPU et bande passante ___.", a: ["nulle", "nul", "zero", "zéro"], why: "Aucun échange entre routeurs : rien ne circule. Le dynamique, lui, consomme un peu." },
      ],
    },
    {
      id: "j2-table",
      title: "Lire la table de routage : les codes",
      learn: [
        "La commande `show ip route` affiche la table. Chaque ligne commence par un code : **C** réseau directement connecté, **L** adresse locale de l'interface (/32), **S** route statique (ip route), `S*` route statique par défaut.",
        "**O / R / D** : route apprise par **OSPF / RIP / EIGRP**.",
        "Une route statique s'affiche ainsi : `S 192.168.2.0/24 [1/0] via 10.0.0.2`. Le premier nombre entre crochets est la distance administrative (1 pour le statique).",
      ],
      code: `R1# show ip route
C  10.0.0.0/30 is directly connected, Serial0/0/0
C  192.168.1.0/24 is directly connected, GigabitEthernet0/0
S  192.168.2.0/24 [1/0] via 10.0.0.2`,
      retiens: "C connecté, L locale, S statique, S* défaut, O OSPF, R RIP, D EIGRP.",
      keys: [
        ["show ip route", "Affiche la table de routage."],
        ["Code C", "Réseau directement connecté."],
        ["Code S", "Route statique."],
        ["Code S*", "Route statique par défaut."],
      ],
      ex: [
        { t: "qcm", q: "Que signifie la lettre L dans `show ip route` ?", o: ["Route apprise par un lien série", "Adresse locale de l'interface (/32)", "Route de secours", "LAN connecté"], a: 1, why: "L = l'adresse du routeur lui-même sur l'interface, en /32. Le réseau de l'interface est en C." },
        { t: "qcm", code: "S  192.168.2.0/24 [1/0] via 10.0.0.2", q: "Prédis : que dit cette ligne ?", o: ["192.168.2.0/24 est branché sur le routeur", "Pour joindre 192.168.2.0/24, envoyer à 10.0.0.2 (route statique)", "10.0.0.2 est la passerelle des PC", "La route est apprise par RIP"], a: 1, why: "S = statique, via 10.0.0.2 = le prochain saut. Un réseau branché aurait la lettre C." },
        { t: "fill", q: "Une route apprise par OSPF commence par la lettre ___.", a: ["O"], why: "O = OSPF, R = RIP, D = EIGRP." },
        { t: "qcm", q: "Quelle lettre indique une route statique par défaut ?", o: ["D", "S*", "C", "R*"], a: 1, why: "S* = statique par défaut. D est EIGRP. R* serait une route par défaut apprise par RIP (jour 4)." },
      ],
    },
    {
      id: "j2-plus-long-prefixe",
      title: "La règle du plus long préfixe",
      learn: [
        "Quand plusieurs routes correspondent à une destination, le routeur prend **la plus précise** : celle qui a le masque le plus long.",
        "Exemple du cours : avec `10.0.0.0/8 → R2` et `10.1.0.0/16 → R3`, un paquet pour **10.1.5.5** part vers **R3**. Les deux routes contiennent 10.1.5.5, mais /16 est plus précis que /8.",
        "La route par défaut `0.0.0.0/0` contient toutes les adresses : c'est la moins précise, utilisée en dernier recours.",
      ],
      retiens: "Plusieurs routes possibles : le masque le plus long gagne.",
      keys: [["Plus long préfixe", "Entre plusieurs routes qui contiennent la destination, le routeur choisit celle au masque le plus long."]],
      ex: [
        { t: "qcm", q: "Routes : 10.0.0.0/8 → R2 et 10.1.0.0/16 → R3. Où part un paquet pour 10.1.5.5 ?", o: ["R2", "R3", "Les deux, en partage", "Nulle part"], a: 1, why: "Les deux routes contiennent 10.1.5.5 ; /16 est plus précis que /8. R3 gagne." },
        { t: "qcm", q: "Mêmes routes. Où part un paquet pour 10.2.0.1 ?", o: ["R2", "R3", "Nulle part", "Les deux"], a: 0, why: "10.2.0.1 n'est pas dans 10.1.0.0/16. Seule la route /8 le contient : R2." },
        { t: "fill", q: "La route par défaut a le masque le plus court possible : /___", a: ["0"], why: "0.0.0.0/0 contient tout : elle ne sert que si aucune route plus précise ne correspond." },
        { t: "qcm", q: "Une table a 0.0.0.0/0 → FAI et 192.168.4.0/24 → R4. Où part un paquet pour 192.168.4.10 ?", o: ["Vers le FAI", "Vers R4", "Il est perdu", "Vers les deux"], a: 1, why: "/24 est plus long que /0. La route par défaut ne sert qu'en dernier recours." },
      ],
    },
    {
      id: "j2-distance",
      title: "La distance administrative",
      learn: [
        "La **distance administrative** est la note de confiance d'une source de routes. **Plus elle est faible, plus la source est jugée fiable.**",
        "Valeurs à connaître : connecté **0**, statique **1**, EIGRP **90**, OSPF **110**, RIP **120**.",
        "**Attention à l'ordre** : le plus long préfixe passe avant la distance administrative. La distance ne départage que deux routes vers **exactement le même réseau** (même adresse, même masque).",
      ],
      retiens: "Connecté 0, statique 1, EIGRP 90, OSPF 110, RIP 120. Plus bas = plus fiable.",
      keys: [["Distance administrative", "Note de confiance d'une source de routes ; la plus basse l'emporte pour un même réseau."]],
      ex: [
        { t: "qcm", q: "Quelle est la distance administrative d'une route statique ?", o: ["0", "1", "110", "120"], a: 1, why: "0 = connecté, 1 = statique, 110 = OSPF, 120 = RIP." },
        { t: "qcm", q: "Une route statique et RIP annoncent tous deux 192.168.2.0/24. Laquelle est gardée ?", o: ["RIP, plus récent", "La statique, distance 1 < 120", "Les deux en partage", "Aucune"], a: 1, why: "Même réseau, même masque : la distance tranche. 1 est plus fiable que 120." },
        { t: "fill", q: "La distance administrative d'OSPF est ___.", a: ["110"], why: "OSPF 110, RIP 120, EIGRP 90." },
        { t: "qcm", q: "Une statique 10.0.0.0/8 (distance 1) et une route OSPF 10.1.0.0/16 (distance 110). Pour 10.1.2.3 ?", o: ["La statique, distance plus faible", "La route OSPF, préfixe plus long", "Les deux", "Aucune"], a: 1, why: "Le plus long préfixe passe d'abord. La distance ne départage que des routes vers exactement le même réseau." },
      ],
    },
    {
      id: "j2-methode",
      title: "Trois règles et une méthode",
      learn: [
        "**Règle 1** : un routeur ne connaît seul que ses réseaux connectés ; il faut lui apprendre tous les autres. **Règle 2** : le routage se fait **saut par saut** ; chaque routeur ne choisit que le voisin suivant. **Règle 3** : **le retour n'est pas automatique** ; chaque routeur traversé doit connaître le réseau source.",
        "**Méthode pour chaque routeur** : faire le plan d'adressage et le reporter sur le schéma ; lister tous les réseaux de la topologie ; **rayer ceux qui sont connectés au routeur** ; pour chaque réseau restant, écrire une route vers l'IP du voisin qui y mène ; vérifier avec `show ip route`, tester avec `ping` dans les deux sens.",
        "D'où une formule utile : **nombre de routes d'un routeur = réseaux de la topologie − réseaux connectés au routeur**.",
      ],
      retiens: "Routes à écrire = tous les réseaux − les réseaux connectés. Et ne jamais oublier le retour.",
      ex: [
        { t: "qcm", q: "Une topologie a 5 réseaux. R1 est connecté à 2 d'entre eux. Combien de routes statiques (sans route par défaut) faut-il sur R1 ?", o: ["2", "3", "5", "7"], a: 1, why: "Réseaux de la topologie − réseaux connectés = 5 − 2 = 3." },
        { t: "qcm", q: "Que veut dire « le routage se fait saut par saut » ?", o: ["Chaque routeur connaît le chemin complet", "Chaque routeur ne choisit que le voisin suivant", "Le paquet passe par tous les routeurs", "Le PC choisit le chemin"], a: 1, why: "Un routeur ne décide que du prochain saut. Le suivant décidera pour lui-même." },
        { t: "fill", q: "Règle 3 : le ___ n'est pas automatique ; chaque routeur traversé doit connaître le réseau source.", a: ["retour", "chemin retour"], why: "Oublier la route retour sur le routeur distant est l'erreur la plus fréquente." },
        { t: "qcm", q: "Dans la méthode, que fait-on des réseaux connectés au routeur ?", o: ["On écrit une route vers chacun", "On les raye : le routeur les connaît déjà", "On les annonce par défaut", "On les met en shutdown"], a: 1, why: "Les réseaux connectés sont déjà en C dans la table. On n'écrit de route que pour les autres." },
      ],
    },
    {
      id: "j2-cli-base",
      title: "Commandes Cisco : navigation",
      learn: [
        "`enable` : depuis le mode **User Exec** (invite `>`), passe en mode **privilégié** (`#`) pour accéder aux diagnostics. `configure terminal` : depuis le mode privilégié, entre en **configuration globale** (`(config)#`).",
        "`hostname R1` (en config globale) : change le nom du routeur. `no ip domain-lookup` : empêche le blocage du terminal lors d'une erreur de frappe (le routeur ne cherche plus à résoudre le mot comme un nom de machine).",
        "`exit` recule d'un niveau ; `end` revient directement au mode privilégié.",
      ],
      code: `Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# no ip domain-lookup
R1(config)# end
R1#`,
      retiens: "> utilisateur, # privilégié, (config)# global. enable, puis configure terminal.",
      keys: [
        ["enable", "Passe du mode utilisateur (>) au mode privilégié (#)."],
        ["configure terminal", "Entre en configuration globale (config)#."],
        ["no ip domain-lookup", "Évite que le terminal se bloque sur une faute de frappe."],
        ["end", "Revient directement au mode privilégié."],
      ],
      ex: [
        { t: "qcm", q: "L'invite est `R1>`. Quelle commande taper pour aller en mode privilégié ?", o: ["configure terminal", "enable", "end", "exit"], a: 1, why: "> = User Exec. enable donne le #. configure terminal ne marche que depuis le #." },
        { t: "fill", q: "Pour entrer en configuration globale depuis `R1#`, on tape configure ___.", a: ["terminal", "t"], why: "configure terminal (abrégé conf t) donne l'invite R1(config)#." },
        { t: "qcm", q: "Depuis `R1(config-if)#`, quelle commande ramène directement à `R1#` ?", o: ["exit", "end", "enable", "no shutdown"], a: 1, why: "end revient au mode privilégié d'un coup. exit ne recule que d'un niveau (vers config)." },
        { t: "qcm", q: "Une faute de frappe bloque le terminal plusieurs secondes (« Translating… »). Quelle commande l'évite ?", o: ["no shutdown", "no ip domain-lookup", "hostname", "copy running-config startup-config"], a: 1, why: "Le routeur prend le mot mal tapé pour un nom à résoudre. no ip domain-lookup coupe cette recherche." },
      ],
    },
    {
      id: "j2-cli-interface",
      title: "Configurer une interface",
      learn: [
        "`interface GigabitEthernet0/0` (en config globale) : ouvre la configuration du port, invite `(config-if)#`. `ip address 192.168.1.1 255.255.255.0` : donne l'adresse et le **masque en décimal**.",
        "`no shutdown` est **obligatoire** : il active l'interface. Une interface oubliée en shutdown est une erreur classique.",
        "Sur un lien série, le côté **DCE** donne l'horloge avec `clock rate 64000` (Packet Tracer indique le côté DCE sur le câble). Enfin, `copy running-config startup-config` sauvegarde la configuration pour qu'elle survive au redémarrage.",
      ],
      code: `R1(config)# interface g0/0
R1(config-if)#  ip address 192.168.1.1 255.255.255.0
R1(config-if)#  no shutdown
R1(config-if)# interface s0/0/0
R1(config-if)#  ip address 10.0.0.1 255.255.255.252
R1(config-if)#  clock rate 64000
R1(config-if)#  no shutdown
R1(config-if)# end
R1# copy running-config startup-config`,
      retiens: "Adresse + masque, puis no shutdown. clock rate seulement côté DCE. Puis sauvegarder.",
      keys: [
        ["ip address", "Donne une adresse et un masque (décimal) à l'interface."],
        ["no shutdown", "Active l'interface : obligatoire."],
        ["clock rate", "Horloge d'un lien série, à mettre seulement côté DCE."],
        ["copy running-config startup-config", "Sauvegarde la configuration (copy run start)."],
      ],
      ex: [
        { t: "qcm", q: "Une interface est configurée avec la bonne adresse mais reste « administratively down ». Qu'a-t-on oublié ?", o: ["clock rate", "no shutdown", "ip route", "enable"], a: 1, why: "Par défaut une interface de routeur est éteinte. no shutdown l'active." },
        { t: "qcm", q: "Sur un lien série R1–R2, où met-on `clock rate 64000` ?", o: ["Sur les deux routeurs", "Seulement du côté DCE", "Seulement du côté DTE", "Sur l'interface Gigabit"], a: 1, why: "C'est le côté DCE du câble qui donne l'horloge. Dans l'exemple 1, R1 est DCE." },
        { t: "fill", q: "Pour sauvegarder : copy running-config ___-config.", a: ["startup"], why: "La running-config est en mémoire vive ; la startup-config est relue au démarrage." },
        { t: "qcm", q: "Quelle ligne est correcte sur un lien /30 ?", o: ["ip address 10.0.0.1 /30", "ip address 10.0.0.1 255.255.255.252", "ip address 10.0.0.1 255.255.255.0", "ip address 10.0.0.0 255.255.255.252"], a: 1, why: "Cisco veut le masque en décimal ; /30 = 255.255.255.252. 10.0.0.0 est l'adresse réseau, pas une adresse d'interface." },
      ],
    },
    {
      id: "j2-ip-route",
      title: "La commande ip route",
      learn: [
        "En configuration globale : `ip route <réseau> <masque> <prochain saut | interface> [distance]`. **Réseau + masque** : le réseau distant à joindre, par exemple `192.168.2.0 255.255.255.0`.",
        "**Prochain saut** : l'IP du **routeur voisin**, sur le lien qui vous relie à lui. C'est la forme la plus courante. **Interface de sortie** : possible sur un lien série point à point (`s0/0/0`), à éviter sur Ethernet.",
        "**Distance** (option) : 1 par défaut ; une valeur plus haute crée une route de secours dite **flottante**. Pour **supprimer** une route : reprendre la même commande précédée de `no`.",
      ],
      code: `R1(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2
R1(config)# no ip route 192.168.2.0 255.255.255.0 10.0.0.2`,
      retiens: "ip route réseau masque IP-du-voisin. Le voisin, jamais soi-même.",
      keys: [
        ["ip route", "Crée une route statique : ip route réseau masque prochain-saut [distance]."],
        ["Prochain saut", "Adresse IP du routeur voisin sur le lien commun."],
      ],
      ex: [
        { t: "qcm", q: "Dans `ip route 192.168.2.0 255.255.255.0 10.0.0.2`, que représente 10.0.0.2 ?", o: ["Le réseau à joindre", "L'adresse du routeur local", "L'IP du voisin, le prochain saut", "La passerelle des PC"], a: 2, why: "Le dernier champ est le prochain saut : le voisin à qui envoyer les paquets." },
        { t: "fill", q: "Pour supprimer une route statique, on retape la même commande précédée de ___.", a: ["no"], why: "Sur Cisco, no annule une commande : no ip route …" },
        { t: "qcm", q: "Dans quel mode tape-t-on `ip route` ?", o: ["(config-if)#", "(config)#", "R1#", "R1>"], a: 1, why: "C'est une commande de configuration globale, pas d'interface." },
        { t: "qcm", q: "Sur quel type de lien peut-on donner une interface de sortie au lieu d'un prochain saut ?", o: ["Un lien Ethernet", "Un lien série point à point", "Un lien vers un switch", "Aucun"], a: 1, why: "Sur un lien série point à point, il n'y a qu'un voisin possible. Sur Ethernet c'est à éviter." },
        { t: "fill", q: "R1 (10.0.0.1) veut joindre 192.168.2.0/24 derrière R2 (10.0.0.2). Complète : ip route 192.168.2.0 255.255.255.0 ___", a: ["10.0.0.2"], why: "Le prochain saut est l'adresse du voisin R2, pas celle de R1." },
      ],
    },
    {
      id: "j2-types-routes",
      title: "Les types de routes statiques",
      learn: [
        "**Par prochain saut** : `ip route 192.168.2.0 255.255.255.0 10.0.0.2`, le cas général. **Par interface** : `ip route 192.168.2.0 255.255.255.0 s0/0/0`, sur un lien série point à point.",
        "**Par défaut** : `ip route 0.0.0.0 0.0.0.0 10.0.0.2`, pour un routeur à une seule sortie ou un accès Internet. 0.0.0.0 0.0.0.0 correspond à toute destination ; c'est la moins précise, utilisée en dernier recours.",
        "**Résumée** : `ip route 192.168.0.0 255.255.252.0 10.0.0.2`, pour des réseaux contigus derrière un même voisin (un /22 couvre 4 réseaux /24 consécutifs). **Flottante** : `ip route 192.168.2.0 255.255.255.0 10.0.0.6 5`, route de secours utilisée si la principale tombe.",
      ],
      code: `ip route 192.168.2.0 255.255.255.0 10.0.0.2      ! prochain saut
ip route 192.168.2.0 255.255.255.0 s0/0/0        ! interface
ip route 0.0.0.0 0.0.0.0 10.0.0.2                ! par défaut
ip route 192.168.0.0 255.255.252.0 10.0.0.2      ! résumée (/22)
ip route 192.168.2.0 255.255.255.0 10.0.0.6 5    ! flottante`,
      retiens: "Défaut = 0.0.0.0 0.0.0.0. Flottante = distance plus haute que 1.",
      keys: [
        ["Route par défaut", "ip route 0.0.0.0 0.0.0.0 voisin : tout ce qui n'est pas connu."],
        ["Route résumée", "Une seule route qui couvre plusieurs réseaux contigus (ex. un /22 pour 4 /24)."],
        ["Route flottante", "Route de secours avec une distance plus haute, utilisée seulement si la principale disparaît."],
      ],
      ex: [
        { t: "qcm", q: "Quelle commande crée une route par défaut vers 10.0.0.2 ?", o: ["ip route 255.255.255.255 0.0.0.0 10.0.0.2", "ip route 0.0.0.0 0.0.0.0 10.0.0.2", "ip default 10.0.0.2", "ip route 0.0.0.0 255.255.255.255 10.0.0.2"], a: 1, why: "Réseau 0.0.0.0 et masque 0.0.0.0 : toutes les adresses correspondent." },
        { t: "qcm", q: "`ip route 192.168.0.0 255.255.252.0 10.0.0.2` couvre quels réseaux /24 ?", o: ["192.168.0.0 seulement", "192.168.0.0 à 192.168.3.0", "192.168.0.0 à 192.168.252.0", "192.168.0.0 à 192.168.7.0"], a: 1, why: "255.255.252.0 = /22 : magique 4 sur le 3e octet. Le bloc va de 192.168.0.0 à 192.168.3.255, soit 4 /24." },
        { t: "fill", q: "Dans `ip route 192.168.2.0 255.255.255.0 10.0.0.6 5`, le 5 est la distance ___.", a: ["administrative"], why: "5 > 1 : la route est moins prioritaire. Elle flotte en réserve jusqu'à ce que la principale disparaisse." },
        { t: "qcm", q: "Quand une route flottante est-elle utilisée ?", o: ["Toujours, en partage avec la principale", "Seulement si la route principale disparaît", "La nuit", "Quand la principale est plus lente"], a: 1, why: "Sa distance plus haute la rend moins prioritaire. Elle n'entre dans la table que si la principale tombe." },
      ],
    },
    {
      id: "j2-exemple-2",
      title: "Exemple 1 : deux routeurs",
      learn: [
        "Topologie : LAN 1 `192.168.1.0/24` — R1 (G0/0 .1) — lien série `10.0.0.0/30` (R1 S0/0/0 .1, R2 S0/0/0 .2) — R2 (G0/0 .1) — LAN 2 `192.168.2.0/24`. PC1 = 192.168.1.10, passerelle 192.168.1.1 ; PC2 = 192.168.2.10, passerelle 192.168.2.1.",
        "Trois réseaux, **une seule route statique par routeur** : chacun doit apprendre le LAN d'en face. R1 : `ip route 192.168.2.0 255.255.255.0 10.0.0.2`. R2 : `ip route 192.168.1.0 255.255.255.0 10.0.0.1`. R1 est côté DCE : `clock rate 64000`.",
        "**Variante** : une route par défaut suffit, chaque routeur n'ayant qu'une sortie.",
      ],
      code: `R1                                        R2
hostname R1                               hostname R2
interface g0/0                            interface g0/0
 ip address 192.168.1.1 255.255.255.0      ip address 192.168.2.1 255.255.255.0
 no shutdown                               no shutdown
interface s0/0/0                          interface s0/0/0
 ip address 10.0.0.1 255.255.255.252       ip address 10.0.0.2 255.255.255.252
 clock rate 64000                          no shutdown
 no shutdown                              exit
exit                                      ip route 192.168.1.0 255.255.255.0 10.0.0.1
ip route 192.168.2.0 255.255.255.0 10.0.0.2

show ip route sur R1 :
C  10.0.0.0/30 is directly connected, Serial0/0/0
S  192.168.2.0/24 [1/0] via 10.0.0.2`,
      retiens: "Chaque routeur apprend le LAN d'en face, via l'IP de l'autre bout du lien.",
      ex: [
        { t: "qcm", q: "Combien de routes statiques faut-il sur R1 dans l'exemple 1 ?", o: ["0", "1", "2", "3"], a: 1, why: "3 réseaux, R1 en connaît 2 (LAN 1 et le lien) : il ne lui manque que 192.168.2.0/24." },
        { t: "fill", q: "Sur R2, la route vers LAN 1 est : ip route 192.168.1.0 255.255.255.0 ___", a: ["10.0.0.1"], why: "Le voisin de R2 sur le lien série est R1, en 10.0.0.1." },
        { t: "qcm", q: "Pourquoi une route par défaut suffirait-elle sur chaque routeur ?", o: ["Parce que le lien est série", "Parce que chaque routeur n'a qu'une seule sortie", "Parce qu'il n'y a que 2 PC", "Parce que c'est plus sûr"], a: 1, why: "Avec une seule sortie, tout ce qui n'est pas connecté part forcément vers l'autre routeur." },
        { t: "qcm", q: "Sur R1, la route `S 192.168.2.0/24 [1/0] via 10.0.0.2` est présente, mais pas la route retour sur R2. Que donne `ping 192.168.2.10` depuis PC1 ?", o: ["Il répond", "Il échoue : la réponse ne revient pas", "Il échoue : la requête ne part pas", "Il répond lentement"], a: 1, why: "La requête arrive à PC2, mais R2 ne sait pas renvoyer vers 192.168.1.0/24." },
      ],
    },
    {
      id: "j2-exemple-3",
      title: "Exemple 2 : trois routeurs",
      learn: [
        "Topologie en ligne : R1 (LAN 192.168.10.0/24) — `10.1.12.0/30` — R2 (LAN 192.168.20.0/24) — `10.1.23.0/30` — R3 (LAN 192.168.30.0/24). R1 S0/0/0 .1, R2 S0/0/0 .2 et S0/0/1 .1, R3 S0/0/0 .2. Cinq réseaux au total.",
        "**R1 et R3, les extrémités** : 3 routes chacun, toutes vers R2. R1 : 192.168.20.0, 192.168.30.0 et 10.1.23.0 via **10.1.12.2**. R3 : 192.168.10.0, 192.168.20.0 et 10.1.12.0 via **10.1.23.1**. Variante plus courte : une route par défaut (`ip route 0.0.0.0 0.0.0.0 10.1.12.2` sur R1, `… 10.1.23.1` sur R3).",
        "**R2, le routeur central** : 2 routes précises, une vers chaque voisin : 192.168.10.0 via 10.1.12.1 et 192.168.30.0 via 10.1.23.2. R2 est le seul à choisir entre deux voisins : **une route par défaut ne peut pas viser deux directions à la fois**.",
      ],
      code: `R1: ip route 192.168.20.0 255.255.255.0 10.1.12.2
    ip route 192.168.30.0 255.255.255.0 10.1.12.2
    ip route 10.1.23.0 255.255.255.252 10.1.12.2
R2: ip route 192.168.10.0 255.255.255.0 10.1.12.1
    ip route 192.168.30.0 255.255.255.0 10.1.23.2
R3: ip route 192.168.10.0 255.255.255.0 10.1.23.1
    ip route 192.168.20.0 255.255.255.0 10.1.23.1
    ip route 10.1.12.0 255.255.255.252 10.1.23.1

show ip route sur R2 :
C 10.1.12.0/30 is directly connected, Se0/0/0
C 10.1.23.0/30 is directly connected, Se0/0/1
S 192.168.10.0/24 [1/0] via 10.1.12.1
C 192.168.20.0/24 is directly connected, Gi0/0
S 192.168.30.0/24 [1/0] via 10.1.23.2`,
      retiens: "Extrémités : tout vers le centre (ou une route par défaut). Centre : une route précise par côté.",
      ex: [
        { t: "qcm", q: "Pourquoi R2 n'a-t-il que 2 routes alors que R1 en a 3 ?", o: ["R2 est plus puissant", "R2 est connecté à 3 des 5 réseaux", "R2 utilise une route par défaut", "R2 ne route pas"], a: 1, why: "5 réseaux − 3 connectés (LAN 20 et les deux liens) = 2. R1 n'en a que 2 connectés : 5 − 2 = 3." },
        { t: "qcm", q: "Peut-on mettre une seule route par défaut sur R2 ?", o: ["Oui, comme sur R1", "Non : R2 doit choisir entre deux voisins", "Oui, vers R3", "Oui, si on la met en flottante"], a: 1, why: "Une route par défaut ne vise qu'une direction. R2 envoie certains réseaux vers R1 et d'autres vers R3." },
        { t: "fill", q: "Sur R3, la route par défaut est : ip route 0.0.0.0 0.0.0.0 ___", a: ["10.1.23.1"], why: "La seule sortie de R3 est R2, en 10.1.23.1 sur leur lien." },
        { t: "qcm", q: "Depuis PC1, `tracert 192.168.30.10` passe par quelles adresses ?", o: ["10.1.12.1 puis 10.1.23.1", "10.1.12.2 puis 10.1.23.2", "192.168.20.1 puis 192.168.30.1", "10.1.23.2 seulement"], a: 1, why: "Après la passerelle de PC1, le paquet entre dans R2 par 10.1.12.2, puis dans R3 par 10.1.23.2." },
        { t: "qcm", q: "Pourquoi R1 a-t-il besoin d'une route vers 10.1.23.0/30 ?", o: ["Pour que R2 puisse lui répondre", "Pour joindre les interfaces du lien R2–R3 (ping, tracert)", "Ce n'est pas utile", "Pour joindre son propre LAN"], a: 1, why: "10.1.23.0/30 est un réseau de la topologie qui n'est pas connecté à R1. Sans route, R1 ne peut pas joindre 10.1.23.2 par exemple." },
      ],
    },
    {
      id: "j2-depanner",
      title: "Vérifier et dépanner",
      learn: [
        "Commandes : `show ip route` (la table de routage), `show ip route static` (les routes statiques seules), `show ip interface brief` (l'état des interfaces, il faut **up/up**), `ping <ip>` (la connectivité de bout en bout), `traceroute <ip>` (les routeurs traversés, où ça bloque).",
        "**Erreurs fréquentes** : route retour oubliée sur le routeur distant ; prochain saut = **sa propre IP** au lieu de celle du voisin ; masque faux (/30 = 255.255.255.252) ; interface oubliée en shutdown ; passerelle absente ou fausse sur les PC ; configuration non sauvegardée (`copy run start`).",
      ],
      code: `R1# show ip interface brief
R1# show ip route static
R1# ping 192.168.30.10
R1# traceroute 192.168.30.10`,
      retiens: "Interfaces up/up, routes aller ET retour, prochain saut = le voisin, passerelle des PC.",
      keys: [
        ["show ip interface brief", "État et adresse de chaque interface (up/up attendu)."],
        ["traceroute", "Liste les routeurs traversés : montre où le paquet s'arrête."],
      ],
      ex: [
        { t: "qcm", q: "Quelle commande montre si une interface est up/up ?", o: ["show ip route", "show ip interface brief", "show running-config static", "ping"], a: 1, why: "show ip interface brief donne l'adresse et l'état de chaque interface." },
        { t: "qcm", q: "Pour voir où un paquet se bloque entre plusieurs routeurs, on utilise…", o: ["ping", "traceroute", "show ip route static", "copy run start"], a: 1, why: "traceroute affiche chaque routeur traversé ; le dernier qui répond montre où ça coupe." },
        { t: "fill", q: "Après un redémarrage, toutes les routes ont disparu. On a oublié copy run ___.", a: ["start", "startup-config"], why: "copy running-config startup-config (copy run start) sauvegarde la configuration." },
        { t: "qcm", q: "Laquelle de ces erreurs n'empêche PAS un PC de joindre un autre LAN ?", o: ["Route retour oubliée", "Passerelle fausse", "hostname non changé", "Interface en shutdown"], a: 2, why: "Le nom du routeur n'a aucun effet sur le routage. Les trois autres cassent la connectivité." },
      ],
    },
    {
      id: "j2-exercices",
      title: "Exercices corrigés : routes à écrire, erreur à trouver",
      learn: [
        "**Exercice 5** : dans l'exemple 2, un LAN `192.168.40.0/24` est branché sur G0/1 de R3. Quelles routes ajouter ? Corrigé : **rien sur R3** (réseau connecté). Sur R1 : `ip route 192.168.40.0 255.255.255.0 10.1.12.2`. Sur R2 : `ip route 192.168.40.0 255.255.255.0 10.1.23.2`. Si R1 a déjà une route par défaut vers R2, seule la route de R2 est nécessaire.",
        "**Exercice 6** : R2 a reçu `ip route 192.168.10.0 255.255.255.0 10.1.12.2`. PC2 ne joint pas PC1. Pourquoi ? Corrigé : **10.1.12.2 est l'adresse de R2 lui-même**. Le prochain saut doit être R1. On corrige avec `no ip route 192.168.10.0 255.255.255.0 10.1.12.2` puis `ip route 192.168.10.0 255.255.255.0 10.1.12.1`.",
      ],
      code: `! Exercice 6 : correction sur R2
no ip route 192.168.10.0 255.255.255.0 10.1.12.2
ip route 192.168.10.0 255.255.255.0 10.1.12.1`,
      retiens: "Un nouveau LAN : route sur tous les routeurs sauf celui qui le porte. Prochain saut = le voisin.",
      ex: [
        { t: "qcm", q: "Exercice 5 : faut-il une route vers 192.168.40.0/24 sur R3 ?", o: ["Oui, vers R2", "Non, c'est un réseau connecté à R3", "Oui, une route par défaut", "Oui, vers lui-même"], a: 1, why: "Le LAN est branché sur G0/1 de R3 : il apparaît en C dans sa table." },
        { t: "fill", q: "Exercice 5 : sur R2, ip route 192.168.40.0 255.255.255.0 ___", a: ["10.1.23.2"], why: "Pour R2, le LAN 40 est derrière R3, joignable par 10.1.23.2." },
        { t: "qcm", q: "Exercice 5 : R1 a déjà `ip route 0.0.0.0 0.0.0.0 10.1.12.2`. Que faut-il ajouter ?", o: ["Une route sur R1 et une sur R2", "Seulement la route sur R2", "Rien", "Une route sur R3"], a: 1, why: "La route par défaut de R1 envoie déjà 192.168.40.0 vers R2. Seul R2 doit apprendre à le transmettre à R3." },
        { t: "qcm", q: "Exercice 6 : pourquoi `ip route 192.168.10.0 255.255.255.0 10.1.12.2` sur R2 est-elle fausse ?", o: ["Le masque est faux", "10.1.12.2 est l'adresse de R2 lui-même", "Il manque la distance", "Il faut une interface de sortie"], a: 1, why: "Le prochain saut doit être le voisin, R1 en 10.1.12.1. Donner sa propre IP est une erreur fréquente." },
        { t: "fill", q: "Exercice 6 : avant d'ajouter la bonne route, on supprime la mauvaise avec ___ ip route 192.168.10.0 255.255.255.0 10.1.12.2.", a: ["no"], why: "no devant la même commande retire la route fausse." },
      ],
    },
  ],
});
