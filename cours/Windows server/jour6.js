/* Jour 6 · Les rôles d'infrastructure
   (06 - Rôles d'infrastructure.pptx : IIS, WSUS, WDS, RDS). */
COURS.day("windows-server", {
  id: "j6",
  label: "Jour 6",
  title: "Les rôles d'infrastructure : IIS, WSUS, WDS, RDS",
  summary:
    "Héberger des sites avec IIS, centraliser les mises à jour avec WSUS, installer des postes par le réseau avec WDS et PXE, et donner accès à des bureaux et applications à distance avec RDS.",
  bricks: [
    {
      id: "j6-iis",
      title: "IIS : le serveur web de Windows",
      learn: [
        "**IIS** (Internet Information Services) est le **serveur web** de Windows Server. Image : la vitrine d'un magasin, qui montre les pages à ceux qui passent.",
        "C'est une **plateforme Web unifiée**, **modulaire et extensible** : on ajoute ou retire des modules selon le besoin. Elle **héberge des sites, des services et des applications Web**.",
        "Elle sert à partager de l'information **via Internet, un intranet** (réseau interne de l'entreprise) **ou un extranet** (ouvert aux partenaires).",
        "Usages pratiques du cours : **administrer des sites Web**, utiliser **FTP** pour le transfert de fichiers, **isoler les sites Web** entre eux.",
      ],
      retiens: "IIS = le serveur web de Windows : sites, services et applications web, plus FTP.",
      keys: [
        ["IIS", "Internet Information Services : serveur web de Windows Server."],
        ["Intranet", "Réseau web interne à l'entreprise."],
        ["Extranet", "Partie du réseau ouverte à des partenaires extérieurs."],
      ],
      ex: [
        { t: "qcm", q: "Quel rôle installer pour héberger le site web de l'entreprise ?", o: ["WSUS", "IIS", "WDS", "DHCP"], a: 1, why: "IIS est le serveur web. WSUS = mises à jour, WDS = déploiement de postes." },
        { t: "fill", q: "IIS signifie Internet Information ___.", a: ["Services"], why: "Internet Information Services." },
        { t: "qcm", q: "Un site web réservé aux employés, sur le réseau interne, s'appelle…", o: ["un extranet", "un intranet", "un VPN", "un DNS"], a: 1, why: "Intranet = interne. Extranet = ouvert aux partenaires." },
        { t: "qcm", q: "Quel protocole de transfert de fichiers IIS peut-il fournir ?", o: ["FTP", "DHCP", "RIP", "iSCSI"], a: 0, why: "Le cours : « Utilisation FTP pour le téléchargement de fichiers »." },
      ],
    },
    {
      id: "j6-iis8",
      title: "Les atouts d'IIS 8",
      learn: [
        "Avantages d'IIS 8 : **encombrement serveur réduit** (on n'installe que ce qui sert), **isolation automatique** des applications (une appli plantée ne fait pas tomber les autres), facilité de **déploiement** et d'ajout/suppression de composants, **mise en cache dynamique** et **compression** pour aller plus vite.",
        "Nouveautés citées. **Certificats centralisés** : un seul magasin de certificats SSL pour plusieurs serveurs. **Restrictions dynamiques d'adresse IP** : bloquer une IP qui envoie trop de requêtes. **Restrictions de tentatives de connexion FTP** : limiter les échecs de connexion sur un compte FTP.",
        "**SNI** (Indication du nom du serveur) : plusieurs sites HTTPS sur la même adresse IP, reconnus par leur nom. **Limitation d'UC** : plafonner le processeur, la mémoire et la bande passante d'un pool d'applications. **Initialisation d'application** : l'appli est prête **avant** la première demande.",
      ],
      retiens: "IIS 8 : isolation, cache, certificats centralisés, restrictions IP dynamiques, SNI, limitation d'UC.",
      keys: [
        ["SNI", "Server Name Indication : plusieurs sites HTTPS sur une même IP."],
        ["Restrictions dynamiques d'adresse IP", "Blocage automatique des IP qui envoient trop de requêtes."],
        ["Pool d'applications", "Groupe isolé dans lequel tournent une ou plusieurs applications web."],
      ],
      ex: [
        { t: "qcm", q: "Une IP envoie des milliers de requêtes par seconde sur ton site. Quelle fonction d'IIS 8 aide ?", o: ["Les restrictions dynamiques d'adresse IP", "Les certificats centralisés", "L'initialisation d'application", "Le SNI"], a: 0, why: "Elles bloquent les IP qui dépassent un nombre de requêtes donné." },
        { t: "qcm", q: "Tu veux héberger 5 sites HTTPS sur une seule adresse IP. Quelle fonction ?", o: ["SNI", "FTP", "Limitation d'UC", "BranchCache"], a: 0, why: "Le SNI identifie le site par son nom dans la connexion SSL/TLS." },
        { t: "fill", q: "La fonction qui rend une appli web prête avant la première demande s'appelle l'___ d'application.", a: ["initialisation", "initialization"], why: "Initialisation d'application : plus d'attente pour le premier visiteur." },
        { t: "qcm", q: "Que fait la limitation d'UC IIS ?", o: ["Elle coupe le site la nuit", "Elle plafonne processeur, mémoire et bande passante d'un pool d'applications", "Elle chiffre le site", "Elle installe les mises à jour"], a: 1, why: "Utile quand plusieurs clients partagent le même serveur." },
      ],
    },
    {
      id: "j6-iis-ps",
      title: "IIS en PowerShell",
      learn: [
        "Le module PowerShell **WebAdministration** gère IIS.",
        "`New-Website` **crée** un site. `Get-Website` **affiche** la configuration d'un site. `Backup-WebConfiguration` **sauvegarde** la configuration IIS. `Add-WebConfiguration` **ajoute** des éléments à une configuration IIS.",
      ],
      code: `New-Website                # créer un site IIS
Get-Website                # voir la configuration des sites
Backup-WebConfiguration    # sauvegarder la configuration IIS
Add-WebConfiguration       # ajouter des éléments à la configuration`,
      retiens: "Module WebAdministration : New-Website crée, Get-Website affiche, Backup-WebConfiguration sauvegarde.",
      keys: [["WebAdministration", "Module PowerShell de gestion d'IIS."]],
      ex: [
        { t: "qcm", q: "Quelle cmdlet crée un site IIS ?", o: ["Get-Website", "New-Website", "Backup-WebConfiguration", "New-NfsShare"], a: 1, why: "New = créer." },
        { t: "qcm", q: "Avant une grosse modification d'IIS, quelle cmdlet lancer ?", o: ["Backup-WebConfiguration", "Remove-Website", "Get-Website", "Format-Volume"], a: 0, why: "On sauvegarde la configuration avant de la modifier." },
        { t: "fill", q: "Le module PowerShell d'IIS s'appelle Web___.", a: ["Administration"], why: "WebAdministration." },
      ],
    },
    {
      id: "j6-wsus",
      title: "WSUS : centraliser les mises à jour",
      learn: [
        "Sans WSUS, chaque PC télécharge ses mises à jour seul sur Internet : 300 PC = 300 téléchargements, et aucun contrôle. **WSUS** (Windows Server Update Services) **centralise** le déploiement des **mises à jour des produits Microsoft**.",
        "Image : au lieu que chaque élève aille à la bibliothèque, le prof récupère le livre, le vérifie, puis le distribue en classe.",
        "Fonctionnement : le serveur WSUS récupère les mises à jour depuis **Microsoft Update** (il est alors le **serveur en amont**). L'admin **approuve** ce qui doit être installé, via une **console de gestion**. Les postes les récupèrent **sur le réseau local**, ce qui économise la bande passante Internet.",
        "La **gestion des mises à jour** est un **processus de contrôle** (déploiement, versions) pour assurer l'efficacité, **corriger les failles de sécurité** et **garder l'infrastructure stable**.",
      ],
      retiens: "WSUS récupère les mises à jour Microsoft une fois, l'admin approuve, les postes se servent en local.",
      keys: [
        ["WSUS", "Windows Server Update Services : déploiement centralisé des mises à jour Microsoft."],
        ["Serveur en amont", "Serveur WSUS qui récupère les mises à jour depuis Microsoft Update."],
      ],
      ex: [
        { t: "qcm", q: "Quel est l'intérêt principal de WSUS ?", o: ["Héberger des sites web", "Contrôler et centraliser le déploiement des mises à jour Microsoft", "Installer Windows par le réseau", "Chiffrer les disques"], a: 1, why: "WSUS = mises à jour centralisées. Installer par le réseau, c'est WDS." },
        { t: "qcm", q: "Comment WSUS économise-t-il la bande passante Internet ?", o: ["En compressant Internet", "Les mises à jour sont téléchargées une fois puis distribuées en local", "En bloquant Windows Update", "En utilisant le DNS"], a: 1, why: "Les postes récupèrent les mises à jour sur le réseau local." },
        { t: "fill", q: "Le serveur WSUS qui se connecte à Microsoft Update est le serveur en ___.", a: ["amont"], why: "Il sert de source des mises à jour pour les autres." },
        { t: "qcm", q: "Une mise à jour a fait planter une application sur un poste test. Que permet WSUS ?", o: ["Rien", "Ne pas l'approuver pour les autres postes", "La forcer partout", "Supprimer Windows"], a: 1, why: "L'admin décide quelles mises à jour sont déployées : c'est le contrôle." },
      ],
    },
    {
      id: "j6-wsus-ps",
      title: "Nouveautés et cmdlets WSUS",
      learn: [
        "Nouveautés citées : des **cmdlets PowerShell** pour gérer WSUS, le **hachage SHA256** (une empreinte plus sûre pour vérifier que les mises à jour n'ont pas été modifiées), et la **séparation client/serveur** (l'agent de mise à jour des postes peut évoluer indépendamment du serveur).",
        "Le module PowerShell s'appelle **UpdateServices**. Ses cmdlets ont la forme `Verbe-Wsus*`.",
        "`Add-WsusComputer` **ajoute un ordinateur à un groupe cible** (par exemple « Serveurs », « Postes compta »). `Get-WsusClassification` **affiche la liste des classifications** (mises à jour critiques, de sécurité, pilotes…).",
      ],
      code: `Add-WsusComputer         # ajouter un ordinateur à un groupe cible
Get-WsusClassification   # lister les classifications disponibles`,
      retiens: "Module UpdateServices : Add-WsusComputer range un PC dans un groupe cible.",
      keys: [
        ["SHA256", "Algorithme d'empreinte qui vérifie qu'un fichier n'a pas été modifié."],
        ["Groupe cible", "Groupe d'ordinateurs WSUS qui reçoit les mêmes approbations."],
      ],
      ex: [
        { t: "qcm", q: "Quelle cmdlet place un ordinateur dans un groupe cible WSUS ?", o: ["Add-WsusComputer", "Get-WsusClassification", "New-Website", "Add-WebConfiguration"], a: 0, why: "Add = ajouter, WsusComputer = un ordinateur WSUS." },
        { t: "fill", q: "Le module PowerShell de WSUS s'appelle ___.", a: ["UpdateServices"], why: "Le cours : « Module PowerShell : UpdateServices »." },
        { t: "qcm", q: "À quoi sert le hachage SHA256 dans WSUS ?", o: ["À compresser les mises à jour", "À vérifier que les mises à jour n'ont pas été modifiées", "À accélérer le DNS", "À créer des VM"], a: 1, why: "Une empreinte plus robuste garantit l'intégrité des fichiers." },
      ],
    },
    {
      id: "j6-wds",
      title: "WDS : installer Windows par le réseau",
      learn: [
        "Installer Windows sur 50 PC avec une clé USB, c'est une journée perdue. **WDS** (Windows Deployment Services) **déploie des systèmes d'exploitation par le réseau**. Il remplace l'ancien **RIS**.",
        "Il diffuse des **images personnalisées** (un Windows déjà prêt, avec ses logiciels), fait des **installations automatisées**, et utilise la **multidiffusion** (multicast) : **une seule** émission réseau sert **plusieurs** PC en même temps. Image : une radio qui émet une fois pour tous les auditeurs.",
        "Autres avantages : prise en charge d'**environnements mixtes**, technologies d'installation standard (WinPE, fichiers **.wim**), **création de modèles** par assistant, **ajout de packages de pilotes**.",
      ],
      retiens: "WDS installe Windows par le réseau, avec des images et la multidiffusion.",
      keys: [
        ["WDS", "Windows Deployment Services : déploiement de Windows par le réseau."],
        ["Multidiffusion", "Envoi unique reçu par plusieurs machines en même temps."],
        ["Image .wim", "Fichier image d'installation de Windows."],
      ],
      ex: [
        { t: "qcm", q: "Tu dois installer Windows sur 50 PC neufs. Quel rôle utiliser ?", o: ["WSUS", "WDS", "IIS", "RDS"], a: 1, why: "WDS déploie des systèmes par le réseau. WSUS ne fait que les mises à jour." },
        { t: "qcm", q: "Quel est l'intérêt de la multidiffusion pour WDS ?", o: ["Envoyer l'image une fois pour plusieurs PC à la fois", "Chiffrer l'image", "Réduire la taille de l'image", "Remplacer le DHCP"], a: 0, why: "Une seule émission réseau sert tous les PC : déploiement massif sans saturer le réseau." },
        { t: "fill", q: "WDS a remplacé l'ancien service ___.", a: ["RIS"], why: "Remote Installation Services." },
        { t: "qcm", q: "Que contient une image personnalisée ?", o: ["Un Windows déjà préparé, avec ses réglages et logiciels", "Seulement les pilotes", "Le cache DNS", "Une sauvegarde de l'AD"], a: 0, why: "Une image prête à l'emploi évite de tout réinstaller à la main." },
      ],
    },
    {
      id: "j6-pxe",
      title: "Le démarrage PXE et les prérequis de WDS",
      learn: [
        "Comment un PC **vide**, sans système, peut-il contacter WDS ? Grâce au **PXE** (Preboot Execution Environment) : la **carte réseau** sait démarrer seule, demander une adresse IP au **DHCP**, puis télécharger un petit système de démarrage depuis WDS. La carte réseau doit **supporter PXE**.",
        "Prérequis de WDS. **AD DS** : le serveur doit être membre d'un domaine (sauf en **mode autonome**). **DHCP** : obligatoire, car PXE s'appuie dessus pour l'adressage. **DNS** : pour la résolution de noms.",
        "Un **volume NTFS** pour le magasin d'images, et être **Administrateur** (membre du groupe Administrateurs local) pour installer le rôle.",
      ],
      code: `Prérequis WDS
- AD DS (sauf mode autonome)
- DHCP  (PXE en a besoin)
- DNS
- Volume NTFS
- Droits Administrateur`,
      retiens: "PXE = démarrer par la carte réseau ; WDS a besoin d'AD DS, DHCP, DNS et d'un volume NTFS.",
      keys: [
        ["PXE", "Preboot Execution Environment : démarrage d'un PC par sa carte réseau."],
        ["Mode autonome", "Mode de WDS qui fonctionne sans Active Directory."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi WDS a-t-il besoin d'un serveur DHCP ?", o: ["Pour stocker les images", "Parce que PXE s'appuie sur DHCP pour obtenir une adresse IP", "Pour chiffrer le déploiement", "Ce n'est pas nécessaire"], a: 1, why: "Le PC vide doit d'abord obtenir une IP pour contacter WDS." },
        { t: "qcm", q: "Sur quel système de fichiers doit être le magasin d'images WDS ?", o: ["FAT32", "NTFS", "ReFS uniquement", "NFS"], a: 1, why: "Le cours : « Partition NTFS : le volume où WDS est installé doit être formaté en NTFS »." },
        { t: "fill", q: "Le démarrage d'un PC par sa carte réseau s'appelle le boot ___.", a: ["PXE"], why: "Preboot Execution Environment." },
        { t: "qcm", q: "Dans quel cas WDS n'a-t-il pas besoin d'AD DS ?", o: ["Jamais", "En mode serveur autonome", "En mode Core", "Avec l'édition Essentials"], a: 1, why: "Le mode autonome supprime la dépendance à l'Active Directory." },
      ],
    },
    {
      id: "j6-wds-outils",
      title: "Les outils WDS et pour aller plus loin",
      learn: [
        "Pour gérer WDS : la **console MMC** (composant enfichable, presque toutes les tâches) et la **ligne de commande WDSUTIL** (toutes les fonctions, et des scripts).",
        "En PowerShell, le module **WindowsDeploymentServices**, avec des cmdlets `Verbe-Wds*`. Exemple : `New-WdsInstallImageGroup` **crée un groupe d'images d'installation**. Ce module existe à partir de Windows Server 2012 R2.",
        "Pour aller plus loin : **Windows ADK** (anciennement AIK, le kit de déploiement), **MDT** (Microsoft Deployment Toolkit) et ses deux méthodes **LTI** (Lite Touch, semi-automatique) et **ZTI** (Zero Touch, entièrement automatique avec **SCCM**).",
      ],
      code: `New-WdsInstallImageGroup   # créer un groupe d'images d'installation
WDSUTIL                    # outil en ligne de commande de WDS`,
      retiens: "WDS se gère avec la MMC, WDSUTIL ou PowerShell ; LTI = semi-auto, ZTI = tout auto avec SCCM.",
      keys: [
        ["WDSUTIL", "Outil en ligne de commande de WDS."],
        ["LTI", "Lite Touch Installation : déploiement semi-automatisé."],
        ["ZTI", "Zero Touch Installation : déploiement entièrement automatisé avec SCCM."],
      ],
      ex: [
        { t: "qcm", q: "Quel outil en ligne de commande gère toutes les fonctions de WDS ?", o: ["WDSUTIL", "nslookup", "DiskPart", "gpupdate"], a: 0, why: "WDSUTIL permet aussi d'écrire des scripts." },
        { t: "qcm", q: "Quelle cmdlet crée un groupe d'images d'installation ?", o: ["New-WdsInstallImageGroup", "New-Website", "Add-WsusComputer", "New-StoragePool"], a: 0, why: "C'est l'exemple du cours pour le module WindowsDeploymentServices." },
        { t: "fill", q: "Le déploiement entièrement automatisé avec SCCM s'appelle ___ (Zero Touch Installation).", a: ["ZTI"], why: "LTI = Lite Touch, ZTI = Zero Touch." },
      ],
    },
    {
      id: "j6-rds",
      title: "RDS : bureaux et applications à distance",
      learn: [
        "**RDS** (Remote Desktop Services, services Bureau à distance) fait tourner les bureaux et les applications **sur le serveur**. L'utilisateur n'en voit que l'**image** sur son écran. Image : regarder un film en streaming au lieu de l'avoir sur son disque.",
        "Le **Bureau à distance** (RDSH) permet de se connecter à un serveur pour accéder à un bureau ou à des applications. **RemoteApp** fait tourner **une application** à distance **comme si elle était installée localement**.",
        "On accède depuis **n'importe quel appareil** qui parle le protocole **RDP** (Remote Desktop Protocol). RDS inclut un **serveur de licences**, de l'**équilibrage de charge** entre serveurs, et de la **sécurité** (chiffrement RDP, MFA).",
        "Avantages : **flexibilité** (travailler de partout), **gestion centralisée** (une mise à jour sur le serveur = tout le monde à jour), **économies** (des postes moins puissants suffisent), **productivité**.",
      ],
      retiens: "RDS : les applis tournent sur le serveur, l'utilisateur les utilise à distance via RDP.",
      keys: [
        ["RDS", "Remote Desktop Services : bureaux et applications exécutés sur le serveur."],
        ["RemoteApp", "Application distante affichée comme si elle était installée localement."],
        ["RDP", "Remote Desktop Protocol : protocole du bureau à distance."],
      ],
      ex: [
        { t: "qcm", q: "Les employés doivent utiliser le logiciel de compta sans l'installer sur leur PC. Quelle fonction RDS ?", o: ["RemoteApp", "WSUS", "PXE", "DFS"], a: 0, why: "RemoteApp exécute l'application sur le serveur, comme si elle était locale." },
        { t: "fill", q: "Le protocole du bureau à distance s'appelle ___.", a: ["RDP"], why: "Remote Desktop Protocol." },
        { t: "qcm", q: "Pourquoi RDS permet-il d'utiliser des postes moins puissants ?", o: ["Parce que les applications tournent sur le serveur", "Parce qu'il compresse les disques", "Parce qu'il désactive Windows", "Ce n'est pas vrai"], a: 0, why: "Le poste ne fait qu'afficher ; c'est le serveur qui calcule." },
        { t: "qcm", q: "Que faut-il pour chaque utilisateur ou appareil qui accède à RDS ?", o: ["Une licence d'accès RDS", "Un serveur WDS", "Une adresse IP fixe", "Un RAID 5"], a: 0, why: "Le cours : licences d'accès aux bureaux à distance pour chaque utilisateur ou appareil." },
      ],
    },
    {
      id: "j6-rds-roles",
      title: "Les rôles RDS",
      learn: [
        "Un déploiement RDS a **3 rôles principaux** (et 3 secondaires).",
        "**RDCB** (Remote Desktop Connection Broker, service Broker) : le **chef d'orchestre**. Il garde les connexions des utilisateurs même s'ils se déconnectent et reviennent, et assure le **SSO** (une seule connexion).",
        "**RDWA** (Remote Desktop Web Access) : un **site web** qui liste les ressources disponibles (bureaux, applications). **RDSH** (Remote Desktop Session Host) : le serveur qui **exécute vraiment** les programmes des utilisateurs (on l'appelait « Terminal Server »).",
        "Règles de placement : on peut **co-localiser** les rôles (plusieurs sur un serveur) ou mettre **un serveur par rôle**, avec une exception pour **RDVH** (l'hôte Hyper-V). En PowerShell (module **RemoteDesktop**) : `New-RDServer` ajoute un serveur à un déploiement.",
      ],
      code: `RDCB  Connection Broker  → garde les sessions, SSO
RDWA  Web Access         → portail web des ressources
RDSH  Session Host       → exécute les applications

New-RDServer   # ajouter un serveur RDS au déploiement`,
      retiens: "RDCB orchestre, RDWA affiche le portail, RDSH exécute les applications.",
      keys: [
        ["RDCB", "Remote Desktop Connection Broker : gère et retrouve les sessions des utilisateurs."],
        ["RDWA", "Remote Desktop Web Access : portail web des ressources RDS."],
        ["RDSH", "Remote Desktop Session Host : serveur qui exécute les applications."],
      ],
      ex: [
        { t: "qcm", q: "Quel rôle exécute réellement les applications des utilisateurs ?", o: ["RDCB", "RDWA", "RDSH", "RDVH"], a: 2, why: "Le Session Host fait tourner les programmes." },
        { t: "qcm", q: "Un utilisateur coupe sa connexion et revient 10 minutes après. Quel rôle le renvoie vers sa session ?", o: ["RDCB", "RDWA", "RDSH", "WSUS"], a: 0, why: "Le Connection Broker maintient les connexions malgré les déconnexions." },
        { t: "fill", q: "Le portail web qui liste les ressources RDS s'appelle RD Web ___ (RDWA).", a: ["Access"], why: "Remote Desktop Web Access." },
        { t: "qcm", q: "Quelle cmdlet ajoute un serveur à un déploiement RDS ?", o: ["New-RDServer", "Add-WsusComputer", "New-Website", "New-DfsnRoot"], a: 0, why: "Module RemoteDesktop, forme Verbe-RD*." },
      ],
    },
  ],
});
