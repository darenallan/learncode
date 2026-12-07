/* Jour 3 · Les rôles réseau
   (03 - Administration des rôles réseaux.pptx : DHCP, DNS, accès à distance — routage,
   VPN, proxy d'application Web). Les diapos 29 (conteneurs, HCI) et 37-38 (WSUS) sont hors
   sujet ici : WSUS est traité au jour 6 avec son propre support. */
COURS.day("windows-server", {
  id: "j3",
  label: "Jour 3",
  title: "Les rôles réseau : DHCP, DNS, accès à distance",
  summary:
    "Distribuer les adresses avec DHCP (DORA, bail, étendue, relais), traduire les noms avec DNS (FQDN, zones, redirecteurs, requêtes), puis relier les sites et les nomades avec le routage, le VPN et le proxy d'application Web.",
  bricks: [
    {
      id: "j3-dhcp",
      title: "Le serveur DHCP : à quoi ça sert ?",
      learn: [
        "Régler l'adresse IP de 300 PC à la main, c'est long et on se trompe. Le **DHCP** (Dynamic Host Configuration Protocol) le fait tout seul. Image : l'accueil d'un hôtel qui donne une chambre à chaque client qui arrive.",
        "Quand un appareil se branche, il demande sa configuration. Le serveur DHCP lui donne une **adresse IP**, un **masque**, une **passerelle**, les **serveurs DNS**, et d'autres options.",
        "Pourquoi ? **Simplifier** la gestion des adresses et **éviter les erreurs** d'adressage (deux PC avec la même IP). Pour qui ? Les **postes clients**. Les serveurs, eux, restent en IP fixe.",
      ],
      retiens: "Le DHCP distribue automatiquement IP, masque, passerelle et DNS aux postes clients.",
      keys: [["DHCP", "Protocole qui distribue automatiquement la configuration IP aux clients."]],
      ex: [
        { t: "qcm", q: "À qui le DHCP distribue-t-il surtout des adresses ?", o: ["Aux serveurs", "Aux postes clients", "Aux switchs uniquement", "Aux sites web"], a: 1, why: "Le cours : « Pour qui ? Les postes clients ». Les serveurs gardent une IP fixe." },
        { t: "qcm", q: "Lequel de ces éléments le DHCP ne fournit PAS ?", o: ["L'adresse IP", "La passerelle", "Les serveurs DNS", "Le mot de passe de l'utilisateur"], a: 3, why: "Le DHCP donne la configuration réseau, pas d'identifiants." },
        { t: "fill", q: "Le protocole qui attribue automatiquement les adresses IP s'appelle ___.", a: ["DHCP"], why: "Dynamic Host Configuration Protocol." },
        { t: "qcm", q: "Quel problème le DHCP aide-t-il à éviter ?", o: ["Les virus", "Deux machines avec la même adresse IP", "Les pannes de disque", "Les coupures de courant"], a: 1, why: "Il tient le registre des adresses données, ce qui évite les doublons." },
      ],
    },
    {
      id: "j3-dora",
      title: "Le dialogue DORA",
      learn: [
        "L'échange DHCP se fait en **4 messages**, qu'on retient avec le mot **DORA**.",
        "**D**iscover : le client crie sur le réseau « Y a-t-il un serveur DHCP ? ». **O**ffer : le serveur répond « Je te propose cette adresse ».",
        "**R**equest : le client dit « D'accord, je prends cette adresse ». **A**ck : le serveur confirme et **note** l'attribution, pour ne jamais la donner deux fois.",
        "Image : au restaurant, tu demandes une table (Discover), on t'en propose une (Offer), tu dis oui (Request), le serveur la marque comme occupée (Ack).",
      ],
      code: `Client                         Serveur DHCP
  | --- DHCP Discover -------->  |   « un serveur DHCP ? »
  | <-- DHCP Offer ------------  |   « je te propose 192.168.100.20 »
  | --- DHCP Request --------->  |   « je la prends »
  | <-- DHCP Ack --------------  |   « c'est noté »`,
      retiens: "DORA : Discover, Offer, Request, Ack.",
      keys: [["DORA", "Les 4 messages DHCP : Discover, Offer, Request, Ack."]],
      ex: [
        { t: "qcm", q: "Quel est l'ordre des messages DHCP ?", o: ["Offer, Discover, Ack, Request", "Discover, Offer, Request, Ack", "Request, Offer, Discover, Ack", "Discover, Request, Offer, Ack"], a: 1, why: "DORA : le client cherche, le serveur propose, le client accepte, le serveur confirme." },
        { t: "qcm", q: "Quel message envoie le serveur pour proposer une adresse ?", o: ["Discover", "Offer", "Request", "Ack"], a: 1, why: "Offer = l'offre du serveur." },
        { t: "fill", q: "Le dernier message, qui confirme l'attribution, s'appelle DHCP ___.", a: ["Ack", "Acknowledge", "ACK"], why: "Ack = accusé de réception. Le serveur enregistre alors l'attribution." },
        { t: "qcm", q: "Qui envoie le DHCP Request ?", o: ["Le serveur", "Le client", "Le routeur", "Le DNS"], a: 1, why: "Le client accepte l'offre avec un Request." },
      ],
    },
    {
      id: "j3-bail",
      title: "Le bail DHCP",
      learn: [
        "L'adresse n'est pas donnée pour toujours : elle est **prêtée**. Ce prêt s'appelle le **bail**, comme la location d'un appartement.",
        "Le bail a une **durée de vie**. Elle change selon le type de connexion : courte pour un Wi-Fi d'accueil où les gens passent, plus longue pour les postes fixes du bureau.",
        "Avant la fin, le client **renouvelle** son bail. Habituellement il essaie à **la moitié** de la durée. S'il part, l'adresse redevient libre pour un autre.",
      ],
      retiens: "Le bail = durée de prêt de l'adresse ; le client le renouvelle avant la fin.",
      keys: [["Bail", "Durée pendant laquelle un client peut garder l'adresse IP prêtée."]],
      ex: [
        { t: "qcm", q: "Qu'est-ce que le bail DHCP ?", o: ["Le prix de la licence DHCP", "La durée de vie de l'adresse IP prêtée au client", "Le nombre de clients maximum", "Le nom du serveur"], a: 1, why: "Définition du cours : durée de vie de l'adresse IP pour le client." },
        { t: "qcm", q: "Pour un Wi-Fi invités avec beaucoup de passage, quelle durée de bail est la plus logique ?", o: ["Courte", "Très longue (un an)", "Infinie", "Ça n'a pas d'importance"], a: 0, why: "Un bail court libère vite les adresses des visiteurs partis. Le cours : durée différente selon le type de connexion." },
        { t: "fill", q: "La durée de prêt d'une adresse DHCP s'appelle le ___.", a: ["bail"], why: "En anglais : lease." },
        { t: "qcm", q: "Que fait le client avant la fin de son bail ?", o: ["Il éteint sa carte réseau", "Il le renouvelle", "Il change de masque", "Il demande une IP fixe"], a: 1, why: "Le processus de renouvellement permet de garder son adresse." },
      ],
    },
    {
      id: "j3-etendue",
      title: "L'étendue et ses options",
      learn: [
        "Une **étendue** (scope) est la **plage d'adresses** que le serveur peut distribuer. On définit **une étendue par sous-réseau**. Image : un carnet de tickets numérotés pour chaque salle.",
        "On peut y mettre des **réservations** : une adresse toujours donnée au **même appareil** (repéré par son adresse MAC), par exemple une imprimante.",
        "On règle aussi des **options**. Exemple du cours : **003 Router** = 192.168.100.254 (la passerelle), **006 DNS Servers** = 192.168.100.1 et .2, **015 DNS Domain Name** = SUPINFO.COM.",
      ],
      code: `Option                Valeur
003 Router            192.168.100.254
006 DNS Servers       192.168.100.1, 192.168.100.2
015 DNS Domain Name   SUPINFO.COM`,
      retiens: "Une étendue par sous-réseau ; les options donnent passerelle (003), DNS (006), domaine (015).",
      keys: [
        ["Étendue (scope)", "Plage d'adresses qu'un serveur DHCP distribue pour un sous-réseau."],
        ["Réservation", "Adresse toujours attribuée au même appareil."],
        ["Option 003", "Routeur (passerelle par défaut) donné aux clients."],
      ],
      ex: [
        { t: "qcm", q: "Combien d'étendues crée-t-on ?", o: ["Une seule pour tout le réseau", "Une par sous-réseau", "Une par client", "Une par serveur DNS"], a: 1, why: "Le cours : « Définition d'une étendue par sous-réseau »." },
        { t: "qcm", q: "Quelle option DHCP donne la passerelle par défaut ?", o: ["003 Router", "006 DNS Servers", "015 DNS Domain Name", "051 Lease"], a: 0, why: "003 Router = la passerelle. 006 donne les DNS, 015 le nom de domaine." },
        { t: "fill", q: "Pour qu'une imprimante reçoive toujours la même adresse par DHCP, on crée une ___.", a: ["réservation", "reservation"], why: "La réservation lie une adresse à un appareil précis." },
        { t: "qcm", q: "Dans l'exemple du cours, quel nom de domaine DNS reçoivent les clients ?", o: ["ynov.com", "SUPINFO.COM", "local", "192.168.100.1"], a: 1, why: "Option 015 DNS Domain Name = SUPINFO.COM." },
      ],
    },
    {
      id: "j3-dhcp-ad",
      title: "DHCP, Active Directory et groupes",
      learn: [
        "Un serveur DHCP doit être **autorisé dans l'AD**. Sinon il ne distribue rien. C'est une protection : un serveur DHCP pirate (ou mal branché) ne peut pas semer de fausses adresses.",
        "Le DHCP fait aussi la **mise à jour dynamique du DNS** : quand il donne une adresse à `pc1`, il prévient le DNS que `pc1` est maintenant à cette IP.",
        "Deux **groupes de sécurité** existent. **Administrateurs DHCP** : accès complet. **Utilisateurs DHCP** : accès en **lecture seule** (ils voient, ne modifient pas).",
      ],
      retiens: "Un DHCP doit être autorisé dans l'AD ; Utilisateurs DHCP = lecture seule.",
      keys: [
        ["Autorisation DHCP", "Validation d'un serveur DHCP dans l'AD avant qu'il distribue des adresses."],
        ["Utilisateurs DHCP", "Groupe qui peut consulter la console DHCP sans la modifier."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi faut-il autoriser un serveur DHCP dans l'AD ?", o: ["Pour qu'il soit plus rapide", "Pour empêcher un serveur DHCP non prévu de distribuer des adresses", "Pour lui donner une IP", "Pour activer le bureau à distance"], a: 1, why: "Seuls les serveurs autorisés distribuent : un DHCP pirate est neutralisé." },
        { t: "qcm", q: "Un stagiaire doit voir les baux DHCP sans rien pouvoir changer. Dans quel groupe le mettre ?", o: ["Administrateurs DHCP", "Utilisateurs DHCP", "Enterprise Admins", "Domain Admins"], a: 1, why: "Utilisateurs DHCP = lecture seule. Les autres groupes donnent bien trop de droits." },
        { t: "fill", q: "Le groupe Utilisateurs DHCP a un accès en ___ seule.", a: ["lecture"], why: "Le cours : « Accès en lecture seule »." },
        { t: "qcm", q: "Que fait la mise à jour dynamique du DNS ?", o: ["Elle supprime le DNS", "Le DHCP inscrit dans le DNS le nom et la nouvelle IP du client", "Elle change le masque", "Elle renouvelle les baux"], a: 1, why: "DHCP et DNS travaillent ensemble : le nom du poste pointe vers sa nouvelle adresse." },
      ],
    },
    {
      id: "j3-relais",
      title: "L'agent relais DHCP",
      learn: [
        "Le message **Discover** est un **broadcast** : un cri lancé à tout le réseau local. Or un **routeur ne laisse pas passer les broadcasts**. Un client d'un autre sous-réseau ne peut donc pas joindre le serveur DHCP.",
        "Solution : l'**agent relais** (DHCP/BOOTP relay). Activé sur le routeur, il **attrape** la demande et la **transmet** au serveur DHCP de l'autre côté. Image : un facteur qui porte ta lettre au bon bureau.",
        "Schéma du cours : le serveur DHCP est dans le **Subnet 1** avec le client A. Les clients B et C sont dans le **Subnet 2**. Le routeur, avec le relais activé, leur permet d'obtenir une adresse.",
      ],
      retiens: "Les broadcasts ne passent pas les routeurs : l'agent relais transmet les demandes DHCP.",
      keys: [
        ["Broadcast", "Message envoyé à toutes les machines du réseau local."],
        ["Agent relais DHCP", "Fonction qui transmet les demandes DHCP d'un sous-réseau à un serveur situé ailleurs."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi un client du Subnet 2 ne joint-il pas seul le serveur DHCP du Subnet 1 ?", o: ["Parce que son câble est trop court", "Parce que le routeur ne transmet pas les broadcasts", "Parce que le DHCP refuse les autres réseaux", "Parce qu'il n'a pas de DNS"], a: 1, why: "Le Discover est un broadcast et les routeurs bloquent les broadcasts." },
        { t: "fill", q: "La fonction qui transmet les demandes DHCP à travers un routeur s'appelle l'agent ___.", a: ["relais", "relai"], why: "DHCP/BOOTP relay agent." },
        { t: "qcm", q: "Où active-t-on l'agent relais dans le schéma du cours ?", o: ["Sur le client A", "Sur le routeur entre les deux sous-réseaux", "Sur le serveur DNS", "Sur chaque client"], a: 1, why: "Le schéma montre « Router (with DHCP/BOOTP relay enabled) »." },
        { t: "qcm", q: "Sans agent relais, quelle autre solution ?", o: ["Un serveur DHCP dans chaque sous-réseau", "Un masque plus grand", "Désactiver le DNS", "Mettre tous les clients en Wi-Fi"], a: 0, why: "Chaque sous-réseau aurait alors son propre serveur, ce qui coûte plus cher." },
      ],
    },
    {
      id: "j3-ipconfig",
      title: "Les commandes ipconfig",
      learn: [
        "Côté client, quatre commandes à connaître pour vérifier et dépanner le DHCP.",
        "`ipconfig` affiche l'IP, le masque et la passerelle. `ipconfig /all` affiche **tout** : adresse MAC, serveur DHCP, serveurs DNS, dates du bail.",
        "`ipconfig /release` **rend** l'adresse au serveur. `ipconfig /renew` en **redemande** une (on relance l'échange DHCP). On les utilise souvent à la suite pour repartir de zéro.",
      ],
      code: `ipconfig            # résumé : IP, masque, passerelle
ipconfig /all       # tout, dont le serveur DHCP et le bail
ipconfig /release   # rendre l'adresse
ipconfig /renew     # en redemander une`,
      retiens: "/release rend l'adresse, /renew en redemande une, /all montre tout.",
      keys: [
        ["ipconfig /release", "Libère l'adresse IP obtenue par DHCP."],
        ["ipconfig /renew", "Redemande une adresse au serveur DHCP."],
      ],
      ex: [
        { t: "qcm", q: "Quelle commande affiche l'adresse du serveur DHCP et les dates du bail ?", o: ["ipconfig", "ipconfig /all", "ipconfig /flushdns", "ping"], a: 1, why: "Seul /all montre le détail complet, dont le serveur DHCP et le bail." },
        { t: "qcm", q: "Tu as corrigé l'étendue DHCP. Quelles commandes lances-tu sur le poste pour prendre la nouvelle config ?", o: ["ipconfig /release puis ipconfig /renew", "ipconfig /all puis ipconfig", "gpupdate /force", "nslookup"], a: 0, why: "On rend l'ancienne adresse, puis on en redemande une : le client reçoit la nouvelle configuration." },
        { t: "fill", q: "Pour redemander une adresse au serveur DHCP : ipconfig /___", a: ["renew"], why: "renew = renouveler." },
        { t: "qcm", code: "ipconfig /release", q: "Qu'arrive-t-il juste après ?", o: ["Le poste a une nouvelle adresse", "Le poste n'a plus d'adresse IP DHCP", "Le cache DNS est vidé", "Le PC redémarre"], a: 1, why: "/release rend l'adresse : le poste n'en a plus tant qu'il n'a pas fait /renew." },
      ],
    },
    {
      id: "j3-dns",
      title: "Le serveur DNS : traduire les noms",
      learn: [
        "Les machines se parlent avec des **adresses IP**, mais les humains retiennent mieux des **noms**. Le **DNS** (Domain Name System) traduit l'un en l'autre. C'est l'annuaire du téléphone d'Internet.",
        "Exemple du cours : on préfère taper `www.ynov.com` plutôt que `194.140.247.110`.",
        "Le principe : le PC demande au serveur DNS « Qui est www.ynov.com ? ». Le DNS répond « Son adresse IP est 194.140.247.110 ». Le PC contacte alors le serveur web à cette adresse.",
        "Le DNS est **organisé en hiérarchie** de domaines (prochaine brique) et assure la **résolution de noms** sur les réseaux TCP/IP.",
      ],
      code: `PC  → DNS : « Qui est www.ynov.com ? »
DNS → PC  : « Son adresse IP est 194.140.247.110 »
PC  → 194.140.247.110 : accès au site`,
      retiens: "Le DNS traduit un nom (www.ynov.com) en adresse IP (194.140.247.110).",
      keys: [
        ["DNS", "Domain Name System : traduit les noms en adresses IP."],
        ["Résolution de noms", "Trouver l'adresse IP qui correspond à un nom."],
      ],
      ex: [
        { t: "qcm", q: "Quel est le rôle principal du DNS ?", o: ["Distribuer des adresses IP", "Traduire des noms en adresses IP", "Chiffrer le trafic", "Sauvegarder les fichiers"], a: 1, why: "Distribuer des adresses, c'est le DHCP. Le DNS fait la résolution de noms." },
        { t: "fill", q: "Trouver l'adresse IP correspondant à un nom s'appelle la ___ de noms.", a: ["résolution", "resolution"], why: "Le cours : « Assurer la résolution de noms des réseaux TCP/IP »." },
        { t: "qcm", q: "Dans l'exemple du cours, que répond le DNS à « Qui est www.ynov.com ? »", o: ["192.168.100.1", "194.140.247.110", "pc1.paris.ynov.com", "ynov"], a: 1, why: "Le DNS renvoie l'adresse IP du serveur web : 194.140.247.110." },
        { t: "qcm", q: "Après la réponse du DNS, que fait le PC ?", o: ["Il redemande au DNS", "Il contacte le serveur web à l'adresse reçue", "Il redémarre", "Il demande une IP au DHCP"], a: 1, why: "Il a maintenant l'adresse : il accède à 194.140.247.110." },
      ],
    },
    {
      id: "j3-fqdn",
      title: "La hiérarchie et le FQDN",
      learn: [
        "Les noms DNS se lisent **de droite à gauche**, du plus général au plus précis, comme une adresse postale : pays, ville, rue, numéro.",
        "Exemple du cours : `pc1.paris.ynov.com.` Le point final `.` est la **racine**. `com` est le **domaine de premier niveau**. `ynov` le **domaine de second niveau**. `paris` un **sous-domaine**. `pc1` le **nom d'hôte** (le nom de la machine).",
        "Le nom complet, jusqu'à la racine, s'appelle le **FQDN** (Fully Qualified Domain Name, nom de domaine complet). Le **suffixe DNS** est tout sauf l'hôte : `paris.ynov.com`.",
      ],
      code: `pc1 . paris . ynov . com .
 │      │       │     │   └─ racine
 │      │       │     └───── premier niveau
 │      │       └─────────── second niveau
 │      └─────────────────── sous-domaine
 └────────────────────────── nom d'hôte
FQDN = pc1.paris.ynov.com.   suffixe DNS = paris.ynov.com`,
      retiens: "Un FQDN se lit de droite à gauche : racine, premier niveau, second niveau, sous-domaine, hôte.",
      keys: [
        ["FQDN", "Fully Qualified Domain Name : nom complet d'une machine jusqu'à la racine."],
        ["Nom d'hôte", "Nom de la machine, à gauche du FQDN (pc1)."],
        ["Domaine de premier niveau", "La dernière partie du nom : com, fr, org…"],
      ],
      ex: [
        { t: "qcm", q: "Dans pc1.paris.ynov.com, quel est le nom d'hôte ?", o: ["com", "ynov", "paris", "pc1"], a: 3, why: "Le nom d'hôte est tout à gauche : pc1." },
        { t: "qcm", q: "Dans pc1.paris.ynov.com, « ynov » est…", o: ["le domaine de premier niveau", "le domaine de second niveau", "un sous-domaine", "la racine"], a: 1, why: "De droite à gauche : com (premier niveau), ynov (second niveau), paris (sous-domaine)." },
        { t: "fill", q: "Le nom complet d'une machine jusqu'à la racine s'appelle le ___.", a: ["FQDN"], why: "Fully Qualified Domain Name." },
        { t: "qcm", q: "Quel est le suffixe DNS de pc1.paris.ynov.com ?", o: ["pc1", "paris.ynov.com", "com", "pc1.paris"], a: 1, why: "Le suffixe (domaine) est tout ce qui suit le nom d'hôte : paris.ynov.com." },
        { t: "qcm", q: "Que représente le point final dans pc1.paris.ynov.com. ?", o: ["Une faute de frappe", "La racine du DNS", "Le premier niveau", "La fin du nom d'hôte"], a: 1, why: "Le cours : « Indication de racine = . »." },
      ],
    },
    {
      id: "j3-nommage",
      title: "Les règles de nommage DNS",
      learn: [
        "Un nom de domaine ou d'hôte ne peut pas contenir n'importe quoi. Caractères autorisés : les lettres **A à Z**, les chiffres **0 à 9** et le **tiret** `-`.",
        "Les **majuscules et minuscules ne sont pas différenciées** : `YNOV.com` et `ynov.com` désignent la même chose.",
        "L'**underscore** `_` **ne peut pas** être utilisé dans un nom d'hôte : c'est un caractère **réservé**. Donc `srv_web` est refusé, `srv-web` est bon.",
      ],
      retiens: "Lettres, chiffres et tiret seulement ; pas d'underscore ; la casse ne compte pas.",
      keys: [],
      ex: [
        { t: "qcm", q: "Lequel de ces noms d'hôte est valide ?", o: ["srv_web", "srv web", "srv-web", "srv@web"], a: 2, why: "Seuls lettres, chiffres et tiret sont autorisés. _ est réservé, l'espace et @ sont interdits." },
        { t: "qcm", q: "YNOV.COM et ynov.com sont-ils le même nom ?", o: ["Oui, la casse n'est pas différenciée", "Non, ce sont deux domaines", "Seulement sur Windows", "Seulement pour les sous-domaines"], a: 0, why: "Le cours : majuscules et minuscules ne sont pas différenciées." },
        { t: "fill", q: "Le caractère réservé, interdit dans un nom d'hôte, est l'___ (_).", a: ["underscore", "tiret bas"], why: "Le cours : « L'underscore (_) ne peut pas être utilisé, étant un caractère réservé »." },
      ],
    },
    {
      id: "j3-zones",
      title: "Les zones DNS",
      learn: [
        "Une **zone** est la partie de l'annuaire DNS dont un serveur s'occupe, par exemple tout `ynov.com`.",
        "**Zone principale** : la **copie maître**. C'est là qu'on modifie les enregistrements.",
        "**Zone secondaire** : une **copie en lecture seule** d'une zone principale hébergée sur un autre serveur. Elle sert de secours et répartit les requêtes. Image : une photocopie du registre, qu'on peut consulter mais pas modifier.",
        "**Zone intégrée à Active Directory** : les données sont stockées **dans l'AD** au lieu de fichiers de zone. Elles sont alors répliquées avec l'AD et chaque contrôleur de domaine peut les modifier.",
      ],
      retiens: "Principale = copie maître ; secondaire = copie en lecture seule ; intégrée AD = stockée dans l'AD.",
      keys: [
        ["Zone principale", "Copie maître, modifiable, des données d'une zone DNS."],
        ["Zone secondaire", "Copie en lecture seule d'une zone principale située sur un autre serveur."],
        ["Zone intégrée AD", "Zone dont les données sont stockées dans l'Active Directory."],
      ],
      ex: [
        { t: "qcm", q: "Sur quel type de zone peut-on modifier les enregistrements ?", o: ["Zone secondaire", "Zone principale", "Aucune", "Seulement la zone racine"], a: 1, why: "La principale est la copie maître. La secondaire est en lecture seule." },
        { t: "qcm", q: "Une zone dont les données sont stockées dans l'Active Directory est…", o: ["une zone secondaire", "une zone intégrée à Active Directory", "une zone de cache", "un redirecteur"], a: 1, why: "Définition du cours : données stockées dans l'AD plutôt que dans des fichiers de zone." },
        { t: "fill", q: "Une copie en lecture seule d'une zone principale s'appelle une zone ___.", a: ["secondaire"], why: "Elle est hébergée sur un autre serveur et se met à jour depuis la principale." },
        { t: "qcm", q: "À quoi sert une zone secondaire sur un 2e serveur ?", o: ["À remplacer l'AD", "À avoir un secours et répartir les requêtes", "À distribuer des adresses", "À rien"], a: 1, why: "Si le serveur principal tombe, la zone secondaire répond encore aux questions." },
      ],
    },
    {
      id: "j3-redirecteurs",
      title: "Les redirecteurs",
      learn: [
        "Ton serveur DNS interne connaît les noms de l'entreprise, pas ceux d'Internet. Que faire quand on lui demande `www.google.com` ?",
        "Un **redirecteur** (forwarder) est un serveur DNS à qui on **transfère** les questions sur les **noms externes**. Image : le standardiste qui ne connaît pas la réponse et passe l'appel à un collègue.",
        "Un **redirecteur conditionnel** transfère seulement les questions sur **un domaine précis**. Exemple : tout ce qui finit par `partenaire.com` part vers le DNS du partenaire.",
      ],
      retiens: "Redirecteur = on transfère les questions externes ; conditionnel = seulement pour un domaine donné.",
      keys: [
        ["Redirecteur", "Serveur DNS qui reçoit les requêtes que le DNS local ne sait pas résoudre."],
        ["Redirecteur conditionnel", "Redirecteur utilisé seulement pour un nom de domaine précis."],
      ],
      ex: [
        { t: "qcm", q: "Ton DNS interne doit résoudre les noms Internet. Que configures-tu ?", o: ["Une zone secondaire de google.com", "Un redirecteur vers un DNS Internet", "Un agent relais DHCP", "Une réservation"], a: 1, why: "Le redirecteur transfère les requêtes externes aux serveurs DNS d'Internet." },
        { t: "qcm", q: "Les noms en partenaire.com doivent être demandés au DNS du partenaire, et seulement eux. Que configures-tu ?", o: ["Un redirecteur conditionnel pour partenaire.com", "Un redirecteur général", "Une zone principale partenaire.com", "Rien"], a: 0, why: "Conditionnel = selon le nom de domaine demandé." },
        { t: "fill", q: "Un redirecteur qui ne s'applique qu'à un domaine précis est dit ___.", a: ["conditionnel"], why: "Redirecteur conditionnel = forwarding par nom de domaine." },
      ],
    },
    {
      id: "j3-requetes",
      title: "Requêtes récursives et itératives",
      learn: [
        "Il y a deux façons de poser une question DNS.",
        "**Requête récursive** : « Trouve-moi la réponse complète. » Le serveur doit répondre par un succès ou un échec, quitte à aller chercher lui-même. C'est ce que fait le **client** (le résolveur) avec son serveur DNS.",
        "**Requête itérative** : « Donne-moi ce que tu sais. » Le serveur répond avec sa meilleure info, souvent « demande plutôt à tel serveur ». C'est ce que fait le serveur DNS avec les autres serveurs.",
        "Exemple du cours pour `www.whitehouse.gov`. Le client pose 1 question récursive. Le serveur interroge en itératif la **racine** `.`, puis le serveur **gov**, puis **whitehouse.gov**, et renvoie la réponse au client (8 messages).",
      ],
      code: `Client ──(1) récursive──> Serveur DNS
Serveur ──(2)──> racine « . »         <──(3)── « demande à gov »
Serveur ──(4)──> gov                  <──(5)── « demande à whitehouse.gov »
Serveur ──(6)──> whitehouse.gov       <──(7)── « voici l'IP de www »
Serveur ──(8)──> Client : la réponse`,
      retiens: "Client → serveur : récursive (réponse complète). Serveur → autres serveurs : itératives.",
      keys: [
        ["Requête récursive", "Le serveur doit fournir la réponse complète (succès ou échec)."],
        ["Requête itérative", "Le serveur donne sa meilleure info locale, souvent un renvoi vers un autre serveur."],
      ],
      ex: [
        { t: "qcm", q: "Quel type de requête envoie un poste client à son serveur DNS ?", o: ["Itérative", "Récursive", "Conditionnelle", "Secondaire"], a: 1, why: "Le client (résolveur) veut une réponse complète : requête récursive." },
        { t: "qcm", q: "Dans l'exemple, quel serveur est interrogé en premier par le serveur DNS ?", o: ["whitehouse.gov", "gov", "La racine « . »", "Le client"], a: 2, why: "On part toujours du sommet de la hiérarchie : la racine, puis gov, puis whitehouse.gov." },
        { t: "fill", q: "Une requête où le serveur répond avec sa meilleure info locale est dite ___.", a: ["itérative", "iterative"], why: "Le serveur ne cherche pas plus loin : il renvoie vers un autre serveur." },
        { t: "qcm", q: "Avec une requête récursive, le serveur…", o: ["peut répondre « je ne sais pas, demande ailleurs »", "doit répondre par un succès ou un échec définitif", "redirige vers le DHCP", "ne répond jamais"], a: 1, why: "La récursive force le serveur à aller jusqu'au bout." },
      ],
    },
    {
      id: "j3-dns-cmd",
      title: "Les commandes DNS",
      learn: [
        "`nslookup` interroge un serveur DNS à la main : `nslookup www.ynov.com` affiche l'IP trouvée et le serveur qui a répondu. L'outil de base pour tester.",
        "Le PC garde les réponses récentes dans un **cache** (une mémoire de travail) pour ne pas redemander. `ipconfig /displaydns` **affiche** ce cache. `ipconfig /flushdns` le **vide** et le réinitialise.",
        "`ipconfig /registerdns` réactualise les baux DHCP et **réinscrit** dans le DNS les noms de l'ordinateur.",
        "Cas typique : un site a changé d'IP mais ton PC va encore à l'ancienne. Il a gardé l'ancienne réponse en cache : `ipconfig /flushdns`.",
      ],
      code: `nslookup www.ynov.com     # tester une résolution
ipconfig /displaydns      # voir le cache DNS
ipconfig /flushdns        # vider le cache DNS
ipconfig /registerdns     # réinscrire le PC dans le DNS`,
      retiens: "nslookup pour tester, /flushdns pour vider le cache, /registerdns pour se réinscrire.",
      keys: [
        ["nslookup", "Commande qui interroge un serveur DNS."],
        ["Cache DNS", "Mémoire des réponses DNS récentes sur le poste."],
      ],
      ex: [
        { t: "qcm", q: "Un site a changé d'adresse IP, mais ton PC tombe encore sur l'ancienne. Quelle commande ?", o: ["ipconfig /flushdns", "ipconfig /release", "gpupdate /force", "ipconfig /all"], a: 0, why: "L'ancienne réponse est dans le cache DNS : /flushdns le vide." },
        { t: "qcm", q: "Quelle commande affiche le contenu du cache DNS ?", o: ["ipconfig /displaydns", "ipconfig /flushdns", "nslookup", "ipconfig /renew"], a: 0, why: "display = afficher." },
        { t: "fill", q: "La commande pour interroger un serveur DNS à la main est ___.", a: ["nslookup"], why: "Name Server lookup." },
        { t: "qcm", q: "Que fait ipconfig /registerdns ?", o: ["Il vide le cache", "Il réactualise les baux DHCP et réinscrit les noms du PC dans le DNS", "Il supprime la zone", "Il crée un redirecteur"], a: 1, why: "Définition du cours." },
      ],
    },
    {
      id: "j3-routage",
      title: "Le routage avec Windows Server",
      learn: [
        "Le rôle **Accès à distance** de Windows Server contient le service **RRAS** (Routing and Remote Access Service). Il peut transformer le serveur en **routeur**.",
        "Le cours cite trois fonctions. Le **routage traditionnel** : faire passer les paquets d'un réseau à l'autre.",
        "La **NAT** (traduction d'adresses) : traduire les adresses privées internes en une adresse publique pour sortir sur Internet. Image : le standard d'une entreprise, un seul numéro public pour tous les postes.",
        "Le protocole **RIP** : les routeurs se partagent automatiquement leurs routes avec leurs voisins.",
      ],
      retiens: "RRAS fait de Windows Server un routeur : routage, NAT, RIP.",
      keys: [
        ["RRAS", "Routing and Remote Access Service : routage, NAT et VPN sous Windows Server."],
        ["NAT", "Traduction des adresses IP privées en adresse publique."],
        ["RIP", "Protocole où les routeurs s'échangent leurs routes."],
      ],
      ex: [
        { t: "qcm", q: "Quel service Windows Server gère le routage et le VPN ?", o: ["RRAS", "DHCP", "IIS", "WSUS"], a: 0, why: "Routing and Remote Access Service." },
        { t: "qcm", q: "À quoi sert la NAT ?", o: ["À traduire les noms en IP", "À traduire des adresses privées en adresse publique", "À distribuer des adresses", "À chiffrer les données"], a: 1, why: "Traduire les noms, c'est le DNS ; distribuer, c'est le DHCP." },
        { t: "fill", q: "Le protocole de routage cité par le cours, où les routeurs partagent leurs routes, est ___.", a: ["RIP"], why: "Routing Information Protocol." },
      ],
    },
    {
      id: "j3-vpn",
      title: "Le VPN : accès à distance et site à site",
      learn: [
        "Un **VPN** (Virtual Private Network, réseau privé virtuel) crée une **liaison sécurisée** à travers Internet. Image : un tunnel privé creusé sous une route publique.",
        "**VPN d'accès à distance** : un **utilisateur** nomade (télétravail, déplacement) se connecte depuis son PC au réseau de l'entreprise, comme s'il était au bureau.",
        "**VPN site à site** : deux **réseaux entiers** sont reliés en permanence, par exemple le siège et une filiale. Les deux serveurs RRAS gardent le tunnel ouvert, les utilisateurs n'ont rien à faire.",
      ],
      retiens: "Accès à distance = une personne vers le réseau ; site à site = un réseau vers un autre réseau.",
      keys: [
        ["VPN", "Liaison sécurisée à travers un réseau public."],
        ["VPN site à site", "Tunnel permanent entre deux réseaux d'entreprise."],
      ],
      ex: [
        { t: "qcm", q: "Une commerciale doit accéder aux fichiers de l'entreprise depuis son hôtel. Quel VPN ?", o: ["VPN d'accès à distance", "VPN site à site", "Aucun, le DNS suffit", "Un redirecteur"], a: 0, why: "Une personne isolée qui se connecte : accès à distance." },
        { t: "qcm", q: "Le siège de Paris et la filiale de Lyon doivent être reliés en permanence. Quel VPN ?", o: ["VPN d'accès à distance", "VPN site à site", "NAT seul", "DHCP relais"], a: 1, why: "Deux réseaux entiers reliés : site à site." },
        { t: "fill", q: "VPN signifie Virtual Private ___.", a: ["Network"], why: "Réseau privé virtuel." },
      ],
    },
    {
      id: "j3-wap",
      title: "Le proxy d'application Web",
      learn: [
        "Le **proxy d'application Web** (WAP, Web Application Proxy) publie des **applications web internes** pour les utilisateurs **externes**, de façon sécurisée. Il se place entre Internet et l'application, comme un portier.",
        "Deux modes d'authentification. **Préauthentification AD FS** : l'utilisateur doit **prouver qui il est** auprès d'AD FS (Active Directory Federation Services) **avant** d'atteindre l'application.",
        "**Pass-through** (transit) : le proxy laisse passer, et c'est **l'application** qui authentifie.",
        "Avantages d'AD FS : le **SSO** (Single Sign-On, une seule connexion pour plusieurs applications) et la **MFA** (authentification multifacteur : mot de passe + code sur le téléphone, par exemple).",
      ],
      retiens: "WAP publie des applis web internes ; AD FS vérifie l'identité avant, et apporte SSO et MFA.",
      keys: [
        ["WAP", "Proxy d'application Web : publie des applications internes vers l'extérieur."],
        ["SSO", "Single Sign-On : une seule connexion pour plusieurs applications."],
        ["MFA", "Authentification multifacteur : plusieurs preuves d'identité."],
      ],
      ex: [
        { t: "qcm", q: "Avec la préauthentification AD FS, quand l'utilisateur prouve-t-il son identité ?", o: ["Après avoir atteint l'application", "Avant d'atteindre l'application", "Jamais", "Seulement le premier jour"], a: 1, why: "C'est le principe de la pré-authentification : on filtre avant l'application." },
        { t: "qcm", q: "Que veut dire SSO ?", o: ["Secure Server Online", "Single Sign-On : une seule connexion pour plusieurs applis", "Server Side Output", "Simple Storage Option"], a: 1, why: "Le SSO évite de retaper son mot de passe pour chaque application." },
        { t: "fill", q: "Avec le mode pass-___, c'est l'application elle-même qui authentifie.", a: ["through"], why: "Pass-through preauthentication : le proxy laisse passer." },
        { t: "qcm", q: "Mot de passe + code reçu sur le téléphone, c'est…", o: ["du SSO", "de la MFA", "du NAT", "du RIP"], a: 1, why: "Plusieurs facteurs de preuve = authentification multifacteur." },
      ],
    },
  ],
});
