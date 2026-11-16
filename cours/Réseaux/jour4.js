/* Jour 4 · Mettre en œuvre RIP sur un routeur Cisco, puis les TP 1 et 2
   (Cours_RIP_v1_v2.pptx, parties 04 et 05, corrigés des TP dans les notes des diapositives). */
COURS.day("reseaux", {
  id: "j4",
  label: "Jour 4",
  title: "RIP sur Cisco et TP",
  summary: "Activer RIP v2, la commande network, passive-interface, lire la table et dépanner. Puis les TP : du statique à RIP, le passage en v2, le réseau discontinu de MaroTech, la route par défaut et la panne d'un lien.",
  bricks: [
    {
      id: "j4-topologie",
      title: "Étape 1 : adresser les interfaces d'abord",
      learn: [
        "Topologie de l'exemple : PC1 (192.168.10.10) — R1 G0/0 `192.168.10.1/24` ; lien `10.0.0.0/30` entre R1 G0/1 (.1) et R2 G0/1 (.2) ; R2 G0/0 `192.168.20.1/24` — PC2 (192.168.20.10).",
        "On adresse les interfaces **avant** RIP : `hostname`, `ip address`, `no shutdown` sur chaque interface. Pourquoi d'abord ? **RIP ne peut annoncer que des réseaux actifs.**",
        "Test : `ping 10.0.0.2` depuis R1 marche (voisin direct). Mais PC1 ne joint pas PC2 : **R1 ne connaît pas 192.168.20.0**.",
      ],
      code: `Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# interface GigabitEthernet0/0
R1(config-if)# ip address 192.168.10.1 255.255.255.0
R1(config-if)# no shutdown
R1(config-if)# interface GigabitEthernet0/1
R1(config-if)# ip address 10.0.0.1 255.255.255.252
R1(config-if)# no shutdown
R1(config-if)# exit`,
      retiens: "D'abord adresser et allumer les interfaces : RIP n'annonce que des réseaux actifs.",
      ex: [
        { t: "qcm", q: "Pourquoi configure-t-on les interfaces avant RIP ?", o: ["Pour éviter les boucles", "RIP ne peut annoncer que des réseaux actifs", "Pour activer le multicast", "C'est une habitude, sans raison"], a: 1, why: "Une interface éteinte ou sans adresse n'a pas de réseau connecté à annoncer." },
        { t: "qcm", q: "Interfaces configurées, pas encore de RIP. R1 pingue 10.0.0.2. PC1 pingue-t-il PC2 ?", o: ["Oui", "Non : R1 ne connaît pas 192.168.20.0", "Oui, grâce au switch", "Non : le lien est coupé"], a: 1, why: "R1 ne connaît que ses réseaux connectés. 192.168.20.0 est derrière R2." },
        { t: "fill", q: "Pour allumer une interface, on tape no ___.", a: ["shutdown", "shut"], why: "Sans no shutdown, l'interface reste éteinte et son réseau n'existe pas pour RIP." },
      ],
    },
    {
      id: "j4-router-rip",
      title: "Étape 2 : activer RIP v2",
      learn: [
        "`router rip` démarre RIP et ouvre son mode de configuration (invite `config-router`). `version 2` fait parler le routeur en RIP v2 ; sans elle, il envoie en v1. `no auto-summary` interdit le résumé automatique : les vrais masques (/24, /30…) sont annoncés.",
        "`network 192.168.10.0` active RIP sur l'interface de ce réseau et **annonce ce réseau aux voisins**. `network 10.0.0.0` fait la même chose pour le lien vers R2.",
        "Sur R2, seules les lignes network changent : **chaque routeur ne déclare que ses propres réseaux**. On finit par `end` et `copy running-config startup-config`.",
      ],
      code: `R1(config)# router rip
R1(config-router)# version 2
R1(config-router)# no auto-summary
R1(config-router)# network 192.168.10.0
R1(config-router)# network 10.0.0.0
R1(config-router)# passive-interface G0/0
R1(config-router)# end
R1# copy running-config startup-config

R2(config)# router rip
R2(config-router)# version 2
R2(config-router)# no auto-summary
R2(config-router)# network 192.168.20.0
R2(config-router)# network 10.0.0.0
R2(config-router)# passive-interface G0/0`,
      retiens: "router rip, version 2, no auto-summary, puis un network par réseau connecté.",
      keys: [
        ["router rip", "Démarre RIP et ouvre le mode config-router."],
        ["network (RIP)", "Active RIP sur l'interface de ce réseau connecté et l'annonce aux voisins."],
      ],
      ex: [
        { t: "qcm", q: "Quelle commande démarre RIP ?", o: ["rip enable", "router rip", "ip rip", "network rip"], a: 1, why: "router rip, en configuration globale, ouvre le mode config-router." },
        { t: "fill", q: "Sans la commande version ___, le routeur envoie ses mises à jour en v1.", a: ["2"], why: "Par défaut, Cisco envoie en v1 et accepte v1 et v2." },
        { t: "qcm", q: "Que mettre dans les lignes network de R2 ?", o: ["Les réseaux de R1", "Ses propres réseaux connectés : 192.168.20.0 et 10.0.0.0", "Tous les réseaux de la topologie", "Seulement 0.0.0.0"], a: 1, why: "Chaque routeur ne déclare que ses propres réseaux ; RIP apprend le reste des voisins." },
        { t: "qcm", q: "Dans quel ordre écrit-on la configuration RIP ?", o: ["network, puis router rip, puis version 2", "router rip, version 2, no auto-summary, network…", "version 2, puis router rip", "L'ordre n'a pas d'importance, même hors du mode config-router"], a: 1, why: "router rip ouvre le mode config-router ; les autres commandes s'y tapent." },
      ],
    },
    {
      id: "j4-network",
      title: "Attention à la commande network",
      learn: [
        "**Adresse par classe, sans masque** : la commande network de RIP ne prend pas de masque. `network 10.0.0.1` est transformé par le routeur en `network 10.0.0.0` (réseau de classe A).",
        "**Seulement les réseaux connectés** : on déclare les réseaux branchés sur le routeur, **jamais ceux des voisins**.",
        "Exemple : sur R1, les deux réseaux connectés sont 192.168.10.0/24 et 10.0.0.0/30, donc deux commandes : `network 192.168.10.0` et `network 10.0.0.0`. Si un routeur a deux liens 10.1.1.0/30 et 10.2.2.0/30, une seule ligne `network 10.0.0.0` les couvre tous les deux.",
      ],
      retiens: "network RIP : réseau de classe, sans masque, et seulement les réseaux connectés.",
      ex: [
        { t: "qcm", q: "On tape `network 10.0.0.1`. Que garde le routeur ?", o: ["network 10.0.0.1", "network 10.0.0.0", "network 10.0.0.0/30", "Une erreur"], a: 1, why: "La commande est classful : 10 est de classe A, le routeur garde 10.0.0.0." },
        { t: "qcm", q: "Sur R1, faut-il taper `network 192.168.20.0` (le LAN de R2) ?", o: ["Oui, pour le joindre", "Non : on ne déclare jamais les réseaux des voisins", "Oui, avec le masque", "Seulement en v1"], a: 1, why: "R1 apprendra 192.168.20.0 par R2. Il ne déclare que ses réseaux connectés." },
        { t: "fill", q: "TP 1 : R2 a 192.168.2.0, 10.1.1.0 et 10.2.2.0. Combien de commandes network suffisent ? ___", a: ["2", "deux"], why: "network 192.168.2.0 et network 10.0.0.0 : les deux liens en 10.x se résument dans le réseau de classe A." },
        { t: "qcm", q: "La commande network de RIP prend-elle un masque ?", o: ["Oui, en décimal", "Oui, en wildcard", "Non, c'est une adresse par classe sans masque", "Oui, en CIDR"], a: 2, why: "Pas de masque en RIP. Le masque générique (wildcard), c'est pour OSPF." },
      ],
    },
    {
      id: "j4-passive",
      title: "passive-interface",
      learn: [
        "`passive-interface G0/0` : le routeur **n'envoie plus de mises à jour** RIP vers cette interface (un LAN où il n'y a que des PC), **mais il l'annonce toujours** à ses voisins.",
        "On rend passives les interfaces **sans routeur** derrière : les LAN et les loopbacks. Les PC ne reçoivent plus de paquets RIP inutiles.",
        "**Le piège** : mettre `passive-interface` sur le lien **entre deux routeurs**. Les voisins ne reçoivent plus rien et perdent les routes. Correction : `no passive-interface G0/1`.",
      ],
      code: `R1(config)# router rip
R1(config-router)# passive-interface G0/0
R1(config-router)# no passive-interface G0/1   ! si on s'est trompé d'interface`,
      retiens: "passive-interface : on se tait vers les PC, mais on annonce toujours le réseau.",
      keys: [["passive-interface", "N'envoie plus de mises à jour RIP sur cette interface, mais continue d'annoncer son réseau."]],
      ex: [
        { t: "qcm", q: "Après `passive-interface G0/0` sur R1, R2 connaît-il encore 192.168.10.0 ?", o: ["Non, le LAN n'est plus annoncé", "Oui : l'interface est muette mais le réseau reste annoncé", "Seulement en v1", "Seulement après redémarrage"], a: 1, why: "passive-interface coupe l'envoi sur G0/0, pas l'annonce du réseau vers les autres interfaces." },
        { t: "qcm", q: "Sur quelle interface ne faut-il PAS mettre passive-interface ?", o: ["Le LAN des PC", "Une loopback", "Le lien vers l'autre routeur", "Une interface sans voisin RIP"], a: 2, why: "Sur le lien entre routeurs, le voisin ne reçoit plus rien et perd ses routes." },
        { t: "fill", q: "Les voisins ne reçoivent plus rien depuis G0/1. On corrige avec no passive-interface ___.", a: ["G0/1", "g0/1", "GigabitEthernet0/1"], why: "Le lien entre routeurs doit envoyer les mises à jour." },
        { t: "qcm", q: "TP 2 : sur AG1, quelles interfaces rendre passives ?", o: ["G0/1 et G0/2", "G0/0 et Loopback0", "Toutes", "Aucune"], a: 1, why: "G0/0 (le LAN Rabat) et Loopback0 (RH) n'ont pas de routeur derrière. G0/1 et G0/2 mènent à SIEGE et AG2." },
      ],
    },
    {
      id: "j4-table",
      title: "Étape 3 : lire la table de routage",
      learn: [
        "`show ip route` sur R1 après RIP : `R 192.168.20.0/24 [120/1] via 10.0.0.2, 00:00:12, GigabitEthernet0/1`.",
        "**R** : route apprise par RIP. **192.168.20.0/24** : le réseau de destination. **[120/1]** : 120 = distance administrative, 1 = nombre de sauts. **via 10.0.0.2** : le prochain routeur. **00:00:12** : âge de la dernière mise à jour (moins de 30 s). **GigabitEthernet0/1** : l'interface de sortie.",
        "Astuce : `show ip route rip` n'affiche que les routes RIP.",
      ],
      code: `R1# show ip route
C   10.0.0.0/30 is directly connected, GigabitEthernet0/1
C   192.168.10.0/24 is directly connected, GigabitEthernet0/0
R   192.168.20.0/24 [120/1] via 10.0.0.2, 00:00:12, GigabitEthernet0/1`,
      retiens: "[120/1] = distance administrative / nombre de sauts.",
      ex: [
        { t: "qcm", code: "R   192.168.20.0/24 [120/1] via 10.0.0.2, 00:00:12, GigabitEthernet0/1", q: "Prédis : que signifie le 1 dans [120/1] ?", o: ["La distance administrative", "Le nombre de sauts", "Le numéro du processus", "L'âge en minutes"], a: 1, why: "Premier nombre = distance administrative (120 pour RIP), second = la métrique, ici 1 saut." },
        { t: "fill", q: "Dans `[120/1]`, 120 est la distance ___.", a: ["administrative"], why: "120 = la note de confiance de RIP." },
        { t: "qcm", q: "Dans cette ligne, que représente `00:00:12` ?", o: ["Le temps de trajet du paquet", "L'âge de la dernière mise à jour", "Le délai avant suppression", "L'heure du routeur"], a: 1, why: "Elle doit rester sous 30 s, puisque les mises à jour arrivent toutes les 30 s." },
        { t: "qcm", q: "Quelle commande n'affiche que les routes apprises par RIP ?", o: ["show ip rip", "show ip route rip", "show rip route", "show ip protocols"], a: 1, why: "show ip route rip filtre la table. show ip protocols montre les réglages, pas les routes." },
        { t: "qcm", q: "TP 1, partie C : sur R1 (chaîne R1–R2–R3), à combien de sauts R1 voit-il 192.168.3.0 ?", o: ["1", "2", "3", "0"], a: 1, why: "192.168.3.0 est derrière R3 : R2 puis R3, 2 sauts. 192.168.2.0 et 10.2.2.0 sont à 1 saut." },
      ],
    },
    {
      id: "j4-verifier",
      title: "Les autres commandes de vérification",
      learn: [
        "`show ip protocols` : version envoyée et reçue, minuteries, réseaux déclarés, interfaces passives, voisins. **La première commande en cas de problème.** `show ip rip database` : toutes les routes connues de RIP, même celles qui ne sont pas les meilleures.",
        "`ping` et `tracert` : le test final depuis PC1 (`ping 192.168.20.10`, puis `tracert` pour voir les routeurs traversés).",
        "`debug ip rip` montre les échanges en direct. `RIP: sending v2 update to 224.0.0.9` : **224.0.0.9 est la preuve du v2**. Arrêtez toujours avec `undebug all`. `clear ip route *` vide la table et force à réapprendre les routes.",
      ],
      code: `R1# debug ip rip
RIP: sending v2 update to 224.0.0.9 via GigabitEthernet0/1 (10.0.0.1)
RIP: received v2 update from 10.0.0.2 on GigabitEthernet0/1
     192.168.20.0/24 via 0.0.0.0 in 1 hops
R1# undebug all`,
      retiens: "Problème RIP : d'abord show ip protocols. debug ip rip, puis toujours undebug all.",
      keys: [
        ["show ip protocols", "Réglages de RIP : versions, minuteries, réseaux, interfaces passives, voisins."],
        ["show ip rip database", "Toutes les routes connues de RIP, même non retenues."],
        ["debug ip rip", "Affiche les mises à jour RIP envoyées et reçues ; arrêter avec undebug all."],
        ["clear ip route *", "Vide la table de routage et force à réapprendre."],
      ],
      ex: [
        { t: "qcm", q: "Quelle est la première commande à taper en cas de problème RIP ?", o: ["debug ip rip", "show ip protocols", "clear ip route *", "no router rip"], a: 1, why: "show ip protocols donne versions, réseaux, interfaces passives et voisins en un coup d'œil." },
        { t: "qcm", q: "Dans `debug ip rip`, la ligne `sending v1 update to 255.255.255.255` indique…", o: ["Que le routeur est en v2", "Que le routeur envoie en v1, en broadcast", "Une erreur d'authentification", "Que l'interface est passive"], a: 1, why: "255.255.255.255 = broadcast = RIP v1. En v2, on verrait 224.0.0.9." },
        { t: "fill", q: "Après un debug, on arrête toujours avec ___ all.", a: ["undebug", "no debug"], why: "Un debug oublié encombre la console et charge le routeur." },
        { t: "qcm", q: "Quelle commande montre aussi les routes RIP qui ne sont pas les meilleures ?", o: ["show ip route rip", "show ip rip database", "show ip interface brief", "show ip protocols"], a: 1, why: "La table de routage ne garde que les meilleures ; la base RIP les garde toutes." },
      ],
    },
    {
      id: "j4-depannage",
      title: "Dépannage : les erreurs les plus fréquentes",
      learn: [
        "**Aucune route R dans la table** : interface éteinte ou mauvaise adresse → `show ip interface brief`, puis `no shutdown`. **Un réseau manque chez le voisin** : oubli d'une commande network → ajouter la commande manquante.",
        "**Rien n'arrive d'un voisin** : versions différentes (v1 / v2) → `version 2` sur les deux routeurs. **Les voisins ne reçoivent plus rien** : passive-interface sur le lien entre routeurs → `no passive-interface G0/1`.",
        "**Route 172.16.0.0/16 au lieu des sous-réseaux** : résumé automatique actif → `no auto-summary`. **Le PC ne pingue pas, le routeur oui** : passerelle du PC absente ou fausse → corriger la passerelle.",
      ],
      retiens: "Symptôme → cause : interface, network oublié, version, passive, auto-summary, passerelle.",
      ex: [
        { t: "qcm", q: "La table montre `R 172.16.0.0/16` au lieu des sous-réseaux. Cause ?", o: ["Interface passive", "Résumé automatique actif", "Version différente", "Passerelle fausse"], a: 1, why: "Le résumé annonce le réseau de classe entier. Correction : no auto-summary." },
        { t: "qcm", q: "R1 ne reçoit rien de R2. R1 est en version 2, R2 sans version. Que faire ?", o: ["no auto-summary sur R1", "version 2 sur R2", "passive-interface sur R1", "clear ip route * sur R2"], a: 1, why: "R2 envoie en v1, que R1 (v2) refuse. Il faut version 2 sur les deux." },
        { t: "qcm", q: "Le routeur pingue partout, mais un PC ne sort pas de son LAN. Cause ?", o: ["Commande network oubliée", "Passerelle du PC absente ou fausse", "Version différente", "Résumé automatique"], a: 1, why: "Le routage marche (le routeur joint tout) ; c'est le PC qui ne sait pas sortir." },
        { t: "fill", q: "Un réseau manque chez le voisin : on a oublié une commande ___.", a: ["network"], why: "Sans network, le réseau n'est ni activé ni annoncé par RIP." },
      ],
    },
    {
      id: "j4-auth",
      title: "Bonus : l'authentification RIP v2",
      learn: [
        "But : **n'accepter que des voisins de confiance**. `key chain CLE-RIP` crée le trousseau, `key 1` puis `key-string Secret123` donne le mot de passe.",
        "Sur l'interface vers le voisin : `ip rip authentication mode md5` puis `ip rip authentication key-chain CLE-RIP`.",
        "**Important : même clé des deux côtés.** Si un seul routeur a la clé, il ignore les mises à jour de l'autre (message d'authentification invalide dans le debug).",
      ],
      code: `R1(config)# key chain CLE-RIP
R1(config-keychain)# key 1
R1(config-keychain-key)# key-string Secret123
R1(config-keychain-key)# exit
R1(config-keychain)# exit
R1(config)# interface GigabitEthernet0/1
R1(config-if)# ip rip authentication mode md5
R1(config-if)# ip rip authentication key-chain CLE-RIP`,
      retiens: "key chain + key-string, puis appliquer sur l'interface vers le voisin. Même clé des deux côtés.",
      keys: [["key chain", "Trousseau de clés qui contient le mot de passe d'authentification RIP."]],
      ex: [
        { t: "qcm", q: "Où applique-t-on l'authentification RIP ?", o: ["Dans router rip", "Sur l'interface vers le voisin", "Sur le LAN des PC", "En mode privilégié"], a: 1, why: "ip rip authentication … se tape en mode interface, sur le lien vers le voisin." },
        { t: "qcm", q: "TP 2, bonus : la clé MaroTech2026 est mise sur SIEGE seul. Que se passe-t-il ?", o: ["Rien ne change", "SIEGE ignore les mises à jour d'AG1 sans clé valide", "AG1 adopte la clé", "Le lien tombe"], a: 1, why: "Le debug montre un message d'authentification invalide tant qu'AG1 n'a pas la même clé." },
        { t: "fill", q: "Le mot de passe se définit avec la commande key-___.", a: ["string"], why: "key-string Secret123, dans la key chain." },
        { t: "qcm", q: "Quelle version de RIP permet l'authentification ?", o: ["v1 seulement", "v2 seulement", "Les deux", "Aucune"], a: 1, why: "Pas d'authentification en v1 : c'est un apport de v2 (texte ou MD5)." },
      ],
    },
    {
      id: "j4-tp1-statique",
      title: "TP 1 : le même réseau, d'abord en statique",
      learn: [
        "Topologie en ligne : R1 (LAN `192.168.1.0/24`, PC-A) — `10.1.1.0/30` — R2 (LAN `192.168.2.0/24`, PC-B) — `10.2.2.0/30` — R3 (LAN `192.168.3.0/24`, PC-C). R1 G0/1 10.1.1.1, R2 G0/0 10.1.1.2 et G0/1 10.2.2.1, R3 G0/0 10.2.2.2.",
        "Partie A : PC-A pingue 192.168.1.1 (oui) mais pas PC-C (non). Pourquoi ? **R1 ne connaît pas 192.168.3.0/24** : seuls ses réseaux connectés (C) sont dans sa table.",
        "Partie B, corrigé : **8 routes au total** (R1 : 3, R2 : 2, R3 : 3 — vers 192.168.1.0, 192.168.2.0 et 10.1.1.0). Pour un nouveau LAN 192.168.4.0/24 sur R3 : **1 route de plus sur R1 et 1 sur R2**.",
      ],
      code: `R1(config)# ip route 192.168.2.0 255.255.255.0 10.1.1.2
R1(config)# ip route 192.168.3.0 255.255.255.0 10.1.1.2
R1(config)# ip route 10.2.2.0 255.255.255.252 10.1.1.2`,
      retiens: "TP 1 en statique : 8 routes, et chaque nouveau LAN en demande encore.",
      ex: [
        { t: "qcm", q: "Partie A : pourquoi PC-A ne pingue-t-il pas PC-C ?", o: ["Le câble est mal branché", "R1 ne connaît pas 192.168.3.0/24", "PC-C n'a pas de passerelle", "Le switch bloque"], a: 1, why: "Sans routage, R1 n'a que ses réseaux C. 192.168.3.0 n'y est pas." },
        { t: "fill", q: "Partie B : combien de routes statiques au total sur les 3 routeurs ? ___", a: ["8", "huit"], why: "R1 : 3, R2 : 2, R3 : 3. Le calcul : 5 réseaux − réseaux connectés, pour chaque routeur." },
        { t: "qcm", q: "Quelles routes écrit-on sur R2 ?", o: ["192.168.1.0 via 10.1.1.1 et 192.168.3.0 via 10.2.2.2", "Une route par défaut", "192.168.2.0 via 10.1.1.1", "Les 5 réseaux"], a: 0, why: "R2 est connecté à 3 réseaux ; il lui manque les LAN de R1 et de R3, chacun via son voisin." },
        { t: "qcm", q: "Un nouveau LAN 192.168.4.0/24 apparaît sur R3. Combien de routes faut-il ajouter ?", o: ["0", "1, sur R3", "2 : une sur R1 et une sur R2", "3"], a: 2, why: "R3 le connaît (connecté). R1 et R2 doivent l'apprendre à la main." },
      ],
    },
    {
      id: "j4-tp1-ripv1",
      title: "TP 1 : passer à RIP v1",
      learn: [
        "Partie C : on active RIP **sans préciser de version**. R1 : `router rip`, `network 192.168.1.0`, `network 10.0.0.0`. R2 a 3 réseaux connectés mais **2 commandes network suffisent** (10.1.1.0 et 10.2.2.0 se résument en `network 10.0.0.0`).",
        "Corrigé : après 30 s, R1 voit 192.168.2.0 et 10.2.2.0 à **1 saut**, 192.168.3.0 à **2 sauts**. `debug ip rip` sur R2 montre la destination **255.255.255.255** (broadcast v1).",
        "Sans passive-interface, **les PC reçoivent les paquets RIP**, inutiles. Et PC-A pingue PC-C.",
      ],
      code: `R1(config)# router rip
R1(config-router)# network 192.168.1.0
R1(config-router)# network 10.0.0.0`,
      retiens: "RIP par défaut = v1, en broadcast : même les PC reçoivent les mises à jour.",
      ex: [
        { t: "qcm", q: "En RIP v1, quelle adresse de destination voit-on dans `debug ip rip` ?", o: ["224.0.0.9", "255.255.255.255", "10.0.0.0", "192.168.2.255"], a: 1, why: "RIP v1 envoie en broadcast. 224.0.0.9 n'apparaîtra qu'en v2." },
        { t: "qcm", q: "En mode Simulation, filtre RIP : les paquets RIP v1 arrivent-ils jusqu'aux PC ?", o: ["Oui, ils sont en broadcast", "Non, ils sont en multicast", "Non, le switch les bloque", "Seulement sur R1"], a: 0, why: "Le broadcast touche toutes les machines du LAN. passive-interface évite cela." },
        { t: "fill", q: "En RIP v1, R1 voit 192.168.3.0 à ___ sauts.", a: ["2", "deux"], why: "Il faut traverser R2 puis R3." },
      ],
    },
    {
      id: "j4-tp1-ripv2",
      title: "TP 1 : passage en RIP v2",
      learn: [
        "Partie D : on tape `version 2` et `no auto-summary` **sur R1 seulement**, puis on attend 3 minutes. Corrigé : **R1 en v2 envoie et n'accepte que du v2**. R2, en mode par défaut, **accepte** le v2 de R1 et garde donc 192.168.1.0.",
        "Mais R2 envoie en v1, que R1 refuse : **après 180 s, R1 perd ses routes**. On configure version 2 et no auto-summary sur R2 et R3 : les routes reviennent.",
        "`debug ip rip` sur R2 montre alors **224.0.0.9**. On ajoute `passive-interface` sur R1 G0/0, R2 G0/2, R3 G0/1 (les LAN), puis on sauvegarde.",
      ],
      retiens: "Un routeur en v2 ignore un voisin en mode par défaut : version 2 sur tous les routeurs.",
      ex: [
        { t: "qcm", q: "R1 en v2, R2 en mode par défaut. Pourquoi R1 perd-il ses routes RIP ?", o: ["R2 n'envoie plus rien", "R2 envoie en v1, que R1 en v2 refuse", "no auto-summary les a supprimées", "La passerelle est fausse"], a: 1, why: "R1 n'accepte que du v2 ; R2 continue d'envoyer en v1. Après 180 s (invalid), les routes tombent." },
        { t: "qcm", q: "Dans la même situation, pourquoi R2 garde-t-il la route vers 192.168.1.0 ?", o: ["Elle est statique", "En mode par défaut, R2 accepte le v1 et le v2", "R2 est en v2", "R1 envoie en broadcast"], a: 1, why: "Le mode par défaut reçoit les deux versions : le v2 de R1 est accepté." },
        { t: "fill", q: "Au bout de combien de secondes R1 perd-il les routes qu'il ne reçoit plus ? ___", a: ["180"], why: "C'est la minuterie invalid : 180 s sans nouvelles, la route passe à 16." },
        { t: "qcm", q: "Sur quelles interfaces met-on passive-interface dans le TP 1 ?", o: ["R1 G0/1, R2 G0/0, R3 G0/0", "R1 G0/0, R2 G0/2, R3 G0/1", "Toutes les interfaces", "Aucune"], a: 1, why: "Ce sont les interfaces des LAN (192.168.x), sans routeur derrière." },
      ],
    },
    {
      id: "j4-tp1-changement",
      title: "TP 1 : RIP face à un changement",
      learn: [
        "Partie E : sur R3, une **loopback** simule un nouveau LAN : `interface loopback 0`, `ip address 192.168.4.1 255.255.255.0`, puis `router rip` et `network 192.168.4.0`.",
        "Sur R1, 192.168.4.0/24 apparaît **à 2 sauts**. Corrigé : **une seule commande network sur R3 suffit**, aucun autre routeur n'est touché (en statique, il fallait 2 routes de plus).",
        "On fait ensuite `shutdown` sur la loopback : la route disparaît vite de R1 grâce à la **mise à jour déclenchée** (triggered update).",
      ],
      code: `R3(config)# interface loopback 0
R3(config-if)# ip address 192.168.4.1 255.255.255.0
R3(config-if)# router rip
R3(config-router)# network 192.168.4.0`,
      retiens: "En dynamique, un nouveau réseau = une seule commande sur le routeur qui le porte.",
      keys: [["Loopback", "Interface virtuelle toujours active, utilisée ici pour simuler un LAN."]],
      ex: [
        { t: "qcm", q: "Combien de commandes faut-il pour annoncer 192.168.4.0 à tout le réseau en RIP ?", o: ["1 network sur R3", "1 route sur R1 et 1 sur R2", "3, une par routeur", "Aucune"], a: 0, why: "R3 l'annonce, RIP le propage. Comparé au statique : 2 routes à taper." },
        { t: "qcm", q: "Pourquoi la route vers 192.168.4.0 disparaît-elle vite après le shutdown ?", o: ["Grâce au flush de 240 s", "Grâce à la mise à jour déclenchée", "Grâce au split horizon", "Parce que R1 redémarre"], a: 1, why: "Le changement d'état de l'interface déclenche une annonce immédiate, sans attendre." },
        { t: "fill", q: "Sur R1, la loopback de R3 apparaît à ___ sauts.", a: ["2", "deux"], why: "R1 → R2 → R3 : 2 routeurs traversés." },
      ],
    },
    {
      id: "j4-tp2-discontinu",
      title: "TP 2 : le réseau discontinu de MaroTech",
      learn: [
        "Scénario : un siège à **Casablanca** (SIEGE, LAN 172.16.1.0/24), deux agences, **Rabat** (AG1, LAN 172.16.2.0/25 et loopback RH 172.16.2.128/26) et **Marrakech** (AG2, LAN 172.16.3.0/24), reliées **en triangle** par 10.0.0.0/30, 10.0.0.4/30 et 10.0.0.8/30. Le siège est relié au **FAI** (200.1.1.0/30, série, pas de RIP).",
        "**Le piège** : les blocs sont tous dans 172.16.0.0, mais **séparés par des liens en 10.0.0.0**. C'est un **réseau discontinu**. Partie B, corrigé : en v1, AG1 et AG2 annoncent seulement **172.16.0.0, sans masque**. SIEGE, qui possède déjà 172.16.1.0/24, ne sait pas où se trouvent 172.16.2.0 et 172.16.3.0 : les pings échouent ou réussissent au hasard. Le /26 de la loopback est aussi mal compris.",
        "Partie C : `version 2`, `no auto-summary` sur SIEGE, AG1 et AG2, puis `clear ip route *`. `show ip route rip` sur SIEGE montre 172.16.2.0/25, 172.16.2.128/26 et 172.16.3.0/24. La route vers **10.0.0.8/30 apparaît deux fois** : elle est à 1 saut via AG1 comme via AG2, RIP garde les deux et **partage le trafic**.",
      ],
      retiens: "Réseau discontinu = il faut RIP v2 et no auto-summary partout.",
      ex: [
        { t: "qcm", q: "Pourquoi RIP v1 ne peut-il pas fonctionner dans le TP MaroTech ?", o: ["Il y a trop de routeurs", "172.16.0.0 est discontinu et v1 n'envoie que 172.16.0.0 sans masque", "Le FAI ne parle pas RIP", "Les liens sont en Gigabit"], a: 1, why: "Les agences résument en 172.16.0.0 : SIEGE ne sait pas quel morceau est où." },
        { t: "qcm", q: "Quel est le rôle exact de `no auto-summary` ici ?", o: ["Arrêter RIP", "Annoncer les vrais sous-réseaux avec leurs masques au lieu de 172.16.0.0", "Passer en v2", "Couper les mises à jour vers les PC"], a: 1, why: "Sans résumé, SIEGE reçoit 172.16.2.0/25, 172.16.2.128/26 et 172.16.3.0/24 séparément." },
        { t: "fill", q: "Après le passage en v2, on vide les anciennes routes avec clear ip route ___.", a: ["*"], why: "clear ip route * force les routeurs à réapprendre avec les bons masques." },
        { t: "qcm", q: "Pourquoi la route vers 10.0.0.8/30 apparaît-elle deux fois sur SIEGE ?", o: ["C'est une erreur de configuration", "Elle est à 1 saut via AG1 et via AG2 : équilibrage de charge", "Elle est statique et RIP", "Le FAI l'annonce aussi"], a: 1, why: "10.0.0.8/30 relie AG1 et AG2 : même coût par les deux. RIP partage le trafic." },
        { t: "qcm", q: "Partie A : un /25 suffit-il pour 100 postes à Rabat ?", o: ["Non, il faut un /24", "Oui : /25 = 126 adresses utilisables", "Non : /25 = 62 adresses", "Oui, mais tout juste 100"], a: 1, why: "/25 = 126, /26 = 62, /30 = 2. 126 ≥ 100." },
      ],
    },
    {
      id: "j4-tp2-defaut",
      title: "TP 2 : route par défaut diffusée par RIP",
      learn: [
        "Le FAI ne parle pas RIP : **du statique à la frontière, diffusé par RIP à l'intérieur**. Sur SIEGE : `ip route 0.0.0.0 0.0.0.0 200.1.1.2` (« tout ce que je ne connais pas, envoie-le au FAI »), puis dans `router rip` : `default-information originate`, qui fait **annoncer cette route par RIP** aux agences.",
        "Sur le FAI, les **routes de retour** : `ip route 172.16.0.0 255.255.0.0 200.1.1.1` et `ip route 10.0.0.0 255.0.0.0 200.1.1.1`. Le FAI ne reçoit aucune annonce RIP, il faut donc lui dire à la main comment revenir vers l'entreprise.",
        "À vérifier sur AG1 et AG2 : `R* 0.0.0.0/0` et « **Gateway of last resort** ». L'étoile signifie « route candidate par défaut ». Test : PC-R et PC-M pinguent 8.8.8.8.",
      ],
      code: `SIEGE(config)# ip route 0.0.0.0 0.0.0.0 200.1.1.2
SIEGE(config)# router rip
SIEGE(config-router)# default-information originate

FAI(config)# ip route 172.16.0.0 255.255.0.0 200.1.1.1
FAI(config)# ip route 10.0.0.0 255.0.0.0 200.1.1.1`,
      retiens: "Route par défaut statique sur le routeur de bordure + default-information originate pour la diffuser.",
      keys: [
        ["default-information originate", "Fait annoncer par RIP la route par défaut du routeur."],
        ["Gateway of last resort", "La route par défaut retenue par le routeur, affichée en tête de show ip route."],
      ],
      ex: [
        { t: "qcm", q: "À quoi sert `default-information originate` sur SIEGE ?", o: ["À créer la route par défaut", "À annoncer la route par défaut aux agences par RIP", "À parler RIP avec le FAI", "À authentifier les voisins"], a: 1, why: "La route par défaut est créée par ip route 0.0.0.0 … ; default-information originate la diffuse dans RIP." },
        { t: "qcm", q: "Pourquoi le FAI a-t-il besoin de routes statiques alors que les agences n'en ont aucune ?", o: ["Parce qu'il est en série", "Parce qu'il ne reçoit aucune annonce RIP", "Parce qu'il est en v1", "Il n'en a pas besoin"], a: 1, why: "Le FAI ne fait pas de RIP : sans routes de retour, les réponses vers 172.16.x ne reviendraient pas." },
        { t: "fill", q: "Sur AG1, la route par défaut apprise par RIP s'affiche ___ 0.0.0.0/0.", a: ["R*"], why: "R = apprise par RIP, * = route candidate par défaut." },
        { t: "qcm", q: "Sur SIEGE, quelle est la bonne route par défaut ?", o: ["ip route 0.0.0.0 0.0.0.0 200.1.1.1", "ip route 0.0.0.0 0.0.0.0 200.1.1.2", "ip route 8.8.8.8 255.255.255.255 200.1.1.1", "network 0.0.0.0"], a: 1, why: "Le prochain saut est le FAI, 200.1.1.2. 200.1.1.1 est l'adresse de SIEGE lui-même." },
      ],
    },
    {
      id: "j4-tp2-panne",
      title: "TP 2 : la panne d'un lien",
      learn: [
        "Partie F. **Avant** : `tracert 172.16.1.10` depuis PC-R, et on relève la route 172.16.1.0/24 sur AG1 (1 saut via SIEGE). **La panne** : sur SIEGE, interface G0/1 (lien vers AG1) : `shutdown`.",
        "**Pendant** : on relance tracert toutes les 10 s. Corrigé : la coupure de l'interface **déclenche une mise à jour immédiate**, le chemin change **en quelques secondes**. AG1 joint alors 172.16.1.0 **en 2 sauts via AG2**. Le triangle offre toujours un second chemin.",
        "**Après** : `no shutdown`, et la route revient à 1 saut via SIEGE. **Personne n'a modifié les routes** : c'est l'avantage du dynamique sur le statique.",
      ],
      retiens: "Panne dans le triangle : RIP bascule seul par le troisième routeur, en quelques secondes.",
      ex: [
        { t: "qcm", q: "Le lien SIEGE–AG1 est coupé. Comment AG1 joint-il 172.16.1.0 ?", o: ["Il ne le joint plus", "En 2 sauts via AG2", "Par le FAI", "En 1 saut via SIEGE"], a: 1, why: "Le triangle offre un second chemin : AG1 → AG2 → SIEGE, 2 sauts." },
        { t: "qcm", q: "Pourquoi le nouveau chemin a-t-il été trouvé sans intervention ?", o: ["Grâce à une route flottante", "RIP échange les routes et a appris l'autre chemin", "Grâce au FAI", "Grâce au split horizon"], a: 1, why: "RIP recalcule à partir des annonces des voisins. Une route statique, elle, serait restée sur le chemin mort." },
        { t: "qcm", q: "Pourquoi le chemin change-t-il en quelques secondes et pas en 3 minutes ?", o: ["Le shutdown d'une interface déclenche une mise à jour immédiate", "Le hold-down est court", "Le FAI prévient AG1", "Les PC relancent le calcul"], a: 0, why: "Panne visible (interface down) = triggered update. Les minuteries longues servent pour les pannes silencieuses." },
        { t: "qcm", q: "Citez une limite de RIP sur un réseau beaucoup plus grand.", o: ["15 sauts maximum et une convergence lente", "Il ne supporte pas le VLSM en v2", "Il n'a pas de métrique", "Il ne marche qu'en triangle"], a: 0, why: "16 = injoignable, minuteries lentes, vitesse ignorée : RIP reste réservé aux petits réseaux. D'où OSPF." },
      ],
    },
  ],
});
