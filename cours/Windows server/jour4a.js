/* Jour 4a · Stockage : RAID, disques, volumes, pools, iSCSI
   (04 - Stockage et partage des données.pptx, diapos 1 à 32 : RAID, stockage de base,
   DiskPart, cmdlets Storage, iSCSI). Le support étant long (70 diapos), il est coupé en deux
   jours ; la suite (partage, DFS, déduplication, BranchCache, sauvegardes) est au jour 4b.
   Note : la diapo « Partition ≤ 18 Eo (218 octets) » a perdu son exposant ; on garde 18 Eo. */
COURS.day("windows-server", {
  id: "j4a",
  label: "Jour 4a",
  title: "Stockage : RAID, disques et iSCSI",
  summary:
    "Choisir un RAID 0, 1 ou 5 et calculer sa capacité, comprendre disque, partition et volume, MBR ou GPT, créer des volumes et des pools de stockage, puis relier un stockage distant avec iSCSI.",
  bricks: [
    {
      id: "j4a-raid",
      title: "Le RAID : plusieurs disques qui travaillent ensemble",
      learn: [
        "Un disque seul peut tomber en panne, et il a une vitesse limitée. Le **RAID** (Redundant Array of Independent Disks) regroupe **plusieurs disques** en **une seule unité**. But : aller **plus vite**, être **plus sûr** (redondance), ou les deux.",
        "Image : un seul déménageur porte un carton à la fois. Deux déménageurs vont plus vite (performance). Deux déménageurs qui portent chacun une copie du carton fragile, c'est plus sûr (redondance).",
        "Il existe **3 types** de RAID. **Matériel** : une carte dédiée gère tout. **Pseudo-matériel** : c'est la carte mère (son contrôleur SATA) qui gère. **Logiciel** : c'est le système d'exploitation, par exemple Windows Server.",
      ],
      retiens: "Le RAID combine des disques pour gagner en vitesse, en sécurité, ou les deux.",
      keys: [
        ["RAID", "Redundant Array of Independent Disks : regroupement de disques en une unité logique."],
        ["Redondance", "Avoir les données en double pour survivre à une panne."],
        ["RAID logiciel", "RAID géré par le système d'exploitation."],
      ],
      ex: [
        { t: "qcm", q: "Que signifie RAID ?", o: ["Random Access Internet Disk", "Redundant Array of Independent Disks", "Rapid Array of Internal Drives", "Remote Access Integrated Device"], a: 1, why: "Regroupement redondant de disques indépendants." },
        { t: "qcm", q: "Dans un RAID pseudo-matériel, qui gère le RAID ?", o: ["Une carte RAID dédiée", "La carte mère (son contrôleur SATA)", "Le système d'exploitation", "Le switch"], a: 1, why: "Matériel = carte dédiée ; pseudo-matériel = carte mère ; logiciel = OS." },
        { t: "fill", q: "Un RAID géré par Windows Server lui-même est un RAID ___.", a: ["logiciel"], why: "Le contrôle est assuré par une couche logicielle du système d'exploitation." },
        { t: "qcm", q: "Quels sont les deux grands buts du RAID ?", o: ["Couleur et son", "Performance et sécurité (redondance)", "Compression et chiffrement", "Impression et partage"], a: 1, why: "Le RAID améliore les performances, la tolérance aux pannes, ou les deux." },
      ],
    },
    {
      id: "j4a-raid0",
      title: "RAID 0 : vitesse sans sécurité",
      learn: [
        "Windows Server gère **3 niveaux** de RAID : **0**, **1** et **5**.",
        "Le **RAID 0** (volume **agrégé par bandes**, « striping ») découpe les données en morceaux et les **répartit** sur les disques. Image : un livre dont les pages paires vont dans un classeur et les impaires dans l'autre ; on lit les deux en même temps.",
        "Il faut **2 disques minimum**. On garde **100 %** de la capacité et les performances sont intéressantes. Mais il est **non sécurisé** : si **un seul** disque meurt, on perd **toutes** les données.",
        "Usage : **données temporaires**, données peu critiques.",
      ],
      retiens: "RAID 0 : rapide et 100 % de capacité, mais un disque perdu = tout perdu.",
      keys: [["RAID 0", "Volume agrégé par bandes : rapide, 2 disques min, aucune tolérance aux pannes."]],
      ex: [
        { t: "qcm", q: "En RAID 0 avec 2 disques, un disque tombe en panne. Que se passe-t-il ?", o: ["Rien, l'autre prend le relais", "On perd toutes les données", "On perd la moitié des fichiers seulement", "Le RAID se reconstruit seul"], a: 1, why: "Chaque fichier est réparti sur les deux disques : sans l'un, aucun fichier n'est complet." },
        { t: "qcm", q: "Quelle capacité utile offre un RAID 0 de 2 disques de 1 To ?", o: ["500 Go", "1 To", "2 To", "1,5 To"], a: 2, why: "RAID 0 garde 100 % de la capacité : 2 × 1 To = 2 To." },
        { t: "fill", q: "Le RAID 0 s'appelle aussi volume agrégé par ___.", a: ["bandes"], why: "Les données sont découpées en bandes réparties sur les disques." },
        { t: "qcm", q: "Pour quel usage le RAID 0 convient-il ?", o: ["La base de données de paie", "Des fichiers temporaires", "Le système d'exploitation d'un contrôleur de domaine", "Les sauvegardes"], a: 1, why: "Le cours : données temporaires ou peu critiques, car aucune sécurité." },
      ],
    },
    {
      id: "j4a-raid1",
      title: "RAID 1 : le miroir",
      learn: [
        "Le **RAID 1** (volume **en miroir**) écrit **la même chose sur deux disques**. Image : un document photocopié qu'on range dans deux tiroirs différents.",
        "Il faut **2 disques minimum**. On n'a que **50 %** de la capacité : deux disques de 1 To donnent 1 To utile.",
        "Il est **sécurisé** : on survit à la perte d'**un disque par paire**. Le **débit de lecture** est intéressant (on peut lire sur les deux).",
        "Usage : le **système d'exploitation**, les **fichiers de log** (journaux).",
      ],
      retiens: "RAID 1 : copie miroir, 50 % de capacité, survit à la perte d'un disque.",
      keys: [["RAID 1", "Volume en miroir : 2 disques min, 50 % de capacité, tolère une panne."]],
      ex: [
        { t: "qcm", q: "Quelle capacité utile offre un RAID 1 de 2 disques de 2 To ?", o: ["1 To", "2 To", "4 To", "3 To"], a: 1, why: "50 % de la capacité : les deux disques contiennent la même chose." },
        { t: "qcm", q: "En RAID 1, un disque tombe en panne. Que se passe-t-il ?", o: ["Tout est perdu", "Les données restent disponibles sur l'autre disque", "Le serveur s'éteint", "On perd la moitié des fichiers"], a: 1, why: "L'autre disque est une copie complète." },
        { t: "fill", q: "Le RAID 1 s'appelle aussi volume en ___.", a: ["miroir"], why: "Chaque écriture est faite à l'identique sur les deux disques." },
        { t: "qcm", q: "Quel usage le cours conseille-t-il pour le RAID 1 ?", o: ["Données temporaires", "Système d'exploitation et fichiers de log", "Vidéos en cache", "Rien"], a: 1, why: "Des données qu'on ne veut pas perdre, sans gros volume." },
      ],
    },
    {
      id: "j4a-raid5",
      title: "RAID 5 : bandes avec parité",
      learn: [
        "Le **RAID 5** (volume **agrégé par bandes à parité répartie**) répartit les données sur les disques, et ajoute une **parité** : une information de contrôle qui permet de **recalculer** un morceau perdu.",
        "Image : dans une addition 3 + 4 = 7, si on efface le 4, on le retrouve avec 7 − 3. La parité, c'est ce « 7 ».",
        "Il faut **3 disques minimum**. Capacité utile = **(N−1)/N**, où N est le nombre de disques : on « perd » l'équivalent d'un disque pour la parité. Il est **performant** et **survit à la perte d'un disque**.",
        "Usage : système d'exploitation, **stockage**. Attention : pendant la reconstruction après une panne, le système est vulnérable.",
      ],
      code: `Capacité utile = (N − 1) / N

3 disques de 1 To → (3−1)/3 = 2/3 → 2 To utiles
4 disques de 1 To → (4−1)/4 = 3/4 → 3 To utiles
5 disques de 2 To → (5−1)/5       → 8 To utiles`,
      retiens: "RAID 5 : 3 disques min, capacité (N−1)/N, survit à la perte d'un disque.",
      keys: [
        ["RAID 5", "Bandes avec parité répartie : 3 disques min, capacité (N−1)/N, tolère une panne."],
        ["Parité", "Information de contrôle qui permet de recalculer des données perdues."],
      ],
      ex: [
        { t: "qcm", q: "Combien de disques faut-il au minimum pour un RAID 5 ?", o: ["1", "2", "3", "4"], a: 2, why: "Le cours : 3 disques minimum. RAID 0 et RAID 1 en demandent 2." },
        { t: "qcm", q: "Quelle capacité utile offre un RAID 5 de 4 disques de 1 To ?", o: ["4 To", "3 To", "2 To", "1 To"], a: 1, why: "(N−1)/N = 3/4 de 4 To = 3 To : un disque d'espace sert à la parité." },
        { t: "fill", q: "Dans un RAID 5, l'information qui permet de recalculer un morceau perdu s'appelle la ___.", a: ["parité", "parite"], why: "La parité est calculée à partir des données des autres disques." },
        { t: "qcm", q: "Un RAID 5 de 4 disques perd 2 disques en même temps. Que se passe-t-il ?", o: ["Rien", "Les données sont perdues", "Il passe en RAID 1", "Il se reconstruit avec la parité"], a: 1, why: "La parité ne permet de recalculer qu'un seul disque manquant." },
        { t: "qcm", q: "Quelle capacité utile offre un RAID 5 de 5 disques de 2 To ?", o: ["10 To", "8 To", "5 To", "4 To"], a: 1, why: "(5−1)/5 × 10 To = 8 To." },
      ],
    },
    {
      id: "j4a-raid-choix",
      title: "Choisir son RAID",
      learn: [
        "Pour choisir, on se pose trois questions : combien de disques ? faut-il survivre à une panne ? combien d'espace utile ?",
        "**RAID 0** : vitesse maximale, 100 % d'espace, aucune sécurité. **RAID 1** : sécurité simple, 50 % d'espace. **RAID 5** : bon compromis à partir de 3 disques, (N−1)/N d'espace.",
        "On peut aussi **combiner** des RAID, et même **mélanger RAID matériel et RAID logiciel**. Exemple connu : le **RAID 10**, des paires en miroir (RAID 1) assemblées en bandes (RAID 0), avec 4 disques minimum.",
        "Attention : un RAID **n'est pas une sauvegarde** (on y revient au jour 4b).",
      ],
      code: `         Disques min   Capacité     Panne d'1 disque
RAID 0   2             100 %        tout est perdu
RAID 1   2             50 %         OK
RAID 5   3             (N−1)/N      OK`,
      retiens: "0 = vitesse, 1 = miroir, 5 = compromis avec parité.",
      keys: [["RAID 10", "Miroirs (RAID 1) assemblés en bandes (RAID 0), 4 disques minimum."]],
      ex: [
        { t: "qcm", q: "Tu as 2 disques et tu veux survivre à une panne. Quel RAID ?", o: ["RAID 0", "RAID 1", "RAID 5", "Aucun"], a: 1, why: "Avec 2 disques, seul le miroir (RAID 1) protège. RAID 5 demande 3 disques." },
        { t: "qcm", q: "Tu as 4 disques, tu veux un maximum d'espace ET survivre à une panne. Quel RAID ?", o: ["RAID 0", "RAID 1", "RAID 5", "Aucun"], a: 2, why: "RAID 5 donne 3/4 de l'espace et tolère une panne. RAID 1 n'en donnerait que la moitié, RAID 0 ne protège pas." },
        { t: "qcm", q: "Vrai ou faux : avec un RAID 1, pas besoin de sauvegarde.", o: ["Vrai", "Faux"], a: 1, why: "Le RAID protège contre une panne de disque, pas contre un virus ou une suppression par erreur." },
        { t: "fill", q: "Le RAID qui offre 100 % de la capacité mais aucune sécurité est le RAID ___.", a: ["0", "zero", "zéro"], why: "Le RAID 0 répartit sans redondance." },
      ],
    },
    {
      id: "j4a-mbr-gpt",
      title: "MBR ou GPT",
      learn: [
        "Avant de stocker, on **initialise** le disque avec un type de table de partitions. C'est le plan de rangement du disque. Deux choix.",
        "**MBR** (Master Boot Record) : l'ancien format. Il contient la table de partition et la routine de démarrage. **4 partitions maximum**, chaque partition **≤ 2,2 To**.",
        "**GPT** (GUID Partition Table) : le format moderne, lié au standard **UEFI** (le successeur du BIOS). **128 partitions maximum**, partitions jusqu'à **18 Eo**. C'est le **choix par défaut** dans la nouvelle interface.",
        "Il est possible de passer de GPT à MBR et inversement.",
      ],
      code: `      Partitions max   Taille max     Remarque
MBR   4                ≤ 2,2 To       ancien format, BIOS
GPT   128              ≤ 18 Eo        UEFI, choix par défaut`,
      retiens: "MBR : 4 partitions, 2,2 To. GPT : 128 partitions, 18 Eo, par défaut.",
      keys: [
        ["MBR", "Ancienne table de partitions : 4 partitions, 2,2 To max."],
        ["GPT", "Table de partitions moderne (UEFI) : 128 partitions, très grands disques."],
        ["UEFI", "Micrologiciel qui succède au BIOS."],
      ],
      ex: [
        { t: "qcm", q: "Combien de partitions maximum permet MBR ?", o: ["2", "4", "128", "Illimité"], a: 1, why: "MBR : 4 partitions. GPT : 128." },
        { t: "qcm", q: "Tu ajoutes un disque de 8 To. Quel type choisir ?", o: ["MBR", "GPT", "Peu importe", "Aucun ne marche"], a: 1, why: "MBR s'arrête à 2,2 To par partition. GPT gère 8 To sans problème." },
        { t: "fill", q: "Le format de table de partitions par défaut dans la nouvelle interface est ___.", a: ["GPT"], why: "Le cours : GPT est le choix par défaut." },
        { t: "qcm", q: "Avec quel standard GPT est-il lié ?", o: ["BIOS", "UEFI", "SATA", "USB"], a: 1, why: "GPT fait partie du standard UEFI, le successeur du BIOS." },
      ],
    },
    {
      id: "j4a-volumes",
      title: "Disque, partition, volume",
      learn: [
        "Trois mots qu'on confond souvent. Le **disque** est l'objet **physique** (disque dur ou SSD). Image : un terrain.",
        "La **partition** est une **section logique** du disque, gérée à part. Image : le terrain découpé en parcelles.",
        "Le **volume** est l'espace **formaté**, accessible pour stocker des fichiers, avec un système de fichiers et une lettre (D:, E:…). Image : la maison construite sur la parcelle.",
        "Deux volumes non-RAID. Le **volume simple** est sur **un seul disque**. Le **volume fractionné** réunit de l'**espace libre de plusieurs disques** en un seul volume. Pour créer un volume fractionné, il faut passer par la **Gestion des disques**.",
      ],
      retiens: "Disque = physique ; partition = section ; volume = espace formaté utilisable.",
      keys: [
        ["Partition", "Section logique d'un disque physique."],
        ["Volume", "Espace formaté avec un système de fichiers, prêt à stocker."],
        ["Volume fractionné", "Volume qui réunit de l'espace libre de plusieurs disques."],
      ],
      ex: [
        { t: "qcm", q: "Lequel est l'objet physique ?", o: ["Le volume", "La partition", "Le disque", "Le système de fichiers"], a: 2, why: "Le disque est le matériel ; partition et volume sont logiques." },
        { t: "qcm", q: "Tu as 100 Go libres sur le disque 1 et 200 Go sur le disque 2. Tu veux un seul volume de 300 Go, sans RAID. Lequel ?", o: ["Volume simple", "Volume fractionné", "Volume en miroir", "Volume RAID 5"], a: 1, why: "Le volume fractionné réunit l'espace libre de plusieurs disques. Il n'apporte ni vitesse ni sécurité." },
        { t: "fill", q: "Pour créer un volume fractionné, on passe par la Gestion des ___.", a: ["disques"], why: "Le cours le précise." },
        { t: "qcm", q: "Qu'est-ce qui rend une partition utilisable pour stocker des fichiers ?", o: ["La formater avec un système de fichiers (elle devient un volume)", "La débrancher", "La passer en MBR", "Rien, elle l'est déjà"], a: 0, why: "Le volume est une section formatée : il faut un système de fichiers." },
      ],
    },
    {
      id: "j4a-creation-volume",
      title: "Créer un volume, NTFS ou ReFS",
      learn: [
        "Les étapes du cours pour un nouveau disque : **mettre en ligne** le disque, l'**initialiser** (GPT), lancer l'**assistant Nouveau volume**, choisir la **taille**, attribuer une **lettre de lecteur** (ou un dossier), puis choisir le **système de fichiers**.",
        "Deux systèmes de fichiers proposés. **NTFS** : le classique de Windows, avec les autorisations fines sur les fichiers.",
        "**ReFS** (Resilient File System) : plus récent, conçu pour la **résilience**. Il détecte et répare mieux la corruption des données, et il est fait pour les très gros volumes.",
      ],
      code: `1. Mettre en ligne le disque
2. Initialiser le disque (GPT)
3. Assistant Nouveau volume
4. Taille
5. Lettre de lecteur ou dossier
6. Système de fichiers : NTFS ou ReFS`,
      retiens: "En ligne → initialiser → nouveau volume → taille → lettre → NTFS ou ReFS.",
      keys: [
        ["NTFS", "Système de fichiers classique de Windows, avec autorisations."],
        ["ReFS", "Resilient File System : système de fichiers résistant à la corruption."],
      ],
      ex: [
        { t: "qcm", q: "Quelle est la première étape avec un disque tout neuf ?", o: ["Le formater en NTFS", "Le mettre en ligne", "Lui donner une lettre", "Créer un partage"], a: 1, why: "Un disque hors ligne n'est pas utilisable : on le met d'abord en ligne, puis on l'initialise." },
        { t: "fill", q: "Le système de fichiers « résilient » proposé par Windows Server s'appelle ___.", a: ["ReFS"], why: "Resilient File System." },
        { t: "qcm", q: "Quelle étape vient juste après l'initialisation du disque ?", o: ["Choisir le système de fichiers", "Lancer l'assistant Nouveau volume", "Mettre le disque en ligne", "Le partager"], a: 1, why: "Ordre du cours : en ligne, initialiser, assistant nouveau volume, taille, lettre, système de fichiers." },
      ],
    },
    {
      id: "j4a-pools",
      title: "Pools de stockage et disques virtuels",
      learn: [
        "Un **pool de stockage** rassemble plusieurs **disques physiques** en un **grand réservoir** d'espace. Image : plusieurs bouteilles versées dans une seule cuve.",
        "Pourquoi ? **Agréger** le stockage, l'**étendre** facilement (on ajoute un disque à la cuve), et **déléguer** son administration.",
        "Dans ce pool, on taille des **disques virtuels**. Ils se gèrent plus souplement que des disques physiques, et peuvent être en **RAID 0, 1 ou 5** (simple, miroir, parité). On choisit aussi le **type d'allocation** : tout l'espace réservé d'un coup, ou alloué au fur et à mesure.",
        "Ensuite, comme pour un vrai disque : on crée une partition, on la formate, et on y accède.",
      ],
      code: `Disques physiques ─► Pool de stockage ─► Disque virtuel (RAID 0/1/5) ─► Partition ─► Volume`,
      retiens: "Disques physiques → pool → disques virtuels (RAID 0/1/5) → volume.",
      keys: [
        ["Pool de stockage", "Réservoir qui rassemble plusieurs disques physiques."],
        ["Disque virtuel", "Disque taillé dans un pool, qui peut être en RAID 0, 1 ou 5."],
      ],
      ex: [
        { t: "qcm", q: "À quoi sert un pool de stockage ?", o: ["À rassembler des disques physiques en un réservoir", "À distribuer des IP", "À sauvegarder dans le cloud", "À chiffrer les fichiers"], a: 0, why: "Le cours : « Rassembler des disques physiques »." },
        { t: "qcm", q: "Quels niveaux de RAID peut avoir un disque virtuel ?", o: ["Seulement RAID 0", "RAID 0, 1 et 5", "RAID 10 seulement", "Aucun"], a: 1, why: "Le cours liste RAID 0, RAID 1 et RAID 5." },
        { t: "fill", q: "Dans un pool de stockage, on crée des disques ___.", a: ["virtuels"], why: "Les disques virtuels sont taillés dans l'espace du pool." },
        { t: "qcm", q: "Ton pool est presque plein. Que fais-tu ?", o: ["Je réinstalle le serveur", "J'ajoute un disque physique au pool", "Je passe en MBR", "Je supprime le pool"], a: 1, why: "La souplesse pour étendre les capacités est un des buts du pool." },
      ],
    },
    {
      id: "j4a-powershell",
      title: "DiskPart et les cmdlets Storage",
      learn: [
        "**DiskPart** est l'outil en ligne de commande pour les disques. Il travaille sur trois **cibles** : le **disque**, la **partition**, le **volume**.",
        "En PowerShell, le module **Storage** fait tout le chemin du pool au volume, dans l'ordre logique.",
        "`Get-PhysicalDisk` liste les disques. `New-StoragePool` crée le pool. `New-VirtualDisk` taille un disque virtuel. `Initialize-Disk` l'initialise. `New-Partition` crée la partition. `Format-Volume` la formate.",
      ],
      code: `Get-PhysicalDisk      # voir les disques physiques
New-StoragePool       # créer le pool
New-VirtualDisk       # créer un disque virtuel dans le pool
Initialize-Disk       # initialiser le disque
New-Partition         # créer la partition
Format-Volume         # formater (NTFS / ReFS)`,
      retiens: "Get-PhysicalDisk → New-StoragePool → New-VirtualDisk → Initialize-Disk → New-Partition → Format-Volume.",
      keys: [
        ["DiskPart", "Outil en ligne de commande de gestion des disques, partitions et volumes."],
        ["Module Storage", "Module PowerShell de gestion du stockage."],
      ],
      ex: [
        { t: "qcm", q: "Quelle cmdlet crée le pool de stockage ?", o: ["Get-PhysicalDisk", "New-StoragePool", "Format-Volume", "New-Partition"], a: 1, why: "New = créer, StoragePool = pool de stockage." },
        { t: "qcm", q: "Quelle cmdlet vient en dernier ?", o: ["Initialize-Disk", "New-Partition", "Format-Volume", "New-VirtualDisk"], a: 2, why: "On formate le volume en tout dernier, une fois la partition créée." },
        { t: "fill", q: "Ces cmdlets appartiennent au module PowerShell ___.", a: ["Storage"], why: "Le cours : « Module PowerShell : Storage »." },
        { t: "qcm", q: "Quelles sont les trois cibles de DiskPart ?", o: ["Disque, partition, volume", "Fichier, dossier, partage", "Pool, cluster, nœud", "Site, domaine, OU"], a: 0, why: "Le cours liste disque, partition, volume." },
      ],
    },
    {
      id: "j4a-iscsi",
      title: "L'iSCSI : un disque à travers le réseau",
      learn: [
        "L'**iSCSI** (Internet SCSI) est un **protocole de stockage en réseau** basé sur **IP**. Il fait voir au serveur un disque situé ailleurs, **comme s'il était branché en local**. Image : une rallonge électrique, mais pour un disque.",
        "Il fonctionne sur les **LAN**, les **WAN** et même **Internet**. On s'en sert pour construire un **SAN** (Storage Area Network) : un réseau dédié au stockage, qui centralise les disques dans un centre de données.",
        "Avantage : il passe par un réseau IP ordinaire, pas besoin de câbles spéciaux.",
      ],
      retiens: "iSCSI : un disque distant vu comme local, à travers un réseau IP.",
      keys: [
        ["iSCSI", "Protocole de stockage en réseau basé sur IP."],
        ["SAN", "Storage Area Network : réseau dédié au stockage."],
      ],
      ex: [
        { t: "qcm", q: "Sur quel protocole repose l'iSCSI ?", o: ["IP", "USB", "Bluetooth", "SATA uniquement"], a: 0, why: "Le cours : protocole de stockage en réseau basé sur le protocole IP." },
        { t: "qcm", q: "Comment le serveur voit-il un disque iSCSI ?", o: ["Comme un dossier partagé", "Comme un disque local", "Comme une imprimante", "Il ne le voit pas"], a: 1, why: "C'est l'intérêt de l'iSCSI : donner l'impression que le stockage est local." },
        { t: "fill", q: "Un réseau dédié au stockage s'appelle un ___.", a: ["SAN"], why: "Storage Area Network." },
        { t: "qcm", q: "Sur quels réseaux l'iSCSI peut-il fonctionner ?", o: ["LAN seulement", "LAN, WAN et Internet", "Wi-Fi seulement", "Aucun"], a: 1, why: "Le cours : « Peut être utilisé sur des LAN, WAN et Internet »." },
      ],
    },
    {
      id: "j4a-iscsi-composants",
      title: "Cible, initiateur et IQN",
      learn: [
        "Trois pièces dans l'iSCSI. La **cible iSCSI** est le périphérique qui **reçoit les commandes** : c'est elle qui **offre** le disque. Elle fait partie des rôles de Windows Server **depuis Windows Server 2016**.",
        "L'**initiateur iSCSI** est le client : il **se connecte à une cible** pour utiliser son disque. Il est **natif** dans Windows (panneau de configuration).",
        "L'**IQN** (iSCSI Qualified Name) est l'**identifiant unique** d'une cible ou d'un initiateur. Image : la plaque d'immatriculation de chaque appareil.",
        "Image d'ensemble : la cible est le magasin, l'initiateur le client, l'IQN l'adresse de chacun.",
      ],
      retiens: "La cible offre le disque, l'initiateur s'y connecte, l'IQN identifie chacun.",
      keys: [
        ["Cible iSCSI", "Périphérique qui offre le stockage et reçoit les commandes iSCSI."],
        ["Initiateur iSCSI", "Client qui se connecte à une cible."],
        ["IQN", "iSCSI Qualified Name : identifiant unique d'une cible ou d'un initiateur."],
      ],
      ex: [
        { t: "qcm", q: "Quel composant offre le disque ?", o: ["L'initiateur", "La cible", "L'IQN", "Le DNS"], a: 1, why: "La cible reçoit les commandes iSCSI et fournit le stockage." },
        { t: "qcm", q: "Ton serveur de fichiers doit utiliser un disque du SAN. Qu'utilise-t-il ?", o: ["La cible iSCSI", "L'initiateur iSCSI", "Un redirecteur", "DFS"], a: 1, why: "Le serveur qui consomme le disque est le client : il utilise l'initiateur." },
        { t: "fill", q: "L'identifiant unique d'une cible ou d'un initiateur iSCSI s'appelle l'___.", a: ["IQN"], why: "iSCSI Qualified Name." },
        { t: "qcm", q: "Depuis quand la cible iSCSI est-elle incluse dans les rôles ?", o: ["Windows Server 2003", "Windows Server 2016", "Windows 10", "Elle ne l'est pas"], a: 1, why: "Le cours : « Inclut dans les rôles depuis Windows Server 2016 »." },
      ],
    },
  ],
});
