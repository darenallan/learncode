/* Jour 7 · La haute disponibilité
   (07 - Haute Disponibilité.pptx : NLB, Failover Clustering, Cluster Shared Volume).
   Le plan du support annonce aussi « Full Mesh Architecture », mais aucune diapo ne la traite :
   elle n'est pas couverte ici. La dernière brique relie les notions de haute disponibilité
   vues dans tout le module (RAID, NIC Teaming, NLB, cluster). */
COURS.day("windows-server", {
  id: "j7",
  label: "Jour 7",
  title: "La haute disponibilité : NLB et clusters",
  summary:
    "Comprendre la haute disponibilité, répartir la charge avec le Network Load Balancing, basculer automatiquement avec un cluster de basculement et son stockage partagé, puis choisir la bonne solution.",
  bricks: [
    {
      id: "j7-ha",
      title: "La haute disponibilité, c'est quoi ?",
      learn: [
        "La **haute disponibilité** (HA, High Availability) veut dire qu'un service reste **disponible** le plus souvent possible, même quand quelque chose tombe en panne.",
        "C'est crucial : une panne informatique peut arrêter une **chaîne de production** entière. Image : un hôpital a un groupe électrogène, pour que la lumière ne s'éteigne jamais.",
        "Deux causes d'indisponibilité. La **panne** d'un matériel. La **surcharge** : un serveur qui reçoit trop de requêtes atteint le maximum de son processeur et de sa mémoire, et ne répond plus.",
        "Le moyen principal : la **redondance** matérielle (avoir plusieurs exemplaires). Contre la panne : un **cluster de basculement**. Contre la surcharge : l'**équilibrage de charge**.",
      ],
      retiens: "Haute disponibilité = le service continue malgré une panne ou une surcharge, grâce à la redondance.",
      keys: [
        ["Haute disponibilité (HA)", "Capacité d'un service à rester disponible malgré les pannes."],
        ["Équilibrage de charge", "Répartir le travail entre plusieurs serveurs pour éviter la surcharge."],
      ],
      ex: [
        { t: "qcm", q: "Un seul serveur web reçoit tellement de visiteurs qu'il ne répond plus. Quelle cause d'indisponibilité ?", o: ["La panne matérielle", "La surcharge", "Le DNS", "Le RAID"], a: 1, why: "Il a atteint sa capacité maximale (processeur, mémoire) : surcharge." },
        { t: "qcm", q: "Quel est le moyen principal d'améliorer la disponibilité ?", o: ["La redondance (plusieurs exemplaires)", "Un écran plus grand", "Moins d'utilisateurs", "Désactiver le pare-feu"], a: 0, why: "Si un élément tombe, un autre prend le relais." },
        { t: "fill", q: "HA est l'abréviation de High ___.", a: ["Availability"], why: "High Availability = haute disponibilité." },
        { t: "qcm", q: "Contre la surcharge, quelle solution ?", o: ["L'équilibrage de charge", "Une sauvegarde incrémentielle", "Un redirecteur DNS", "Le mode Core"], a: 0, why: "On répartit les requêtes sur plusieurs serveurs." },
      ],
    },
    {
      id: "j7-nlb",
      title: "Le Network Load Balancing (NLB)",
      learn: [
        "Le **NLB** (Network Load Balancing, équilibrage de la charge réseau) **répartit** la charge réseau entre **plusieurs serveurs**. Image : un supermarché qui ouvre plusieurs caisses, avec un agent qui oriente les clients.",
        "Tous les serveurs du cluster NLB partagent une **adresse IP commune**. Les clients ne voient qu'une seule adresse ; derrière, plusieurs serveurs se partagent le travail.",
        "Il est **souvent utilisé pour les sites web**, où chaque serveur a le même contenu.",
        "Avantages : **fiabilité**, **disponibilité** (un serveur tombe, les autres continuent), **performance** (le travail est partagé), **évolutivité** (on ajoute un serveur quand le trafic grandit).",
      ],
      retiens: "NLB : plusieurs serveurs derrière une IP commune se partagent les requêtes, idéal pour le web.",
      keys: [["NLB", "Network Load Balancing : répartition du trafic entre plusieurs serveurs avec une IP commune."]],
      ex: [
        { t: "qcm", q: "Que partagent tous les serveurs d'un cluster NLB ?", o: ["Un même disque", "Une adresse IP commune", "Un même nom d'utilisateur", "Rien"], a: 1, why: "Le cours : « Besoin d'une IP commune »." },
        { t: "qcm", q: "Pour quel type de service le NLB est-il souvent utilisé ?", o: ["Les sites web", "Le contrôleur de domaine principal", "La sauvegarde", "Le BIOS"], a: 0, why: "Le cours : « Souvent utilisé pour les sites web »." },
        { t: "fill", q: "NLB signifie Network Load ___.", a: ["Balancing"], why: "Équilibrage de la charge réseau." },
        { t: "qcm", q: "Ton site a deux fois plus de visiteurs. Avec NLB, que fais-tu ?", o: ["J'ajoute un serveur au cluster", "Je change l'IP du site", "Je supprime un serveur", "Je passe en RAID 0"], a: 0, why: "C'est l'évolutivité : on ajoute des serveurs quand la charge augmente." },
      ],
    },
    {
      id: "j7-nlb-config",
      title: "Configurer NLB : les modes",
      learn: [
        "Configuration du cours : **réserver une IP** pour le cluster, entrer le **nom de connexion** (il sera configuré dans le **DNS**), puis choisir le **mode**.",
        "**Unicast** (monodiffusion) : l'adresse MAC des cartes physiques est **remplacée** par celle du cluster. Attention, certaines cartes réseau ne supportent pas ce changement d'adresse MAC.",
        "**Multicast** (multidiffusion) : chaque carte **garde son adresse MAC d'origine**.",
        "**IGMP multicast** : comme le multicast, mais le trafic n'est envoyé **qu'aux ports du switch** qui desservent les hôtes du cluster, au lieu d'inonder tous les ports.",
      ],
      code: `1. Réserver une IP pour le cluster
2. Nom de connexion → enregistré dans le DNS
3. Mode : Unicast | Multicast | IGMP multicast`,
      retiens: "Unicast remplace la MAC, Multicast la garde, IGMP multicast limite le trafic aux bons ports.",
      keys: [
        ["Unicast (NLB)", "Mode où la MAC des cartes est remplacée par celle du cluster."],
        ["IGMP multicast", "Mode multicast qui limite le trafic aux ports du switch concernés."],
      ],
      ex: [
        { t: "qcm", q: "Dans quel mode NLB l'adresse MAC des cartes est-elle remplacée par celle du cluster ?", o: ["Unicast", "Multicast", "IGMP multicast", "Aucun"], a: 0, why: "Le mode monodiffusion écrase la MAC physique." },
        { t: "qcm", q: "Quel mode évite d'inonder tous les ports du switch ?", o: ["Unicast", "Multicast", "IGMP multicast", "Broadcast"], a: 2, why: "IGMP limite le trafic aux seuls ports qui desservent les hôtes du cluster." },
        { t: "fill", q: "Avant de créer le cluster NLB, il faut réserver une ___ pour le cluster.", a: ["IP", "adresse IP", "adresse"], why: "Première étape du cours : « Réserver une IP pour le cluster »." },
        { t: "qcm", q: "Ta carte réseau ne permet pas de changer son adresse MAC. Quel mode éviter ?", o: ["Unicast", "Multicast", "IGMP multicast", "Aucun"], a: 0, why: "L'unicast doit remplacer la MAC : il faut une carte qui le supporte." },
      ],
    },
    {
      id: "j7-failover",
      title: "Le cluster de basculement (Failover Cluster)",
      learn: [
        "Un **cluster de basculement** (Failover Cluster) est un **groupe de serveurs** qui portent **le même rôle**, avec un **stockage centralisé**. Si un serveur tombe, un autre **reprend** le service. Image : un copilote prêt à prendre les commandes si le pilote fait un malaise.",
        "Il assure la **haute disponibilité** des **applications critiques** : bases de données, serveur de fichiers, messagerie.",
        "Les serveurs du cluster s'appellent des **nœuds**. Les données ne sont pas sur un nœud, mais sur le **stockage partagé** du cluster (par exemple en iSCSI) : c'est pour ça qu'un autre nœud peut les reprendre.",
      ],
      retiens: "Failover cluster : plusieurs nœuds, un stockage partagé ; si un nœud tombe, un autre reprend.",
      keys: [
        ["Cluster de basculement", "Groupe de serveurs qui se relaient pour garder un service disponible."],
        ["Nœud", "Un serveur membre d'un cluster."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi le stockage d'un failover cluster est-il centralisé ?", o: ["Pour économiser des disques", "Pour qu'un autre nœud puisse reprendre les mêmes données", "Pour aller plus vite", "C'est une obligation de licence"], a: 1, why: "Si les données étaient sur le nœud en panne, personne ne pourrait les reprendre." },
        { t: "fill", q: "Un serveur membre d'un cluster s'appelle un ___.", a: ["nœud", "noeud", "node"], why: "Node en anglais." },
        { t: "qcm", q: "Pour quel type d'application le cluster de basculement est-il fait ?", o: ["Les applications critiques", "Les jeux", "Les fichiers temporaires", "Les sites de test"], a: 0, why: "Le cours : « Pour les applications critiques »." },
        { t: "qcm", q: "Dans un cluster de basculement, les serveurs ont…", o: ["chacun un rôle différent", "le même rôle", "aucun rôle", "le rôle DHCP obligatoirement"], a: 1, why: "Le cours : « Groupe de serveurs avec le même rôle »." },
      ],
    },
    {
      id: "j7-heartbeat",
      title: "Comment le cluster bascule",
      learn: [
        "Schéma du cours. Le **Node 1** rend « Database1 » disponible aux clients. Il utilise la connexion au **stockage du cluster** (bus partagé ou iSCSI), où sont les dossiers et fichiers de la base.",
        "Le **Node 2** est **capable** de rendre Database1 disponible, mais il **attend** : sa connexion au stockage n'est pas utilisée.",
        "Les nœuds s'envoient un **heartbeat** (battement de cœur) sur le réseau : un petit signal régulier qui dit « je suis vivant ». Si le Node 2 n'entend plus le Node 1, il **bascule** : il prend le stockage et rend Database1 disponible à sa place.",
        "Pour les clients, la coupure est très courte : ils se reconnectent au même nom de service.",
      ],
      code: `Node 1 (actif)  ──── heartbeat ────  Node 2 (en attente)
     │                                     ┆
     └──── stockage du cluster ┄┄┄┄┄┄┄┄┄┄┄┘
           (Database1)

Node 1 tombe → plus de heartbeat → Node 2 prend le stockage et sert Database1`,
      retiens: "Le heartbeat dit « je suis vivant » ; s'il s'arrête, le nœud en attente bascule.",
      keys: [["Heartbeat", "Signal régulier échangé entre nœuds pour vérifier qu'ils sont vivants."]],
      ex: [
        { t: "qcm", q: "À quoi sert le heartbeat ?", o: ["À chiffrer les données", "À vérifier que les autres nœuds sont vivants", "À sauvegarder la base", "À distribuer des IP"], a: 1, why: "C'est le signal « je suis vivant » entre les nœuds." },
        { t: "qcm", q: "Le Node 1 tombe. Que fait le Node 2 ?", o: ["Il s'éteint aussi", "Il prend le stockage et rend le service disponible", "Il attend une intervention humaine", "Il supprime Database1"], a: 1, why: "C'est le basculement (failover) automatique." },
        { t: "fill", q: "Le signal régulier « je suis vivant » entre les nœuds s'appelle le ___.", a: ["heartbeat", "battement de coeur", "battement de cœur"], why: "Heartbeat signal on network." },
        { t: "qcm", q: "Avant la panne, que fait le Node 2 ?", o: ["Il sert aussi Database1 en même temps", "Il attend, prêt à reprendre", "Il est éteint", "Il fait la sauvegarde"], a: 1, why: "Le schéma : « Node 2 capable of making Database1 available », connexion au stockage non utilisée." },
      ],
    },
    {
      id: "j7-csv",
      title: "Le Cluster Shared Volume (CSV)",
      learn: [
        "Dans un cluster classique, **un seul** nœud à la fois utilise un disque du stockage partagé. Les autres attendent.",
        "Le **CSV** (Cluster Shared Volume, volume partagé de cluster) change ça : il permet un **accès en lecture/écriture multiple**. **Plusieurs serveurs travaillent en même temps** sur le même volume.",
        "Image : au lieu d'un seul cuisinier à la fois devant le frigo, toute la brigade peut l'ouvrir en même temps.",
        "Usage typique : plusieurs nœuds Hyper-V qui font tourner chacun des machines virtuelles stockées sur le même volume.",
      ],
      retiens: "CSV : plusieurs nœuds lisent et écrivent en même temps sur le même volume.",
      keys: [["CSV", "Cluster Shared Volume : volume utilisable en même temps par plusieurs nœuds."]],
      ex: [
        { t: "qcm", q: "Qu'apporte le Cluster Shared Volume ?", o: ["Un accès en lecture/écriture par plusieurs nœuds en même temps", "Une IP commune", "La déduplication", "Un pare-feu"], a: 0, why: "Le cours : accès lecture/écriture multiple, serveurs qui travaillent en même temps." },
        { t: "fill", q: "CSV signifie Cluster Shared ___.", a: ["Volume"], why: "Volume partagé de cluster." },
        { t: "qcm", q: "Sans CSV, combien de nœuds utilisent un disque du cluster à la fois ?", o: ["Un seul", "Tous", "Deux", "Aucun"], a: 0, why: "Le disque appartient à un nœud ; il passe à un autre lors d'un basculement." },
      ],
    },
    {
      id: "j7-choisir",
      title: "NLB ou cluster de basculement ?",
      learn: [
        "Les deux améliorent la disponibilité, mais pas de la même façon.",
        "**NLB** : **tous** les serveurs travaillent **en même temps** et se partagent les requêtes. Chacun a **sa propre copie** des données. Idéal pour des services **sans état** comme les **sites web** : n'importe quel serveur peut répondre à n'importe qui.",
        "**Cluster de basculement** : **un** nœud travaille, un autre **attend** pour reprendre. Les données sont sur un **stockage partagé**. Idéal pour les applications avec des **données qui changent** et qu'on ne peut pas copier partout : **bases de données**, **serveurs de fichiers**.",
      ],
      code: `                 NLB                      Failover cluster
Fonctionnement   tous actifs              un actif, un en attente
Données          copie sur chaque serveur stockage partagé
Contre           la surcharge (et pannes) les pannes
Exemple          site web                 base de données`,
      retiens: "NLB pour répartir (sites web) ; failover cluster pour reprendre (bases de données).",
      keys: [],
      ex: [
        { t: "qcm", q: "Ton site vitrine reçoit énormément de visiteurs. Quelle solution ?", o: ["NLB", "Failover cluster", "RAID 0", "WSUS"], a: 0, why: "Le site est identique sur chaque serveur : on répartit la charge avec NLB." },
        { t: "qcm", q: "La base de données SQL de la paie ne doit jamais s'arrêter. Quelle solution ?", o: ["NLB", "Failover cluster", "BranchCache", "DFS"], a: 1, why: "Une seule base sur un stockage partagé, reprise par un autre nœud en cas de panne." },
        { t: "qcm", q: "Dans un cluster NLB, combien de serveurs répondent aux clients en même temps ?", o: ["Un seul", "Tous", "Aucun", "Deux maximum"], a: 1, why: "NLB répartit les requêtes entre tous les serveurs actifs." },
        { t: "fill", q: "Le cluster de basculement repose sur un stockage ___.", a: ["partagé", "partage", "centralisé", "centralise"], why: "Le cours : « Stockage centralisé »." },
      ],
    },
    {
      id: "j7-recap",
      title: "Récap : la disponibilité à chaque étage",
      learn: [
        "Tout le module a parlé de disponibilité, à des étages différents. Une panne peut toucher un **disque**, une **carte réseau**, ou un **serveur entier**.",
        "**Disque** : le **RAID 1 ou 5** (jour 4a) survit à la perte d'un disque. **Carte réseau** : le **NIC Teaming** (jour 1) survit à la perte d'une carte.",
        "**Serveur entier** : le **NLB** répartit la charge et continue sans le serveur tombé ; le **cluster de basculement** fait reprendre le service par un autre nœud. **Site entier** : une **sauvegarde externalisée** (jour 4b) permet de repartir.",
        "Et souviens-toi : aucune de ces protections ne remplace une **sauvegarde**.",
      ],
      code: `Ce qui tombe        Ce qui protège
un disque           RAID 1 / RAID 5
une carte réseau    NIC Teaming
un serveur          NLB / Failover cluster
le site entier      sauvegarde externalisée`,
      retiens: "Disque → RAID ; carte → NIC Teaming ; serveur → NLB ou cluster ; site → sauvegarde externalisée.",
      keys: [],
      ex: [
        { t: "qcm", q: "Une carte réseau du serveur grille. Qu'est-ce qui aurait évité la coupure ?", o: ["Le RAID 1", "Le NIC Teaming", "La déduplication", "WSUS"], a: 1, why: "Le NIC Teaming regroupe plusieurs cartes : une seule panne ne coupe pas le réseau." },
        { t: "qcm", q: "Un disque d'un serveur de fichiers lâche. Qu'est-ce qui aurait évité la perte ?", o: ["Un RAID 1 ou 5", "Le NLB", "Un redirecteur DNS", "Le profil Public"], a: 0, why: "Le RAID protège contre la panne d'un disque." },
        { t: "qcm", q: "Le bâtiment de la salle serveur est inondé. Qu'est-ce qui permet de repartir ?", o: ["Le RAID 5", "Le NIC Teaming", "Une sauvegarde externalisée", "Le cluster dans la même salle"], a: 2, why: "Tout ce qui était dans la salle est perdu ; seule une copie gardée ailleurs reste." },
        { t: "fill", q: "Regrouper plusieurs cartes réseau pour tolérer une panne s'appelle le NIC ___.", a: ["Teaming"], why: "Vu au jour 1." },
      ],
    },
  ],
});
