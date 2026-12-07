/* Jour 5 · Sécurité et monitoring
   (05 - Sécurité et monitoring.pptx : enjeux, triade CIA, pare-feu, profils, IPsec,
   outils de monitoring). */
COURS.day("windows-server", {
  id: "j5",
  label: "Jour 5",
  title: "Sécurité et monitoring",
  summary:
    "Comprendre les enjeux de la sécurité et la triade CIA, régler le pare-feu Windows (règles, profils, PowerShell), chiffrer avec IPsec, puis surveiller le serveur avec les bons outils.",
  bricks: [
    {
      id: "j5-enjeux",
      title: "Pourquoi la sécurité ?",
      learn: [
        "Avec le **cloud**, les données de l'entreprise sont de plus en plus **ouvertes vers Internet**. Une porte ouverte attire les cambrioleurs.",
        "Trois objectifs du cours : se prémunir des **menaces externes**, **sécuriser les transactions**, **sécuriser les liaisons avec les filiales**.",
        "Comment faire ? **Mettre en place une politique de sécurité** pour l'entreprise, la **documenter**, et **communiquer** auprès des utilisateurs. Une règle que personne ne connaît ne protège rien.",
        "Implémentations citées : le **pare-feu**, le **tunnel IPsec**, **AD CS** (Active Directory Certificate Services, qui crée et gère les certificats) et **RADIUS** (un protocole d'authentification des accès réseau à distance).",
      ],
      retiens: "Sécurité = une politique écrite, communiquée, et appliquée par des outils (pare-feu, IPsec, AD CS, RADIUS).",
      keys: [
        ["Politique de sécurité", "Ensemble de règles de sécurité de l'entreprise, documentées et communiquées."],
        ["AD CS", "Active Directory Certificate Services : gestion des certificats et des clés."],
        ["RADIUS", "Protocole d'authentification des utilisateurs qui se connectent à distance."],
      ],
      ex: [
        { t: "qcm", q: "Quelle est la première étape pour sécuriser une entreprise selon le cours ?", o: ["Acheter un antivirus", "Mettre en place une politique de sécurité", "Couper Internet", "Passer en RAID 1"], a: 1, why: "Le cours : politique de sécurité, puis documentation, puis communication." },
        { t: "qcm", q: "Pourquoi communiquer la politique de sécurité aux utilisateurs ?", o: ["Pour la rendre plus longue", "Parce qu'une règle inconnue n'est pas appliquée", "Parce que c'est obligatoire pour le DHCP", "Ce n'est pas utile"], a: 1, why: "Les utilisateurs doivent connaître les règles pour les respecter." },
        { t: "fill", q: "Le rôle qui gère les certificats et les clés s'appelle AD ___.", a: ["CS"], why: "Active Directory Certificate Services." },
        { t: "qcm", q: "Lequel n'est PAS une implémentation de sécurité citée par le cours ?", o: ["Pare-feu", "Tunnel IPsec", "RADIUS", "DFS"], a: 3, why: "DFS sert à organiser les partages, pas à sécuriser." },
      ],
    },
    {
      id: "j5-cia",
      title: "La triade CIA",
      learn: [
        "La sécurité de l'information repose sur trois piliers, la **triade CIA**. Image : un coffre-fort à la banque.",
        "**Confidentiality** (confidentialité) : seules les personnes **autorisées** peuvent **voir** l'information. Le coffre est fermé à clé.",
        "**Integrity** (intégrité) : l'information reste **exacte** et **non modifiée** sans autorisation, même pendant son transport. Personne ne change les billets dans le coffre.",
        "**Availability** (disponibilité) : les personnes autorisées peuvent **accéder** à l'information **quand elles en ont besoin**. Le coffre s'ouvre aux heures prévues.",
      ],
      retiens: "CIA : Confidentialité (qui voit), Intégrité (rien n'est modifié), Disponibilité (accessible quand il faut).",
      keys: [
        ["Confidentialité", "Seules les personnes autorisées accèdent à l'information."],
        ["Intégrité", "L'information est exacte et n'a pas été modifiée sans autorisation."],
        ["Disponibilité", "L'information est accessible quand on en a besoin."],
      ],
      ex: [
        { t: "qcm", q: "Un serveur tombe et personne ne peut travailler pendant 2 heures. Quel pilier est touché ?", o: ["Confidentialité", "Intégrité", "Disponibilité", "Aucun"], a: 2, why: "Les données ne sont plus accessibles : c'est la disponibilité." },
        { t: "qcm", q: "Un pirate modifie le montant d'un virement pendant son transfert. Quel pilier est touché ?", o: ["Confidentialité", "Intégrité", "Disponibilité", "Aucun"], a: 1, why: "La donnée a été modifiée sans autorisation : intégrité." },
        { t: "qcm", q: "Les fiches de paie sont lisibles par tous les employés. Quel pilier est touché ?", o: ["Confidentialité", "Intégrité", "Disponibilité", "Aucun"], a: 0, why: "Des personnes non autorisées voient l'information : confidentialité." },
        { t: "fill", q: "Le « I » de la triade CIA veut dire ___ (en français).", a: ["intégrité", "integrite", "integrity"], why: "Confidentiality, Integrity, Availability." },
      ],
    },
    {
      id: "j5-parefeu",
      title: "Le pare-feu : filtrer les paquets",
      learn: [
        "Un **pare-feu** est un **filtre** entre le serveur et le réseau. Image : le vigile à l'entrée d'une boîte de nuit, qui vérifie chaque personne avant de la laisser passer.",
        "Il peut filtrer les paquets selon la **couche 3** (le **protocole** réseau : IP…) et la **couche 4** (les **ports** source et destination, et le protocole **TCP** ou **UDP**). Un port est comme le numéro de porte d'un service : 80 pour le web, 3389 pour le bureau à distance.",
        "Les règles s'appliquent selon la **direction** : **entrantes** (ce qui arrive vers le serveur) ou **sortantes** (ce qui part du serveur).",
      ],
      retiens: "Le pare-feu filtre par protocole, port et direction (entrant/sortant).",
      keys: [
        ["Pare-feu", "Filtre qui autorise ou bloque le trafic réseau selon des règles."],
        ["Port", "Numéro qui identifie un service sur une machine (80 = web)."],
        ["Règle entrante", "Règle pour le trafic qui arrive vers le serveur."],
      ],
      ex: [
        { t: "qcm", q: "Tu veux autoriser les visiteurs à joindre le site web du serveur. Quelle règle ?", o: ["Règle sortante sur le port 80", "Règle entrante sur le port 80", "Règle sortante sur le port 53", "Aucune règle"], a: 1, why: "Le trafic arrive vers le serveur : règle entrante, port web 80." },
        { t: "qcm", q: "Les ports TCP et UDP sont des critères de quelle couche ?", o: ["Couche 2", "Couche 3", "Couche 4", "Couche 7"], a: 2, why: "Le cours : couche 4 pour les ports et le protocole TCP/UDP." },
        { t: "fill", q: "Une règle pour le trafic qui part du serveur est une règle ___.", a: ["sortante"], why: "Entrante = arrive ; sortante = part." },
        { t: "qcm", q: "Quel critère est en couche 3 ?", o: ["Le port 443", "Le protocole IP", "TCP ou UDP", "Le nom de l'utilisateur"], a: 1, why: "Le cours : couche 3 = protocole (IP, IPX, AppleTalk)." },
      ],
    },
    {
      id: "j5-parefeu-admin",
      title: "Administrer le pare-feu",
      learn: [
        "Deux façons d'administrer le pare-feu Windows.",
        "**Par le panneau de configuration** : administration **basique**, avec un **assistant** de création de règles. Pratique pour un besoin simple.",
        "**Par les fonctions de sécurité avancées** (Pare-feu Windows avec fonctions avancées de sécurité) : réglages fins, et création de **règles de sécurité de connexion**, par exemple un **tunnel IPsec**.",
      ],
      retiens: "Panneau de configuration = basique ; fonctions avancées = règles fines et IPsec.",
      keys: [["Règle de sécurité de connexion", "Règle du pare-feu avancé qui authentifie ou chiffre une connexion (IPsec)."]],
      ex: [
        { t: "qcm", q: "Tu dois créer un tunnel IPsec. Où vas-tu ?", o: ["Panneau de configuration, assistant simple", "Pare-feu avec fonctions de sécurité avancées", "Console DHCP", "Gestion des disques"], a: 1, why: "Les règles de connexion comme IPsec sont dans les fonctions avancées." },
        { t: "fill", q: "Dans les fonctions avancées, un tunnel IPsec se crée avec une règle de sécurité de ___.", a: ["connexion"], why: "Le cours : « Création de règles de connexion (ex : Tunnel IPSec) »." },
        { t: "qcm", q: "Le panneau de configuration permet…", o: ["une administration basique avec un assistant", "seulement de désactiver le pare-feu", "de créer des tunnels IPsec complexes", "de gérer le DNS"], a: 0, why: "C'est la voie simple, avec l'assistant de création de règle." },
      ],
    },
    {
      id: "j5-profils",
      title: "Les profils du pare-feu",
      learn: [
        "Le pare-feu n'est pas aussi strict partout. Il a **3 profils**, choisis selon le réseau auquel la carte est connectée. Image : on ne ferme pas sa porte de la même façon chez soi et dans un hôtel.",
        "**Domaine** : la machine est connectée au réseau de l'entreprise et joint un contrôleur de domaine.",
        "**Privé** : un réseau de confiance, comme le réseau de la maison.",
        "**Public** : un réseau non fiable, comme le Wi-Fi d'une gare. C'est le profil le **plus strict**.",
      ],
      retiens: "3 profils : Domaine, Privé, Public (le plus strict).",
      keys: [["Profil Public", "Profil du pare-feu pour les réseaux non fiables, le plus restrictif."]],
      ex: [
        { t: "qcm", q: "Un portable se connecte au Wi-Fi d'un aéroport. Quel profil devrait s'appliquer ?", o: ["Domaine", "Privé", "Public", "Aucun"], a: 2, why: "Réseau non fiable = profil Public, le plus strict." },
        { t: "qcm", q: "Combien de profils de pare-feu existe-t-il ?", o: ["1", "2", "3", "4"], a: 2, why: "Domaine, Privé, Public." },
        { t: "fill", q: "Le profil utilisé quand la machine est sur le réseau de l'entreprise et joint un contrôleur de domaine est le profil ___.", a: ["Domaine", "domain"], why: "Le profil Domaine est choisi automatiquement dans ce cas." },
      ],
    },
    {
      id: "j5-parefeu-ps",
      title: "Le pare-feu en PowerShell",
      learn: [
        "Le module PowerShell **NetSecurity** gère le pare-feu. Ses cmdlets suivent la forme `Verbe-NetFirewall*`.",
        "`Set-NetFirewallRule` **modifie** une règle existante. `Get-NetFirewallProfile` **affiche** la configuration des profils.",
        "Avantage : on peut appliquer la même règle sur 50 serveurs avec un script, au lieu de 50 clics.",
      ],
      code: `Get-NetFirewallProfile      # voir les profils Domaine / Privé / Public
Set-NetFirewallRule         # modifier une règle existante`,
      retiens: "Module NetSecurity : Get-NetFirewallProfile affiche, Set-NetFirewallRule modifie.",
      keys: [["NetSecurity", "Module PowerShell du pare-feu et d'IPsec."]],
      ex: [
        { t: "qcm", q: "Quelle cmdlet affiche la configuration des profils du pare-feu ?", o: ["Get-NetFirewallProfile", "Set-NetFirewallRule", "Show-NetIPsecRule", "Get-Service"], a: 0, why: "Get = afficher, Profile = profils." },
        { t: "qcm", q: "Quelle cmdlet modifie une règle existante ?", o: ["Get-NetFirewallRule", "Set-NetFirewallRule", "New-NetFirewallProfile", "Remove-Rule"], a: 1, why: "Set = régler/modifier." },
        { t: "fill", q: "Le module PowerShell du pare-feu s'appelle ___.", a: ["NetSecurity"], why: "Le cours : « Module PowerShell : NetSecurity »." },
      ],
    },
    {
      id: "j5-ipsec",
      title: "IPsec : authentifier et chiffrer",
      learn: [
        "**IPsec** (Internet Protocol Security) sert à **authentifier** (vérifier qui envoie) et **chiffrer** (rendre illisible) les données. Il opère sur la **couche 3** du modèle OSI, celle d'IP.",
        "Deux **modes de fonctionnement**. **Mode transport** : seul le **contenu** du paquet est protégé ; on l'utilise entre deux machines.",
        "**Mode tunnel** : **tout le paquet** est protégé et emballé dans un nouveau paquet. On l'utilise entre deux réseaux, par exemple pour un VPN entre deux sites. Image : en transport, on met la lettre sous enveloppe scellée ; en tunnel, on met toute l'enveloppe dans un fourgon blindé.",
        "Sous Windows Server, IPsec se met en place **à partir du pare-feu** (fonctions avancées). En PowerShell : `Show-NetIPsecRule` affiche toutes les règles IPsec et les objets liés, `Get-NetIPsecRule` affiche la règle IPsec d'un ordinateur.",
      ],
      code: `Show-NetIPsecRule    # toutes les règles IPsec et objets associés
Get-NetIPsecRule     # la règle IPsec de l'ordinateur cible`,
      retiens: "IPsec (couche 3) authentifie et chiffre ; mode transport = contenu, mode tunnel = paquet entier.",
      keys: [
        ["IPsec", "Internet Protocol Security : authentifie et chiffre le trafic IP."],
        ["Mode transport", "IPsec protège le contenu du paquet, entre deux machines."],
        ["Mode tunnel", "IPsec protège tout le paquet, typiquement entre deux réseaux."],
      ],
      ex: [
        { t: "qcm", q: "Sur quelle couche OSI opère IPsec ?", o: ["Couche 2", "Couche 3", "Couche 4", "Couche 7"], a: 1, why: "Le cours : IPsec opère sur la couche 3, la couche IP." },
        { t: "qcm", q: "Deux sites d'entreprise veulent relier leurs réseaux de façon chiffrée. Quel mode IPsec ?", o: ["Mode transport", "Mode tunnel", "Mode public", "Mode domaine"], a: 1, why: "Entre deux réseaux, on encapsule tout le paquet : mode tunnel." },
        { t: "fill", q: "Les deux modes d'IPsec sont le mode transport et le mode ___.", a: ["tunnel"], why: "Le cours : « 2 modes de fonctionnement : mode transport, mode tunnel »." },
        { t: "qcm", q: "Quelles sont les deux fonctions d'IPsec ?", o: ["Compresser et dédupliquer", "Authentifier et chiffrer", "Distribuer et résoudre", "Sauvegarder et restaurer"], a: 1, why: "IPsec authentifie la source et chiffre les données." },
        { t: "qcm", q: "Quelle cmdlet affiche toutes les règles IPsec existantes ?", o: ["Show-NetIPsecRule", "Get-NetFirewallProfile", "Set-NetFirewallRule", "New-WdsInstallImageGroup"], a: 0, why: "Show-NetIPsecRule montre toutes les règles et les objets associés." },
      ],
    },
    {
      id: "j5-monitoring",
      title: "Le monitoring : surveiller le serveur",
      learn: [
        "Le **monitoring**, c'est **surveiller et mesurer** l'activité du serveur. Image : le tableau de bord d'une voiture (vitesse, essence, température).",
        "Deux buts : vérifier que le serveur est **en parfait état de marche**, et **prévenir** un futur problème (un disque presque plein, une mémoire saturée) avant la panne.",
        "Ce qu'on mesure : le **processeur**, la **mémoire**, les **disques**, les **connexions réseau**, les **services, rôles et processus**.",
      ],
      retiens: "Monitoring : surveiller CPU, mémoire, disques, réseau et services, pour agir avant la panne.",
      keys: [["Monitoring", "Surveillance et mesure de l'activité d'un serveur."]],
      ex: [
        { t: "qcm", q: "Quel est l'intérêt principal du monitoring ?", o: ["Rendre le serveur plus joli", "Repérer un problème avant qu'il ne cause une panne", "Remplacer les sauvegardes", "Augmenter la mémoire"], a: 1, why: "Le cours : « Pouvoir se prémunir d'un futur problème »." },
        { t: "qcm", q: "Lequel n'est PAS une mesure citée par le cours ?", o: ["Le processeur", "La mémoire", "Les disques", "La couleur du fond d'écran"], a: 3, why: "Le cours liste processeur, mémoire, disques, réseau, services/rôles/processus." },
        { t: "fill", q: "Surveiller et mesurer l'activité d'un serveur s'appelle le ___.", a: ["monitoring", "monitorage", "supervision"], why: "C'est le dernier thème du support." },
      ],
    },
    {
      id: "j5-outils",
      title: "Les outils de monitoring",
      learn: [
        "Windows Server 2019 offre quatre outils, du plus simple au plus détaillé.",
        "Le **tableau de bord** du Gestionnaire de serveur : les **bases**, très **visuel**, par **groupes de serveurs**. Le **moniteur de ressources** : un **Gestionnaire des tâches en mode avancé**, personnalisable, avec des graphiques en temps réel.",
        "L'**analyseur de performances** : on **ajoute des compteurs** (par exemple « % temps processeur ») et on fait des configurations poussées, sur la durée. L'**observateur d'événements** : il **recense les problèmes et avertissements**, pratique pour savoir **pourquoi** une tâche n'a pas fonctionné.",
      ],
      retiens: "Tableau de bord (vue d'ensemble), moniteur de ressources (temps réel), analyseur de performances (compteurs), observateur d'événements (pourquoi ça a planté).",
      keys: [
        ["Analyseur de performances", "Outil qui suit des compteurs de performance dans le temps."],
        ["Observateur d'événements", "Outil qui liste erreurs, avertissements et informations du système."],
        ["Moniteur de ressources", "Gestionnaire des tâches avancé avec graphiques en temps réel."],
      ],
      ex: [
        { t: "qcm", q: "Une tâche planifiée a échoué cette nuit. Quel outil pour savoir pourquoi ?", o: ["Le tableau de bord", "L'observateur d'événements", "Le moniteur de ressources", "DiskPart"], a: 1, why: "Il recense les problèmes et avertissements, avec leur cause." },
        { t: "qcm", q: "Tu veux suivre le « % temps processeur » pendant une semaine. Quel outil ?", o: ["L'analyseur de performances", "L'observateur d'événements", "Le Gestionnaire de serveur seul", "ipconfig"], a: 0, why: "On y ajoute des compteurs de performance et on les suit dans le temps." },
        { t: "fill", q: "Le Gestionnaire des tâches en mode avancé s'appelle le moniteur de ___.", a: ["ressources"], why: "Le cours : « Le moniteur de ressources — Gestionnaire des taches en mode avancé »." },
        { t: "qcm", q: "Quel outil donne une vue visuelle de base par groupes de serveurs ?", o: ["Le tableau de bord", "L'analyseur de performances", "L'observateur d'événements", "Le registre"], a: 0, why: "Le tableau de bord : bases, visuel, groupes de serveurs." },
      ],
    },
  ],
});
