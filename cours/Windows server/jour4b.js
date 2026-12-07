/* Jour 4b · Partage et protection des données
   (04 - Stockage et partage des données.pptx, diapos 33 à 70 : partage de fichiers SMB/NFS,
   autorisations, DFS, déduplication, BranchCache, sauvegardes). */
COURS.day("windows-server", {
  id: "j4b",
  label: "Jour 4b",
  title: "Partage, DFS, déduplication et sauvegardes",
  summary:
    "Partager des fichiers en SMB ou NFS, combiner autorisations de partage et NTFS, regrouper les partages avec DFS, gagner de la place par déduplication, accélérer les filiales avec BranchCache, et sauvegarder correctement.",
  bricks: [
    {
      id: "j4b-protocoles",
      title: "Partager des fichiers : SMB et NFS",
      learn: [
        "Le rôle **Services de fichiers et de stockage** permet de **partager** des dossiers sur le réseau. Image : une étagère commune dans un bureau, où chacun vient prendre ou poser des documents.",
        "L'assistant de partage propose **deux protocoles**. **SMB** (Server Message Block) : le protocole natif de **Windows**.",
        "**NFS** (Network File System) : le protocole du monde **Unix/Linux**. Il permet aux machines Windows et Linux de **partager des fichiers ensemble** dans un environnement mixte.",
      ],
      retiens: "SMB = partage Windows ; NFS = partage avec Unix/Linux.",
      keys: [
        ["SMB", "Server Message Block : protocole de partage de fichiers de Windows."],
        ["NFS", "Network File System : protocole de partage de fichiers d'Unix/Linux."],
      ],
      ex: [
        { t: "qcm", q: "Des serveurs Linux doivent accéder à un partage Windows Server. Quel protocole ?", o: ["SMB uniquement", "NFS", "DHCP", "RDP"], a: 1, why: "NFS sert à l'interopérabilité avec Unix/Linux." },
        { t: "qcm", q: "Quel est le protocole de partage natif de Windows ?", o: ["NFS", "SMB", "FTP", "iSCSI"], a: 1, why: "SMB est le protocole de partage de fichiers Windows." },
        { t: "fill", q: "NFS signifie Network File ___.", a: ["System"], why: "Network File System, développé à l'origine par Sun Microsystems." },
      ],
    },
    {
      id: "j4b-smb",
      title: "Les atouts de SMB",
      learn: [
        "SMB a été amélioré pour être plus sûr et plus rapide. Le cours cite plusieurs atouts.",
        "**Chiffrement SMB** : les données sont chiffrées pendant le trajet, sans avoir besoin d'un VPN. **SMB Direct** : utilise **RDMA** (accès direct à la mémoire par le réseau) pour aller plus vite en sollicitant moins le processeur.",
        "**SMB Multichannel** : plusieurs connexions réseau **en même temps**, pour plus de débit et de redondance. Il y a aussi une meilleure **mise en cache**, une gestion du **verrouillage des fichiers** avec les applications, et un bon fonctionnement avec **ReFS**.",
      ],
      retiens: "SMB : chiffrement, SMB Direct (RDMA), SMB Multichannel (plusieurs connexions).",
      keys: [
        ["SMB Multichannel", "Utilise plusieurs connexions réseau simultanées pour un même partage."],
        ["SMB Direct", "SMB avec RDMA : transferts rapides, moins de charge processeur."],
      ],
      ex: [
        { t: "qcm", q: "Quelle fonction SMB utilise plusieurs connexions réseau simultanément ?", o: ["SMB Direct", "SMB Multichannel", "Chiffrement SMB", "NFSv4"], a: 1, why: "Multichannel = plusieurs canaux en même temps." },
        { t: "qcm", q: "Le chiffrement SMB évite-t-il d'avoir à monter un VPN pour protéger le transfert ?", o: ["Oui, il chiffre les données en transit", "Non, il ne chiffre rien", "Seulement sous Linux", "Seulement avec RAID 5"], a: 0, why: "Le cours : chiffrement en transit, sans nécessiter un VPN séparé." },
        { t: "fill", q: "SMB Direct utilise la technologie ___ pour aller plus vite.", a: ["RDMA"], why: "Remote Direct Memory Access." },
      ],
    },
    {
      id: "j4b-nfs",
      title: "NFS sous Windows Server",
      learn: [
        "Windows Server 2019 a un **support intégré de NFS** : il peut partager des fichiers avec des systèmes Unix/Linux.",
        "**NFSv4** apporte de la **sécurité** : chiffrement, authentification **Kerberos** (le système d'authentification de l'AD), permissions de fichiers étendues.",
        "Le module PowerShell **NFS** : `New-NfsShare` crée un partage, `Set-NfsServerConfiguration` modifie la configuration du serveur, `Get-NfsOpenFile` affiche les fichiers ouverts, `Remove-NfsShare` supprime un partage.",
      ],
      code: `New-NfsShare                 # créer un partage NFS
Set-NfsServerConfiguration   # modifier la configuration du serveur NFS
Get-NfsOpenFile              # voir les fichiers ouverts
Remove-NfsShare              # supprimer un partage`,
      retiens: "NFSv4 = chiffrement + Kerberos ; New-NfsShare crée un partage.",
      keys: [["Kerberos", "Système d'authentification utilisé par Active Directory et NFSv4."]],
      ex: [
        { t: "qcm", q: "Quelle cmdlet crée un partage NFS ?", o: ["New-NfsShare", "Get-NfsOpenFile", "Remove-NfsShare", "New-SmbShare"], a: 0, why: "New = créer. Get affiche, Remove supprime." },
        { t: "qcm", q: "Quelle version de NFS apporte l'authentification Kerberos ?", o: ["NFSv2", "NFSv3", "NFSv4", "Aucune"], a: 2, why: "Le cours : « NFSv4 inclut des améliorations de sécurité… Kerberos »." },
        { t: "fill", q: "Pour voir les fichiers ouverts sur le serveur NFS : Get-Nfs___", a: ["OpenFile"], why: "Get-NfsOpenFile affiche les fichiers ouverts." },
      ],
    },
    {
      id: "j4b-autorisations",
      title: "Autorisations de partage et NTFS",
      learn: [
        "Un dossier partagé a **deux portes** à passer, comme un immeuble : la porte d'entrée (le **partage**), puis la porte de l'appartement (la **sécurité NTFS**).",
        "Les deux listes d'autorisations sont **indépendantes**. À travers le réseau, on garde la **plus restrictive** des deux : si le partage dit « Lecture » et NTFS « Modifier », l'utilisateur ne peut que lire.",
        "Astuce du cours : on peut **tout gérer via NTFS** (en laissant le partage large). NTFS a l'avantage de profiter des **autorisations héritées** : un sous-dossier reprend les droits du dossier parent.",
      ],
      retiens: "Partage + NTFS : deux filtres indépendants, le plus restrictif l'emporte.",
      keys: [
        ["Autorisations de partage", "Droits appliqués quand on accède au dossier par le réseau."],
        ["Autorisations NTFS", "Droits de sécurité du système de fichiers, hérités par les sous-dossiers."],
      ],
      ex: [
        { t: "qcm", q: "Partage : Contrôle total. NTFS : Lecture. Que peut faire l'utilisateur via le réseau ?", o: ["Tout", "Seulement lire", "Rien", "Modifier"], a: 1, why: "On cumule les deux filtres : le plus restrictif (Lecture) gagne." },
        { t: "qcm", q: "Partage : Lecture. NTFS : Modifier. Que peut faire l'utilisateur via le réseau ?", o: ["Modifier", "Seulement lire", "Rien", "Contrôle total"], a: 1, why: "Le partage bloque à Lecture : il ne peut pas modifier." },
        { t: "fill", q: "Les autorisations NTFS d'un sous-dossier sont souvent ___ du dossier parent.", a: ["héritées", "heritees", "hérités"], why: "Le cours : NTFS « bénéficie des autorisations héritées »." },
        { t: "qcm", q: "Les autorisations de partage et NTFS sont…", o: ["la même liste", "indépendantes", "réservées à Linux", "inutiles avec SMB"], a: 1, why: "Le cours : deux entrées d'autorisation indépendantes." },
      ],
    },
    {
      id: "j4b-dfs",
      title: "DFS : un seul chemin pour tous les partages",
      learn: [
        "Sans DFS, l'utilisateur doit savoir que la Compta est sur `\\\\SRV1\\Compta` et la RH sur `\\\\SRV7\\RH`. Pas pratique.",
        "Le **DFS** (Distributed File System, système de fichiers distribués) a **2 services de rôle**. Les **espaces de noms DFS** : ils **regroupent** des dossiers situés sur **plusieurs serveurs** derrière un seul chemin, de façon **transparente** pour l'utilisateur. Image : un panneau d'accueil unique qui oriente vers les bons bureaux.",
        "La **réplication DFS** : elle **copie** efficacement dossiers et fichiers entre plusieurs serveurs et sites. Elle utilise **RDC** (Remote Differential Compression), un algorithme qui détecte les parties modifiées des fichiers pour n'envoyer que ces morceaux. Elle fonctionne sur **LAN** et **WAN**.",
      ],
      code: `Espace de noms : \\\\entreprise.local\\Partages
   ├─ Compta  → \\\\SRV1\\Compta
   ├─ RH      → \\\\SRV7\\RH
   └─ Projets → \\\\SRV3\\Projets   (répliqué sur \\\\SRV4\\Projets)`,
      retiens: "Espaces de noms DFS = un chemin unique ; réplication DFS = copies synchronisées (RDC).",
      keys: [
        ["DFS", "Distributed File System : système de fichiers distribués."],
        ["Espace de noms DFS", "Arborescence unique qui regroupe des partages de plusieurs serveurs."],
        ["Réplication DFS", "Synchronisation de dossiers entre serveurs et sites."],
        ["RDC", "Algorithme qui n'envoie que les parties modifiées des fichiers."],
      ],
      ex: [
        { t: "qcm", q: "Quels sont les deux services de rôle de DFS ?", o: ["Espaces de noms et réplication", "DHCP et DNS", "SMB et NFS", "Cible et initiateur"], a: 0, why: "Le cours : les espaces de noms DFS et la réplication DFS." },
        { t: "qcm", q: "Les utilisateurs veulent un seul chemin pour des partages répartis sur 5 serveurs. Quoi utiliser ?", o: ["La réplication DFS", "Un espace de noms DFS", "BranchCache", "La déduplication"], a: 1, why: "L'espace de noms regroupe des dossiers de serveurs différents de façon transparente." },
        { t: "fill", q: "L'algorithme de la réplication DFS qui détecte les fichiers modifiés s'appelle ___.", a: ["RDC"], why: "Remote Differential Compression." },
        { t: "qcm", q: "Le dossier Projets doit exister à Paris et à Lyon, toujours à jour des deux côtés. Quoi utiliser ?", o: ["La réplication DFS", "Un redirecteur DNS", "Un volume fractionné", "IPsec"], a: 0, why: "La réplication synchronise les dossiers entre sites, sur LAN ou WAN." },
      ],
    },
    {
      id: "j4b-dfs-ps",
      title: "DFS en PowerShell",
      learn: [
        "Le module PowerShell **DFSN** gère les espaces de noms DFS (le « N » veut dire Namespace).",
        "`New-DfsnRoot` **crée** un espace de noms DFS. `Get-DfsnAccess` **affiche les permissions** d'un espace DFS.",
        "Rappel de la règle PowerShell : New crée, Get affiche.",
      ],
      code: `New-DfsnRoot      # créer un espace de noms DFS
Get-DfsnAccess    # afficher ses permissions`,
      retiens: "Module DFSN : New-DfsnRoot crée l'espace, Get-DfsnAccess montre ses droits.",
      keys: [["DFSN", "Module PowerShell des espaces de noms DFS."]],
      ex: [
        { t: "qcm", q: "Quelle cmdlet crée un espace de noms DFS ?", o: ["New-DfsnRoot", "Get-DfsnAccess", "New-NfsShare", "New-StoragePool"], a: 0, why: "New-DfsnRoot crée la racine de l'espace de noms." },
        { t: "fill", q: "Le module PowerShell des espaces de noms DFS s'appelle ___.", a: ["DFSN"], why: "DFS Namespace." },
        { t: "qcm", q: "Que fait Get-DfsnAccess ?", o: ["Il crée un espace DFS", "Il affiche les permissions d'un espace DFS", "Il supprime un partage", "Il réplique les fichiers"], a: 1, why: "Get = afficher, Access = les permissions." },
      ],
    },
    {
      id: "j4b-dedup",
      title: "La déduplication des données",
      learn: [
        "Dans une entreprise, le même fichier existe souvent en dizaines d'exemplaires. La **déduplication** stocke **plus de données dans moins d'espace**.",
        "Comment ? Elle **découpe** les fichiers en **blocs de taille variable** (de **32 à 128 Ko**), repère les blocs **identiques**, et n'en **garde qu'une seule copie**. Image : dans une bibliothèque, au lieu de 50 copies du même livre, on en garde une et on note où elle est.",
        "Cibles du cours : **partages de fichiers généraux** (documents de groupe, dossiers utilisateurs, profils), **partages de déploiement logiciel** (binaires, images, mises à jour), **bibliothèques VHD** (disques virtuels).",
      ],
      retiens: "La déduplication découpe en blocs (32 à 128 Ko) et ne garde qu'une copie de chaque bloc identique.",
      keys: [["Déduplication", "Supprime les blocs de données en double pour économiser l'espace."]],
      ex: [
        { t: "qcm", q: "Quel est le but de la déduplication ?", o: ["Copier les données sur deux disques", "Stocker plus de données dans moins d'espace", "Chiffrer les fichiers", "Accélérer le DNS"], a: 1, why: "Le cours : « Stocker davantage de données dans moins d'espace »." },
        { t: "qcm", q: "Quelle taille ont les blocs de la déduplication ?", o: ["4 Ko fixes", "De 32 à 128 Ko, taille variable", "1 Mo", "1 Go"], a: 1, why: "Le cours : blocs de taille variable, 32 à 128 Ko." },
        { t: "fill", q: "La déduplication ne garde qu'une seule ___ de chaque bloc identique.", a: ["copie"], why: "Les blocs dupliqués sont supprimés, une seule instance reste." },
        { t: "qcm", q: "Laquelle n'est PAS une cible citée par le cours ?", o: ["Partages de fichiers généraux", "Partages de déploiement logiciel", "Bibliothèques VHD", "Cache DNS"], a: 3, why: "Le cache DNS n'a rien à voir avec le stockage de fichiers." },
      ],
    },
    {
      id: "j4b-dedup-gains",
      title: "Combien la déduplication fait-elle gagner ?",
      learn: [
        "Le gain dépend du contenu. Plus les fichiers se ressemblent, plus on gagne.",
        "Chiffres du cours. **Documents utilisateur** (documents, photos, musique, vidéos) : **30 à 50 %**. **Partages de déploiement** (binaires, cab, symboles) : **70 à 80 %**. **Bibliothèques de virtualisation** (disques virtuels VHD) : **80 à 95 %**. **Partage de fichiers général** (tout mélangé) : **50 à 60 %**.",
        "Les disques virtuels gagnent le plus : dix VM Windows contiennent presque les mêmes fichiers système.",
        "En PowerShell (module **Deduplication**) : `Enable-DedupVolume` active la déduplication sur un volume, `New-DedupSchedule` crée une planification, `Set-DedupVolume` modifie les options.",
      ],
      code: `Scénario                        Économies
Documents utilisateur           30-50 %
Partages de déploiement         70-80 %
Bibliothèques de virtualisation 80-95 %
Partage de fichiers général     50-60 %

Enable-DedupVolume   # activer sur un volume
New-DedupSchedule    # planifier
Set-DedupVolume      # modifier les options`,
      retiens: "VHD : 80-95 % ; déploiement : 70-80 % ; documents : 30-50 %. Enable-DedupVolume pour activer.",
      keys: [],
      ex: [
        { t: "qcm", q: "Quel scénario gagne le plus avec la déduplication ?", o: ["Documents utilisateur", "Bibliothèques de virtualisation (VHD)", "Partage général", "Ils gagnent tous pareil"], a: 1, why: "80 à 95 % pour les VHD : des VM qui contiennent presque les mêmes fichiers." },
        { t: "qcm", q: "Quel gain attendre sur des documents utilisateur ?", o: ["30-50 %", "70-80 %", "80-95 %", "0 %"], a: 0, why: "Photos et vidéos se ressemblent peu : gain plus faible." },
        { t: "fill", q: "Pour activer la déduplication sur un volume : Enable-Dedup___", a: ["Volume"], why: "Enable-DedupVolume, avec les paramètres par défaut." },
        { t: "qcm", q: "Quelle cmdlet crée une planification de déduplication ?", o: ["Set-DedupVolume", "New-DedupSchedule", "Enable-DedupVolume", "New-StoragePool"], a: 1, why: "New = créer, Schedule = planification." },
      ],
    },
    {
      id: "j4b-branchcache",
      title: "BranchCache : accélérer les filiales",
      learn: [
        "Une **filiale** loin du siège accède aux fichiers par une liaison **WAN** (réseau étendu), souvent lente et chère. Si 20 personnes ouvrent le même gros fichier, il traverse 20 fois la liaison.",
        "**BranchCache** est une technologie d'**optimisation de la bande passante WAN**. Il **met en cache** (garde une copie locale) le contenu **dans la filiale**. Le 2e utilisateur récupère la copie locale. Image : une photocopieuse dans la filiale, au lieu de demander l'original au siège à chaque fois.",
        "Le cache peut être **hébergé sur un serveur** de la filiale, ou **directement sur les postes clients**. Résultat : de meilleurs délais de réponse.",
        "Serveurs de contenu pris en charge : **serveurs Web**, **serveurs de fichiers**, **serveurs d'applications**.",
      ],
      retiens: "BranchCache garde dans la filiale une copie du contenu venu du siège, pour économiser le WAN.",
      keys: [
        ["BranchCache", "Mise en cache du contenu dans les filiales pour économiser la bande passante WAN."],
        ["WAN", "Réseau étendu qui relie des sites éloignés."],
        ["Cache", "Copie locale gardée pour un accès plus rapide."],
      ],
      ex: [
        { t: "qcm", q: "Quel problème BranchCache résout-il ?", o: ["Les pannes de disque", "La lenteur et le coût du WAN vers les filiales", "Les virus", "Les conflits d'adresses IP"], a: 1, why: "Il évite que le même contenu traverse plusieurs fois la liaison WAN." },
        { t: "qcm", q: "Où peut être hébergé le cache BranchCache ?", o: ["Seulement au siège", "Sur un serveur de la filiale ou directement sur les postes clients", "Dans le DNS", "Sur la passerelle Internet"], a: 1, why: "Le cours : possibilité d'héberger sur des serveurs ou directement sur les postes clients." },
        { t: "fill", q: "BranchCache optimise la bande passante des réseaux ___.", a: ["WAN"], why: "Wide Area Network : les liaisons entre sites." },
        { t: "qcm", q: "Lequel n'est PAS un serveur de contenu pris en charge par BranchCache ?", o: ["Serveur Web", "Serveur de fichiers", "Serveur d'applications", "Serveur DHCP"], a: 3, why: "Le cours cite Web, fichiers et applications." },
      ],
    },
    {
      id: "j4b-sauvegardes",
      title: "Pourquoi sauvegarder (même avec un RAID)",
      learn: [
        "Erreur classique : « J'ai un RAID, donc je n'ai pas besoin de sauvegarde. » Faux. La **redondance** (RAID) **ne protège pas** contre la **corruption** (un virus qui chiffre tout : il chiffre aussi le miroir) ni contre les **manipulations accidentelles** (un fichier supprimé l'est sur les deux disques).",
        "Le RAID protège contre la **panne d'un disque**. La **sauvegarde** protège contre la **perte des données**.",
        "Une sauvegarde **externalisée** (gardée ailleurs) protège même si on perd **toute la salle informatique** : incendie, inondation, accident chimique.",
      ],
      retiens: "Le RAID n'est pas une sauvegarde : il ne protège ni des virus ni des erreurs humaines.",
      keys: [["Sauvegarde externalisée", "Copie des données gardée sur un autre site."]],
      ex: [
        { t: "qcm", q: "Un utilisateur supprime un fichier par erreur sur un RAID 1. Le fichier est-il encore sur le 2e disque ?", o: ["Oui, c'est le but du miroir", "Non, la suppression est copiée sur les deux disques", "Oui, pendant 30 jours", "Seulement en RAID 5"], a: 1, why: "Le miroir recopie tout, y compris les suppressions. Seule une sauvegarde permet de le récupérer." },
        { t: "qcm", q: "Contre quoi une sauvegarde externalisée protège-t-elle en plus ?", o: ["La perte complète de la salle informatique", "Les lenteurs réseau", "Les conflits DHCP", "Les mauvais mots de passe"], a: 0, why: "Gardée ailleurs, elle survit à un incendie ou une inondation du site." },
        { t: "fill", q: "Une sauvegarde gardée sur un autre site est dite ___.", a: ["externalisée", "externalisee"], why: "Le cours : « Une sauvegarde externalisée permet de se préparer en cas de perte d'une salle informatique »." },
        { t: "qcm", q: "Un virus chiffre tous les fichiers d'un RAID 5. Que fais-tu ?", o: ["Je reconstruis avec la parité", "Je restaure depuis une sauvegarde", "Je change un disque", "Je passe en RAID 0"], a: 1, why: "La parité recalcule un disque manquant, pas des fichiers corrompus. Seule la sauvegarde aide." },
      ],
    },
    {
      id: "j4b-wbadmin",
      title: "La Sauvegarde Windows Server",
      learn: [
        "L'outil de sauvegarde s'appelle **wbadmin** (Windows Server Backup). Deux types de sauvegardes.",
        "**Locale** : sur **un disque complet** (le choix **conseillé**), sur **un volume**, ou sur **un partage réseau**. **En ligne** : dans le cloud, avec **Windows Azure Online Backup**.",
        "On définit une **stratégie** : la **période** (une fois par jour, ou plusieurs fois par jour) et le **contenu** (le **serveur complet**, ou **personnalisé** : l'état du système, des disques, des répertoires précis).",
      ],
      retiens: "wbadmin : locale (disque complet conseillé) ou en ligne (Azure) ; on choisit période et contenu.",
      keys: [
        ["wbadmin", "Outil de sauvegarde de Windows Server."],
        ["État du système", "Sauvegarde des éléments nécessaires pour redémarrer le système (registre, AD…)."],
      ],
      ex: [
        { t: "qcm", q: "Quelle destination de sauvegarde locale le cours conseille-t-il ?", o: ["Un disque complet", "Le même volume que les données", "Une clé USB", "Le bureau de l'admin"], a: 0, why: "Le cours note « Un disque complet (conseillé) »." },
        { t: "fill", q: "L'outil de sauvegarde de Windows Server s'appelle ___.", a: ["wbadmin", "Windows Server Backup"], why: "Interface wbadmin." },
        { t: "qcm", q: "Quel service sert à la sauvegarde en ligne selon le cours ?", o: ["Windows Azure Online Backup", "WSUS", "BranchCache", "DFS"], a: 0, why: "Sauvegarde en ligne = Azure Online Backup." },
        { t: "qcm", q: "Lequel n'est PAS un choix de contenu personnalisé ?", o: ["L'état du système", "Des disques", "Des répertoires spécifiques", "Le cache DNS du client"], a: 3, why: "Le cours liste état du système, disques et répertoires." },
      ],
    },
    {
      id: "j4b-complete-incr",
      title: "Sauvegarde complète ou incrémentielle",
      learn: [
        "**Complète** : chaque jour, on copie **tout**. Simple à restaurer (une seule sauvegarde suffit), mais **longue** et **gourmande** en espace.",
        "**Incrémentielle** : une première sauvegarde complète (lundi), puis chaque jour on copie **seulement ce qui a changé depuis la sauvegarde précédente**. Rapide et économe.",
        "Mais pour restaurer le vendredi en incrémentielle, il faut la **complète du lundi + toutes les incrémentielles** jusqu'au vendredi. Image : un carnet de bord ; pour connaître l'état actuel, on relit toutes les pages depuis le début.",
      ],
      code: `            Lun    Mar      Mer      Jeu      Ven
Complète    tout   tout     tout     tout     tout
Incrément.  tout   Δ mardi  Δ mercr. Δ jeudi  Δ vendr.

Restaurer vendredi :
  complète    → la sauvegarde de vendredi
  incrément.  → lundi + mar + mer + jeu + ven`,
      retiens: "Incrémentielle = rapide à faire, mais il faut toute la chaîne pour restaurer.",
      keys: [
        ["Sauvegarde complète", "Copie de toutes les données à chaque fois."],
        ["Sauvegarde incrémentielle", "Copie seulement ce qui a changé depuis la dernière sauvegarde."],
      ],
      ex: [
        { t: "qcm", q: "Quelle sauvegarde est la plus rapide à réaliser chaque jour ?", o: ["Complète", "Incrémentielle", "Les deux pareil", "Aucune"], a: 1, why: "Elle ne copie que les changements du jour." },
        { t: "qcm", q: "En incrémentielle (complète le lundi), que faut-il pour restaurer l'état du jeudi ?", o: ["Seulement la sauvegarde du jeudi", "La complète du lundi + mardi + mercredi + jeudi", "Seulement celle du lundi", "Celle du vendredi"], a: 1, why: "Chaque incrémentielle ne contient que la différence avec la veille : il faut toute la chaîne." },
        { t: "fill", q: "Une sauvegarde qui copie tout à chaque fois est dite ___.", a: ["complète", "complete", "totale"], why: "Les deux types du cours : complètes et incrémentielles." },
        { t: "qcm", q: "Quel est le défaut d'une sauvegarde complète tous les jours ?", o: ["Elle est difficile à restaurer", "Elle prend beaucoup de temps et d'espace", "Elle ne copie pas tout", "Elle est interdite"], a: 1, why: "Copier tout chaque jour coûte du temps et du stockage ; en échange, la restauration est simple." },
      ],
    },
  ],
});
