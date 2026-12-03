/* Jour 5 (2/2) · « Jour 5 - Patterns structurels.pptx », parties 03 à 05 et suite :
   Composite (les hordes), Proxy (cache, protection, chargement paresseux), Decorator ou Proxy,
   Facade (l'Aventure), aperçu de Bridge, tableaux de synthèse, entraînements 4 et 5
   (exercices/ex4, ex5 : tarifs de voyage complétés ici), Quête 5. */
COURS.day("poo", {
  id: "j5b",
  label: "Jour 5 (2/2)",
  title: "Composite, Proxy, Facade et Bridge",
  summary: "Traiter un groupe comme un élément seul (Composite), contrôler l'accès par un substitut (Proxy : cache, paresse, droits), offrir une porte d'entrée simple à tout un moteur (Facade), relier deux axes de variation (Bridge), et reconnaître chaque pattern à son interface et son intention.",
  bricks: [
    {
      id: "j5b-composite-probleme",
      title: "Composite : « est-ce un groupe ? » partout",
      learn: [
        "Le jeu doit combattre un monstre seul, une bande de 3 gobelins, ou une horde contenant plusieurs bandes. Version naïve : `if isinstance(adversaire, list)`, puis `if isinstance(membre, list)` dans la boucle… et on s'arrête où ? Le même test revient dans `total_xp`, `est_vivant`, `recevoir_degats`, `afficher`.",
        "**Chaque fonction redécouvre la structure** : le savoir est dupliqué partout. La fonction `combat()` du jour 2 est cassée : elle attendait UN monstre avec `pv` et `attaquer()`, une liste n'a rien de tout ça.",
        "**`isinstance` en cascade = signal d'alarme** : quand le code passe son temps à demander « qui es-tu ? », le polymorphisme a été oublié. L'idée : donner au groupe **les MÊMES méthodes** que le monstre ; le client ne pose plus jamais la question.",
      ],
      retiens: "Des isinstance en cascade pour distinguer « un » de « plusieurs » : il faut donner la même interface au groupe et à l'élément.",
      ex: [
        { t: "qcm", q: "Que signale une cascade de `isinstance(adversaire, list)` dans plusieurs fonctions ?", o: ["Un code performant", "Que le polymorphisme a été oublié : chaque fonction redécouvre la structure", "Une bonne utilisation des listes", "Un Singleton caché"], a: 1, why: "Le code demande « qui es-tu ? » au lieu de laisser chaque objet répondre." },
        { t: "qcm", q: "Comment faire combattre une bande sans toucher à `combat()` ?", o: ["Ajouter un if dans combat()", "Donner au groupe la même interface que le monstre (pv, attaquer, recevoir_degats…)", "Transformer la bande en un seul gros monstre", "C'est impossible"], a: 1, why: "La réponse vient souvent des étudiants eux-mêmes : même interface pour tous." },
      ],
    },
    {
      id: "j5b-composite-idee",
      title: "Composite : l'idée",
      learn: [
        "**L'idée** : composer les objets en **arborescence**, et donner **la même interface** aux objets simples (**les feuilles**) et aux groupes (**les composites**). Le client les traite sans distinction. Analogie : une armée ; on donne le même ordre à un soldat, à une escouade ou à l'armée entière, et l'ordre descend tout seul dans la hiérarchie.",
        "Structure : un protocole `Ennemi` (`est_vivant`, `pv`, `xp_donnee`, `recevoir_degats(d)`, `attaquer(cible, rng)`), une feuille `Monstre`, et un composite `GroupeDeMonstres` qui contient `0..*` `Ennemi`.",
        "**La flèche magique** : `_membres` contient des `Ennemi`… donc **aussi des groupes**. L'arbre se construit tout seul : horde → [bande → [gob1, gob2], orc]. Le mot clé est **récursivité**.",
      ],
      retiens: "Composite : feuilles et groupes partagent la même interface ; un groupe contient des éléments… y compris d'autres groupes.",
      keys: [
        ["Composite", "Pattern qui donne la même interface aux éléments simples (feuilles) et aux groupes (composites), imbriquables en arbre."],
        ["Feuille", "Dans un Composite, l'élément simple qui répond directement (un Monstre, un Objet)."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q3 · Traiter de la même façon un monstre seul et une horde imbriquée. Pattern ?", o: ["Proxy", "Facade", "Composite", "Prototype"], a: 2, why: "Le Composite donne la même interface aux feuilles et aux groupes." },
        { t: "qcm", q: "Pourquoi un groupe peut-il contenir d'autres groupes ?", o: ["Parce qu'il hérite de list", "Parce que ses membres sont des Ennemi, et qu'un groupe EST un Ennemi", "Grâce à un Singleton", "Il ne peut pas"], a: 1, why: "C'est « la flèche magique » : le groupe contient des Ennemi et en est un lui-même." },
        { t: "fill", q: "Dans un Composite, l'élément simple qui répond directement s'appelle une ___.", a: ["feuille"], why: "Les groupes sont les composites ; les éléments simples sont les feuilles de l'arbre." },
      ],
    },
    {
      id: "j5b-composite-code",
      title: "Composite en Python : les hordes",
      learn: [
        "`GroupeDeMonstres` a **la même interface que `Monstre`** : `est_vivant` (`any` des membres), `xp_donnee` (`sum`), `recevoir_degats` (le premier membre debout encaisse), `attaquer` (tous les vivants attaquent, on additionne). Le groupe EST un Ennemi comme les autres.",
        "**La récursivité fait tout le travail** : le groupe délègue à ses membres, qui peuvent être des groupes ; `any()` et `sum()` remontent l'arbre sans un seul `isinstance`. Les politiques (le premier debout encaisse) sont des choix de game design, pas du pattern.",
        "**Le gain spectaculaire** : la fonction `combat()` écrite au jour 2 fonctionne avec des hordes imbriquées, sans UNE ligne de modification (ouvert/fermé). Dans la vraie vie : dossiers qui contiennent fichiers et dossiers, panneaux d'interface qui contiennent boutons et panneaux, scènes de jeux.",
      ],
      code: `class Monstre:
    def __init__(self, nom, pv, degats, xp):
        self.nom, self.pv, self.degats, self.xp_donnee = nom, pv, degats, xp
    @property
    def est_vivant(self):
        return self.pv > 0
    def recevoir_degats(self, d):
        self.pv = max(0, self.pv - d)
    def attaquer(self, cible):
        return self.degats

class GroupeDeMonstres:
    def __init__(self, nom, membres=()):
        self.nom = nom
        self._membres = list(membres)
    @property
    def est_vivant(self):
        return any(m.est_vivant for m in self._membres)
    @property
    def xp_donnee(self):
        return sum(m.xp_donnee for m in self._membres)
    def recevoir_degats(self, degats):          # le premier debout
        vivants = [m for m in self._membres if m.est_vivant]
        vivants[0].recevoir_degats(degats)
    def attaquer(self, cible):                  # tous les vivants
        return sum(m.attaquer(cible) for m in self._membres if m.est_vivant)

gob1, gob2 = Monstre("Gob1", 20, 3, 25), Monstre("Gob2", 20, 3, 25)
bande = GroupeDeMonstres("Bande", [gob1, gob2])
horde = GroupeDeMonstres("Horde", [bande, Monstre("Orc", 60, 10, 50)])
print(horde.xp_donnee, horde.attaquer("Aria"), horde.est_vivant)`,
      retiens: "Le groupe délègue à ses membres (any, sum) ; la récursivité remonte l'arbre sans isinstance, et combat() ne change pas.",
      ex: [
        { t: "qcm", code: `class M:\n    def __init__(self, xp):\n        self.xp_donnee = xp\n\nclass Groupe:\n    def __init__(self, membres):\n        self._membres = membres\n    @property\n    def xp_donnee(self):\n        return sum(m.xp_donnee for m in self._membres)\n\nbande = Groupe([M(25), M(25)])\nhorde = Groupe([bande, M(50), Groupe([M(10)])])\nprint(horde.xp_donnee)`, q: "Prédis l'affichage.", o: ["`50`", "`100`", "`110`", "Une erreur : un Groupe n'est pas un M"], a: 2, why: "25 + 25 + 50 + 10 = 110 : chaque groupe additionne ses membres, groupes compris." },
        { t: "qcm", q: "Quand la horde reçoit 12 dégâts, qui les encaisse (politique du cours) ?", o: ["Tous les membres", "Le premier membre debout (récursivement : le premier debout de la bande)", "L'orc seulement", "Personne"], a: 1, why: "recevoir_degats délègue au premier vivant ; si c'est une bande, elle fait de même." },
        { t: "py", q: "Écris `Groupe(membres)` avec la même interface que `Monstre` : propriétés `est_vivant` (au moins un membre vivant) et `pv` (somme des PV), et `recevoir_degats(d)` (le premier membre vivant encaisse). Aucun `isinstance`.", start: `class Monstre:\n    def __init__(self, pv):\n        self.pv = pv\n\n    @property\n    def est_vivant(self):\n        return self.pv > 0\n\n    def recevoir_degats(self, d):\n        self.pv = max(0, self.pv - d)\n\n`, sol: `class Monstre:\n    def __init__(self, pv):\n        self.pv = pv\n\n    @property\n    def est_vivant(self):\n        return self.pv > 0\n\n    def recevoir_degats(self, d):\n        self.pv = max(0, self.pv - d)\n\n\nclass Groupe:\n    def __init__(self, membres):\n        self._membres = list(membres)\n\n    @property\n    def est_vivant(self):\n        return any(m.est_vivant for m in self._membres)\n\n    @property\n    def pv(self):\n        return sum(m.pv for m in self._membres)\n\n    def recevoir_degats(self, d):\n        vivants = [m for m in self._membres if m.est_vivant]\n        vivants[0].recevoir_degats(d)`, tests: `a, b, c = Monstre(10), Monstre(10), Monstre(30)\nhorde = Groupe([Groupe([a, b]), c])\nassert horde.pv == 50 and horde.est_vivant, "50 PV au total"\nhorde.recevoir_degats(12)\nassert (a.pv, b.pv, c.pv) == (0, 10, 30), "le premier debout de la bande encaisse"\nhorde.recevoir_degats(12)\nassert (a.pv, b.pv) == (0, 0), "puis le suivant"\nhorde.recevoir_degats(30)\nassert not horde.est_vivant, "tous à terre"`, ban: ["isinstance"], why: "Le groupe répond comme un monstre ; la récursivité traverse les sous-groupes." },
      ],
    },
    {
      id: "j5b-sac",
      title: "Entraînement 4 · Composite : le sac sans fond",
      learn: [
        "Entraînement ★★☆ (`exercices/ex4_composite_sac.py`). Une classe abstraite `Element(nom)` avec `poids()`, `valeur()` et `inventaire(indentation)`. `Objet(nom, poids, valeur)` est une feuille. `Sac(nom, poids_vide=0.5)` contient des `Objet` ET des `Sac` : son poids = poids vide + contenu.",
        "`inventaire()` renvoie les lignes d'un affichage en arbre, **indenté de 2 espaces par niveau** (le point délicat : `inventaire(indentation + 1)` dans l'appel récursif). `ajouter()` renvoie `self`, pour enchaîner (tiens, une interface fluide, jour 4 !).",
        "Résultat attendu : `Sac à dos (3.5 kg)`, `  Épée (2.0 kg)`, `  Bourse (0.6 kg)`, `    Rubis (0.1 kg)`, puis `80`. On affiche les poids avec une décimale.",
      ],
      code: `bourse = Sac("Bourse").ajouter(Objet("Rubis", 0.1, 50))
sac = Sac("Sac à dos", 0.9).ajouter(Objet("Épée", 2.0, 30))
sac.ajouter(bourse)
print("\\n".join(sac.inventaire()))
print(sac.valeur())
# Sac à dos (3.5 kg)
#   Épée (2.0 kg)
#   Bourse (0.6 kg)
#     Rubis (0.1 kg)
# 80`,
      brut: true,
      retiens: "Un sac est un élément qui contient des éléments : poids, valeur et inventaire se calculent récursivement.",
      ex: [
        { t: "py", q: "Écris `Element` (abstraite : `poids()`, `valeur()`, `inventaire(indentation=0)`), `Objet(nom, poids, valeur)` et `Sac(nom, poids_vide=0.5)` avec `ajouter(element)` qui renvoie `self`. Format d'une ligne : `\"<2 espaces par niveau><nom> (<poids avec 1 décimale> kg)\"`.", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Element(ABC):\n    def __init__(self, nom):\n        self.nom = nom\n\n    @abstractmethod\n    def poids(self):\n        ...\n\n    @abstractmethod\n    def valeur(self):\n        ...\n\n    def ligne(self, indentation):\n        return "  " * indentation + f"{self.nom} ({self.poids():.1f} kg)"\n\n    def inventaire(self, indentation=0):\n        return [self.ligne(indentation)]\n\n\nclass Objet(Element):\n    def __init__(self, nom, poids, valeur):\n        super().__init__(nom)\n        self._poids = poids\n        self._valeur = valeur\n\n    def poids(self):\n        return self._poids\n\n    def valeur(self):\n        return self._valeur\n\n\nclass Sac(Element):\n    def __init__(self, nom, poids_vide=0.5):\n        super().__init__(nom)\n        self.poids_vide = poids_vide\n        self._contenu = []\n\n    def ajouter(self, element):\n        self._contenu.append(element)\n        return self\n\n    def poids(self):\n        return self.poids_vide + sum(e.poids() for e in self._contenu)\n\n    def valeur(self):\n        return sum(e.valeur() for e in self._contenu)\n\n    def inventaire(self, indentation=0):\n        lignes = [self.ligne(indentation)]\n        for element in self._contenu:\n            lignes.extend(element.inventaire(indentation + 1))\n        return lignes`, tests: `bourse = Sac("Bourse").ajouter(Objet("Rubis", 0.1, 50))\nsac = Sac("Sac à dos", 0.9).ajouter(Objet("Épée", 2.0, 30))\nsac.ajouter(bourse)\nassert sac.inventaire() == ["Sac à dos (3.5 kg)", "  Épée (2.0 kg)", "  Bourse (0.6 kg)", "    Rubis (0.1 kg)"], "l'arbre du support"\nassert sac.valeur() == 80, "30 + 50"\nassert Sac("Vide").poids() == 0.5, "poids vide par défaut : 0.5"`, ban: ["isinstance"], why: "Chaque élément sait se décrire ; le sac délègue à son contenu en descendant d'un niveau." },
        { t: "qcm", q: "Pourquoi le sac appelle-t-il `element.inventaire(indentation + 1)` ?", o: ["Pour trier les objets", "Pour que chaque niveau de l'arbre soit décalé de 2 espaces de plus", "Pour éviter une boucle infinie", "Pour compter les objets"], a: 1, why: "L'indentation qui descend dans l'appel récursif est le point délicat de l'exercice." },
      ],
    },
    {
      id: "j5b-proxy-idee",
      title: "Proxy : un substitut qui contrôle l'accès",
      learn: [
        "**Le problème** : l'accès à un objet doit être contrôlé : il est **coûteux** (le serveur du bestiaire est lent : 1 s par fiche), **lourd à charger** (une carte HD), ou **protégé** (certaines fiches sont secrètes).",
        "**L'idée** : fournir un **substitut qui a la MÊME interface** que l'objet réel et qui **s'interpose** : il peut mettre en cache, retarder la création, vérifier les droits, journaliser… puis déléguer. Analogie : une carte bancaire ; elle « s'utilise comme de l'argent », mais vérifie le code et le solde avant de laisser passer le paiement.",
        "Les **4 saveurs** : proxy de **cache**, proxy **virtuel** (création paresseuse), proxy de **protection**, proxy **distant** (RPC, clients d'API). Le proxy A le vrai objet et répond À SA PLACE quand il le peut ; le client ne voit pas la différence.",
      ],
      retiens: "Proxy : même interface que l'objet réel ; il s'interpose pour contrôler l'accès (cache, paresse, droits, distance) puis délègue.",
      keys: [
        ["Proxy", "Substitut de même interface qu'un objet réel, qui contrôle l'accès (cache, chargement paresseux, droits, accès distant) avant de déléguer."],
        ["Proxy virtuel", "Proxy qui ne crée l'objet coûteux qu'au premier usage réel (chargement paresseux)."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q4 · Ne charger une carte HD qu'au moment où on l'affiche pour la première fois. Pattern ?", o: ["Proxy (virtuel)", "Decorator", "Factory Method", "Adapter"], a: 0, why: "Un proxy virtuel retarde la création de l'objet coûteux jusqu'au premier usage." },
        { t: "qcm", q: "Lequel n'est PAS une des 4 saveurs de Proxy citées ?", o: ["Cache", "Virtuel", "Protection", "Fabrique"], a: 3, why: "Les quatre : cache, virtuel, protection, distant." },
        { t: "qcm", q: "Les appels à l'API de la guilde sont facturés : chaque réponse doit être réutilisée pendant 5 minutes.", o: ["Decorator", "Proxy de cache", "Facade", "Composite"], a: 1, why: "On rend le même service, mais on évite de redemander : c'est un proxy de cache (pas un Decorator : on n'ajoute aucune fonctionnalité)." },
        { t: "fill", q: "Un proxy qui ne crée l'objet coûteux qu'au premier usage s'appelle un proxy ___.", a: ["virtuel"], why: "Création paresseuse : tant que personne n'affiche la carte, elle n'est pas chargée." },
      ],
    },
    {
      id: "j5b-proxy-code",
      title: "Proxy en Python : cache et protection",
      learn: [
        "`CatalogueEnCache` : au premier appel pour un monstre, il délègue au vrai catalogue et range la fiche ; ensuite, il répond instantanément. `CatalogueProtege` : il vérifie le niveau du héros (`SECRETES = {\"dragon\": 5}`) et lève `PermissionError` avant de déléguer.",
        "**Les proxys s'empilent** (comme des décorateurs !) : `CatalogueProtege(CatalogueEnCache(CatalogueDistant()), hero)` ; à lire de droite à gauche : le vrai catalogue, puis le cache, puis la protection. Chaque couche a UNE responsabilité (SRP).",
        "Tous les clients d'API que vous écrirez sont des **proxys distants**. En Python, `@functools.lru_cache` est un proxy de cache prêt à l'emploi pour une fonction : vous l'avez écrit à la main avec `@memoiser`.",
      ],
      code: `class CatalogueDistant:                 # lent : on compte les requêtes
    def __init__(self):
        self.requetes = 0
    def fiche(self, monstre):
        self.requetes += 1
        return f"Fiche de {monstre}"

class CatalogueEnCache:                 # proxy de cache
    def __init__(self, catalogue):
        self._catalogue = catalogue
        self._cache = {}
    def fiche(self, monstre):
        if monstre not in self._cache:   # 1er appel : délègue
            self._cache[monstre] = self._catalogue.fiche(monstre)
        return self._cache[monstre]      # ensuite : instantané

class CatalogueProtege:                 # proxy de protection
    SECRETES = {"dragon": 5}
    def __init__(self, catalogue, niveau_hero):
        self._catalogue, self._niveau = catalogue, niveau_hero
    def fiche(self, monstre):
        requis = self.SECRETES.get(monstre, 0)
        if self._niveau < requis:
            raise PermissionError(f"Niveau {requis} requis")
        return self._catalogue.fiche(monstre)

distant = CatalogueDistant()
catalogue = CatalogueProtege(CatalogueEnCache(distant), niveau_hero=3)
catalogue.fiche("gobelin"); catalogue.fiche("gobelin")
print(distant.requetes)
catalogue.fiche("dragon")`,
      codeErr: true,
      retiens: "Proxy de cache : une seule requête par fiche ; proxy de protection : vérifie, puis délègue ; les proxys s'empilent.",
      ex: [
        { t: "qcm", code: `class Distant:\n    def __init__(self):\n        self.requetes = 0\n    def fiche(self, m):\n        self.requetes += 1\n        return m\n\nclass EnCache:\n    def __init__(self, c):\n        self._c, self._cache = c, {}\n    def fiche(self, m):\n        if m not in self._cache:\n            self._cache[m] = self._c.fiche(m)\n        return self._cache[m]\n\nd = Distant()\nc = EnCache(d)\nfor m in ["orc", "orc", "liche", "orc"]:\n    c.fiche(m)\nprint(d.requetes)`, q: "Prédis l'affichage.", o: ["`1`", "`2`", "`3`", "`4`"], a: 1, why: "Une requête pour orc, une pour liche ; les autres appels sont servis par le cache." },
        { t: "qcm", q: "Dans `CatalogueProtege(CatalogueEnCache(CatalogueDistant()), hero)`, qui reçoit l'appel en premier ?", o: ["CatalogueDistant", "CatalogueEnCache", "CatalogueProtege", "Le héros"], a: 2, why: "Le client parle à la couche la plus externe : la protection vérifie, puis délègue au cache, qui délègue au distant." },
        { t: "py", q: "Écris le proxy `CatalogueJournalise(catalogue)` : même méthode `fiche(monstre)`, il note chaque monstre demandé dans `self.journal` puis délègue. Il doit pouvoir s'empiler avec un cache.", start: `class CatalogueDistant:\n    def fiche(self, monstre):\n        return f"Fiche de {monstre}"\n\n`, sol: `class CatalogueDistant:\n    def fiche(self, monstre):\n        return f"Fiche de {monstre}"\n\n\nclass CatalogueJournalise:\n    def __init__(self, catalogue):\n        self._catalogue = catalogue\n        self.journal = []\n\n    def fiche(self, monstre):\n        self.journal.append(monstre)\n        return self._catalogue.fiche(monstre)`, tests: `c = CatalogueJournalise(CatalogueDistant())\nassert c.fiche("troll") == "Fiche de troll", "délègue au vrai catalogue"\nc.fiche("liche")\nassert c.journal == ["troll", "liche"], "chaque demande est notée"\nclass Cache:\n    def __init__(self, cat):\n        self._cat, self._c = cat, {}\n    def fiche(self, m):\n        if m not in self._c:\n            self._c[m] = self._cat.fiche(m)\n        return self._c[m]\nj = CatalogueJournalise(Cache(CatalogueDistant()))\nj.fiche("orc"); j.fiche("orc")\nassert j.journal == ["orc", "orc"] and j.fiche("orc") == "Fiche de orc", "empilable avec un cache"`, need: ["self._catalogue.fiche(monstre)"], why: "Même interface, une seule responsabilité (journaliser), délégation : c'est le ProxyJournal du défi bonus." },
      ],
    },
    {
      id: "j5b-decorator-ou-proxy",
      title: "Decorator ou Proxy ? Même structure, intentions opposées",
      learn: [
        "**Decorator** : intention **AJOUTER** des fonctionnalités visibles (plus de dégâts, du lait dans le thé) ; c'est **le client qui compose**, librement, souvent en pleine exécution ; **autant de couches qu'on veut** ; des noms de **fonctionnalités** (`EnchantementDeFeu`, `Miel`).",
        "**Proxy** : intention **CONTRÔLER** l'accès ; l'objet rend le même service, ni plus ni moins, mais filtré ; c'est souvent **l'architecture** qui compose, une fois pour toutes (le client ignore même qu'il parle à un proxy) ; **une ou deux couches** ; des noms de **modes d'accès** (`EnCache`, `Protege`, `Distant`, `Paresseux`).",
        "**LA phrase du jour** : le même squelette (même interface + délégation) porte 4 patterns : **Adapter TRADUIT, Decorator ENRICHIT, Proxy FILTRE, Facade SIMPLIFIE.** C'est l'intention qui nomme le pattern.",
      ],
      retiens: "Adapter traduit, Decorator enrichit, Proxy filtre, Facade simplifie : c'est l'intention qui nomme le pattern.",
      ex: [
        { t: "qcm", q: "Boss de fin Q5 · Quelle est la différence principale entre Decorator et Proxy ?", o: ["Leur structure", "Leur intention", "Le Proxy hérite toujours", "Aucune"], a: 1, why: "Structures quasi identiques ; le Decorator AJOUTE des fonctionnalités, le Proxy CONTRÔLE l'accès." },
        { t: "qcm", q: "Boss de fin Q7 · Le décorateur `@functools.cache` de Python ressemble le plus à…", o: ["un Proxy de cache", "un Composite", "un Adapter", "un Builder"], a: 0, why: "Même interface que la fonction, mais il intercepte les appels pour éviter de recalculer." },
        { t: "qcm", q: "Un effet « bouclier magique » posé et retiré en plein combat sur un personnage, cumulable avec « hâte ». Pattern ?", o: ["Proxy", "Decorator", "Facade", "Adapter"], a: 1, why: "On ajoute des fonctionnalités cumulables à l'exécution : Decorator. (Pourquoi pas Proxy ? Parce qu'on enrichit, on ne filtre pas.)" },
        { t: "fill", q: "Adapter traduit, Decorator enrichit, Proxy ___, Facade simplifie.", a: ["filtre", "contrôle"], why: "La phrase à retenir de la journée, qui revient au contrôle." },
      ],
    },
    {
      id: "j5b-facade-idee",
      title: "Facade : le menu qui doit tout connaître",
      learn: [
        "Avant la façade, `menu.py` importe `Configuration`, `HeroBuilder`, `BIOMES`, `generer_rencontre`, `combat`, `AdaptateurArcadeCloud`, `Inventaire`… et connaît l'**ordre exact** des appels : 30 lignes de plomberie pour UNE partie. **Chaque évolution du moteur casse le menu** ; impossible de réutiliser (version Discord, API web) ou de tester (avec `input()` au milieu).",
        "**L'idée** : fournir une **interface unifiée et volontairement simple** à tout un sous-système. Les détails restent accessibles pour qui en a besoin, mais on n'est plus obligé de les connaître. Analogie : **la réception d'un hôtel** : un seul interlocuteur pour le restaurant, le taxi et le réveil.",
        "Le menu ne voit que la façade `Aventure` (`nouvelle_partie`, `explorer`, `terminer`) ; la façade, elle, connaît tout le monde : c'est son travail. Différence avec Adapter : **Adapter rend compatible avec une interface EXISTANTE attendue ; Facade INVENTE une interface plus simple.**",
      ],
      retiens: "Facade : une porte d'entrée simple et unique devant tout un sous-système ; elle invente une interface, là où Adapter se conforme à une interface existante.",
      keys: [["Facade", "Classe qui offre une interface simple et unifiée à tout un sous-système complexe, et orchestre ses objets à l'intérieur."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q6 · Le menu n'utilise qu'une classe `Aventure` qui pilote tout le moteur. Pattern ?", o: ["Adapter", "Composite", "Facade", "Bridge"], a: 2, why: "Une interface simplifiée et unique devant un sous-système complexe." },
        { t: "qcm", q: "Quelle est la différence entre Adapter et Facade ?", o: ["Aucune", "Adapter se conforme à une interface existante attendue ; Facade invente une interface plus simple", "Facade traduit des unités", "Adapter simplifie tout un moteur"], a: 1, why: "L'adaptateur traduit vers un contrat déjà défini ; la façade crée un nouveau contrat, plus simple." },
        { t: "qcm", q: "Votre interface pygame ne doit appeler qu'UNE classe du moteur, la même que votre version terminal.", o: ["Proxy", "Facade", "Decorator", "Prototype"], a: 1, why: "Une façade entre la logique et l'interface : presque toujours une excellente idée pour le projet." },
      ],
    },
    {
      id: "j5b-facade-code",
      title: "Facade en Python : l'Aventure",
      learn: [
        "**Trois méthodes au lieu de six classes à connaître** : `nouvelle_partie(nom, classe, difficulte)`, `explorer(biome)`, `terminer()`. Le menu, une future API web ou un bot Discord deviennent triviaux à écrire et à tester. **Le couplage change de camp** : si le moteur évolue, seule la façade est à adapter.",
        "La façade reçoit `tableau` et `rng` **injectés** (testabilité, jour 3) ; l'Adapter du matin se branche ici. La boucle est bouclée.",
        "**Attention à la dérive** : une façade qui se met à FAIRE le travail au lieu de l'orchestrer redevient une **classe dieu** (jour 3). Elle coordonne, elle ne calcule pas. Pour le projet : une façade entre la logique du jeu et l'interface est presque toujours une excellente idée (elle est dans la grille de notation).",
      ],
      code: `class Aventure:
    def __init__(self, tableau=None, rng=None):
        self.tableau = tableau or TableauEnMemoire()
        self.rng = rng or random.Random()
    def nouvelle_partie(self, nom, classe, difficulte="normal"):
        Configuration().changer_difficulte(difficulte)
        self.hero = hero_de_depart(nom, classe)
        self.score = 0
    def explorer(self, biome):
        r = generer_rencontre(BIOMES[biome](), self.hero.niveau)
        journal = [r["lieu"]]
        gagnant = combat(self.hero, r["monstre"], self.rng, journal)
        if gagnant is self.hero:
            self.hero.inventaire.ajouter(r["tresor"])
            self.score += r["monstre"].xp_donnee
        return journal
    def terminer(self):
        self.tableau.enregistrer(self.hero.nom, self.score)
        return self.tableau.meilleurs()`,
      brut: true,
      retiens: "La façade coordonne le moteur derrière trois méthodes et reçoit ses dépendances ; si elle se met à calculer, elle devient une classe dieu.",
      ex: [
        { t: "qcm", q: "Quel est le risque principal d'une façade mal conçue ?", o: ["Elle devient trop lente", "Elle se met à faire le travail au lieu de l'orchestrer, et redevient une classe dieu", "Elle viole Liskov", "Elle ne peut pas être testée"], a: 1, why: "Elle coordonne, elle ne calcule pas." },
        { t: "qcm", q: "Défi « Le vrai menu » : une boucle `input()` qui n'utilise QUE la façade. Combien de classes du moteur le menu doit-il importer ?", o: ["Une : Aventure", "Six", "Toutes", "Aucune"], a: 0, why: "Objectif du défi : une seule classe, la façade." },
        { t: "py", q: "Écris la façade `Guichet(tableau)` : `nouvelle_partie(nom)` remet le score à 0, `gagner(points)` ajoute des points, `terminer()` enregistre `(nom, score)` dans le tableau reçu et renvoie `tableau.meilleurs()`. La façade ne fait qu'orchestrer.", start: `class TableauEnMemoire:\n    def __init__(self):\n        self.scores = []\n\n    def enregistrer(self, nom, score):\n        self.scores.append((nom, score))\n\n    def meilleurs(self):\n        return sorted(self.scores, key=lambda s: -s[1])[:3]\n\n`, sol: `class TableauEnMemoire:\n    def __init__(self):\n        self.scores = []\n\n    def enregistrer(self, nom, score):\n        self.scores.append((nom, score))\n\n    def meilleurs(self):\n        return sorted(self.scores, key=lambda s: -s[1])[:3]\n\n\nclass Guichet:\n    def __init__(self, tableau):\n        self.tableau = tableau\n\n    def nouvelle_partie(self, nom):\n        self.nom = nom\n        self.score = 0\n\n    def gagner(self, points):\n        self.score += points\n\n    def terminer(self):\n        self.tableau.enregistrer(self.nom, self.score)\n        return self.tableau.meilleurs()`, tests: `t = TableauEnMemoire()\ng = Guichet(t)\ng.nouvelle_partie("Aria"); g.gagner(40); g.gagner(10)\nassert g.terminer() == [("Aria", 50)], "50 points pour Aria"\ng.nouvelle_partie("Borin"); g.gagner(70)\nassert g.terminer() == [("Borin", 70), ("Aria", 50)], "classement trié, nouvelle partie remise à 0"\nassert t.scores == [("Aria", 50), ("Borin", 70)], "la façade utilise le tableau reçu"`, why: "Le client ne connaît que trois méthodes ; le tableau injecté permet de tester sans réseau." },
      ],
    },
    {
      id: "j5b-carte",
      title: "Entraînement 5 · Proxy et Facade : la carte du monde",
      learn: [
        "Entraînement ★★☆ (`exercices/ex5_proxy_facade.py`). `CarteHD` est très lourde : **chaque création incrémente `CarteHD.chargements`**. `ProxyCarte(nom)` a la même interface (`afficher()`), mais ne crée la `CarteHD` qu'au **premier** `afficher()` : proxy virtuel. Indice : `self._carte = None` au départ.",
        "`AgenceDeVoyage.voyager(hero, destination)` est une **façade** : elle vérifie l'or, paie le passeur, déplace le héros, affiche la carte. Sans assez d'or : rien ne change, et un message l'explique.",
        "Résultat attendu : `Aria arrive à Port-Lumière [Carte HD de Port-Lumière]`, `Aria n'a pas assez d'or pour aller à Montagnes`, `30 Port-Lumière` (Aria part avec 50 pièces). Les tarifs ne sont pas dans le support ; on fixe **Port-Lumière 20, Montagnes 40**. Test du proxy virtuel : `CarteHD.chargements == 0` tant que personne n'affiche.",
      ],
      code: `agence = AgenceDeVoyage()
aria = Hero("Aria", 50, "Village")
print(agence.voyager(aria, "Port-Lumière"))
print(agence.voyager(aria, "Montagnes"))
print(aria.or_, aria.lieu)
# Aria arrive à Port-Lumière [Carte HD de Port-Lumière]
# Aria n'a pas assez d'or pour aller à Montagnes
# 30 Port-Lumière`,
      brut: true,
      retiens: "Le proxy virtuel ne charge la carte qu'au premier affichage ; la façade enchaîne or, paiement, déplacement et carte en un seul appel.",
      ex: [
        { t: "py", q: "Écris `CarteHD(nom)` (compteur de classe `chargements`, `afficher()` → `\"[Carte HD de <nom>]\"`), `ProxyCarte(nom)` (crée la carte au premier `afficher()` seulement) et la façade `AgenceDeVoyage` avec `voyager(hero, destination)` et les tarifs de la leçon.", start: `class Hero:\n    def __init__(self, nom, or_, lieu):\n        self.nom, self.or_, self.lieu = nom, or_, lieu\n\n\nTARIFS = {"Port-Lumière": 20, "Montagnes": 40}\n\n`, sol: `class Hero:\n    def __init__(self, nom, or_, lieu):\n        self.nom, self.or_, self.lieu = nom, or_, lieu\n\n\nTARIFS = {"Port-Lumière": 20, "Montagnes": 40}\n\n\nclass CarteHD:\n    chargements = 0\n\n    def __init__(self, nom):\n        CarteHD.chargements += 1\n        self.nom = nom\n\n    def afficher(self):\n        return f"[Carte HD de {self.nom}]"\n\n\nclass ProxyCarte:\n    def __init__(self, nom):\n        self.nom = nom\n        self._carte = None\n\n    def afficher(self):\n        if self._carte is None:\n            self._carte = CarteHD(self.nom)\n        return self._carte.afficher()\n\n\nclass AgenceDeVoyage:\n    def __init__(self, tarifs=TARIFS):\n        self._tarifs = tarifs\n        self._cartes = {nom: ProxyCarte(nom) for nom in tarifs}\n\n    def voyager(self, hero, destination):\n        prix = self._tarifs[destination]\n        if hero.or_ < prix:\n            return f"{hero.nom} n'a pas assez d'or pour aller à {destination}"\n        hero.or_ -= prix\n        hero.lieu = destination\n        return f"{hero.nom} arrive à {destination} {self._cartes[destination].afficher()}"`, tests: `agence = AgenceDeVoyage()\nassert CarteHD.chargements == 0, "aucune carte chargée tant que personne n'affiche"\naria = Hero("Aria", 50, "Village")\nassert agence.voyager(aria, "Port-Lumière") == "Aria arrive à Port-Lumière [Carte HD de Port-Lumière]", "premier voyage"\nassert agence.voyager(aria, "Montagnes") == "Aria n'a pas assez d'or pour aller à Montagnes", "pas assez d'or"\nassert (aria.or_, aria.lieu) == (30, "Port-Lumière"), "rien ne change sans or"\nassert CarteHD.chargements == 1, "une seule carte chargée"\np = ProxyCarte("Désert"); p.afficher(); p.afficher()\nassert CarteHD.chargements == 2, "le proxy ne charge sa carte qu'une fois"`, need: ["self._carte is None"], why: "Le proxy retarde le chargement ; la façade cache tout l'enchaînement derrière voyager." },
        { t: "qcm", q: "Combien de `CarteHD` sont chargées après la création de l'agence, avant tout voyage ?", o: ["0", "1", "2", "Une par destination"], a: 0, why: "L'agence crée des ProxyCarte légers ; la vraie carte n'est chargée qu'au premier afficher()." },
      ],
    },
    {
      id: "j5b-bridge",
      title: "Aperçu : Bridge, le pont entre deux hiérarchies",
      learn: [
        "**Le problème** : deux dimensions qui varient indépendamment : des sorts (feu, glace, foudre) et des affichages (terminal, graphique). Par héritage : `SortFeuTerminal`, `SortFeuGraphique`… **3 × 2 = 6 classes**.",
        "**La solution** : séparer les deux hiérarchies et les relier par **composition** : un `Sort` **A un** `Rendu`. **3 + 2 = 5 classes**, et toutes les combinaisons gratuites : `SortDeFeu(rendu=RenduTerminal())` ; le sort décide QUOI, le rendu COMMENT.",
        "C'est encore « préférez la composition à l'héritage », appliqué à **deux axes de variation** ; un cousin du Decorator, en version deux familles. À retenir pour le contrôle : « **deux axes de variation** » ou « **3 × 2 classes** » dans l'énoncé = **Bridge**.",
      ],
      code: `class RenduTerminal:
    def afficher(self, effet):
        return f"[terminal] {effet}"

class RenduGraphique:
    def afficher(self, effet):
        return f"<écran> {effet}"

class Sort:
    def __init__(self, rendu):
        self.rendu = rendu              # le « pont » : un Sort A un Rendu
    def lancer(self):
        return self.rendu.afficher(self.effet())

class SortDeFeu(Sort):
    def effet(self):
        return "une boule de feu jaillit"

class SortDeGlace(Sort):
    def effet(self):
        return "le sol gèle"

print(SortDeFeu(RenduTerminal()).lancer())
print(SortDeGlace(RenduGraphique()).lancer())`,
      retiens: "Bridge : deux axes de variation reliés par composition (un Sort A un Rendu) : 3 + 2 classes au lieu de 3 × 2.",
      keys: [["Bridge", "Séparer deux hiérarchies qui varient indépendamment et les relier par composition (3 + 2 classes au lieu de 3 × 2)."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q8 · Deux dimensions qui varient (sorts × rendus) : quel pattern évite 3 × 2 classes ?", o: ["Bridge", "Facade", "Singleton", "Proxy"], a: 0, why: "Bridge sépare les deux hiérarchies et les relie par composition." },
        { t: "qcm", q: "Avec 4 sorts et 3 rendus, combien de classes avec Bridge (sans compter les bases) ?", o: ["12", "7", "4", "3"], a: 1, why: "4 + 3 = 7, contre 4 × 3 = 12 par héritage." },
        { t: "qcm", q: "Dans le Bridge du cours, qui décide QUOI et qui décide COMMENT ?", o: ["Le rendu décide quoi, le sort comment", "Le sort décide quoi (l'effet), le rendu comment (l'affichage)", "Le client décide tout", "Le Singleton décide"], a: 1, why: "Chaque hiérarchie porte un seul axe de variation." },
      ],
    },
    {
      id: "j5b-qui-fait-quoi",
      title: "Qui fait quoi ? Choisir son pattern de structure",
      learn: [
        "**Adapter** : une AUTRE interface, celle qu'attend le client ; faire cohabiter deux interfaces incompatibles (`ArcadeCloudAPI → TableauDesScores`). **Decorator** : la MÊME interface ; ajouter des comportements cumulables (`EnchantementDeFeu(epee)`). **Composite** : la MÊME interface ; traiter un groupe comme un élément (`GroupeDeMonstres`). **Proxy** : la MÊME interface ; contrôler l'accès (`CatalogueEnCache`). **Facade** : une interface NOUVELLE, plus simple ; simplifier un sous-système (`Aventure`).",
        "**Le réflexe au contrôle : d'abord l'interface (même ? autre ? plus simple ?), puis l'intention.** Deux questions, et le pattern est identifié. « Deux dimensions varient indépendamment » → **Bridge**.",
        "En cas de doute : **commencez sans pattern**. Quand la douleur apparaît (sous-classes qui explosent, `isinstance` partout, imports en rafale), le bon pattern se désigne tout seul.",
      ],
      retiens: "D'abord l'interface (même, autre, plus simple), puis l'intention (traduire, enrichir, regrouper, filtrer, simplifier).",
      ex: [
        { t: "qcm", q: "Votre jeu doit relire les sauvegardes de l'ancienne version 0.3, dont le format ne correspond plus du tout au nouveau moteur.", o: ["Adapter", "Composite", "Proxy", "Bridge"], a: 0, why: "On traduit un format existant vers l'interface attendue par le nouveau moteur." },
        { t: "qcm", q: "Une quête contient des étapes… et des sous-quêtes qui contiennent elles-mêmes des étapes. La progression totale doit se calculer d'un appel.", o: ["Decorator", "Composite", "Facade", "Adapter"], a: 1, why: "Un arbre de quêtes et d'étapes, traitées de la même façon : Composite." },
        { t: "qcm", q: "Quelle interface offre une Facade ?", o: ["La même que l'objet enveloppé", "Une autre, imposée par le client", "Une interface nouvelle, plus simple", "Aucune"], a: 2, why: "La façade invente une porte d'entrée simplifiée." },
        { t: "qcm", q: "Les illustrations des cartes pèsent 40 Mo : il ne faut les charger que si le joueur ouvre réellement la carte.", o: ["Proxy virtuel", "Decorator", "Composite", "Adapter"], a: 0, why: "Création paresseuse de l'objet coûteux : proxy virtuel." },
      ],
    },
    {
      id: "j5b-quete",
      title: "Quête 5 · Équipement, hordes et scores",
      learn: [
        "PyQuest v0.5 : **1.** Adapter : `TableauEnMemoire`, puis `AdaptateurArcadeCloud` (+15 XP) ; **2.** Decorator : `ArmeDecorateur` et trois enchantements cumulables, **feu +4, givre +2, affûtée +15 % de critique** (+20) ; **3.** Composite : `GroupeDeMonstres`, imbricable, `combat()` doit fonctionner SANS modification (+25) ; **4.** Proxy : `CatalogueEnCache` (une seule requête par fiche) et `CatalogueProtege` (fiches secrètes au niveau 5) (+15) ; **5.** Facade : `Aventure` (+20) ; **6.** une démo complète (+5).",
        "Séquence « une horde attaque » : `combat()` ne voit qu'UN ennemi. Il appelle `recevoir_degats(12)` et `attaquer(hero)` comme au jour 2, sans savoir qu'un arbre entier s'exécute derrière. **L'appel descend, les retours remontent** : gob1 renvoie 6, la bande renvoie 6, l'orc renvoie 10, la horde additionne : **6 + 10 = 16** dégâts.",
        "Défi « enchantement vampirique » : il soigne le héros à chaque coup. Difficile avec un Decorator d'arme : **qui connaît le héros ?** Pas l'arme ! C'est l'amorce du bus d'événements de demain (Observer). Projet pour demain : diagramme de classes v1, un pattern de structure (une façade logique/affichage), au moins 5 tests, un jeu jouable.",
      ],
      retiens: "Le combat ne voit qu'un ennemi ; derrière, l'arbre délègue vers le bas et additionne en remontant.",
      ex: [
        { t: "qcm", q: "Dans la séquence de la quête, la horde contient une bande (gob1 encore debout, 6 dégâts) et un orc (10 dégâts). Que renvoie `horde.attaquer(hero)` ?", o: ["6", "10", "16", "22"], a: 2, why: "La bande renvoie 6, l'orc 10 : la horde additionne, 6 + 10 = 16." },
        { t: "qcm", q: "Pourquoi l'enchantement vampirique est-il difficile à écrire comme un Decorator d'arme ?", o: ["Parce que les décorateurs ne s'empilent pas", "Parce que l'arme ne connaît pas le héros qu'il faudrait soigner", "Parce que le vampirisme est un Singleton", "Parce qu'il faudrait un Builder"], a: 1, why: "Le décorateur enveloppe l'arme ; soigner le porteur demande un autre mécanisme (l'Observer du jour 6)." },
        { t: "qcm", q: "Étape 2 de la quête · L'enchantement « affûtée » modifie…", o: ["les dégâts (+4)", "les dégâts (+2)", "le critique (+15 %)", "le nom seulement"], a: 2, why: "Feu +4 dégâts, givre +2, affûtée +15 % de critique." },
      ],
    },
  ],
});
