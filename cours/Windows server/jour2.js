/* Jour 2 · Administrer l'Active Directory
   (02 - Administrating The Active Directory.pptx : pouvoir administratif, délégation,
   stratégies de groupe, ordre d'application, héritage, blocage, priorité, filtrage,
   dépannage, déploiement de logiciels). Les exercices OU1/OU2/OU3 et Paul/Lori sont
   ceux des diapos ; leurs réponses ne figurent pas dans le support, elles sont déduites
   des règles du cours. */
COURS.day("windows-server", {
  id: "j2",
  label: "Jour 2",
  title: "Administrer l'Active Directory",
  summary:
    "Répartir le pouvoir des admins, déléguer sur une OU, puis configurer postes et utilisateurs avec les stratégies de groupe (GPO) : ordre d'application, héritage, blocage, priorité, filtrage, dépannage et déploiement de logiciels.",
  bricks: [
    {
      id: "j2-pouvoir",
      title: "Combien de pouvoir donner ?",
      learn: [
        "L'**Active Directory** (AD) est l'annuaire de l'entreprise : il range les utilisateurs, les ordinateurs et les groupes. Les **unités d'organisation** (OU) sont ses dossiers, par exemple une OU « Compta ».",
        "Tout le monde n'a pas besoin des clés de tout le bâtiment. Le cours propose plusieurs niveaux de pouvoir.",
        "Les membres de **Domain Admins** ont les droits d'admin sur **tous les ordinateurs de leur domaine**. Les membres de **Enterprise Admins** ont les droits sur **tous les contrôleurs de domaine de la forêt** (l'ensemble des domaines).",
        "Souvent, c'est trop. On peut **déléguer** le contrôle seulement sur une **OU**, un site ou le domaine. Le cours insiste : l'administration au niveau de l'OU est parfois suffisante.",
      ],
      retiens: "Donne le moins de pouvoir possible : souvent, une délégation sur une OU suffit.",
      keys: [
        ["Active Directory (AD)", "Annuaire qui range utilisateurs, ordinateurs et groupes du réseau."],
        ["OU", "Unité d'organisation : un dossier de l'AD où l'on range des objets."],
        ["Domain Admins", "Groupe admin de tous les ordinateurs d'un domaine."],
        ["Enterprise Admins", "Groupe admin de tous les contrôleurs de domaine de la forêt."],
      ],
      ex: [
        { t: "qcm", q: "Quel groupe a les droits d'admin sur tous les contrôleurs de domaine de la forêt ?", o: ["Domain Admins", "Enterprise Admins", "Utilisateurs du domaine", "Administrateurs DHCP"], a: 1, why: "Enterprise Admins couvre toute la forêt. Domain Admins se limite à un domaine." },
        { t: "qcm", q: "Un technicien doit seulement réinitialiser les mots de passe de l'OU « Compta ». Que fais-tu ?", o: ["Je le mets dans Enterprise Admins", "Je le mets dans Domain Admins", "Je lui délègue ce contrôle sur l'OU Compta", "Je lui donne le mot de passe Administrateur"], a: 2, why: "La délégation sur l'OU donne juste le pouvoir nécessaire. Les groupes admin lui donneraient beaucoup trop." },
        { t: "fill", q: "Un dossier de l'Active Directory où l'on range des objets s'appelle une unité d'___.", a: ["organisation"], why: "OU = Organizational Unit, unité d'organisation." },
        { t: "qcm", q: "Les membres de Domain Admins sont admins…", o: ["de tous les ordinateurs de leur domaine", "de toute la forêt", "d'une seule OU", "seulement des serveurs DHCP"], a: 0, why: "Définition du cours : droits administratifs sur tous les ordinateurs de leur domaine." },
      ],
    },
    {
      id: "j2-delegation",
      title: "Déléguer le contrôle",
      learn: [
        "**Déléguer**, c'est confier une tâche précise à quelqu'un, sans lui donner toutes les clés. Image : le gardien a la clé du local à vélos, pas celle du coffre.",
        "Dans la console **ADUC** (Active Directory Users and Computers, « Utilisateurs et ordinateurs Active Directory »), on fait un **clic droit sur une OU** puis **Délégation de contrôle** (Delegate Control).",
        "Un assistant demande **à qui** on délègue (un utilisateur ou un groupe) et **quelles tâches** (créer des comptes, réinitialiser des mots de passe…). La délégation ne s'applique qu'à cette OU et à ce qu'elle contient.",
      ],
      retiens: "Clic droit sur l'OU > Délégation de contrôle : qui, et pour quelles tâches.",
      keys: [
        ["ADUC", "Console « Utilisateurs et ordinateurs Active Directory »."],
        ["Délégation de contrôle", "Donner à un utilisateur ou un groupe le droit de faire certaines tâches sur une OU."],
      ],
      ex: [
        { t: "qcm", q: "Où lance-t-on la délégation de contrôle ?", o: ["Clic droit sur une OU dans ADUC", "Dans le Gestionnaire de tâches", "Dans la console DHCP", "Dans le panneau Windows Update"], a: 0, why: "Le cours : « In ADUC, right-click an OU and select Delegate Control »." },
        { t: "fill", q: "La console « Utilisateurs et ordinateurs Active Directory » s'abrège ___.", a: ["ADUC"], why: "ADUC = Active Directory Users and Computers." },
        { t: "qcm", q: "Une délégation faite sur l'OU « Ventes » donne-t-elle des droits sur l'OU « RH » ?", o: ["Oui, sur tout le domaine", "Non, seulement sur l'OU Ventes et son contenu", "Oui, si les OU ont le même parent", "Seulement le week-end"], a: 1, why: "La délégation s'applique à l'OU choisie et à ce qu'elle contient, pas aux autres." },
      ],
    },
    {
      id: "j2-gpo",
      title: "Les stratégies de groupe (GPO)",
      learn: [
        "Une **stratégie de groupe** (Group Policy, souvent appelée **GPO**, objet de stratégie de groupe) est un paquet de réglages que l'AD applique **automatiquement** à des ordinateurs et des utilisateurs. Image : le règlement intérieur, affiché une fois et appliqué à tous.",
        "Exemples du cours : **masquer les icônes du bureau** pour les employés temporaires, **fournir Excel** au service Finance, **désactiver les jeux** sur tous les ordinateurs.",
        "Windows Server 2019 ajoute **Windows Admin Center** (WAC), une interface web pour gérer serveurs, VM et clusters à distance sans RDP, et une meilleure intégration avec **Azure** (Azure Active Directory).",
      ],
      retiens: "Une GPO applique automatiquement des réglages à des ordinateurs et à des utilisateurs.",
      keys: [
        ["GPO", "Objet de stratégie de groupe : paquet de réglages appliqué par l'AD."],
        ["Windows Admin Center", "Interface web de gestion à distance des serveurs."],
      ],
      ex: [
        { t: "qcm", q: "Que permet une stratégie de groupe ?", o: ["Appliquer automatiquement des réglages à des ordinateurs et des utilisateurs", "Remplacer l'adresse IP du serveur", "Créer une machine virtuelle", "Sauvegarder un disque"], a: 0, why: "C'est son but : des réglages centralisés, appliqués tout seuls." },
        { t: "qcm", q: "Lequel est un exemple de GPO donné par le cours ?", o: ["Masquer les icônes du bureau pour les employés temporaires", "Changer la carte réseau d'un serveur", "Agrandir un disque RAID", "Renouveler un bail DHCP"], a: 0, why: "Les trois exemples du cours : masquer les icônes, fournir Excel à la Finance, désactiver les jeux." },
        { t: "fill", q: "L'abréviation d'« objet de stratégie de groupe » est ___.", a: ["GPO"], why: "GPO = Group Policy Object." },
        { t: "qcm", q: "Quel outil web de Windows Server 2019 permet d'administrer à distance sans RDP ?", o: ["Windows Admin Center", "Paint", "Windows Update", "Bloc-notes"], a: 0, why: "Le cours présente Windows Admin Center (WAC) comme interface de gestion unifiée." },
      ],
    },
    {
      id: "j2-ordi-user",
      title: "Configuration ordinateur et configuration utilisateur",
      learn: [
        "Une GPO a **deux moitiés**, comme une fiche à deux colonnes.",
        "**Configuration ordinateur** : elle suit la **machine**, peu importe qui s'y connecte. Elle s'applique au **démarrage**. Exemples : scripts de démarrage/arrêt, droits des utilisateurs, services système, pare-feu, installation de logiciels.",
        "**Configuration utilisateur** : elle suit la **personne**, sur n'importe quel PC. Elle s'applique à **l'ouverture de session**. Exemples : menu Démarrer, apparence du bureau, redirection de dossiers, scripts d'ouverture/fermeture de session.",
      ],
      retiens: "Configuration ordinateur = la machine, au démarrage. Configuration utilisateur = la personne, à la connexion.",
      keys: [
        ["Configuration ordinateur", "Partie de la GPO appliquée à la machine, au démarrage."],
        ["Configuration utilisateur", "Partie de la GPO appliquée à la personne, à l'ouverture de session."],
      ],
      ex: [
        { t: "qcm", q: "Tu veux changer l'apparence du bureau de chaque employé, quel que soit le PC. Quelle partie de la GPO ?", o: ["Configuration ordinateur", "Configuration utilisateur", "Les deux obligatoirement", "Aucune"], a: 1, why: "Le réglage suit la personne : c'est la configuration utilisateur (Desktop appearance)." },
        { t: "qcm", q: "Un script doit tourner au démarrage de la machine. Où le mettre ?", o: ["Configuration utilisateur > scripts d'ouverture de session", "Configuration ordinateur > scripts de démarrage", "Dans le menu Démarrer", "Dans la redirection de dossiers"], a: 1, why: "Démarrage/arrêt = ordinateur. Ouverture/fermeture de session = utilisateur." },
        { t: "fill", q: "La configuration utilisateur s'applique à l'ouverture de ___.", a: ["session"], why: "Elle suit l'utilisateur et s'applique quand il se connecte." },
        { t: "qcm", q: "Les « services système » se règlent dans…", o: ["la configuration ordinateur", "la configuration utilisateur", "ADUC uniquement", "le DNS"], a: 0, why: "Les services appartiennent à la machine : configuration ordinateur." },
      ],
    },
    {
      id: "j2-preferences",
      title: "Stratégies et préférences",
      learn: [
        "Chaque moitié de GPO (ordinateur, utilisateur) contient deux branches : **Policies** (stratégies) et **Preferences** (préférences).",
        "Les **stratégies** sont **imposées** : l'utilisateur ne peut pas les changer. C'est un panneau « interdit de stationner ».",
        "Les **préférences** posent une **valeur de départ**, que l'utilisateur peut souvent modifier. C'est un conseil. Exemples : connecter un **lecteur réseau** (Drive Maps), créer des **raccourcis**, ajouter des **imprimantes**, des **tâches planifiées**, régler les options d'alimentation.",
      ],
      retiens: "Stratégie = imposée. Préférence = réglage de départ, modifiable.",
      keys: [
        ["Policies (stratégies)", "Réglages imposés que l'utilisateur ne peut pas changer."],
        ["Preferences (préférences)", "Réglages de départ : lecteurs réseau, raccourcis, imprimantes…"],
      ],
      ex: [
        { t: "qcm", q: "Tu veux connecter automatiquement le lecteur réseau S: pour tous les utilisateurs. Où le trouves-tu ?", o: ["Preferences > Drive Maps", "Policies > Account Policies", "Dans la console DNS", "Dans le BIOS"], a: 0, why: "Drive Maps (mappage de lecteurs) fait partie des préférences utilisateur." },
        { t: "qcm", q: "Quelle différence entre stratégie et préférence ?", o: ["Aucune", "La stratégie est imposée, la préférence est un réglage de départ", "La préférence est imposée, la stratégie est facultative", "Les préférences ne marchent que sur les serveurs"], a: 1, why: "Une stratégie verrouille le réglage ; une préférence le pose sans forcément l'imposer." },
        { t: "fill", q: "Dans une GPO, la branche des réglages de départ s'appelle Pre___.", a: ["ferences", "férences", "preferences"], why: "Preferences, à côté de Policies." },
      ],
    },
    {
      id: "j2-ordre",
      title: "L'ordre d'application : site, domaine, OU",
      learn: [
        "Plusieurs GPO peuvent viser le même PC. Il faut donc un ordre. Celui du cours : **site → domaine → OU**.",
        "Les stratégies **descendent** la hiérarchie : ce qui est posé en haut est **hérité** en bas, comme les règles d'une école qui s'appliquent à toutes les classes.",
        "En cas de **conflit**, c'est le réglage **le plus proche** de l'objet qui gagne : **OU > domaine > site**. La règle de la classe passe avant celle de l'école, parce qu'elle est appliquée en dernier.",
      ],
      code: `Ordre d'application : site → domaine → OU
En cas de conflit    : OU > domaine > site
(le dernier appliqué, le plus proche, gagne)`,
      retiens: "Appliqué dans l'ordre site, domaine, OU : en cas de conflit, l'OU (le plus proche) gagne.",
      keys: [
        ["Héritage", "Une GPO posée en haut s'applique aussi aux OU du dessous."],
        ["Site → domaine → OU", "Ordre d'application des stratégies de groupe."],
      ],
      ex: [
        { t: "qcm", q: "Dans quel ordre les GPO sont-elles appliquées ?", o: ["OU → domaine → site", "Site → domaine → OU", "Domaine → site → OU", "Au hasard"], a: 1, why: "Le cours : « site → domaine → OU »." },
        { t: "qcm", q: "La GPO du domaine dit « fond d'écran bleu », celle de l'OU dit « fond d'écran vert ». Quel fond aura l'utilisateur de l'OU ?", o: ["Bleu", "Vert", "Aucun", "Les deux en alternance"], a: 1, why: "Le réglage le plus proche de l'objet (l'OU) gagne : vert." },
        { t: "fill", q: "En cas de conflit, c'est le paramètre le plus ___ de l'objet qui gagne.", a: ["proche"], why: "OU > Domaine > Site : le plus proche l'emporte, car il est appliqué en dernier." },
        { t: "qcm", q: "Une GPO liée au domaine s'applique-t-elle aux OU de ce domaine ?", o: ["Non, jamais", "Oui, par héritage", "Seulement si on la copie dans chaque OU", "Seulement aux serveurs"], a: 1, why: "Les stratégies sont héritées de haut en bas dans la hiérarchie." },
      ],
    },
    {
      id: "j2-heritage",
      title: "Exercice : l'héritage OU1 → OU2 → OU3",
      learn: [
        "Exercice du cours. Trois OU imbriquées : **OU1** contient **OU2**, qui contient **OU3**. Le PC et l'utilisateur sont dans **OU3**. Les C sont des réglages ordinateur, les U des réglages utilisateur.",
        "GP1 (sur OU1) : C1=a, C2=b, U1=c, U2=d. GP2 (sur OU2) : C1=w, C3=e, U1=x, U3=f. GP3 (sur OU3) : C1=y, C3=g, U1=z, U3=h.",
        "Méthode : on applique de haut en bas, et chaque nouvelle valeur **écrase** l'ancienne. Un réglage qui n'est défini qu'une fois est simplement **gardé**.",
        "Résultat. **Ordinateur** : C1=y, C2=b, C3=g. **Utilisateur** : U1=z, U2=d, U3=h. C2 et U2 viennent de GP1 : personne plus bas ne les a redéfinis.",
      ],
      code: `OU1 ── GP1 : C1=a  C2=b  | U1=c  U2=d
 └ OU2 ── GP2 : C1=w  C3=e  | U1=x  U3=f
    └ OU3 ── GP3 : C1=y  C3=g  | U1=z  U3=h
        └ PC + utilisateur

Ordinateur : C1=y  C2=b  C3=g
Utilisateur: U1=z  U2=d  U3=h`,
      retiens: "On empile de haut en bas : la valeur la plus basse gagne, les autres sont gardées.",
      keys: [],
      ex: [
        { t: "qcm", q: "Avec ce schéma, quelle valeur de C1 reçoit l'ordinateur ?", o: ["a", "w", "y", "Aucune"], a: 2, why: "C1 est défini trois fois ; GP3, la plus proche (OU3), est appliquée en dernier : y." },
        { t: "qcm", q: "Quelle valeur de C2 reçoit l'ordinateur ?", o: ["b", "e", "Aucune, car GP3 ne la définit pas", "g"], a: 0, why: "C2 n'est défini que dans GP1. Personne ne l'écrase : il est hérité, C2=b." },
        { t: "qcm", q: "Quels réglages utilisateur s'appliquent ?", o: ["U1=c, U2=d", "U1=z, U2=d, U3=h", "U1=z, U3=h", "U1=x, U2=d, U3=f"], a: 1, why: "U1 et U3 viennent de GP3 (la plus proche), U2 n'existe que dans GP1 : il est gardé." },
        { t: "fill", q: "Quelle valeur prend U3 ? U3 = ___", a: ["h"], why: "U3 est défini dans GP2 (f) puis GP3 (h) ; GP3 est appliquée en dernier." },
      ],
    },
    {
      id: "j2-gpmc",
      title: "La console GPMC",
      learn: [
        "La **GPMC** (Group Policy Management Console, console de gestion des stratégies de groupe) est le poste de pilotage des GPO.",
        "On peut y **créer** ou **supprimer** une GPO (avec tous ses liens), la **lier** à une OU, un domaine ou un site, ou la **délier** pour arrêter son application.",
        "On y règle l'**ordre des liens** (la priorité des GPO dans une OU), on **modifie** les paramètres, et on fait de la **modélisation** : une simulation qui prédit ce qu'un utilisateur ou un ordinateur recevra, **avant** d'appliquer pour de vrai.",
        "Bonne pratique : **sauvegarder les GPO avant de les modifier**. Clic droit sur « Group Policy Objects » > **Back Up All**.",
      ],
      retiens: "Une GPO ne fait rien tant qu'elle n'est pas liée. Sauvegarde avant de modifier.",
      keys: [
        ["GPMC", "Console de gestion des stratégies de groupe."],
        ["Lier une GPO", "L'attacher à un site, un domaine ou une OU pour qu'elle s'applique."],
        ["Modélisation", "Simulation qui prédit les réglages reçus avant de les appliquer."],
      ],
      ex: [
        { t: "qcm", q: "Tu as créé une GPO mais elle ne s'applique à personne. Que manque-t-il le plus sûrement ?", o: ["La lier à une OU, un domaine ou un site", "Redémarrer le DNS", "L'imprimer", "Changer d'édition de Windows Server"], a: 0, why: "Une GPO non liée n'a pas de cible : elle existe mais ne s'applique nulle part." },
        { t: "qcm", q: "À quoi sert la modélisation de stratégie de groupe ?", o: ["À dessiner l'AD", "À prédire les réglages qu'un objet recevra, avant de les appliquer", "À accélérer gpupdate", "À supprimer les vieilles GPO"], a: 1, why: "C'est un outil de prédiction, pour tester sans risque." },
        { t: "fill", q: "Pour sauvegarder toutes les GPO : clic droit sur Group Policy Objects > Back Up ___.", a: ["All"], why: "Back Up All sauvegarde toutes les stratégies de groupe." },
        { t: "qcm", q: "Délier une GPO…", o: ["la supprime définitivement", "arrête son application à cet endroit, sans la supprimer", "la copie ailleurs", "la bloque pour tout le domaine"], a: 1, why: "Délier retire le lien ; la GPO existe toujours et peut être liée ailleurs. Supprimer, c'est une autre action." },
      ],
    },
    {
      id: "j2-blocage",
      title: "Bloquer l'héritage",
      learn: [
        "Parfois une OU veut ses propres règles, sans celles d'au-dessus. Image : une salle d'examen qui ferme sa porte aux annonces du couloir.",
        "Le **blocage de l'héritage** (Block Inheritance), coché **sur une OU**, empêche l'héritage de **toutes** les stratégies des conteneurs parents.",
        "Exercice du cours. OU1 a GP1 (C1=a, C2=b, U1=c, U2=d). OU2, en dessous, a GP2 (C1=w, C3=e, U1=x, U3=f) et le **blocage coché**. Le PC et l'utilisateur sont dans OU2.",
        "Résultat : GP1 ne descend plus. **Ordinateur** : C1=w, C3=e. **Utilisateur** : U1=x, U3=f. C2 et U2 disparaissent.",
      ],
      code: `OU1 ── GP1 : C1=a  C2=b  | U1=c  U2=d
 └ OU2 [Block inheritance ☑] ── GP2 : C1=w  C3=e | U1=x  U3=f

Ordinateur : C1=w  C3=e
Utilisateur: U1=x  U3=f`,
      retiens: "Bloquer l'héritage sur une OU coupe toutes les GPO venues d'au-dessus.",
      keys: [["Blocage de l'héritage", "Option d'une OU qui refuse les GPO des conteneurs parents."]],
      ex: [
        { t: "qcm", q: "Avec le blocage d'héritage sur OU2, quels réglages ordinateur reçoit le PC ?", o: ["C1=a, C2=b", "C1=w, C2=b, C3=e", "C1=w, C3=e", "Aucun"], a: 2, why: "GP1 est bloquée : seule GP2, liée à OU2, s'applique. C2 n'existe que dans GP1, il disparaît." },
        { t: "qcm", q: "Et l'utilisateur ?", o: ["U1=x, U3=f", "U1=c, U2=d", "U1=x, U2=d, U3=f", "Aucun"], a: 0, why: "Même logique : seules les valeurs de GP2 restent." },
        { t: "fill", q: "Le blocage de l'héritage se coche sur une ___.", a: ["OU", "unité d'organisation", "unite d'organisation"], why: "Le cours : option « sur une Unité Organisationnelle »." },
        { t: "qcm", q: "Le blocage d'héritage empêche…", o: ["seulement les réglages utilisateur des parents", "toutes les stratégies des conteneurs parents", "la GPO liée à l'OU elle-même", "les GPO des OU enfants"], a: 1, why: "Il coupe tout ce qui vient d'au-dessus. La GPO de l'OU elle-même continue de s'appliquer." },
      ],
    },
    {
      id: "j2-priorite",
      title: "Plusieurs GPO sur la même OU",
      learn: [
        "Un même site, domaine ou OU peut être lié à **plusieurs** GPO. Il faut savoir laquelle l'emporte.",
        "Règle du cours : la GPO avec le **numéro d'ordre de lien le plus bas** a la **priorité la plus élevée**. Le n°1 gagne, comme sur un podium.",
        "Exercice du cours. OU1 a trois GPO : **1** GP1 (C1=a, C2=b, U1=c, U2=d), **2** GP2 (C1=w, C3=e, U1=x, U3=f), **3** GP3 (C1=y, C4=g, U1=z, U4=h).",
        "Résultat : en cas de conflit, GP1 gagne. **Ordinateur** : C1=a, C2=b, C3=e, C4=g. **Utilisateur** : U1=c, U2=d, U3=f, U4=h. Les réglages sans conflit sont tous gardés.",
      ],
      code: `OU1 ─┬─ 1 : GP1  C1=a  C2=b | U1=c  U2=d
     ├─ 2 : GP2  C1=w  C3=e | U1=x  U3=f
     └─ 3 : GP3  C1=y  C4=g | U1=z  U4=h

Ordinateur : C1=a  C2=b  C3=e  C4=g
Utilisateur: U1=c  U2=d  U3=f  U4=h`,
      retiens: "Ordre des liens : le numéro le plus bas a la priorité la plus haute.",
      keys: [["Ordre des liens", "Numéro de priorité des GPO liées au même endroit : 1 gagne."]],
      ex: [
        { t: "qcm", q: "Quelle valeur de C1 reçoit l'ordinateur ?", o: ["a", "w", "y", "Aucune"], a: 0, why: "C1 est en conflit entre les trois GPO ; GP1 a le lien n°1, la priorité la plus élevée : a." },
        { t: "qcm", q: "Reçoit-il C4 ?", o: ["Non, GP3 a la priorité la plus basse", "Oui, C4=g, car personne d'autre ne le définit", "Oui, C4=a", "Seulement s'il redémarre deux fois"], a: 1, why: "Priorité basse ne veut pas dire ignorée : sans conflit, le réglage de GP3 s'applique." },
        { t: "fill", q: "La GPO avec le numéro de lien le plus ___ a la priorité la plus élevée.", a: ["bas", "petit", "faible"], why: "Lien n°1 = priorité maximale." },
        { t: "qcm", q: "Quels réglages utilisateur s'appliquent ?", o: ["U1=z, U4=h", "U1=c, U2=d, U3=f, U4=h", "U1=c, U2=d", "U1=x, U3=f"], a: 1, why: "U1 : GP1 gagne (c). U2, U3, U4 ne sont définis qu'une fois : ils sont tous gardés." },
      ],
    },
    {
      id: "j2-filtrage",
      title: "Le filtrage de sécurité",
      learn: [
        "Parfois une GPO doit **épargner** certaines personnes de l'OU. On la **filtre** avec ses autorisations (une **ACL**, liste de contrôle d'accès : qui a le droit de quoi).",
        "Pour qu'une GPO s'applique à un utilisateur ou un ordinateur, il lui faut deux droits sur la GPO : **Lecture** et **Appliquer la stratégie de groupe** (AGP). Sans les deux, la GPO l'ignore.",
        "Exercice du cours. Paul est dans Group1, Lori dans Group2, et tous deux dans OU2 (sous OU1). GP1 (OU1) : U1=c, U2=d, ACL1 = Group1 et Group2 en Lecture & AGP. GP2 (OU2) : U1=x, U3=f, ACL2 = Group1 Lecture & AGP, mais **Group2 : DENY Read** (lecture refusée).",
        "Résultat. **Paul** reçoit GP1 puis GP2 : U1=x, U2=d, U3=f. **Lori** ne peut pas lire GP2, elle ne reçoit que GP1 : U1=c, U2=d.",
      ],
      code: `Paul ∈ Group1     Lori ∈ Group2
OU1 ── GP1 : U1=c  U2=d   ACL1 : Group1 Read+AGP, Group2 Read+AGP
 └ OU2 ── GP2 : U1=x  U3=f   ACL2 : Group1 Read+AGP, Group2 DENY Read
        └ Paul, Lori

Paul : U1=x  U2=d  U3=f
Lori : U1=c  U2=d`,
      retiens: "Une GPO ne s'applique que si on a Lecture + Appliquer la stratégie de groupe.",
      keys: [
        ["Filtrage de sécurité", "Choisir à qui une GPO s'applique grâce à ses autorisations."],
        ["ACL", "Liste de contrôle d'accès : qui a quel droit."],
        ["AGP", "Autorisation « Appliquer la stratégie de groupe »."],
      ],
      ex: [
        { t: "qcm", q: "Quels réglages reçoit Paul ?", o: ["U1=c, U2=d", "U1=x, U2=d, U3=f", "U1=x, U3=f", "Aucun"], a: 1, why: "Group1 peut lire et appliquer GP1 et GP2. GP2 (plus proche) écrase U1, U2 vient de GP1." },
        { t: "qcm", q: "Quels réglages reçoit Lori ?", o: ["U1=c, U2=d", "U1=x, U2=d, U3=f", "U1=x, U3=f", "Aucun"], a: 0, why: "Group2 a DENY Read sur GP2 : GP2 l'ignore. Il ne reste que GP1." },
        { t: "qcm", q: "Quelles autorisations faut-il pour qu'une GPO s'applique ?", o: ["Lecture seulement", "Écriture et Suppression", "Lecture et Appliquer la stratégie de groupe", "Contrôle total"], a: 2, why: "Le cours : il faut les autorisations de lecture et d'application des stratégies de groupe (AGP)." },
        { t: "fill", q: "Une liste de contrôle d'accès s'abrège ___.", a: ["ACL"], why: "ACL = Access Control List." },
      ],
    },
    {
      id: "j2-depannage",
      title: "Dépanner les stratégies de groupe",
      learn: [
        "Premier conseil : faire des GPO **petites et distinctes** (une GPO = un sujet). Une boîte à outils bien rangée, c'est plus facile de trouver ce qui cloche.",
        "Pour chercher la panne : vérifier les paramètres dans la **GPMC**, lire les **journaux d'événements**, vérifier la **connectivité réseau** (le PC doit joindre le contrôleur de domaine).",
        "Pour ne pas attendre le rafraîchissement automatique, on force l'application avec `gpupdate /force`.",
        "`dcgpofix` recrée les GPO par défaut du domaine. À utiliser **avec précaution** : il remet à zéro, on perd les modifications faites dans ces GPO.",
      ],
      code: `gpupdate /force     # réapplique toutes les stratégies tout de suite
dcgpofix            # recrée les GPO par défaut (avec précaution !)`,
      retiens: "gpupdate /force pour appliquer tout de suite ; dcgpofix seulement en dernier recours.",
      keys: [
        ["gpupdate /force", "Force l'application immédiate des stratégies de groupe."],
        ["dcgpofix", "Recrée les GPO par défaut du domaine (efface leurs modifications)."],
      ],
      ex: [
        { t: "qcm", q: "Tu viens de modifier une GPO et tu veux la voir appliquée tout de suite sur un poste. Quelle commande ?", o: ["ipconfig /renew", "gpupdate /force", "dcgpofix", "nslookup"], a: 1, why: "gpupdate /force réapplique les stratégies. ipconfig et nslookup sont des commandes réseau." },
        { t: "fill", q: "Pour forcer l'application des stratégies : gpupdate /___", a: ["force"], why: "C'est la commande citée par le cours." },
        { t: "qcm", q: "Pourquoi utiliser dcgpofix avec précaution ?", o: ["Parce qu'il redémarre le serveur", "Parce qu'il recrée les GPO par défaut et efface leurs modifications", "Parce qu'il supprime l'AD", "Parce qu'il est payant"], a: 1, why: "Il remet les GPO par défaut à zéro : tout ce qu'on y avait réglé est perdu." },
        { t: "qcm", q: "Quel conseil de conception facilite le dépannage ?", o: ["Une seule énorme GPO pour tout", "Des GPO plus petites et distinctes", "Pas de GPO du tout", "Lier toutes les GPO au site"], a: 1, why: "Petites GPO = on isole vite celle qui pose problème." },
      ],
    },
    {
      id: "j2-logiciels",
      title: "Déployer des logiciels par GPO",
      learn: [
        "Installer un logiciel sur 200 PC à la main, c'est long. Le cours liste quatre façons : **manuellement**, **par script**, via **SCCM** (System Center Configuration Manager, l'outil de déploiement de Microsoft), ou **avec les stratégies de groupe**.",
        "Les GPO peuvent déployer des **applications** et des **Service Packs**, à une condition : avoir un fichier **MSI** (le format d'installation Windows).",
        "En pratique, on place le MSI sur un **partage réseau** accessible aux postes, puis on l'ajoute dans « Installation de logiciel » de la GPO. Les postes de l'OU l'installent seuls.",
      ],
      retiens: "Pour déployer un logiciel par GPO, il faut un fichier MSI.",
      keys: [
        ["MSI", "Format de paquet d'installation Windows, requis pour le déploiement par GPO."],
        ["SCCM", "System Center Configuration Manager : outil de déploiement de Microsoft."],
      ],
      ex: [
        { t: "qcm", q: "Quelle condition faut-il pour déployer un logiciel par GPO ?", o: ["Un fichier MSI disponible", "Un fichier .exe sur une clé USB", "Une licence Datacenter", "Le mode Core"], a: 0, why: "Le cours : « à condition qu'un fichier MSI soit disponible »." },
        { t: "fill", q: "Le format de fichier d'installation requis par les GPO est ___.", a: ["MSI", ".msi"], why: "MSI = Microsoft Installer." },
        { t: "qcm", q: "Laquelle n'est PAS une méthode d'installation citée par le cours ?", o: ["Manuellement", "Par script", "Via SCCM", "Par imprimante réseau"], a: 3, why: "Les quatre méthodes : manuelle, script, SCCM, stratégies de groupe." },
        { t: "qcm", q: "Le service Finance doit recevoir Excel automatiquement. Que fais-tu ?", o: ["J'installe Excel sur chaque PC à la main", "Je crée une GPO avec le MSI d'Excel et je la lie à l'OU Finance", "Je mets Excel dans le DNS", "Je l'ajoute aux préférences d'imprimantes"], a: 1, why: "C'est l'exemple du cours : une GPO liée à l'OU Finance, avec le MSI." },
      ],
    },
  ],
});
