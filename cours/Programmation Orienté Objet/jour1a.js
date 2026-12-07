/* Jour 1 (1/2) · Jour1.pptx, parties 01 à 03 : pourquoi la POO, classes et objets,
   encapsulation et propriétés. Entraînements 1 (la bourse du héros) et 2 (la jauge de mana). */
COURS.day("poo", {
  id: "j1a",
  label: "Jour 1 (1/2)",
  title: "Les objets en Python : classes et encapsulation",
  summary: "Pourquoi les dictionnaires et les fonctions ne suffisent plus, classe et objet, __init__ et self, attributs d'instance et de classe, invariants, conventions _ et __, @property.",
  bricks: [
    {
      id: "j1a-sans-objets",
      title: "Un jeu sans objets : ça marche… au début",
      learn: [
        "**Imagine une fiche de personnage en papier**, et à côté une liste de règles écrites sur une autre feuille. Rien ne relie la règle « attaquer » à la bonne fiche.",
        "C'est le premier PyQuest : le héros et le gobelin sont des **dictionnaires**, et `attaquer`, `soigner` sont des fonctions à part. Ça marche… mais quatre problèmes arrivent.",
        "**1. Rien ne protège les données** : n'importe quelle ligne peut écrire `gobelin[\"pv\"] = -50`, et `soigner(heros, 500)` donne 600 PV pour un maximum de 100.",
        "**2. Le bug silencieux** : le gobelin a une clé `\"degats\"`, mais `attaquer` lit `\"arme\"`. `get(\"arme\", 0)` renvoie 0 sans erreur : le gobelin devient inoffensif et personne ne le voit. **3. Pour évoluer** (un monstre volant, magique), il faudrait des `if` partout.",
      ],
      code: `heros = {"nom": "Aria", "pv": 100, "arme": 8}
gobelin = {"nom": "Gobelin", "pv": 30, "degats": 6}

def attaquer(attaquant, cible):
    cible["pv"] -= attaquant.get("arme", 0)

def soigner(perso, soin):
    perso["pv"] += soin           # aucune limite !

attaquer(gobelin, heros)          # le gobelin n'a pas d'arme
soigner(heros, 500)
print(heros["pv"])`,
      retiens: "Sans objets : données et fonctions séparées, aucune protection, bugs silencieux. La POO regroupe et protège.",
      keys: [["Bug silencieux", "Comportement faux sans aucune erreur affichée (ex. get(\"arme\", 0) qui renvoie 0)."]],
      ex: [
        { t: "qcm", code: `heros = {"nom": "Aria", "pv": 100, "arme": 8}\ngobelin = {"nom": "Gobelin", "pv": 30, "degats": 6}\n\ndef attaquer(attaquant, cible):\n    cible["pv"] -= attaquant.get("arme", 0)\n\nattaquer(gobelin, heros)\nprint(heros["pv"])`, q: "Prédis l'affichage.", o: ["`94`", "`100`", "Une erreur KeyError", "`92`"], a: 1, why: "Le gobelin n'a pas de clé \"arme\" : get renvoie 0, Aria ne perd rien. Aucune erreur : c'est le bug silencieux." },
        { t: "qcm", q: "Pourquoi `soigner(heros, 500)` est-il un problème dans la version sans objets ?", o: ["La fonction plante", "Rien ne limite les PV : le héros passe à 600 pour un maximum de 100", "Le dictionnaire est copié", "soigner n'existe pas"], a: 1, why: "Aucune règle ne protège les données : n'importe quelle ligne peut mettre le héros dans un état incohérent." },
        { t: "qcm", q: "Lequel n'est PAS un des problèmes cités du jeu sans objets ?", o: ["Données et fonctions séparées", "Aucune protection de l'état", "Des structures fragiles", "Le programme est trop lent"], a: 3, why: "Le cours cite : séparation, absence de protection, fragilité (bug silencieux) et difficulté à évoluer. Pas la vitesse." },
        { t: "fill", q: "Une erreur qui ne provoque aucun message mais donne un résultat faux est un bug ___.", a: ["silencieux"], why: "C'est le cas du gobelin qui a \"degats\" alors qu'attaquer lit \"arme\"." },
      ],
    },
    {
      id: "j1a-objet",
      title: "L'idée de l'objet : données + comportements",
      learn: [
        "**Pense à un robot de cuisine** : il contient ses réglages (vitesse, température) ET ses boutons (mixer, chauffer). Les données et les actions sont dans la même boîte.",
        "Un **objet**, c'est pareil. Il a un **état** : ses données, appelées **attributs** (nom, PV, arme). Il a des **comportements** : ses actions, appelées **méthodes** (attaquer, boire). Et il a une **identité** : deux gobelins identiques restent deux objets différents.",
        "On ne touche plus aux données soi-même : on **demande à l'objet** d'agir. `heros.boire(potion)` : c'est le héros qui sait faire, et qui vérifie lui-même de ne pas dépasser ses PV max.",
        "Cette idée s'appelle **« Tell, don't ask »** : dis-lui quoi faire, ne fais pas le travail à sa place. La POO repose sur 4 grandes idées (les 4 piliers) : encapsulation, abstraction, héritage, polymorphisme.",
      ],
      code: `heros.attaquer(gobelin)   # « Héros, attaque ce gobelin » : c'est LUI qui sait comment faire
heros.boire(potion)        # il vérifie lui-même qu'il a la potion et ne dépasse pas ses PV max`,
      brut: true,
      retiens: "Un objet = une identité + un état (attributs) + des comportements (méthodes). Tell, don't ask.",
      keys: [
        ["Identité", "Chaque objet est unique en mémoire, même avec les mêmes valeurs (id())."],
        ["État", "Les données de l'objet : ses attributs."],
        ["Comportements", "Les méthodes de l'objet, qui lisent et modifient son état."],
        ["Tell, don't ask", "Dire à l'objet quoi faire plutôt que lire ses données pour agir à sa place."],
        ["4 piliers de la POO", "Encapsulation, abstraction, héritage, polymorphisme."],
      ],
      ex: [
        { t: "qcm", q: "Quelles sont les trois caractéristiques d'un objet selon le cours ?", o: ["Une classe, une méthode, un attribut", "Une identité, un état, des comportements", "Un nom, un type, une valeur", "Un constructeur, un getter, un setter"], a: 1, why: "Identité (unique), état (attributs), comportements (méthodes)." },
        { t: "qcm", q: "Lequel respecte « Tell, don't ask » ?", o: ["`if heros.pv < 100: heros.pv += 20`", "`heros.boire(potion)`", "`heros.pv = min(100, heros.pv + 20)`", "`print(heros.pv)`"], a: 1, why: "On demande au héros d'agir ; c'est lui qui applique la règle du maximum. Les autres manipulent ses données de l'extérieur." },
        { t: "qcm", q: "Lequel n'est PAS un des 4 piliers de la POO ?", o: ["Encapsulation", "Héritage", "Compilation", "Polymorphisme"], a: 2, why: "Les 4 piliers : encapsulation, abstraction, héritage, polymorphisme." },
        { t: "fill", q: "Les données d'un objet (nom, PV, niveau…) forment son ___.", a: ["etat", "état"], why: "L'état évolue pendant la partie ; les méthodes le lisent et le modifient." },
      ],
    },
    {
      id: "j1a-classe-objet",
      title: "Classe et objet : le plan et les maisons",
      learn: [
        "**Imagine un plan d'architecte** et les maisons construites avec. Le plan est dessiné une fois ; chaque maison est réelle, avec ses propres meubles.",
        "La **classe** est le plan : `Monstre` dit qu'un monstre a un `nom`, des `pv`, des `degats`, et sait `attaquer`. L'**objet** (on dit aussi **instance**) est une maison : un vrai monstre, avec ses PV à lui.",
        "La classe elle-même n'a pas de PV. Ce sont les objets qui en ont, chacun les siens : `slime` 20 PV, `gob` 30, `orc` 60.",
        "Créer un objet s'appelle **instancier** : on appelle la classe comme une fonction, `slime = Monstre(\"Slime\", 20, 3)`. `type(slime)` dit de quelle classe il vient.",
      ],
      code: `class Monstre:
    def __init__(self, nom, pv, degats):
        self.nom = nom
        self.pv = pv
        self.degats = degats

slime = Monstre("Slime", 20, 3)
gobelin = Monstre("Gobelin", 30, 6)
print(type(slime).__name__, slime.pv, gobelin.pv)`,
      retiens: "Classe = le plan (écrit une fois) ; objet = un exemplaire avec ses propres valeurs. Instancier = créer un objet.",
      keys: [
        ["Classe", "Le plan, le type : décrit attributs et méthodes, écrite une fois."],
        ["Objet / instance", "Un exemplaire construit à partir de la classe, avec son propre état."],
        ["Instancier", "Créer un objet : Monstre(\"Slime\", 20, 3)."],
      ],
      ex: [
        { t: "qcm", q: "Où sont stockés les PV du slime ?", o: ["Dans la classe Monstre", "Dans l'objet slime", "Dans une variable globale", "Dans __init__"], a: 1, why: "La classe est le plan ; chaque objet a ses propres valeurs." },
        { t: "fill", q: "Créer un objet à partir d'une classe s'appelle ___.", a: ["instancier", "l'instanciation", "instanciation"], why: "slime = Monstre(\"Slime\", 20, 3) instancie la classe Monstre." },
        { t: "qcm", code: `class Monstre:\n    def __init__(self, nom, pv, degats):\n        self.nom = nom\n        self.pv = pv\n        self.degats = degats\n\norc = Monstre("Orc", 60, 10)\nprint(type(orc).__name__)`, q: "Prédis l'affichage.", o: ["`orc`", "`Monstre`", "`Orc`", "`object`"], a: 1, why: "type(orc) est la classe Monstre ; __name__ donne son nom." },
        { t: "py", q: "Crée les trois monstres du schéma du cours : `slime` (Slime, 20 PV, 3 dégâts), `gob` (Gobelin, 30, 6) et `orc` (Orc, 60, 10).", start: `class Monstre:\n    def __init__(self, nom, pv, degats):\n        self.nom = nom\n        self.pv = pv\n        self.degats = degats\n`, sol: `class Monstre:\n    def __init__(self, nom, pv, degats):\n        self.nom = nom\n        self.pv = pv\n        self.degats = degats\n\nslime = Monstre("Slime", 20, 3)\ngob = Monstre("Gobelin", 30, 6)\norc = Monstre("Orc", 60, 10)`, tests: `for m, attendu in [(slime, ("Slime", 20, 3)), (gob, ("Gobelin", 30, 6)), (orc, ("Orc", 60, 10))]:\n    assert isinstance(m, Monstre), "chaque monstre doit être une instance de Monstre"\n    assert (m.nom, m.pv, m.degats) == attendu, f"attendu {attendu}, obtenu {(m.nom, m.pv, m.degats)}"`, why: "Trois objets, une seule classe : chacun a ses propres valeurs." },
      ],
    },
    {
      id: "j1a-init-self",
      title: "Notre première classe : le héros",
      learn: [
        "**Pense au formulaire d'inscription** qu'on remplit à l'arrivée dans un club : nom, âge… Chaque nouveau membre commence par là.",
        "`__init__` est ce formulaire. Python l'appelle **tout seul à la création** d'un objet, pour lui donner son état de départ. Le nom de la classe s'écrit en **PascalCase** : `Hero`, `MonstreVolant`.",
        "`self` veut dire **« l'objet qu'on est en train de créer »**. `self.nom = nom` range le nom reçu dans **cet** objet. `self.pv` et `self.xp` ne viennent pas des paramètres : tout héros démarre avec tous ses PV et 0 XP. `pv_max=100` est une valeur par défaut.",
        "Une **méthode** est une fonction écrite dans la classe ; son premier paramètre est toujours `self`. (Détail : on appelle `__init__` « constructeur », mais c'est `__new__` qui fabrique vraiment l'objet.)",
      ],
      code: `class Hero:
    def __init__(self, nom, pv_max=100):
        self.nom = nom            # attributs d'instance
        self.pv_max = pv_max
        self.pv = pv_max
        self.xp = 0

    def recevoir_degats(self, degats):
        self.pv -= degats

    def est_vivant(self):
        return self.pv > 0`,
      retiens: "__init__ prépare l'état de départ ; self.x = … crée un attribut propre à l'objet ; une méthode a self en premier.",
      keys: [
        ["__init__", "Méthode appelée automatiquement à la création : prépare l'état de départ."],
        ["self", "L'objet en cours, premier paramètre de toute méthode."],
        ["PascalCase", "Convention de nom des classes : Hero, CompteBancaire."],
        ["__new__", "Méthode qui crée réellement l'objet ; __init__ ne fait que l'initialiser."],
      ],
      ex: [
        { t: "qcm", q: "Quand `__init__` est-il appelé ?", o: ["Quand on appelle hero.__init__() soi-même", "Automatiquement, à la création de l'objet", "À la fin du programme", "À chaque appel de méthode"], a: 1, why: "Hero(\"Aria\") déclenche __init__ tout seul." },
        { t: "qcm", q: "Qui crée réellement l'objet, au sens strict ?", o: ["`__init__`", "`__new__`", "`self`", "`class`"], a: 1, why: "__new__ crée l'objet, __init__ l'initialise : « constructeur » est un abus de langage pour __init__." },
        { t: "qcm", q: "Dans la classe `Hero` du cours, d'où vient la valeur de départ de `self.xp` ?", o: ["D'un paramètre de __init__", "Elle est fixée à 0 dans __init__ : tout héros commence à 0 XP", "De la classe parente", "De pv_max"], a: 1, why: "pv et xp ne viennent pas des paramètres : ils sont calculés ou fixés dans __init__." },
        { t: "py", q: "Écris la classe `Hero` du cours : `__init__(self, nom, pv_max=100)` qui crée `nom`, `pv_max`, `pv` (égal à pv_max) et `xp` (0), plus les méthodes `recevoir_degats(degats)` et `est_vivant()`.", start: `class Hero:\n    pass\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self.pv = pv_max\n        self.xp = 0\n\n    def recevoir_degats(self, degats):\n        self.pv -= degats\n\n    def est_vivant(self):\n        return self.pv > 0`, tests: `a = Hero("Aria")\nassert (a.nom, a.pv_max, a.pv, a.xp) == ("Aria", 100, 100, 0), "Hero('Aria') : pv_max 100, pv 100, xp 0"\nb = Hero("Bob", 60)\nassert b.pv == 60, "Hero('Bob', 60) doit avoir 60 PV"\na.recevoir_degats(30)\nassert a.pv == 70 and a.est_vivant() is True, "après 30 dégâts : 70 PV, vivant"\na.recevoir_degats(70)\nassert a.est_vivant() is False, "à 0 PV, le héros n'est plus vivant"`, need: ["def __init__(self", "pv_max=100"], why: "pv part de pv_max, xp part de 0 : ils ne sont pas des paramètres." },
      ],
    },
    {
      id: "j1a-utiliser",
      title: "Créer et utiliser un objet",
      learn: [
        "`Hero(\"Aria\")` crée un héros. Python appelle `__init__` avec `nom = \"Aria\"` et `pv_max = 100` (la valeur par défaut).",
        "`aria.recevoir_degats(30)` : on **demande à Aria d'agir**. Ses PV passent de 100 à 70. `aria.est_vivant()` : les parenthèses **lancent** la méthode, qui renvoie `True` (70 > 0).",
        "**Chaque objet a son propre état**, comme chaque joueur a sa propre fiche. Bob a 60 PV, Aria en a toujours 70 : blesser l'un ne change rien à l'autre.",
      ],
      code: `class Hero:
    def __init__(self, nom, pv_max=100):
        self.nom = nom
        self.pv_max = pv_max
        self.pv = pv_max
        self.xp = 0
    def recevoir_degats(self, degats):
        self.pv -= degats
    def est_vivant(self):
        return self.pv > 0

aria = Hero("Aria")
aria.recevoir_degats(30)
print(aria.nom, aria.pv, aria.est_vivant())
bob = Hero("Bob", 60)
print(bob.pv, aria.pv)`,
      retiens: "On demande à l'objet d'agir (objet.methode()) ; chaque objet garde son propre état.",
      ex: [
        { t: "qcm", code: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv = pv_max\n    def recevoir_degats(self, degats):\n        self.pv -= degats\n\naria = Hero("Aria")\nbob = Hero("Bob", 60)\naria.recevoir_degats(30)\nprint(bob.pv, aria.pv)`, q: "Prédis l'affichage.", o: ["`60 70`", "`30 70`", "`60 100`", "`70 70`"], a: 0, why: "Bob garde ses 60 PV : seule Aria a reçu les dégâts (100 − 30 = 70)." },
        { t: "qcm", code: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv = pv_max\n    def est_vivant(self):\n        return self.pv > 0\n\naria = Hero("Aria")\nprint(aria.nom, aria.pv, aria.est_vivant())`, q: "Prédis l'affichage.", o: ["`Aria 100 True`", "`aria 100 True`", "`Aria 100`", "`Aria pv_max True`"], a: 0, why: "pv_max prend la valeur par défaut 100 ; est_vivant() renvoie True." },
        { t: "py", q: "Avec la classe `Hero` fournie, crée `aria` (100 PV) et `bob` (60 PV), inflige 30 dégâts à Aria, puis affiche exactement `Aria 70 True` puis `60 70` (deux lignes).", start: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self.pv = pv_max\n    def recevoir_degats(self, degats):\n        self.pv -= degats\n    def est_vivant(self):\n        return self.pv > 0\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self.pv = pv_max\n    def recevoir_degats(self, degats):\n        self.pv -= degats\n    def est_vivant(self):\n        return self.pv > 0\n\naria = Hero("Aria")\naria.recevoir_degats(30)\nprint(aria.nom, aria.pv, aria.est_vivant())\nbob = Hero("Bob", 60)\nprint(bob.pv, aria.pv)`, out: "Aria 70 True\n60 70", need: ["recevoir_degats(30)", "est_vivant()"], ban: ["aria.pv = 70", "aria.pv -="], why: "On passe par la méthode recevoir_degats, pas par une modification directe de pv." },
      ],
    },
    {
      id: "j1a-self",
      title: "Le mystère de self",
      learn: [
        "`self` n'a rien de magique : c'est **l'objet à gauche du point**. Quand tu écris `aria.recevoir_degats(30)`, Python le traduit en `Hero.recevoir_degats(aria, 30)`. Dans la méthode, `self` vaut donc `aria`.",
        "**Erreur 1 : oublier** `self` **dans la définition.** `def recevoir_degats(degats):` donne `TypeError: takes 1 positional argument but 2 were given`, car Python envoie l'objet ET les dégâts.",
        "**Erreur 2 : oublier** `self.` **devant l'attribut.** `pv -= degats` donne `UnboundLocalError: cannot access local variable 'pv'` : Python cherche une variable locale `pv` qui n'existe pas.",
        "**Erreur 3 : oublier les parenthèses.** `if aria.est_vivant:` est **toujours vrai**, car on teste la méthode elle-même, pas sa réponse.",
      ],
      code: `class Hero:
    def __init__(self, nom):
        self.nom = nom
        self.pv = 100
    def recevoir_degats(self, degats):
        self.pv -= degats

aria = Hero("Aria")
Hero.recevoir_degats(aria, 30)   # exactement ce que fait aria.recevoir_degats(30)
print(aria.pv)`,
      retiens: "aria.methode(x) = Classe.methode(aria, x) : self est l'objet, passé automatiquement.",
      keys: [["self (convention)", "Nom du premier paramètre d'une méthode : l'objet, passé automatiquement. Ce n'est pas un mot-clé."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q1 · À quoi sert `self` dans une méthode ?", o: ["À appeler la classe mère", "À désigner l'objet courant", "À rendre la méthode privée", "C'est un mot-clé obligatoire de Python"], a: 1, why: "self est l'objet sur lequel on appelle la méthode, passé automatiquement en 1er argument (ce n'est même pas un mot-clé)." },
        { t: "qcm", code: `class Hero:\n    def __init__(self):\n        self.pv = 100\n    def recevoir_degats(degats):\n        self.pv -= degats\n\nHero().recevoir_degats(10)`, q: "Prédis ce qui se passe.", o: ["Les PV passent à 90", "Une erreur TypeError", "Une erreur NameError", "Une erreur UnboundLocalError"], a: 1, why: "Oubli de self : Python passe l'objet ET 10, mais la méthode n'attend qu'un argument (« takes 1 positional argument but 2 were given »)." },
        { t: "qcm", code: `class Hero:\n    def __init__(self):\n        self.pv = 100\n    def recevoir_degats(self, degats):\n        pv -= degats\n\nHero().recevoir_degats(10)`, q: "Prédis ce qui se passe.", o: ["Les PV passent à 90", "Une erreur UnboundLocalError", "Une erreur TypeError", "Rien, sans erreur"], a: 1, why: "Sans self., pv est une variable locale, lue avant d'avoir une valeur : UnboundLocalError." },
        { t: "qcm", code: `class Hero:\n    def __init__(self):\n        self.pv = 0\n    def est_vivant(self):\n        return self.pv > 0\n\naria = Hero()\nif aria.est_vivant:\n    print("vivant")\nelse:\n    print("mort")`, q: "Prédis l'affichage (piège).", o: ["`mort`", "`vivant`", "Une erreur TypeError", "Rien"], a: 1, why: "Sans parenthèses, on teste la méthode elle-même, qui est toujours vraie. Il fallait aria.est_vivant()." },
        { t: "fill", q: "`aria.recevoir_degats(30)` est traduit par Python en `Hero.recevoir_degats(___, 30)`.", a: ["aria"], why: "L'objet devient le premier argument : self." },
      ],
    },
    {
      id: "j1a-attr-classe",
      title: "Attributs d'instance et attributs de classe",
      learn: [
        "**Imagine une classe d'école.** Chaque élève a sa propre trousse (à lui seul). Le tableau au mur, lui, est le même pour tous.",
        "Un **attribut d'instance** (`self.xp`, créé dans `__init__`) est la trousse : chaque objet a sa propre valeur.",
        "Un **attribut de classe** (écrit dans la classe, hors des méthodes) est le tableau : **une seule valeur, partagée par tous**. Parfait pour une constante (`XP_PAR_NIVEAU = 100`) ou un compteur (`nb_heros`).",
        "Pour changer le compteur commun, on passe **par la classe** : `Hero.nb_heros += 1`. Avec `self.nb_heros += 1`, on créerait une valeur à part dans l'objet. En lecture, `aria.nb_heros` marche : Python cherche dans l'objet, puis dans la classe.",
      ],
      code: `class Hero:
    nb_heros = 0                  # attribut de CLASSE : partagé
    XP_PAR_NIVEAU = 100           # constante de classe

    def __init__(self, nom):
        self.nom = nom            # attribut d'INSTANCE : propre
        self.xp = 0
        Hero.nb_heros += 1

aria, bob = Hero("Aria"), Hero("Bob")
print(Hero.nb_heros, aria.nb_heros)
print(Hero.XP_PAR_NIVEAU)`,
      retiens: "self.x : propre à chaque objet. Attribut de classe : partagé ; on le modifie par la classe (Hero.x).",
      keys: [
        ["Attribut d'instance", "self.x, créé dans __init__ : chaque objet a sa valeur."],
        ["Attribut de classe", "Défini dans la classe hors des méthodes : une seule valeur partagée."],
      ],
      ex: [
        { t: "qcm", code: `class Hero:\n    nb_heros = 0\n    def __init__(self, nom):\n        self.nom = nom\n        Hero.nb_heros += 1\n\naria, bob = Hero("Aria"), Hero("Bob")\nprint(Hero.nb_heros, aria.nb_heros)`, q: "Prédis l'affichage.", o: ["`2 2`", "`2 1`", "`1 1`", "`2 0`"], a: 0, why: "Un seul compteur partagé ; aria.nb_heros le lit dans la classe." },
        { t: "qcm", code: `class Hero:\n    nb_heros = 0\n    def __init__(self):\n        self.nb_heros += 1\n\nHero(); Hero()\nprint(Hero.nb_heros)`, q: "Prédis l'affichage (piège).", o: ["`2`", "`0`", "`1`", "Une erreur AttributeError"], a: 1, why: "self.nb_heros += 1 lit 0 dans la classe puis crée un attribut d'INSTANCE à 1. Le compteur de la classe reste à 0." },
        { t: "fill", q: "Pour modifier un compteur partagé, on écrit `___.nb_heros += 1` (par la classe, pas par self).", a: ["Hero"], why: "Passer par la classe modifie la valeur commune." },
        { t: "py", q: "Ajoute à `Monstre` un attribut de classe `nb_monstres` qui compte les monstres créés, et une constante de classe `PV_MAX = 200`.", start: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom = nom\n        self.pv = pv\n`, sol: `class Monstre:\n    nb_monstres = 0\n    PV_MAX = 200\n\n    def __init__(self, nom, pv):\n        self.nom = nom\n        self.pv = pv\n        Monstre.nb_monstres += 1`, tests: `depart = Monstre.nb_monstres\ns, g = Monstre("Slime", 20), Monstre("Gobelin", 30)\nassert Monstre.nb_monstres == depart + 2, "nb_monstres doit augmenter à chaque création"\nassert s.nb_monstres == Monstre.nb_monstres, "le compteur doit être lu dans la classe (pas d'attribut d'instance)"\nassert Monstre.PV_MAX == 200, "PV_MAX doit valoir 200"\nassert "nb_monstres" not in vars(s), "n'utilise pas self.nb_monstres : passe par Monstre.nb_monstres"`, need: ["Monstre.nb_monstres += 1"], why: "Monstre.nb_monstres += 1 modifie la valeur commune ; self.nb_monstres créerait un attribut par objet." },
      ],
    },
    {
      id: "j1a-liste-partagee",
      title: "Le piège de la liste partagée",
      learn: [
        "**Imagine un seul sac à dos pour toute la classe**, que chacun croit être le sien. Tom y met son épée… et Léa la retrouve dans « son » sac.",
        "C'est ce qui arrive avec `class Sac: objets = []` : `objets` est un attribut de classe, donc il n'existe **qu'une seule liste**, partagée par tous les sacs. `s1.objets.append(\"épée\")` modifie cette liste commune : `s2` « reçoit » l'épée.",
        "La correction : créer la liste dans `__init__` avec `self.objets = []`. Chaque sac a alors la sienne.",
        "**La règle** : pas de liste, de dictionnaire ni de set en attribut de classe, sauf si le partage est voulu. On retrouvera ce piège avec les dataclasses.",
      ],
      code: `class Sac:
    objets = []                # PIÈGE : une seule liste pour tous !

s1, s2 = Sac(), Sac()
s1.objets.append("épée")
print(s2.objets)

class SacCorrige:
    def __init__(self):
        self.objets = []       # une liste par objet

s3, s4 = SacCorrige(), SacCorrige()
s3.objets.append("épée")
print(s4.objets)`,
      retiens: "Jamais de liste (dict, set) en attribut de classe : crée-la dans __init__ avec self.",
      ex: [
        { t: "qcm", code: `class Sac:\n    objets = []\n\ns1, s2 = Sac(), Sac()\ns1.objets.append(1)\nprint(s2.objets)`, q: "Boss de fin Q2 · Prédis l'affichage.", o: ["`[]`", "`[1]`", "`None`", "Une erreur AttributeError"], a: 1, why: "objets est un attribut de classe : une seule liste partagée par tous les objets. Il faut la créer dans __init__." },
        { t: "qcm", q: "Pourquoi `s1.objets.append(\"épée\")` ne crée-t-il pas d'attribut d'instance sur s1 ?", o: ["append est interdit sur un attribut", "On ne fait pas d'affectation : on modifie la liste trouvée dans la classe", "Les listes sont immuables", "Python copie la liste automatiquement"], a: 1, why: "Seule une affectation (s1.objets = …) créerait un attribut d'instance ; append modifie l'objet existant, partagé." },
        { t: "py", q: "Corrige `Equipe` pour que chaque équipe ait **sa propre** liste de membres.", start: `class Equipe:\n    membres = []\n\n    def ajouter(self, nom):\n        self.membres.append(nom)\n`, sol: `class Equipe:\n    def __init__(self):\n        self.membres = []\n\n    def ajouter(self, nom):\n        self.membres.append(nom)`, tests: `a, b = Equipe(), Equipe()\na.ajouter("Aria")\nassert a.membres == ["Aria"], "l'équipe a doit contenir Aria"\nassert b.membres == [], "l'équipe b doit rester vide : chaque équipe a sa liste"`, need: ["self.membres = []"], why: "La liste créée dans __init__ est neuve pour chaque objet." },
      ],
    },
    {
      id: "j1a-methodes-etat",
      title: "Des méthodes qui font évoluer l'objet",
      learn: [
        "Une méthode peut faire trois choses : **lire** l'état, le **modifier**, et **renvoyer** une réponse. `gagner_xp` fait les trois.",
        "Le niveau se calcule avec `self.xp // Hero.XP_PAR_NIVEAU + 1`. Le `//` est la division entière (sans virgule) : 60 // 100 = 0, donc niveau 1 ; 120 // 100 = 1, donc niveau 2.",
        "Premier appel (60 XP) : pas de nouveau niveau, la méthode renvoie `False`. Deuxième appel (120 XP) : niveau 2, elle renvoie `True`.",
        "La règle du jeu vit **à côté des données** : impossible de l'oublier ailleurs. La **docstring** (le texte entre `\"\"\"` sous le `def`) décrit la méthode ; VS Code l'affiche au survol.",
      ],
      code: `class Hero:
    XP_PAR_NIVEAU = 100

    def __init__(self, nom):
        self.nom = nom
        self.niveau = 1
        self.xp = 0

    def gagner_xp(self, points):
        """Renvoie True si le héros monte de niveau."""
        self.xp += points
        nouveau = self.xp // Hero.XP_PAR_NIVEAU + 1
        if nouveau > self.niveau:
            self.niveau = nouveau
            return True
        return False

aria = Hero("Aria")
print(aria.gagner_xp(60), aria.gagner_xp(60), aria.niveau)`,
      retiens: "Une méthode peut lire, modifier et renvoyer : la règle vit avec les données.",
      keys: [["Docstring", "Chaîne \"\"\"…\"\"\" sous le def qui décrit la méthode (affichée au survol)."]],
      ex: [
        { t: "qcm", code: `class Hero:\n    XP_PAR_NIVEAU = 100\n    def __init__(self):\n        self.niveau = 1\n        self.xp = 0\n    def gagner_xp(self, points):\n        self.xp += points\n        nouveau = self.xp // Hero.XP_PAR_NIVEAU + 1\n        if nouveau > self.niveau:\n            self.niveau = nouveau\n            return True\n        return False\n\naria = Hero()\nprint(aria.gagner_xp(60), aria.gagner_xp(60), aria.niveau)`, q: "Prédis l'affichage.", o: ["`False True 2`", "`True True 2`", "`False False 1`", "`False True 1`"], a: 0, why: "60 XP : niveau 1, False ; 120 XP : 120 // 100 + 1 = 2, True ; niveau 2." },
        { t: "qcm", code: `class Hero:\n    XP_PAR_NIVEAU = 100\n    def __init__(self):\n        self.niveau = 1\n        self.xp = 0\n    def gagner_xp(self, points):\n        self.xp += points\n        nouveau = self.xp // Hero.XP_PAR_NIVEAU + 1\n        if nouveau > self.niveau:\n            self.niveau = nouveau\n            return True\n        return False\n\nh = Hero()\nh.gagner_xp(250)\nprint(h.niveau)`, q: "Prédis l'affichage.", o: ["`2`", "`3`", "`25`", "`1`"], a: 1, why: "250 // 100 + 1 = 3 : on peut sauter plusieurs niveaux d'un coup." },
        { t: "py", q: "Ajoute à `Hero` la méthode `gagner_xp(points)` du cours : elle ajoute les points, recalcule le niveau (`xp // XP_PAR_NIVEAU + 1`) et renvoie `True` si le héros monte de niveau, `False` sinon.", start: `class Hero:\n    XP_PAR_NIVEAU = 100\n\n    def __init__(self, nom):\n        self.nom = nom\n        self.niveau = 1\n        self.xp = 0\n`, sol: `class Hero:\n    XP_PAR_NIVEAU = 100\n\n    def __init__(self, nom):\n        self.nom = nom\n        self.niveau = 1\n        self.xp = 0\n\n    def gagner_xp(self, points):\n        """Renvoie True si le héros monte de niveau."""\n        self.xp += points\n        nouveau = self.xp // Hero.XP_PAR_NIVEAU + 1\n        if nouveau > self.niveau:\n            self.niveau = nouveau\n            return True\n        return False`, tests: `h = Hero("Aria")\nassert h.gagner_xp(60) is False and h.niveau == 1, "60 XP : pas de niveau gagné"\nassert h.gagner_xp(60) is True and h.niveau == 2, "120 XP : niveau 2, renvoie True"\nassert h.gagner_xp(10) is False and h.xp == 130, "130 XP : toujours niveau 2"\nassert h.gagner_xp(200) is True and h.niveau == 4, "330 XP : niveau 4"`, need: ["//"], why: "Lire (self.xp), modifier (self.xp, self.niveau), renvoyer (True/False)." },
      ],
    },
    {
      id: "j1a-bourse",
      title: "Entraînement 1 · La bourse du héros",
      learn: [
        "Entraînement ★☆☆ : une classe `Bourse` qui gère l'or du héros. Résultat attendu : `Bourse(50)`, puis `ajouter(30)` donne 80 ; `depenser(100)` renvoie `False` (pas assez) ; `depenser(20)` renvoie `True`. Avec une autre bourse de 10, `Bourse.total_en_jeu` vaut 70.",
        "Il faut : un attribut d'instance `or_` (le `_` final évite le mot réservé `or`), des méthodes qui changent l'or et renvoient vrai/faux, et un attribut de classe `total_en_jeu` qui additionne l'or de toutes les bourses.",
        "L'énoncé ajoute des gardes : `Bourse(-5)`, `ajouter(0)` et `depenser(-1)` lèvent une `ValueError`. **Un montant absurde est une erreur. Manquer d'or n'en est pas une** : `depenser` renvoie simplement `False`.",
      ],
      code: `b = Bourse(50)
b.ajouter(30)
print(b.or_)            # 80
print(b.depenser(100))  # False
print(b.depenser(20))   # True
autre = Bourse(10)
print(Bourse.total_en_jeu)  # 70`,
      brut: true,
      retiens: "Instance pour l'or de chaque bourse, classe pour le total commun ; chaque méthode met les deux à jour.",
      ex: [
        { t: "qcm", q: "Pourquoi l'attribut s'appelle-t-il `or_` et pas `or` ?", o: ["Par convention privée", "`or` est un mot-clé de Python : il ne peut pas servir de nom", "Pour le rendre lecture seule", "C'est un attribut de classe"], a: 1, why: "Le _ final est la convention pour éviter un mot réservé (or, class, type…)." },
        { t: "qcm", q: "Après `depenser(100)` sur une bourse de 80 qui renvoie `False`, que doit valoir `or_` ?", o: ["`-20`", "`80`", "`0`", "`100`"], a: 1, why: "Une dépense refusée ne doit rien changer : l'objet reste dans un état valide." },
        { t: "qcm", q: "D'après l'énoncé, que doit faire `b.ajouter(0)` ?", o: ["Ne rien faire", "Lever une `ValueError` : le montant doit être strictement positif", "Renvoyer `False`", "Vider la bourse"], a: 1, why: "Un montant nul ou négatif est une erreur de l'appelant : on la signale par ValueError. depenser, lui, renvoie False quand l'or manque : ce n'est pas une erreur, juste un refus." },
        { t: "py", q: "Énoncé `ex1_bourse.py` · Écris `Bourse(or_initial=0)` : attribut `or_` ; un montant initial négatif lève `ValueError` ; `ajouter(montant)` exige un montant strictement positif (sinon `ValueError`) ; `depenser(montant)` lève `ValueError` si le montant est négatif, renvoie `True` et retire l'or si c'est possible, sinon `False` sans rien changer ; l'attribut de classe `total_en_jeu` suit l'or de toutes les bourses.", start: `class Bourse:\n    total_en_jeu = 0  # attribut de classe\n\n    def __init__(self, or_initial=0):\n        pass\n\n    def ajouter(self, montant):\n        pass\n\n    def depenser(self, montant):\n        pass\n`, sol: `class Bourse:\n    total_en_jeu = 0  # attribut de classe\n\n    def __init__(self, or_initial=0):\n        if or_initial < 0:\n            raise ValueError("montant initial négatif")\n        self.or_ = or_initial\n        Bourse.total_en_jeu += or_initial\n\n    def ajouter(self, montant):\n        if montant <= 0:\n            raise ValueError("le montant doit être positif")\n        self.or_ += montant\n        Bourse.total_en_jeu += montant\n\n    def depenser(self, montant):\n        if montant < 0:\n            raise ValueError("montant négatif")\n        if montant > self.or_:\n            return False\n        self.or_ -= montant\n        Bourse.total_en_jeu -= montant\n        return True`, tests: `depart = Bourse.total_en_jeu\nb = Bourse(50)\nb.ajouter(30)\nassert b.or_ == 80, "après ajouter(30), or_ doit valoir 80"\nassert b.depenser(100) is False and b.or_ == 80, "depenser(100) doit renvoyer False sans rien changer"\nassert b.depenser(20) is True and b.or_ == 60, "depenser(20) doit renvoyer True et laisser 60"\nautre = Bourse(10)\nassert Bourse.total_en_jeu - depart == 70, "total_en_jeu doit suivre tout l'or : 60 + 10 = 70"\nassert Bourse().or_ == 0, "Bourse() doit démarrer à 0"\nfor nom, mauvais in (("Bourse(-5)", lambda: Bourse(-5)), ("ajouter(0)", lambda: b.ajouter(0)), ("depenser(-1)", lambda: b.depenser(-1))):\n    try:\n        mauvais()\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(nom + " doit lever ValueError")`, need: ["Bourse.total_en_jeu", "raise ValueError"], why: "Chaque mouvement d'or met à jour la bourse ET le total partagé ; les montants absurdes sont refusés dès l'entrée." },
      ],
    },
    {
      id: "j1a-invariant",
      title: "Encapsulation : garantir un invariant",
      learn: [
        "**Imagine un compte en banque.** Tu ne peux pas ouvrir le coffre et écrire « −40 € » toi-même : tu passes par le guichet, qui vérifie chaque opération.",
        "L'**encapsulation**, c'est ça : l'objet est **responsable de ses données**. Sans elle, tout le monde peut écrire `aria.pv = -40`, `aria.pv = 9999`, ou même `aria.pv = \"beaucoup\"`.",
        "Avec elle, les PV sont rangés dans `_pv`, et seules deux méthodes y touchent. Elles font respecter un **invariant** : une règle toujours vraie, ici « les PV restent entre 0 et `pv_max` ». `max(0, …)` bloque en bas, `min(self.pv_max, …)` bloque en haut.",
        "À retenir : on ne laisse pas toucher aux données brutes ; on offre des **actions** qui respectent les règles. Il suffit alors de vérifier deux méthodes pour être sûr de la règle.",
      ],
      code: `class Hero:
    def __init__(self, nom):
        self.nom = nom
        self.pv_max = 100
        self._pv = 100

    def recevoir_degats(self, degats):
        self._pv = max(0, self._pv - degats)

    def soigner(self, soin):
        self._pv = min(self.pv_max, self._pv + soin)

aria = Hero("Aria")
aria.recevoir_degats(140)
print(aria._pv)
aria.soigner(9999)
print(aria._pv)`,
      retiens: "Un objet reste toujours valide : on expose des comportements qui respectent les invariants, pas les données brutes.",
      keys: [
        ["Encapsulation", "L'objet est responsable de ses données : seules ses méthodes modifient son état."],
        ["Invariant", "Règle toujours vraie pour l'objet (ex. 0 <= pv <= pv_max)."],
      ],
      ex: [
        { t: "qcm", code: `class Hero:\n    def __init__(self):\n        self.pv_max = 100\n        self._pv = 100\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\naria = Hero()\naria.recevoir_degats(140)\nprint(aria._pv)`, q: "Prédis l'affichage.", o: ["`-40`", "`0`", "`100`", "`140`"], a: 1, why: "100 − 140 = −40, ramené à 0 par max(0, …)." },
        { t: "qcm", q: "Qu'est-ce qu'un invariant ?", o: ["Une variable qui ne change jamais de valeur", "Une règle toujours vraie pour l'objet, que ses méthodes garantissent", "Un attribut de classe", "Une constante en majuscules"], a: 1, why: "Ex. « 0 <= pv <= pv_max » : les PV changent, mais la règle reste vraie." },
        { t: "fill", q: "L'idée que l'objet est responsable de ses propres données s'appelle l'___.", a: ["encapsulation"], why: "Premier des 4 piliers de la POO." },
        { t: "py", q: "Complète `Hero` : `recevoir_degats` ne descend jamais sous 0, et `soigner` ne dépasse jamais `pv_max` (utilise `max` et `min`).", start: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    def recevoir_degats(self, degats):\n        self._pv -= degats\n\n    def soigner(self, soin):\n        self._pv += soin\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\n    def soigner(self, soin):\n        self._pv = min(self.pv_max, self._pv + soin)`, tests: `h = Hero("Aria", 80)\nh.recevoir_degats(30)\nassert h._pv == 50, "80 - 30 = 50"\nh.soigner(500)\nassert h._pv == 80, "soigner ne doit pas dépasser pv_max (80)"\nh.recevoir_degats(999)\nassert h._pv == 0, "les PV ne doivent pas descendre sous 0"`, need: ["max(", "min("], why: "max(0, …) borne en bas, min(pv_max, …) borne en haut : l'invariant tient toujours." },
      ],
    },
    {
      id: "j1a-visibilite",
      title: "Public, _protégé, __privé : les conventions",
      learn: [
        "**Pense aux panneaux « Réservé au personnel »** : rien ne t'empêche physiquement d'entrer, mais tout le monde comprend qu'il ne faut pas.",
        "En Python, c'est pareil : **rien n'est vraiment privé**, on utilise des conventions de nom. `self.nom` : public, tout le monde peut l'utiliser. `self._contenu` (un `_`) : **usage interne**, « ne touchez pas ».",
        "`self.__code` (deux `_`) : Python le **renomme** en `_Coffre__code` (on appelle ça le *name mangling*). Donc `c.__code` donne `AttributeError`, mais `c._Coffre__code` marche. Ça sert surtout à éviter des collisions de noms avec l'héritage.",
        "En pratique : un seul `_` pour presque tout, deux rarement. En Java, `private` est bloqué par le compilateur ; en Python, c'est une politesse. En UML : `+` public, `#` protégé, `-` privé.",
      ],
      code: `class Coffre:
    def __init__(self):
        self.nom = "Coffre"       # public
        self._contenu = []        # protégé : « ne touchez pas »
        self.__code = "1234"      # privé : nom transformé

c = Coffre()
print(c.nom)
print(c._contenu)            # possible... mais mal élevé
print(c._Coffre__code)       # le « name mangling »`,
      retiens: "_attr : interne par convention ; __attr : renommé en _Classe__attr. Python ne bloque rien.",
      keys: [
        ["_attribut", "Protégé par convention : usage interne, accès possible mais déconseillé."],
        ["__attribut", "Privé : renommé en _Classe__attribut (name mangling)."],
        ["Name mangling", "Renommage automatique de __x en _Classe__x par Python."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q3 · Que signifie `_pv` (un seul underscore) ?", o: ["Attribut privé, inaccessible", "Attribut protégé par convention", "Attribut de classe", "Propriété calculée"], a: 1, why: "Une simple convention : « usage interne, n'y touchez pas ». Python ne bloque rien." },
        { t: "qcm", code: `class Coffre:\n    def __init__(self):\n        self.__code = "1234"\n\nc = Coffre()\nprint(c.__code)`, q: "Prédis ce qui se passe.", o: ["`1234`", "Une erreur AttributeError", "`None`", "Une erreur NameError"], a: 1, why: "__code a été renommé en _Coffre__code : c.__code n'existe pas." },
        { t: "qcm", code: `class Coffre:\n    def __init__(self):\n        self.__code = "1234"\n\nc = Coffre()\nprint(c._Coffre__code)`, q: "Prédis l'affichage.", o: ["`1234`", "Une erreur AttributeError", "`_Coffre__code`", "`None`"], a: 0, why: "Le nom transformé reste accessible : __ n'est pas une vraie protection, juste un renommage." },
        { t: "fill", q: "Le renommage automatique de `__code` en `_Coffre__code` s'appelle le name ___.", a: ["mangling"], why: "Il sert surtout à éviter les collisions de noms en héritage." },
      ],
    },
    {
      id: "j1a-property",
      title: "@property : un attribut… contrôlé",
      learn: [
        "**Imagine un videur à l'entrée d'une boîte** : de l'extérieur, on entre normalement par la porte, mais il vérifie chaque personne.",
        "`@property` est ce videur. Le vrai stockage est `_pv` ; `pv` (sans `_`) est la porte publique. On écrit `aria.pv` **sans parenthèses**, comme un attribut normal : c'est le **getter** (la lecture).",
        "`@pv.setter` décide de ce qui se passe à l'**écriture** `aria.pv = …` : c'est le **setter**. Les deux méthodes portent le même nom. Ici, `max(0, min(valeur, self.pv_max))` garde toujours la valeur entre 0 et le maximum.",
        "Exemple : `aria.pv -= 130` lit 100 (getter), calcule −30, puis le setter ramène à 0. C'est la façon Python de faire : pas de `get_pv()` / `set_pv()` comme en Java, et on peut ajouter la propriété plus tard sans changer le code qui utilise `pv`.",
      ],
      code: `class Hero:
    def __init__(self, nom, pv_max=100):
        self.nom = nom
        self.pv_max = pv_max
        self._pv = pv_max

    @property
    def pv(self):                 # lecture : h.pv
        return self._pv

    @pv.setter
    def pv(self, valeur):         # écriture : h.pv = …
        self._pv = max(0, min(valeur, self.pv_max))

aria = Hero("Aria")
aria.pv -= 130      # lit pv, calcule, puis écrit pv
print(aria.pv)
aria.pv = 9999      # le setter borne à pv_max
print(aria.pv)`,
      retiens: "@property = lecture contrôlée, @x.setter = écriture contrôlée ; on écrit h.pv comme un attribut.",
      keys: [
        ["@property", "Transforme une méthode en attribut en lecture (getter)."],
        ["@x.setter", "Définit ce qui se passe à l'écriture objet.x = valeur."],
        ["Getter / setter", "Méthodes de lecture / d'écriture d'une valeur."],
      ],
      ex: [
        { t: "qcm", code: `class Hero:\n    def __init__(self):\n        self.pv_max = 100\n        self._pv = 100\n    @property\n    def pv(self):\n        return self._pv\n    @pv.setter\n    def pv(self, valeur):\n        self._pv = max(0, min(valeur, self.pv_max))\n\naria = Hero()\naria.pv -= 130\nprint(aria.pv)`, q: "Prédis l'affichage.", o: ["`-30`", "`0`", "`100`", "`130`"], a: 1, why: "Getter (100), calcul (−30), puis setter qui borne à 0." },
        { t: "qcm", q: "Avec une propriété `pv`, comment lit-on la valeur ?", o: ["`aria.pv()`", "`aria.pv`", "`aria.get_pv()`", "`aria._pv()`"], a: 1, why: "@property transforme la méthode en attribut : sans parenthèses." },
        { t: "qcm", q: "Quel est l'avantage de transformer un attribut en propriété plus tard ?", o: ["Le code devient plus rapide", "Le code qui utilise h.pv n'a pas à changer", "On peut supprimer __init__", "La propriété devient privée"], a: 1, why: "De l'extérieur, la syntaxe reste h.pv et h.pv = … : on ajoute la règle sans rien casser." },
        { t: "py", q: "Transforme `pv` en propriété : le getter renvoie `_pv`, le setter borne la valeur entre 0 et `pv_max`. Le reste du code ne doit pas changer.", start: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self.pv = pv_max\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    @property\n    def pv(self):\n        return self._pv\n\n    @pv.setter\n    def pv(self, valeur):\n        self._pv = max(0, min(valeur, self.pv_max))`, tests: `h = Hero("Aria", pv_max=50)\nh.pv = 999\nassert h.pv == 50, "h.pv = 999 doit être borné à 50"\nh.pv -= 80\nassert h.pv == 0, "h.pv -= 80 doit être borné à 0"\nh.pv = 20\nassert h._pv == 20, "le stockage doit être dans _pv"`, need: ["@property", "@pv.setter"], why: "Le test du support (test_pv_bornes) : pv_max 50, h.pv = 999, h.pv vaut 50." },
      ],
    },
    {
      id: "j1a-property-calculee",
      title: "Propriétés calculées et lecture seule",
      learn: [
        "**Lecture seule** : une propriété avec un getter mais **sans setter**. Si on essaie d'écrire `aria.nom = ...`, Python refuse : `AttributeError: property 'nom' of 'Hero' object has no setter`.",
        "**Propriété calculée** : `est_vivant` ne stocke rien. Elle est **recalculée à chaque lecture** à partir de `_pv`, comme un compteur de vitesse qui lit la vraie vitesse. Elle ne peut donc jamais être fausse. On l'écrit sans parenthèses : `aria.est_vivant`.",
        "Si `est_vivant` était un booléen stocké, il faudrait penser à le mettre à jour à chaque perte de PV… et un jour on l'oublierait.",
        "**Bon réflexe** : si une valeur se déduit des autres, n'en fais pas un attribut, fais-en une propriété (par exemple `pourcentage_pv`).",
      ],
      code: `class Hero:
    def __init__(self, nom, pv_max=100):
        self._nom = nom
        self.pv_max = pv_max
        self._pv = pv_max

    @property
    def nom(self):                # pas de setter : lecture seule
        return self._nom

    @property
    def est_vivant(self):         # calculée à chaque lecture
        return self._pv > 0

    @property
    def pourcentage_pv(self):
        return round(100 * self._pv / self.pv_max)

aria = Hero("Aria")
print(aria.est_vivant, aria.pourcentage_pv)`,
      retiens: "Sans setter = lecture seule. Une valeur qui se déduit des autres devient une propriété calculée.",
      keys: [
        ["Lecture seule", "Propriété sans setter : toute écriture lève AttributeError."],
        ["Propriété calculée", "Propriété recalculée à chaque lecture, qui ne stocke rien."],
      ],
      ex: [
        { t: "qcm", code: `class Hero:\n    def __init__(self, nom):\n        self._nom = nom\n    @property\n    def nom(self):\n        return self._nom\n\naria = Hero("Aria")\naria.nom = "Bob"`, q: "Prédis ce qui se passe.", o: ["Le nom devient Bob", "Une erreur AttributeError", "Une erreur TypeError", "Rien, sans erreur"], a: 1, why: "Pas de setter : la propriété est en lecture seule (« has no setter »)." },
        { t: "qcm", q: "Boss de fin Q6 · Une propriété sans setter est…", o: ["en lecture seule", "privée", "statique", "impossible en Python"], a: 0, why: "Toute écriture lève une AttributeError." },
        { t: "qcm", q: "Pourquoi faire de `est_vivant` une propriété calculée plutôt qu'un attribut booléen ?", o: ["C'est plus rapide", "Elle ne peut pas être désynchronisée des PV : pas besoin de la mettre à jour", "Les booléens sont interdits en attribut", "Pour la rendre privée"], a: 1, why: "Un attribut booléen pourrait rester à True alors que les PV sont à 0 si on oublie de le mettre à jour." },
        { t: "py", q: "Ajoute à `Hero` deux propriétés : `est_vivant` (calculée : `_pv > 0`) et `pourcentage_pv` (calculée : arrondi de `100 * _pv / pv_max`), et rends `nom` **en lecture seule** (stocké dans `_nom`).", start: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self._nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    @property\n    def nom(self):\n        return self._nom\n\n    @property\n    def est_vivant(self):\n        return self._pv > 0\n\n    @property\n    def pourcentage_pv(self):\n        return round(100 * self._pv / self.pv_max)`, tests: `h = Hero("Aria", 80)\nassert h.nom == "Aria" and h.est_vivant is True and h.pourcentage_pv == 100, "au départ : vivant, 100 %"\nh._pv = 20\nassert h.pourcentage_pv == 25 and h.est_vivant is True, "20/80 = 25 %"\nh._pv = 0\nassert h.est_vivant is False, "à 0 PV, est_vivant doit valoir False"\ntry:\n    h.nom = "Bob"\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("nom doit être en lecture seule")`, need: ["@property"], why: "Pas de setter pour nom ; est_vivant et pourcentage_pv se recalculent à chaque lecture." },
      ],
    },
    {
      id: "j1a-jauge",
      title: "Entraînement 2 · La jauge de mana",
      learn: [
        "Entraînement ★★☆ : une `Jauge` de mana. Résultat attendu : `Jauge(100)`, puis `mana.valeur -= 40` donne un `pourcentage` de 60 et l'affichage `[######----] 60/100`. `mana.valeur = 500` est ramené à 100. `mana.maximum = 200` lève `AttributeError`.",
        "Il faut combiner trois choses : `valeur` en **propriété bornée** (getter + setter), `maximum` en **lecture seule**, `pourcentage` en **propriété calculée**.",
        "`__str__` est simplement la méthode que `print()` appelle pour afficher l'objet (on la verra en détail plus loin). Pour les rapides : `regenerer(points)`, sans dépasser le maximum.",
      ],
      code: `mana = Jauge(100)
mana.valeur -= 40
print(mana.pourcentage)   # 60
print(mana)               # [######----] 60/100
mana.valeur = 500
print(mana.valeur)        # 100
mana.maximum = 200        # AttributeError`,
      brut: true,
      retiens: "Propriété bornée + propriété en lecture seule + propriété calculée : l'objet ne peut pas devenir incohérent.",
      ex: [
        { t: "qcm", q: "Que se passe-t-il exactement lors de `mana.valeur -= 40` ?", o: ["Le setter seul est appelé avec -40", "Le getter lit 100, Python calcule 60, puis le setter écrit 60", "_valeur est modifié directement", "Une erreur : -= est interdit sur une propriété"], a: 1, why: "Comme pour aria.pv -= 130 : lecture par le getter, calcul, écriture par le setter (qui borne)." },
        { t: "qcm", q: "Pourquoi `maximum` doit-il être en lecture seule ?", o: ["Pour aller plus vite", "Changer le maximum après coup pourrait laisser valeur au-dessus du nouveau maximum : l'invariant serait cassé", "Parce que c'est un entier", "Pour l'afficher dans __str__"], a: 1, why: "Une jauge à 100/100 dont on baisse le maximum à 50 serait incohérente." },
        { t: "py", q: "Énoncé `ex2_jauge.py` · Écris `Jauge(maximum)` : `valeur` (propriété, commence au maximum, bornée entre 0 et maximum), `maximum` (lecture seule), `pourcentage` (calculé, arrondi), `est_vide` (calculé : `True` quand la valeur vaut 0), et `__str__` qui renvoie `[######----] 60/100` : 10 cases, autant de `#` que `valeur * 10 // maximum`.", start: `class Jauge:\n    def __init__(self, maximum):\n        self.maximum = maximum\n        self.valeur = maximum\n`, sol: `class Jauge:\n    def __init__(self, maximum):\n        self._maximum = maximum\n        self._valeur = maximum\n\n    @property\n    def maximum(self):\n        return self._maximum\n\n    @property\n    def valeur(self):\n        return self._valeur\n\n    @valeur.setter\n    def valeur(self, v):\n        self._valeur = max(0, min(v, self._maximum))\n\n    @property\n    def pourcentage(self):\n        return round(100 * self._valeur / self._maximum)\n\n    @property\n    def est_vide(self):\n        return self._valeur == 0\n\n    def __str__(self):\n        pleins = self._valeur * 10 // self._maximum\n        return "[" + "#" * pleins + "-" * (10 - pleins) + f"] {self._valeur}/{self._maximum}"`, tests: `mana = Jauge(100)\nmana.valeur -= 40\nassert mana.pourcentage == 60, "pourcentage doit valoir 60"\nassert str(mana) == "[######----] 60/100", "str(mana) doit valoir '[######----] 60/100'"\nmana.valeur = 500\nassert mana.valeur == 100, "valeur doit être bornée à 100"\nmana.valeur = -5\nassert mana.valeur == 0 and str(mana) == "[----------] 0/100", "valeur bornée à 0"\nassert mana.est_vide is True and Jauge(10).est_vide is False, "est_vide : True seulement à 0"\ntry:\n    mana.maximum = 200\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("maximum doit être en lecture seule")`, need: ["@property", ".setter", "__str__"], why: "Toutes les écritures passent par le setter ; maximum n'a pas de setter ; pourcentage et l'affichage se recalculent." },
      ],
    },
  ],
});
