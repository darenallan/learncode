/* Jour 1 · Introduction à Windows Server
   (01 - Introduction Windows Serveur.pptx : Microsoft, éditions, prérequis, installation,
   GUI/Core, Gestionnaire de serveur, configuration de base, NIC Teaming, bases PowerShell). */
COURS.day("windows-server", {
  id: "j1",
  label: "Jour 1",
  title: "Introduction à Windows Server",
  summary:
    "Ce qu'est un OS serveur, les éditions de Windows Server 2019, l'installation en GUI ou Core, les réglages de base (nom, IP fixe, bureau à distance, NIC Teaming) et les premiers pas en PowerShell.",
  bricks: [
    {
      id: "j1-serveur",
      title: "Windows Server, c'est quoi ?",
      learn: [
        "Un PC de bureau sert **une** personne. Un **serveur**, c'est le cuisinier d'un restaurant : il prépare des plats (des services) pour **beaucoup** de clients en même temps.",
        "**Windows Server** est le système d'exploitation de Microsoft fait pour ce travail. Les entreprises l'utilisent pour héberger des applications, des bases de données, des sites web, et pour gérer le réseau.",
        "Windows Server 2019 est **multi-utilisateur**. Il fournit des services souvent **critiques** : s'il tombe, toute l'entreprise est bloquée. Il mise donc sur la **sécurité** et la **stabilité**, et peut se relier au cloud Microsoft (**Azure**).",
        "Microsoft a été créé en **1975** par **Bill Gates** et **Paul Allen**. L'entreprise fait des systèmes, des logiciels, du multimédia et du cloud.",
      ],
      retiens: "Un serveur rend des services à beaucoup d'utilisateurs : il doit être sûr et stable.",
      keys: [
        ["Windows Server", "Système d'exploitation serveur de Microsoft, multi-utilisateur."],
        ["Service critique", "Service dont la panne bloque le travail de l'entreprise."],
      ],
      ex: [
        { t: "qcm", q: "Quelle est la grande différence entre un PC de bureau et un serveur ?", o: ["Le serveur a forcément un écran plus grand", "Le serveur rend des services à beaucoup d'utilisateurs en même temps", "Le serveur ne peut pas aller sur Internet", "Le serveur n'a pas de système d'exploitation"], a: 1, why: "Un serveur est fait pour servir de nombreux clients à la fois. L'écran n'a rien à voir, et un serveur a bien un système (Windows Server)." },
        { t: "qcm", q: "Qui a créé Microsoft, et en quelle année ?", o: ["Steve Jobs, 1976", "Bill Gates et Paul Allen, 1975", "Bill Gates seul, 1985", "Linus Torvalds, 1991"], a: 1, why: "Le cours cite Bill Gates et Paul Allen en 1975. Jobs a fondé Apple, Torvalds a créé Linux." },
        { t: "fill", q: "Windows Server 2019 peut se relier au cloud Microsoft, appelé ___.", a: ["Azure", "Microsoft Azure"], why: "Le cours parle d'« hybridation avec le Cloud (Azure Integration) »." },
        { t: "qcm", q: "Pourquoi un serveur doit-il miser sur la stabilité ?", o: ["Pour consommer moins d'électricité", "Parce que ses services sont souvent critiques : s'il tombe, tout le monde est bloqué", "Parce que Windows l'impose à l'installation", "Pour être plus joli"], a: 1, why: "Un serveur porte des services dont dépend toute l'entreprise. Une panne touche tous les utilisateurs d'un coup." },
      ],
    },
    {
      id: "j1-editions",
      title: "Les éditions de Windows Server 2019",
      learn: [
        "Windows Server existe en plusieurs **éditions**, comme une voiture en plusieurs finitions. On choisit selon la taille de l'entreprise et le besoin en **machines virtuelles** (VM : un ordinateur simulé à l'intérieur du serveur).",
        "**Standard** : 64 sockets, 4 To de RAM, **2 VM** par licence. **Datacenter** : pareil mais **VM illimitées**, pour les grands centres de données.",
        "**Foundation** : 1 socket, 32 Go, **15 utilisateurs**. **Essentials** : 2 sockets, 64 Go, **25 utilisateurs** (et 50 appareils). Ces deux-là n'ont **ni Hyper-V ni mode Core**.",
        "**Hyper-V Server** : version **gratuite** qui ne fait que de la virtualisation. Pas d'Active Directory, pas de DNS, pas de partage de fichiers.",
      ],
      code: `Édition       Ce qu'il faut retenir
Standard      64 sockets, 4 To RAM, 2 VM
Datacenter    64 sockets, 4 To RAM, VM illimitées
Foundation    1 socket, 32 Go, 15 utilisateurs, ni Hyper-V ni Core
Essentials    2 sockets, 64 Go, 25 utilisateurs, ni Hyper-V ni Core
Hyper-V       gratuit, virtualisation seulement`,
      retiens: "Standard = 2 VM, Datacenter = VM illimitées, Essentials = 25 utilisateurs.",
      keys: [
        ["Machine virtuelle (VM)", "Ordinateur simulé qui tourne à l'intérieur d'un serveur physique."],
        ["Hyper-V", "La technologie de virtualisation de Microsoft."],
        ["Datacenter", "Édition pour les gros besoins : machines virtuelles illimitées."],
      ],
      ex: [
        { t: "qcm", q: "Une entreprise veut faire tourner 12 machines virtuelles sur un seul serveur. Quelle édition choisir ?", o: ["Standard", "Essentials", "Datacenter", "Foundation"], a: 2, why: "Datacenter autorise des VM illimitées. Standard s'arrête à 2 VM par licence ; Essentials et Foundation n'ont pas Hyper-V." },
        { t: "qcm", q: "Combien de VM permet une licence Standard ?", o: ["0", "2", "25", "Illimité"], a: 1, why: "Standard : 2 machines virtuelles par licence. 25, c'est le nombre d'utilisateurs d'Essentials." },
        { t: "fill", q: "L'édition Essentials est limitée à ___ utilisateurs.", a: ["25", "vingt-cinq"], why: "Essentials vise les petites entreprises : 25 utilisateurs et 50 appareils. Foundation, c'est 15." },
        { t: "qcm", q: "Que ne fait PAS Hyper-V Server ?", o: ["Faire tourner des machines virtuelles", "Être gratuit", "Fournir Active Directory et DNS", "Être géré à distance"], a: 2, why: "Hyper-V Server ne contient que la plateforme de virtualisation : ni AD, ni DNS, ni services de fichiers." },
        { t: "qcm", q: "Quelles éditions n'ont ni Hyper-V ni mode Core ?", o: ["Standard et Datacenter", "Foundation et Essentials", "Datacenter et Hyper-V", "Toutes les éditions"], a: 1, why: "Le tableau du cours le dit pour Foundation et Essentials. Standard et Datacenter ont les deux." },
      ],
    },
    {
      id: "j1-prerequis",
      title: "Les prérequis matériels",
      learn: [
        "Avant d'installer, on vérifie que la machine est assez puissante. C'est comme vérifier qu'un camion peut porter la charge avant de le remplir.",
        "Minimum du cours : processeur **1,4 GHz 64 bits**, **512 Mo** de mémoire, **32 Go** de disque, un écran Super VGA (800x600), clavier et souris.",
        "Maximum supporté : **640** processeurs logiques et **4 To** de mémoire. Pour les disques : **MBR** s'arrête à 2 To par disque, **GPT** monte à 18 Eo (exaoctets).",
        "Attention : le minimum permet de démarrer, pas de bien travailler. Un vrai serveur a beaucoup plus que 512 Mo.",
      ],
      code: `Type        Minimum           Maximum supporté
Processeur  1,4 GHz 64 bits   640 processeurs logiques
Mémoire     512 Mo            4 To
Disque      32 Go             MBR : 2 To/disque — GPT : 18 Eo`,
      retiens: "Minimum : 1,4 GHz 64 bits, 512 Mo, 32 Go. Le 64 bits est obligatoire.",
      keys: [["Prérequis", "Matériel minimum pour pouvoir installer le système."]],
      ex: [
        { t: "qcm", q: "Quel est l'espace disque minimum pour Windows Server 2019 ?", o: ["16 Go", "32 Go", "64 Go", "512 Mo"], a: 1, why: "Le tableau du cours donne 32 Go. 512 Mo, c'est la mémoire minimum." },
        { t: "qcm", q: "Peut-on installer Windows Server 2019 sur un processeur 32 bits ?", o: ["Oui, s'il fait au moins 1,4 GHz", "Non, il faut un processeur 64 bits", "Oui, en mode Core seulement", "Oui, avec 4 Go de RAM"], a: 1, why: "Le prérequis est « 1,4 GHz 64 bits ». La vitesse ne compense pas l'architecture." },
        { t: "fill", q: "La mémoire minimum demandée est de ___ Mo.", a: ["512"], why: "512 Mo de RAM au minimum ; le maximum supporté est 4 To." },
        { t: "qcm", q: "Un disque de 6 To doit être utilisé en entier. Quel type de disque choisir ?", o: ["MBR", "GPT", "Les deux conviennent", "Aucun"], a: 1, why: "MBR s'arrête à 2 To par disque. GPT monte à 18 Eo, il gère donc 6 To sans problème." },
      ],
    },
    {
      id: "j1-installation",
      title: "Installer Windows Server",
      learn: [
        "On peut installer de quatre façons. **DVD** : la méthode classique. **USB** : plus rapide. **Réseau** : installation centralisée, pratique pour beaucoup de machines. **Automatisée** : un **fichier de réponses** remplit les questions à ta place.",
        "Le processus suit toujours le même ordre. On démarre sur le média (ou le réseau), on choisit la langue et le clavier, on entre la **clé de licence**, puis on choisit la version (avec ou sans interface graphique).",
        "Ensuite on choisit la **partition** système, on laisse l'installation se dérouler, et on finit par le **mot de passe Administrateur**.",
      ],
      code: `1. Démarrer sur le média ou le réseau
2. Langue de l'OS et du clavier
3. Clé de licence
4. Version du serveur
5. Partition système
6. Installation
7. Mot de passe Administrateur`,
      retiens: "Le mot de passe Administrateur arrive en dernier, après l'installation.",
      keys: [["Fichier de réponses", "Fichier qui répond d'avance aux questions de l'installation, pour l'automatiser."]],
      ex: [
        { t: "qcm", q: "Tu dois installer 40 serveurs identiques. Quelle méthode est la plus adaptée ?", o: ["40 DVD, un par serveur", "Une installation automatisée avec fichier de réponses (ou par le réseau)", "Une clé USB qu'on passe de serveur en serveur", "Installer un seul serveur et copier son disque à la main"], a: 1, why: "Le fichier de réponses évite de répondre 40 fois aux mêmes questions, et le réseau centralise l'installation. DVD et USB restent manuels." },
        { t: "qcm", q: "Quelle étape vient juste après le choix de la langue ?", o: ["Le mot de passe Administrateur", "La clé de licence", "Le choix de la partition", "Le redémarrage"], a: 1, why: "Ordre du cours : langue et clavier, puis clé de licence, puis version." },
        { t: "fill", q: "Une installation automatisée utilise un fichier de ___.", a: ["réponses", "reponses", "réponse"], why: "Le fichier de réponses fournit d'avance toutes les réponses de l'assistant." },
        { t: "qcm", q: "Quelle est la dernière étape de l'installation ?", o: ["Choisir la version", "Entrer la clé de licence", "Entrer un mot de passe Administrateur", "Choisir la partition"], a: 2, why: "Une fois les fichiers copiés, Windows demande le mot de passe du compte Administrateur." },
      ],
    },
    {
      id: "j1-gui-core",
      title: "Interface graphique ou Core",
      learn: [
        "À l'installation, on choisit entre deux visages. L'**interface graphique (GUI)** ressemble à Windows 10, avec des fenêtres et le **Gestionnaire de serveur**.",
        "Le mode **Core** est minimaliste : presque pas de fenêtres, on travaille en ligne de commande. C'est une cuisine sans décoration : moins joli, mais plus rapide et plus facile à surveiller.",
        "Les atouts du Core : il utilise **moins de ressources** (mémoire, disque) et il est **plus sûr**, car moins de programmes installés veut dire moins de failles possibles.",
        "On peut changer d'interface après coup. Le cours montre trois niveaux : serveur avec interface graphique, serveur Core avec Gestionnaire de serveur, serveur Core seul.",
      ],
      retiens: "Core = moins de ressources et plus de sécurité, mais tout en ligne de commande.",
      keys: [
        ["GUI", "Interface graphique, avec fenêtres et souris."],
        ["Server Core", "Installation minimaliste, sans bureau, gérée en ligne de commande ou à distance."],
      ],
      ex: [
        { t: "qcm", q: "Quel est un atout du mode Core ?", o: ["Il est plus facile pour les débutants", "Il utilise moins de ressources et il est plus sûr", "Il affiche plus d'outils graphiques", "Il est le seul à gérer Active Directory"], a: 1, why: "Moins de composants installés = moins de ressources et moins de failles. Il est en revanche moins facile pour un débutant." },
        { t: "qcm", q: "Pourquoi moins de programmes installés rend-il le serveur plus sûr ?", o: ["Parce qu'il y a moins de failles possibles à attaquer", "Parce que le pare-feu est plus fort en Core", "Parce que Core chiffre tout le disque", "Ce n'est pas vrai"], a: 0, why: "Chaque programme peut contenir une faille. Moins il y en a, moins l'attaquant a de portes d'entrée." },
        { t: "fill", q: "Le mode d'installation minimaliste, sans bureau, s'appelle ___.", a: ["Core", "Server Core", "serveur core"], why: "Le cours oppose l'interface graphique à l'interface Core." },
        { t: "qcm", q: "Peut-on passer d'une installation avec interface graphique à une installation Core ?", o: ["Non, il faut tout réinstaller", "Oui, on peut changer d'interface", "Seulement avec l'édition Datacenter", "Seulement avant la première connexion"], a: 1, why: "Le cours montre qu'on peut passer de GUI à Core avec Gestionnaire, puis à Core seul, et inversement." },
      ],
    },
    {
      id: "j1-gestionnaire",
      title: "Le Gestionnaire de serveur",
      learn: [
        "Le **Gestionnaire de serveur** est le tableau de bord du serveur. Il s'ouvre au démarrage en mode graphique.",
        "Il sert à gérer **ce** serveur : ses **rôles**, ses **fonctionnalités** et ses **configurations**.",
        "Il sert aussi à gérer **d'autres serveurs** depuis un seul écran, et à créer des **groupes de serveurs** (par exemple « tous les serveurs web »). C'est une télécommande pour tout le parc.",
      ],
      retiens: "Gestionnaire de serveur : rôles, fonctionnalités, configurations, autres serveurs, groupes.",
      keys: [["Gestionnaire de serveur", "Console centrale pour gérer les rôles, les réglages et plusieurs serveurs."]],
      ex: [
        { t: "qcm", q: "Que ne fait PAS le Gestionnaire de serveur ?", o: ["Ajouter des rôles", "Gérer d'autres serveurs", "Créer des groupes de serveurs", "Remplacer le BIOS de la machine"], a: 3, why: "Il gère les rôles, fonctionnalités, configurations et d'autres serveurs. Le BIOS est hors de son périmètre." },
        { t: "qcm", q: "Tu gères 10 serveurs web. Que proposes-tu dans le Gestionnaire de serveur ?", o: ["Ouvrir 10 sessions séparées", "Créer un groupe de serveurs « web »", "Installer un Gestionnaire par serveur et les comparer", "C'est impossible"], a: 1, why: "Les groupes de serveurs permettent de surveiller et gérer plusieurs serveurs comme un ensemble." },
        { t: "fill", q: "Dans le Gestionnaire de serveur, un ensemble de machines gérées ensemble s'appelle un ___ de serveurs.", a: ["groupe"], why: "Le cours : « Créer des groupes de serveurs »." },
      ],
    },
    {
      id: "j1-roles",
      title: "Rôles et fonctionnalités",
      learn: [
        "Un **rôle** est un **service** que le serveur rend aux utilisateurs ou aux administrateurs. Exemples : serveur DHCP, serveur DNS, serveur web, contrôleur de domaine. Le cours en compte **17**.",
        "Une **fonctionnalité** est un **complément**. Elle ne rend pas de service à elle seule, mais elle aide les rôles ou l'administrateur. Exemples : la sauvegarde Windows, le clustering, BranchCache.",
        "Image : le rôle, c'est le métier du serveur (boulanger). La fonctionnalité, c'est un outil qui l'aide (le four).",
      ],
      retiens: "Rôle = service rendu. Fonctionnalité = complément utilisé par les rôles.",
      keys: [
        ["Rôle", "Service que le serveur offre (DHCP, DNS, IIS…). Il en existe 17."],
        ["Fonctionnalité", "Complément qui peut être utilisé par les rôles."],
      ],
      ex: [
        { t: "qcm", q: "Combien de rôles existent selon le cours ?", o: ["7", "12", "17", "25"], a: 2, why: "Le support indique 17 rôles." },
        { t: "qcm", q: "Le serveur DNS est…", o: ["une fonctionnalité", "un rôle", "une édition", "un pilote"], a: 1, why: "Le DNS rend un service (traduire les noms) : c'est un rôle." },
        { t: "fill", q: "Un complément qui peut être utilisé par les rôles s'appelle une ___.", a: ["fonctionnalité", "fonctionnalite"], why: "Définition du cours : « Les fonctionnalités sont des compléments qui peuvent être utilisées par des rôles »." },
        { t: "qcm", q: "Quelle phrase est juste ?", o: ["Un rôle offre un service, une fonctionnalité complète les rôles", "Une fonctionnalité offre un service, un rôle complète", "Rôle et fonctionnalité sont deux mots pour la même chose", "Les fonctionnalités ne s'installent qu'en Core"], a: 0, why: "C'est la distinction du cours : service d'un côté, complément de l'autre." },
      ],
    },
    {
      id: "j1-config-base",
      title: "Nom, bureau à distance et mises à jour",
      learn: [
        "Premier réglage : le **nom de l'ordinateur**. Gestionnaire de serveur > Serveur local > Nom de l'ordinateur > Changer, puis **redémarrer**. Respecte une **convention de nommage** (par ex. `PAR-DC01`) pour savoir d'un coup d'œil où est le serveur et à quoi il sert.",
        "Le **bureau à distance** permet de prendre la main sur le serveur depuis un autre PC. Dans Serveur local, on l'active puis on **ajoute les utilisateurs** autorisés.",
        "**Windows Update** : on clique sur « Windows Update » puis « Me laisser choisir les paramètres ». Sur un serveur, on veut décider quand il redémarre, pas le subir en pleine journée.",
      ],
      retiens: "Changer le nom demande un redémarrage. Suis une convention de nommage.",
      keys: [
        ["Convention de nommage", "Règle commune pour nommer les machines (lieu, rôle, numéro)."],
        ["Bureau à distance", "Prise en main d'un serveur depuis un autre poste (protocole RDP)."],
      ],
      ex: [
        { t: "qcm", q: "Que faut-il faire après avoir changé le nom de l'ordinateur ?", o: ["Rien, c'est immédiat", "Redémarrer l'ordinateur", "Réinstaller le système", "Changer l'adresse IP"], a: 1, why: "Le cours le précise : changer le nom, puis redémarrer." },
        { t: "qcm", q: "À quoi sert une convention de nommage ?", o: ["À rendre les noms plus courts", "À savoir où est un serveur et à quoi il sert, rien qu'avec son nom", "À accélérer le réseau", "À remplacer le DNS"], a: 1, why: "Un nom comme PAR-DC01 dit le lieu (Paris), le rôle (contrôleur de domaine) et le numéro." },
        { t: "fill", q: "Pour accéder au serveur depuis un autre PC, on active le bureau à ___.", a: ["distance"], why: "Le bureau à distance se règle dans Serveur local, avec la liste des utilisateurs autorisés." },
        { t: "qcm", q: "Pourquoi choisir « Me laisser choisir les paramètres » pour Windows Update sur un serveur ?", o: ["Pour ne jamais installer de mises à jour", "Pour décider quand installer et redémarrer, sans couper les services en pleine journée", "Parce que c'est obligatoire", "Pour mettre à jour plus vite"], a: 1, why: "Un redémarrage automatique coupe les services. L'admin choisit le bon moment." },
      ],
    },
    {
      id: "j1-ip",
      title: "La configuration IP d'un serveur",
      learn: [
        "Pour parler sur le réseau, le serveur a besoin de quatre informations : son **adresse IP**, son **masque**, la **passerelle** (facultative) et le **serveur DNS**.",
        "Bonne pratique du cours : **un serveur doit toujours être en IP fixe**. Image : un magasin ne change pas d'adresse chaque semaine, sinon ses clients ne le trouvent plus.",
        "Les postes clients, eux, reçoivent souvent leur IP automatiquement (par DHCP, jour 3). Le serveur, lui, ne doit pas dépendre de ça.",
      ],
      code: `Adresse IP : 192.168.100.1
Masque     : 255.255.255.0
Passerelle : 192.168.100.254   (optionnelle)
DNS        : 192.168.100.1`,
      retiens: "Un serveur est toujours en IP fixe.",
      keys: [
        ["IP fixe", "Adresse réglée à la main, qui ne change pas."],
        ["Passerelle", "Routeur par lequel on sort de son réseau local."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi un serveur doit-il avoir une IP fixe ?", o: ["Parce que c'est plus rapide", "Pour que les clients le retrouvent toujours à la même adresse", "Parce que le DHCP est interdit sur un serveur", "Pour économiser des adresses"], a: 1, why: "Si l'adresse change, les clients (et le DNS) pointent au mauvais endroit." },
        { t: "qcm", q: "Quel paramètre est noté comme optionnel dans le cours ?", o: ["L'adresse IP", "Le masque", "La passerelle", "Aucun"], a: 2, why: "La passerelle n'est utile que pour sortir du réseau local." },
        { t: "fill", q: "Bonne pratique : un serveur doit toujours être en IP ___.", a: ["fixe", "statique"], why: "C'est la « BP » du cours : un serveur garde la même adresse." },
        { t: "qcm", q: "Sans passerelle, que ne peut pas faire le serveur ?", o: ["Parler aux machines de son réseau", "Joindre des machines d'un autre réseau", "Démarrer", "Avoir un nom"], a: 1, why: "La passerelle est le routeur de sortie. Sans elle, on reste dans son réseau local." },
      ],
    },
    {
      id: "j1-nic-teaming",
      title: "Le NIC Teaming",
      learn: [
        "Le **NIC Teaming** (en français : agrégation de liens, ou association de cartes réseau) regroupe **plusieurs cartes réseau** en une seule. Image : plusieurs caisses ouvertes au supermarché au lieu d'une.",
        "Trois buts : **augmenter la bande passante**, **équilibrer la charge**, **tolérer les pannes** (une carte lâche, les autres continuent).",
        "Le switch en face doit accepter la norme **802.3ad**.",
        "Réglages. **Mode d'équipe** : équipe statique, indépendant du commutateur, ou **LACP** (négociation automatique avec le switch). **Équilibrage de charge** : hachage d'adresse ou port Hyper-V. On peut aussi garder une **carte en attente** (failover), qui prend le relais en cas de panne.",
      ],
      retiens: "NIC Teaming : plus de débit, charge répartie, et une carte peut tomber sans couper le réseau.",
      keys: [
        ["NIC Teaming", "Regroupement de plusieurs cartes réseau en une seule carte logique."],
        ["802.3ad", "Norme d'agrégation de liens que le switch doit supporter."],
        ["LACP", "Protocole qui négocie l'agrégation avec le switch."],
      ],
      ex: [
        { t: "qcm", q: "Quel n'est PAS un but du NIC Teaming ?", o: ["Augmenter la bande passante", "Tolérer la panne d'une carte", "Équilibrer la charge", "Chiffrer le trafic"], a: 3, why: "Le cours cite bande passante, équilibrage et tolérance aux pannes. Le chiffrement, c'est IPsec (jour 5)." },
        { t: "fill", q: "L'équipement réseau doit accepter la norme ___.", a: ["802.3ad", "8023ad"], why: "C'est la norme d'agrégation de liens citée par le cours." },
        { t: "qcm", q: "Quel mode d'équipe négocie automatiquement avec le switch ?", o: ["Équipe statique", "LACP", "Port Hyper-V", "Hachage d'adresse"], a: 1, why: "LACP est un protocole de négociation. Port Hyper-V et hachage d'adresse sont des modes d'équilibrage, pas d'équipe." },
        { t: "qcm", q: "Une des deux cartes d'une équipe tombe en panne. Que se passe-t-il ?", o: ["Le serveur perd le réseau", "L'autre carte continue : le réseau reste disponible", "Le serveur redémarre", "Le switch se bloque"], a: 1, why: "C'est la tolérance aux pannes : l'équipe continue avec les cartes restantes." },
        { t: "qcm", q: "À quoi sert une carte réseau « en attente » ?", o: ["À doubler le débit en permanence", "À prendre le relais si une carte active tombe", "À séparer les VLAN", "À rien, elle est désactivée"], a: 1, why: "Elle ne travaille pas en temps normal ; elle sert de roue de secours (failover)." },
      ],
    },
    {
      id: "j1-powershell",
      title: "PowerShell et les cmdlets",
      learn: [
        "**PowerShell** est la ligne de commande de Windows, et aussi un langage de **script** pour automatiser. Il est **orienté objet** (les commandes se passent des objets, pas du texte) et il a l'**auto-complétion** (touche Tab).",
        "Deux interfaces : la **console PowerShell** et **PowerShell ISE** (un éditeur pour écrire des scripts).",
        "Une commande s'appelle une **cmdlet**. Elle a toujours la forme **Verbe-Nom -paramètre**. Le verbe dit l'action (Get = obtenir, Set = régler, New = créer), le nom dit sur quoi.",
        "Exemple du cours : `Get-Service -Name Spooler` affiche le service d'impression (Spooler).",
      ],
      code: `Get-Service -Name Spooler
# Verbe : Get     (obtenir)
# Nom   : Service (sur quoi)
# Paramètre : -Name Spooler`,
      retiens: "Une cmdlet, c'est toujours Verbe-Nom -paramètre.",
      keys: [
        ["Cmdlet", "Commande PowerShell de la forme Verbe-Nom."],
        ["PowerShell ISE", "Éditeur de scripts PowerShell."],
      ],
      ex: [
        { t: "qcm", q: "Quelle forme a toujours une cmdlet ?", o: ["nom_verbe /param", "Verbe-Nom -paramètre", "verbe.nom(param)", "NOM VERBE"], a: 1, why: "C'est la règle du cours : Verbe-Nom -paramètre, comme Get-Service -Name Spooler." },
        { t: "qcm", code: "Get-Service -Name Spooler", q: "Que fait cette commande ?", o: ["Arrête le service d'impression", "Affiche le service d'impression Spooler", "Supprime le service Spooler", "Crée un service Spooler"], a: 1, why: "Get = obtenir/afficher. Pour arrêter il faudrait Stop-Service, pour créer New-Service." },
        { t: "fill", q: "Une commande PowerShell s'appelle une ___.", a: ["cmdlet", "commandlet", "applet de commande"], why: "Cmdlet se prononce « command-let »." },
        { t: "qcm", q: "Tu veux créer un nouvel élément. Quel verbe attends-tu en début de cmdlet ?", o: ["Get", "New", "Show", "Format"], a: 1, why: "New crée (New-Website, New-StoragePool…). Get lit, Show affiche." },
      ],
    },
    {
      id: "j1-aide",
      title: "Trouver de l'aide : Get-Help, Get-Command, modules",
      learn: [
        "Personne ne connaît toutes les cmdlets par cœur. Deux commandes servent de boussole.",
        "`Get-Help` explique une commande. On peut ajouter `-Examples` (des exemples), `-Detailed` (plus de détails) ou `-Full` (tout). `Get-Command` **cherche** une cmdlet, par exemple toutes celles qui parlent de services.",
        "PowerShell fonctionne par **modules** : chaque module apporte une famille de commandes (Storage pour les disques, NetSecurity pour le pare-feu…). Une boîte à outils par métier.",
      ],
      code: `Get-Help Get-Service -Examples
Get-Command *Service*`,
      retiens: "Get-Help explique, Get-Command cherche, les modules apportent les commandes.",
      keys: [
        ["Get-Help", "Affiche l'aide d'une cmdlet (-Examples, -Detailed, -Full)."],
        ["Get-Command", "Recherche une cmdlet."],
        ["Module", "Paquet de cmdlets pour un domaine précis."],
      ],
      ex: [
        { t: "qcm", q: "Tu ne connais pas le nom exact d'une cmdlet sur les services. Que tapes-tu ?", o: ["Get-Help *Service*", "Get-Command *Service*", "Find-Service", "Help-Me"], a: 1, why: "Get-Command sert à rechercher une cmdlet. Get-Help explique une commande déjà connue." },
        { t: "fill", q: "Pour voir des exemples d'une commande : Get-Help Get-Service -___", a: ["Examples", "Example"], why: "Les trois paramètres du cours : -Full, -Examples, -Detailed." },
        { t: "qcm", q: "Que contient un module PowerShell ?", o: ["Un seul script", "Des commandes spécifiques à un domaine", "Les mots de passe", "Le noyau Windows"], a: 1, why: "Chaque module contient des commandes spécifiques, comme Storage pour les disques." },
        { t: "qcm", q: "Quel paramètre de Get-Help affiche TOUTE l'aide ?", o: ["-Examples", "-Detailed", "-Full", "-All"], a: 2, why: "-Full donne l'aide complète. -All n'existe pas pour Get-Help." },
      ],
    },
    {
      id: "j1-variables",
      title: "Les variables PowerShell",
      learn: [
        "Une **variable** est une boîte avec une étiquette. En PowerShell, son nom commence par `$` : `$nom`, `$a`.",
        "Les variables **ne sont pas typées** : elles prennent le type de ce qu'on met dedans. `$a = 2` donne un nombre, `$b = \"3\"` donne du texte.",
        "Piège du cours : avec `+`, c'est la variable **de gauche** qui décide. Si elle est un nombre, PowerShell additionne : `$a + $b` donne `5`. Si elle est du texte, il **colle** les deux (concaténation) : `$b + $a` donne `32`.",
        "On peut forcer le type avec `[string]` ou `[int]` devant : `[string]$a + $b` donne `23`, `[int]$b + $a` donne `5`.",
      ],
      code: `PS> $a = 2
PS> $b = "3"
PS> $a + $b
5
PS> $b + $a
32
PS> [string]$a + $b
23
PS> [int]$b + $a
5`,
      retiens: "Avec +, le type de la variable de gauche décide : nombre = addition, texte = collage.",
      keys: [
        ["Variable", "Boîte nommée qui commence par $ en PowerShell."],
        ["Concaténation", "Coller deux textes bout à bout."],
      ],
      ex: [
        { t: "qcm", code: "$a = 2\n$b = 3\n$a + $b", q: "Que s'affiche-t-il ?", o: ["23", "5", "Erreur", "2 3"], a: 1, why: "Deux nombres : PowerShell additionne, 2 + 3 = 5." },
        { t: "qcm", code: "$a = 2\n$b = \"3\"\n$b + $a", q: "Que s'affiche-t-il ?", o: ["5", "32", "23", "Erreur"], a: 1, why: "$b est à gauche et c'est du texte : PowerShell colle \"3\" et 2, ce qui donne 32." },
        { t: "qcm", code: "$a = 2\n$b = \"3\"\n$a + $b", q: "Que s'affiche-t-il ?", o: ["5", "32", "23", "Erreur"], a: 0, why: "$a est à gauche et c'est un nombre : PowerShell convertit \"3\" en nombre et additionne, 5." },
        { t: "qcm", code: "$a = 2\n$b = \"3\"\n[string]$a + $b", q: "Que s'affiche-t-il ?", o: ["5", "32", "23", "Erreur"], a: 2, why: "[string] transforme $a en texte \"2\" ; à gauche il y a du texte, donc collage : 23." },
        { t: "fill", q: "En PowerShell, le nom d'une variable commence par le caractère ___.", a: ["$", "dollar"], why: "Exemples du cours : $nom, $a." },
      ],
    },
    {
      id: "j1-conditions",
      title: "Les conditions : if, elseif, else",
      learn: [
        "Une **condition** fait un choix, comme un aiguillage de train : si c'est vrai on va à gauche, sinon à droite.",
        "PowerShell n'utilise pas `<` ou `>` pour comparer, mais des mots : `-eq` égal, `-ne` différent, `-lt` inférieur, `-le` inférieur **ou égal**, `-gt` supérieur, `-ge` supérieur ou égal.",
        "La syntaxe : `if (condition) { ... } elseif (autre condition) { ... } else { ... }`. PowerShell teste dans l'ordre et s'arrête au **premier** test vrai.",
      ],
      code: `$age = Get-Random -Minimum 0 -Maximum 20
if ($age -lt 5) {
    Write-Host "Trop jeune"
} elseif ($age -lt 18) {
    Write-Host "Mineur"
} elseif ($age -ge 18) {
    Write-Host "Majeur"
} else {
    Write-Host "..."
}`,
      retiens: "-eq égal, -ne différent, -lt <, -le ≤, -gt >, -ge ≥.",
      keys: [["Opérateurs de comparaison", "-eq, -ne, -lt, -le, -gt, -ge."]],
      ex: [
        { t: "qcm", q: "Quel opérateur veut dire « supérieur ou égal » ?", o: ["-gt", "-ge", "-le", "-eq"], a: 1, why: "ge = greater or equal. -gt est strictement supérieur, -le inférieur ou égal." },
        { t: "qcm", code: "$age = 12\nif ($age -lt 5) { Write-Host \"Trop jeune\" }\nelseif ($age -lt 18) { Write-Host \"Mineur\" }\nelse { Write-Host \"Majeur\" }", q: "Que s'affiche-t-il ?", o: ["Trop jeune", "Mineur", "Majeur", "Rien"], a: 1, why: "12 n'est pas < 5, mais il est < 18 : le premier test vrai est le deuxième, donc « Mineur »." },
        { t: "qcm", code: "$age = 18\nif ($age -lt 18) { Write-Host \"Mineur\" }\nelseif ($age -ge 18) { Write-Host \"Majeur\" }", q: "Que s'affiche-t-il ?", o: ["Mineur", "Majeur", "Rien", "Les deux"], a: 1, why: "18 n'est pas strictement < 18. En revanche 18 -ge 18 est vrai : « Majeur »." },
        { t: "fill", q: "Pour tester si deux valeurs sont égales en PowerShell, on écrit -___.", a: ["eq"], why: "-eq = equal. Le signe = sert à donner une valeur à une variable, pas à comparer." },
        { t: "qcm", q: "Que veut dire -ne ?", o: ["Nouveau", "Différent de", "Négatif", "Non égal ou égal"], a: 1, why: "ne = not equal, « différent de »." },
      ],
    },
    {
      id: "j1-foreach",
      title: "La boucle foreach et le pipe",
      learn: [
        "Une **boucle** répète une action pour chaque élément d'une liste. Image : un facteur qui passe à chaque boîte aux lettres de la rue.",
        "Le **pipe** `|` passe le résultat d'une commande à la suivante, comme un tapis roulant. Avec `foreach`, la variable prédéfinie `$_` désigne l'élément en cours.",
        "Autre écriture : on crée une variable qui prend une nouvelle valeur à chaque tour : `foreach ($Srv in $SrvA) { ... }`. Ici `$Srv` vaut un service différent à chaque tour.",
      ],
      code: `# Version avec le pipe et $_
Get-Service A* | foreach { Write-Host "Display Name :" $_.DisplayName }

# Version avec une variable de boucle
$SrvA = Get-Service A*
foreach ($Srv in $SrvA) {
    Write-Host "Display Name :" $Srv.DisplayName
}`,
      retiens: "| passe le résultat à la commande suivante ; $_ est l'élément en cours.",
      keys: [
        ["Pipe |", "Envoie le résultat d'une commande à la commande suivante."],
        ["$_", "Variable prédéfinie : l'élément en cours dans la boucle."],
      ],
      ex: [
        { t: "qcm", q: "Que représente $_ dans une boucle foreach après un pipe ?", o: ["La première valeur seulement", "L'élément en cours de traitement", "Le nombre total d'éléments", "Une erreur"], a: 1, why: "$_ change à chaque tour : c'est l'objet en cours." },
        { t: "fill", q: "Le caractère qui passe le résultat d'une commande à la suivante est le ___.", a: ["|", "pipe", "tube"], why: "Le pipe | enchaîne les commandes." },
        { t: "qcm", code: "Get-Service A* | foreach { Write-Host \"Display Name :\" $_.DisplayName }", q: "Que fait cette commande ?", o: ["Arrête tous les services commençant par A", "Affiche le nom complet de chaque service commençant par A", "Affiche seulement le premier service", "Crée des services A*"], a: 1, why: "Get-Service A* liste les services en A, le pipe les envoie un par un, et Write-Host affiche leur DisplayName." },
        { t: "qcm", q: "Dans foreach ($Srv in $SrvA), que contient $Srv ?", o: ["Toute la liste", "Un seul service, différent à chaque tour", "Le nombre de services", "Rien"], a: 1, why: "$SrvA est la liste ; $Srv prend tour à tour la valeur de chaque élément." },
      ],
    },
  ],
});
