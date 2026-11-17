/* Jour 2 (2/2) · Jour_2_Heritage_polymorphisme_abstraction.pptx, parties 03 à 05 + quête :
   classes abstraites (ABC), Protocol, MRO et mixins, composition ou héritage, relations UML.
   Entraînements 2 à 5 : énoncés EXO/jour 2/ex2_sorts.py, ex3_carre_rectangle.py,
   ex4_sauvegarde.py, ex5_montures.py. Quête 2 (les classes de héros) et Boss de fin. */
COURS.day("poo", {
  id: "j2b",
  label: "Jour 2 (2/2)",
  title: "Abstraction, héritage multiple et composition",
  summary: "Imposer un contrat avec ABC et @abstractmethod ou avec un Protocol, le piège du carré (Liskov), le diamant et le MRO, les mixins, « est-un » ou « a-un », l'explosion combinatoire, et les relations UML.",
  bricks: [
    {
      id: "j2b-abc",
      title: "abc.ABC et @abstractmethod",
      learn: [
        "Une **classe abstraite** est un **modèle incomplet** : elle hérite de `ABC` (module `abc`) et **ne peut pas être instanciée**. Elle sert uniquement de base à ses filles.",
        "`@abstractmethod` marque une méthode que **chaque fille DOIT écrire**. La mère ne sait pas calculer les dégâts : elle impose seulement le nom. Pas besoin de corps : la docstring suffit.",
        "L'erreur arrive **dès la création de l'objet** : `TypeError: Can't instantiate abstract class Personnage without an implementation for abstract method 'degats_de_base'`. C'est bien plus tôt qu'un `NotImplementedError` levé à l'appel.",
      ],
      code: `from abc import ABC, abstractmethod

class Personnage(ABC):
    def __init__(self, nom, pv_max):
        self.nom, self.pv_max, self.pv = nom, pv_max, pv_max

    @abstractmethod
    def degats_de_base(self) -> int:
        """Chaque personnage calcule ses dégâts à sa façon."""

Personnage("Personne", 10)`,
      codeErr: true,
      retiens: "ABC + @abstractmethod : on ne peut pas créer l'objet tant qu'une méthode abstraite n'est pas écrite (TypeError à la création).",
      keys: [
        ["Classe abstraite", "Classe incomplète, héritant de ABC, qu'on ne peut pas instancier ; elle sert de base à ses filles."],
        ["@abstractmethod", "Marque une méthode que chaque classe fille doit redéfinir pour pouvoir être instanciée."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q3 · Que se passe-t-il si on instancie une classe ayant une `@abstractmethod` non redéfinie ?", o: ["Rien de spécial", "Un avertissement", "TypeError à la création", "La méthode renvoie None"], a: 2, why: "Python refuse de créer l'objet : TypeError: Can't instantiate abstract class…" },
        { t: "qcm", code: `from abc import ABC, abstractmethod\n\nclass Personnage(ABC):\n    def __init__(self, nom):\n        self.nom = nom\n    @abstractmethod\n    def degats_de_base(self):\n        """À écrire dans chaque fille."""\n\nclass Gobelin(Personnage):\n    pass\n\ng = Gobelin("Grik")\nprint(g.nom)`, q: "Prédis ce qui se passe (Gobelin n'écrit pas la méthode).", o: ["`Grik`", "Une erreur TypeError, dès `Gobelin(\"Grik\")`", "`Grik`, puis une erreur à l'appel", "`None`"], a: 1, why: "Une fille qui oublie la méthode abstraite reste abstraite : sa création échoue aussi." },
        { t: "qcm", code: `from abc import ABC, abstractmethod\n\nclass Personnage(ABC):\n    @abstractmethod\n    def degats_de_base(self):\n        """À écrire dans chaque fille."""\n\nclass Gobelin(Personnage):\n    def degats_de_base(self):\n        return 4\n\nprint(Gobelin().degats_de_base())`, q: "Prédis l'affichage.", o: ["`4`", "`None`", "Une erreur TypeError", "Une erreur NotImplementedError"], a: 0, why: "Gobelin remplit le contrat : l'objet se crée et sa méthode répond 4." },
        { t: "fill", q: "Pour rendre une classe abstraite, elle hérite de `___` (module `abc`).", a: ["ABC", "abc.ABC"], why: "from abc import ABC, abstractmethod, puis class Personnage(ABC)." },
        { t: "py", q: "Écris la classe abstraite `Arme(nom)` avec la méthode abstraite `degats()`, puis deux filles : `Epee` (dégâts fixes : 8) et `Arc(nom, fleches)` (dégâts : 3 par flèche). `Arme(\"x\")` doit lever `TypeError`.", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Arme(ABC):\n    def __init__(self, nom):\n        self.nom = nom\n\n    @abstractmethod\n    def degats(self):\n        """Chaque arme calcule ses dégâts."""\n\n\nclass Epee(Arme):\n    def degats(self):\n        return 8\n\n\nclass Arc(Arme):\n    def __init__(self, nom, fleches):\n        super().__init__(nom)\n        self.fleches = fleches\n\n    def degats(self):\n        return 3 * self.fleches`, tests: `assert Epee("Lame").degats() == 8 and Epee("Lame").nom == "Lame", "Epee : 8 dégâts"\nassert Arc("Arc long", 4).degats() == 12 and Arc("Arc long", 4).nom == "Arc long", "Arc : 3 dégâts par flèche"\ntry:\n    Arme("x")\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Arme doit être abstraite (ABC + @abstractmethod)")`, need: ["@abstractmethod", "(ABC)"], why: "La mère fixe le contrat (degats) ; chaque fille le remplit à sa façon." },
      ],
    },
    {
      id: "j2b-abc-concrete",
      title: "Méthode abstraite + méthode concrète",
      learn: [
        "Une classe abstraite peut aussi contenir du **code partagé**. `attaquer` est une **méthode concrète** : écrite une seule fois dans la mère, héritée par toutes les filles.",
        "Elle appelle `self.degats_de_base()` : **la partie qui varie est fournie par chaque fille**. C'est le pattern **Template Method** (jour 6) : la mère fixe le déroulé, les filles remplissent les trous. `Slime` redéfinit `degats_de_base` : le contrat est rempli, Python accepte de créer l'objet.",
        "En UML, une classe ou une méthode abstraite s'écrit en *italique* (ou avec `{abstract}`).",
      ],
      code: `from abc import ABC, abstractmethod

class Personnage(ABC):
    def __init__(self, nom, pv_max):
        self.nom, self.pv_max, self.pv = nom, pv_max, pv_max

    @abstractmethod
    def degats_de_base(self) -> int:
        """Chaque personnage calcule ses dégâts à sa façon."""

    def attaquer(self, cible):            # méthode concrète qui
        degats = self.degats_de_base()    # s'appuie sur l'abstraite
        cible.pv -= degats
        return degats

class Slime(Personnage):
    def degats_de_base(self):
        return 3

print(Slime("Slime", 20).attaquer(Slime("Autre", 20)))`,
      retiens: "La mère abstraite écrit le code commun (attaquer) et laisse aux filles la partie qui varie (degats_de_base).",
      keys: [["Template Method", "Pattern où une méthode de la mère fixe le déroulé et appelle des méthodes que les filles redéfinissent."]],
      ex: [
        { t: "qcm", code: `from abc import ABC, abstractmethod\n\nclass Personnage(ABC):\n    def __init__(self, nom, pv):\n        self.nom, self.pv = nom, pv\n    @abstractmethod\n    def degats_de_base(self):\n        """."""\n    def attaquer(self, cible):\n        degats = self.degats_de_base()\n        cible.pv -= degats\n        return degats\n\nclass Slime(Personnage):\n    def degats_de_base(self):\n        return 3\n\nclass Ogre(Personnage):\n    def degats_de_base(self):\n        return 12\n\ncible = Slime("Cible", 20)\nOgre("Grom", 80).attaquer(cible)\nSlime("Bloup", 20).attaquer(cible)\nprint(cible.pv)`, q: "Prédis l'affichage.", o: ["`5`", "`14`", "`17`", "`8`"], a: 0, why: "attaquer est le même code pour tous, mais degats_de_base varie : 20 − 12 − 3 = 5." },
        { t: "qcm", q: "Une classe abstraite peut-elle contenir des méthodes **avec** du code ?", o: ["Non, seulement des méthodes abstraites", "Oui : des méthodes concrètes, héritées par toutes les filles", "Oui, mais elles ne sont jamais appelées", "Seulement __init__"], a: 1, why: "C'est la grande différence avec un Protocol : une ABC partage du code." },
        { t: "fill", q: "Une méthode de la mère qui fixe le déroulé et appelle une méthode redéfinie par les filles : c'est le pattern Template ___.", a: ["Method", "Methode", "Méthode"], why: "Template Method, étudié au jour 6." },
        { t: "qcm", q: "En UML, comment repère-t-on une classe abstraite ?", o: ["Son nom est souligné", "Son nom est en italique (ou suivi de {abstract})", "Elle a un losange", "Son nom est en majuscules"], a: 1, why: "Italique ou {abstract}. Le soulignement, lui, marque un attribut de classe." },
        { t: "py", q: "Complète `Personnage` (abstraite) avec la méthode concrète `attaquer(cible)` : elle appelle `degats_de_base()`, retire ces dégâts aux PV de la cible **sans descendre sous 0**, et renvoie les dégâts. Puis écris `Ogre` dont `degats_de_base()` vaut `pv_max // 10`.", start: `from abc import ABC, abstractmethod\n\n\nclass Personnage(ABC):\n    def __init__(self, nom, pv_max):\n        self.nom, self.pv_max, self.pv = nom, pv_max, pv_max\n\n    @abstractmethod\n    def degats_de_base(self):\n        """Chaque personnage calcule ses dégâts à sa façon."""\n\n\nclass Slime(Personnage):\n    def degats_de_base(self):\n        return 3\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Personnage(ABC):\n    def __init__(self, nom, pv_max):\n        self.nom, self.pv_max, self.pv = nom, pv_max, pv_max\n\n    @abstractmethod\n    def degats_de_base(self):\n        """Chaque personnage calcule ses dégâts à sa façon."""\n\n    def attaquer(self, cible):\n        degats = self.degats_de_base()\n        cible.pv = max(0, cible.pv - degats)\n        return degats\n\n\nclass Slime(Personnage):\n    def degats_de_base(self):\n        return 3\n\n\nclass Ogre(Personnage):\n    def degats_de_base(self):\n        return self.pv_max // 10`, tests: `s = Slime("Bloup", 20)\no = Ogre("Grom", 85)\nassert o.attaquer(s) == 8 and s.pv == 12, "Ogre de 85 PV : 8 dégâts, le slime passe à 12"\nassert s.attaquer(o) == 3 and o.pv == 82, "Slime : 3 dégâts"\no.attaquer(s); o.attaquer(s)\nassert s.pv == 0, "les PV ne descendent pas sous 0"\nassert "attaquer" not in vars(Ogre) and "attaquer" not in vars(Slime), "attaquer doit être écrit une seule fois, dans Personnage"`, need: ["self.degats_de_base()"], why: "attaquer vit dans la mère ; seule la règle de dégâts change d'une fille à l'autre." },
      ],
    },
    {
      id: "j2b-grimoire",
      title: "Entraînement 2 · Le grimoire polymorphe",
      learn: [
        "Entraînement ★★☆ (`exercices/ex2_sorts.py`). Un stagiaire a écrit `lancer(sort, cible_pv)` avec un `if` par type de sort (dictionnaires) : feu = `pv - puissance * 2`, glace = `pv - puissance`, soin = `pv + puissance`.",
        "À faire : une **classe abstraite** `Sort(nom, puissance)` avec la méthode abstraite `appliquer(pv) -> int`, et trois filles `SortDeFeu`, `SortDeGlace`, `SortDeSoin`. Puis `lancer_tous(sorts, pv)` applique chaque sort à la suite, **sans aucun `if` sur le type**. Enfin, ajoutez un 4e sort, `Poison` (`puissance // 2` dégâts, mais **au moins 1**), **sans modifier `lancer_tous`**.",
        "Résultat attendu : le grimoire Flammèche (10), Givre (5), Lumière (8) sur 100 PV donne 100 − 20 − 5 + 8 = **83** ; `Poison(\"Venin\", 1)` sur 10 PV donne **9** (1 // 2 = 0, ramené à 1). Le support place cet entraînement avant la partie 03, mais l'énoncé utilise `ABC` : il vient donc ici.",
      ],
      code: `grimoire = [SortDeFeu("Flammèche", 10),
            SortDeGlace("Givre", 5),
            SortDeSoin("Lumière", 8)]
print(lancer_tous(grimoire, 100))              # 83
print(lancer_tous([Poison("Venin", 1)], 10))   # 9`,
      brut: true,
      retiens: "Un if par type devient une classe par type ; ajouter un sort = ajouter une classe, lancer_tous ne bouge pas.",
      ex: [
        { t: "qcm", q: "Que vaut `lancer_tous([Poison(\"Venin\", 9)], 100)` ?", o: ["`96`", "`95`", "`91`", "`99`"], a: 0, why: "9 // 2 = 4 dégâts (déjà au moins 1) : 100 − 4 = 96." },
        { t: "qcm", q: "Pour ajouter `Poison`, que faut-il changer dans `lancer_tous` ?", o: ["Ajouter un elif pour le poison", "Rien : Poison est une nouvelle fille de Sort avec son appliquer", "Ajouter un isinstance", "Renommer la fonction"], a: 1, why: "C'est le principe ouvert/fermé : on étend avec une classe, sans modifier le code existant." },
        { t: "py", q: "Énoncé `ex2_sorts.py` · Écris la classe abstraite `Sort(nom, puissance)` (méthode abstraite `appliquer(pv)`), `SortDeFeu`, `SortDeGlace`, `SortDeSoin`, `Poison`, et `lancer_tous(sorts, pv)`, sans aucun `if` sur le type du sort.", start: `from abc import ABC, abstractmethod\n\n\n# TODO : classe abstraite Sort, puis SortDeFeu, SortDeGlace, SortDeSoin et Poison\n\n\ndef lancer_tous(sorts, pv):\n    # TODO : une simple boucle, sans aucun if sur le type du sort !\n    pass\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Sort(ABC):\n    def __init__(self, nom, puissance):\n        self.nom = nom\n        self.puissance = puissance\n\n    @abstractmethod\n    def appliquer(self, pv):\n        """Renvoie les PV après le sort."""\n\n\nclass SortDeFeu(Sort):\n    def appliquer(self, pv):\n        return pv - self.puissance * 2\n\n\nclass SortDeGlace(Sort):\n    def appliquer(self, pv):\n        return pv - self.puissance\n\n\nclass SortDeSoin(Sort):\n    def appliquer(self, pv):\n        return pv + self.puissance\n\n\nclass Poison(Sort):\n    def appliquer(self, pv):\n        return pv - max(1, self.puissance // 2)\n\n\ndef lancer_tous(sorts, pv):\n    for sort in sorts:\n        pv = sort.appliquer(pv)\n    return pv`, tests: `grimoire = [SortDeFeu("Flammèche", 10), SortDeGlace("Givre", 5), SortDeSoin("Lumière", 8)]\nassert lancer_tous(grimoire, 100) == 83, "100 - 20 - 5 + 8 = 83"\nassert lancer_tous([Poison("Venin", 1)], 10) == 9, "Poison : au moins 1 dégât"\nassert lancer_tous([Poison("Venin", 9)] + grimoire, 100) == 79, "100 - 4 - 20 - 5 + 8 = 79"\ntry:\n    Sort("Abstrait", 1)\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Sort doit être abstraite")\nassert lancer_tous([], 42) == 42, "sans sort, les PV ne changent pas"`, need: ["@abstractmethod", "(ABC)", "class Poison(Sort)"], ban: ["isinstance", "type(", "elif"], why: "Chaque sort porte sa formule ; lancer_tous ne connaît que appliquer()." },
      ],
    },
    {
      id: "j2b-protocol",
      title: "typing.Protocol : un contrat sans héritage",
      learn: [
        "Un **Protocol** décrit une **forme** : ici, un attribut `nom` de type `str` et une méthode `utiliser(cible)` qui renvoie un `str`. Les `...` : un Protocol ne contient **pas de code**, seulement des signatures.",
        "**Typage structurel** : un objet respecte le Protocol **s'il possède ces membres**. Il n'a pas besoin d'en hériter, ni même de le connaître. `Potion` n'hérite de rien, mais elle a `nom` et `utiliser` : elle respecte `Consommable`. `Epee` a un `nom` mais pas de méthode `utiliser` : elle ne respecte pas le contrat.",
        "C'est du **duck typing documenté** : la forme attendue est écrite noir sur blanc, et les outils (mypy, VS Code) peuvent la vérifier avant l'exécution.",
      ],
      code: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Consommable(Protocol):
    nom: str
    def utiliser(self, cible) -> str: ...

class Potion:                         # n'hérite de rien !
    def __init__(self, nom, soin):
        self.nom, self.soin = nom, soin
    def utiliser(self, cible):
        return f"{cible} récupère {self.soin} PV"

class Epee:
    nom = "Épée"

print(Potion.__bases__[0].__name__)   # object : aucun lien avec Consommable
print(hasattr(Epee(), "utiliser"))    # il manque utiliser`,
      retiens: "Protocol = une forme (attributs + méthodes). Une classe le respecte si elle a ces membres, sans en hériter.",
      keys: [
        ["Protocol", "Classe de typing qui décrit une forme (attributs, méthodes) ; respectée par toute classe qui possède ces membres."],
        ["Typage structurel", "Un objet convient s'il a la bonne structure, pas parce qu'il hérite d'une classe donnée."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q4 · Un Protocol est respecté par une classe quand…", o: ["elle en hérite", "elle a les attributs et méthodes demandés", "elle est décorée @protocol", "elle est abstraite"], a: 1, why: "Typage structurel : pas besoin d'héritage, seulement la bonne « forme »." },
        { t: "qcm", q: "Que contient le corps d'une méthode dans un Protocol ?", o: ["Le code par défaut, hérité par les classes", "Rien d'utile : `...`, seulement la signature", "Un raise NotImplementedError obligatoire", "Un appel à super()"], a: 1, why: "Un Protocol décrit, il ne fournit pas de code. Pour partager du code, il faut une ABC." },
        { t: "qcm", q: "`class Epee: nom = \"Épée\"` respecte-t-elle `Consommable` (nom + utiliser) ?", o: ["Oui, elle a un nom", "Non : il lui manque la méthode utiliser", "Oui, si on l'annote", "Non, car elle n'hérite pas de Consommable"], a: 1, why: "Il faut TOUS les membres. L'héritage, lui, n'est jamais exigé." },
        { t: "fill", q: "Le fait qu'un objet convienne grâce à sa structure, sans héritage, s'appelle le typage ___.", a: ["structurel"], why: "Par opposition au typage nominal (« class X(Base) »)." },
      ],
    },
    {
      id: "j2b-protocol-utiliser",
      title: "Utiliser un Protocol : annotation et isinstance",
      learn: [
        "`objet: Consommable` est une **annotation de type** : la fonction accepte **tout objet qui respecte le contrat**, quelle que soit sa classe. mypy et VS Code signalent, **avant l'exécution**, un objet qui ne le respecte pas.",
        "`@runtime_checkable` autorise `isinstance(objet, Consommable)` **à l'exécution**. Sans lui, `isinstance` lève une `TypeError`.",
        "Attention : `isinstance` vérifie seulement la **présence** des membres, **pas leurs types**. Un objet avec un attribut `utiliser = 5` (un entier !) passerait le test.",
      ],
      code: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Consommable(Protocol):
    nom: str
    def utiliser(self, cible) -> str: ...

class Potion:
    def __init__(self, nom, soin):
        self.nom, self.soin = nom, soin
    def utiliser(self, cible):
        return f"{cible} récupère {self.soin} PV"

class Epee:
    nom = "Épée"

def utiliser_objet(objet: Consommable, cible: str) -> str:
    return objet.utiliser(cible)

print(isinstance(Potion("P", 20), Consommable))
print(isinstance(Epee(), Consommable))
print(utiliser_objet(Potion("Potion", 20), "Aria"))`,
      retiens: "Annotation : vérifiée par les outils avant l'exécution ; @runtime_checkable : isinstance possible, mais seule la présence des membres est testée.",
      keys: [["@runtime_checkable", "Décorateur qui permet isinstance(obj, MonProtocol) ; il teste seulement la présence des membres."]],
      ex: [
        { t: "qcm", code: `from typing import Protocol, runtime_checkable\n\n@runtime_checkable\nclass Consommable(Protocol):\n    nom: str\n    def utiliser(self, cible) -> str: ...\n\nclass Faux:\n    nom = "Caillou"\n    utiliser = 5\n\nprint(isinstance(Faux(), Consommable))`, q: "Prédis l'affichage (utiliser est un entier !).", o: ["`True`", "`False`", "Une erreur TypeError", "Une erreur AttributeError"], a: 0, why: "isinstance ne vérifie que la présence de nom et utiliser, pas leur type. Appeler Faux().utiliser(…) planterait plus tard." },
        { t: "qcm", code: `from typing import Protocol\n\nclass Consommable(Protocol):\n    def utiliser(self, cible) -> str: ...\n\nclass Potion:\n    def utiliser(self, cible):\n        return "glou"\n\nprint(isinstance(Potion(), Consommable))`, q: "Prédis ce qui se passe (pas de @runtime_checkable).", o: ["`True`", "`False`", "Une erreur TypeError", "`None`"], a: 2, why: "Sans @runtime_checkable, Python refuse isinstance sur un Protocol : TypeError." },
        { t: "qcm", q: "Que vérifie l'annotation `objet: Consommable` au moment où le programme tourne ?", o: ["Que objet hérite de Consommable", "Rien : Python ne vérifie pas les annotations ; ce sont mypy et l'IDE qui s'en servent", "Que objet a tous les membres, sinon TypeError", "Le type de retour de utiliser"], a: 1, why: "Les annotations sont des indications. La vérification se fait avant l'exécution, par les outils." },
        { t: "py", q: "Écris un Protocol `Equipable` (vérifiable avec `isinstance`) qui exige une méthode `equiper(hero) -> str`, puis `equiper_tout(objets, hero)` qui renvoie la liste des phrases des seuls objets `Equipable` (les autres sont ignorés).", start: `from typing import Protocol, runtime_checkable\n\n\nclass Casque:\n    def equiper(self, hero):\n        return f"{hero} met le casque"\n\n\nclass Pierre:\n    pass\n\n\ndef equiper_tout(objets, hero):\n    pass\n`, sol: `from typing import Protocol, runtime_checkable\n\n\n@runtime_checkable\nclass Equipable(Protocol):\n    def equiper(self, hero) -> str: ...\n\n\nclass Casque:\n    def equiper(self, hero):\n        return f"{hero} met le casque"\n\n\nclass Pierre:\n    pass\n\n\ndef equiper_tout(objets, hero):\n    return [o.equiper(hero) for o in objets if isinstance(o, Equipable)]`, tests: `assert equiper_tout([Casque(), Pierre(), Casque()], "Aria") == ["Aria met le casque", "Aria met le casque"], "seuls les objets Equipable comptent"\nassert isinstance(Casque(), Equipable) and not isinstance(Pierre(), Equipable), "Casque respecte Equipable, Pierre non"\nassert Equipable not in Casque.__mro__, "Casque ne doit pas hériter d'Equipable"`, need: ["@runtime_checkable", "Protocol"], why: "Casque respecte la forme sans hériter ; @runtime_checkable rend isinstance possible." },
      ],
    },
    {
      id: "j2b-abc-ou-protocol",
      title: "ABC ou Protocol : lequel choisir ?",
      learn: [
        "**Classe abstraite (ABC)** : héritage **nominal** (`class X(Base)`) ; **partage du code** (méthodes concrètes héritées) ; vérification **à la création de l'objet** (TypeError) ; impossible pour des classes externes sans les modifier. Idéal pour **une famille qui partage du code** (`Personnage`).",
        "**Protocol** : relation **structurelle** (« a les bonnes méthodes ») ; **aucun code partagé**, seulement un contrat ; vérification par **mypy / l'IDE**, ou `isinstance` ; possible pour des **classes externes** : elles respectent déjà le contrat. Idéal pour **des objets sans lien qui offrent un service** (`Consommable`).",
        "Règle simple : **du code à partager → ABC ; seulement un contrat à respecter → Protocol.**",
      ],
      retiens: "Du code à partager → ABC ; seulement un contrat à respecter → Protocol.",
      ex: [
        { t: "qcm", q: "Guerrier, Mage et Archer partagent `recevoir_degats`, `est_vivant` et `attaquer`. Que choisir pour leur base ?", o: ["Un Protocol", "Une classe abstraite (ABC)", "Un mixin", "Rien, du duck typing"], a: 1, why: "Ils forment une famille qui partage du code : c'est le rôle d'une ABC." },
        { t: "qcm", q: "Tu veux accepter les objets d'une bibliothèque externe que tu ne peux pas modifier, du moment qu'ils ont `vers_dict()`. Que choisir ?", o: ["Une ABC : ils devront en hériter", "Un Protocol : ils respectent déjà la forme, sans rien modifier", "Un if sur leur type", "Un mixin"], a: 1, why: "Impossible de faire hériter une classe externe d'une ABC sans la modifier ; un Protocol la reconnaît telle quelle." },
        { t: "qcm", q: "Quand une ABC signale-t-elle une méthode oubliée ?", o: ["À l'appel de la méthode", "À la création de l'objet (TypeError)", "Jamais", "À l'import du module"], a: 1, why: "Un Protocol, lui, est vérifié par mypy / l'IDE, ou par isinstance si @runtime_checkable." },
        { t: "fill", q: "Seulement un contrat à respecter, sans code à partager : on choisit un ___.", a: ["Protocol", "protocole"], why: "La règle du cours : du code à partager → ABC ; seulement un contrat → Protocol." },
      ],
    },
    {
      id: "j2b-carre",
      title: "Entraînement 3 · Le piège du carré",
      learn: [
        "Entraînement ★★☆ (`exercices/ex3_carre_rectangle.py`). Pour la carte du donjon, une classe `Rectangle` a des propriétés `largeur` et `hauteur` **modifiables**. Un collègue écrit `class Carre(Rectangle)` : « un carré EST un rectangle, non ? ». Dans son carré, modifier la largeur modifie aussi la hauteur.",
        "La fonction `agrandir_salle(rect)` double la largeur et vérifie que l'aire a doublé. Avec un `RectangleNaif(3, 4)` : 12 → 24, `True`. Avec un `CarreNaif(3)` : la hauteur double aussi, 9 → 36, l'aire est **multipliée par 4** : `False` ! Le code écrit pour un Rectangle **se comporte mal** avec un Carre.",
        "C'est une violation du **principe de substitution de Liskov** (le L de SOLID) : **une fille doit pouvoir remplacer sa mère partout**. Correction : `Carre` et `Rectangle` deviennent **deux classes indépendantes** qui héritent d'une classe abstraite `Forme` (méthode `aire()`). Un carré n'a plus de largeur et de hauteur modifiables séparément.",
      ],
      code: `def agrandir_salle(rect):
    """Double la largeur d'une salle : l'aire doit doubler."""
    aire_avant = rect.aire()
    rect.largeur = rect.largeur * 2
    return rect.aire() == aire_avant * 2

print(agrandir_salle(RectangleNaif(3, 4)))  # True
print(agrandir_salle(CarreNaif(3)))         # False !`,
      brut: true,
      retiens: "« Est-un » en français ne suffit pas : la fille doit se comporter comme la mère partout (Liskov).",
      keys: [["Substitution de Liskov", "Le L de SOLID : un objet d'une classe fille doit pouvoir remplacer un objet de la mère partout, sans surprise."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q7 · Pourquoi `Carre(Rectangle)` pose problème si largeur et hauteur sont modifiables ?", o: ["Python l'interdit", "Le code écrit pour un Rectangle se comporte mal avec un Carre", "Les carrés n'ont pas d'aire", "Il faudrait un mixin"], a: 1, why: "Violation du principe de substitution de Liskov : une fille doit pouvoir remplacer sa mère partout." },
        { t: "qcm", q: "Avec `CarreNaif(3)`, que vaut l'aire après `rect.largeur = rect.largeur * 2` ?", o: ["`18`", "`36`", "`12`", "`9`"], a: 1, why: "Le carré naïf garde largeur = hauteur : 6 × 6 = 36, soit 4 fois l'aire de départ (9)." },
        { t: "fill", q: "« Une fille doit pouvoir remplacer sa mère partout » : c'est le principe de substitution de ___.", a: ["Liskov"], why: "Barbara Liskov, 1987. Le L de SOLID (jour 3)." },
        { t: "py", q: "Énoncé `ex3_carre_rectangle.py` · 1. Écris `RectangleNaif(largeur, hauteur)` (propriétés `largeur` et `hauteur` avec setters, `aire()`) et `CarreNaif(cote)`, fille de `RectangleNaif`, où modifier la largeur modifie aussi la hauteur, et inversement. 2. Écris la conception corrigée : `Forme` abstraite (méthode abstraite `aire()`), puis `Rectangle(largeur, hauteur)` et `Carre(cote)`, deux filles **indépendantes** de `Forme`.", start: `from abc import ABC, abstractmethod\n\n\ndef agrandir_salle(rect):\n    """Double la largeur d'une salle : l'aire doit doubler."""\n    aire_avant = rect.aire()\n    rect.largeur = rect.largeur * 2\n    return rect.aire() == aire_avant * 2\n\n\n# 1. la conception piégée\nclass RectangleNaif:\n    pass\n\n\nclass CarreNaif(RectangleNaif):\n    pass\n\n\n# 2. la conception corrigée : Forme (abstraite), Rectangle, Carre\n`, sol: `from abc import ABC, abstractmethod\n\n\ndef agrandir_salle(rect):\n    """Double la largeur d'une salle : l'aire doit doubler."""\n    aire_avant = rect.aire()\n    rect.largeur = rect.largeur * 2\n    return rect.aire() == aire_avant * 2\n\n\n# 1. la conception piégée\nclass RectangleNaif:\n    def __init__(self, largeur, hauteur):\n        self._largeur = largeur\n        self._hauteur = hauteur\n\n    @property\n    def largeur(self):\n        return self._largeur\n\n    @largeur.setter\n    def largeur(self, v):\n        self._largeur = v\n\n    @property\n    def hauteur(self):\n        return self._hauteur\n\n    @hauteur.setter\n    def hauteur(self, v):\n        self._hauteur = v\n\n    def aire(self):\n        return self._largeur * self._hauteur\n\n\nclass CarreNaif(RectangleNaif):\n    def __init__(self, cote):\n        super().__init__(cote, cote)\n\n    @RectangleNaif.largeur.setter\n    def largeur(self, v):\n        self._largeur = self._hauteur = v\n\n    @RectangleNaif.hauteur.setter\n    def hauteur(self, v):\n        self._largeur = self._hauteur = v\n\n\n# 2. la conception corrigée\nclass Forme(ABC):\n    @abstractmethod\n    def aire(self):\n        """Aire de la forme."""\n\n\nclass Rectangle(Forme):\n    def __init__(self, largeur, hauteur):\n        self.largeur = largeur\n        self.hauteur = hauteur\n\n    def aire(self):\n        return self.largeur * self.hauteur\n\n\nclass Carre(Forme):\n    def __init__(self, cote):\n        self.cote = cote\n\n    def aire(self):\n        return self.cote * self.cote`, tests: `assert agrandir_salle(RectangleNaif(3, 4)) is True, "un RectangleNaif doit doubler son aire"\nassert agrandir_salle(CarreNaif(3)) is False, "le bug : avec CarreNaif, l'aire est multipliée par 4"\nc = CarreNaif(3)\nc.hauteur = 5\nassert (c.largeur, c.hauteur) == (5, 5), "CarreNaif : modifier la hauteur modifie aussi la largeur"\nassert agrandir_salle(Rectangle(3, 4)) is True, "le Rectangle corrigé double son aire"\nsalles = [Rectangle(3, 4), Carre(5)]\nassert sum(s.aire() for s in salles) == 37, "12 + 25 = 37"\nassert not isinstance(Carre(2), Rectangle), "Carre ne doit plus hériter de Rectangle"\nassert isinstance(Carre(2), Forme) and isinstance(Rectangle(1, 1), Forme), "Carre et Rectangle héritent de Forme"\ntry:\n    Forme()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Forme doit être abstraite")`, need: ["class CarreNaif(RectangleNaif)", "class Carre(Forme)", "@abstractmethod"], why: "Le carré naïf casse agrandir_salle ; dans la version corrigée, chaque forme ne promet que aire(), qu'elle tient." },
      ],
    },
    {
      id: "j2b-sauvegarde",
      title: "Entraînement 4 · Tout sauvegarder avec un Protocol",
      learn: [
        "Entraînement ★★☆ (`exercices/ex4_sauvegarde.py`). On veut sauvegarder des objets très différents (un héros, un coffre, une quête) qui n'ont **aucune classe mère commune**.",
        "1. Un Protocol `Sauvegardable` avec une méthode `vers_dict() -> dict`, décoré `@runtime_checkable` pour pouvoir utiliser `isinstance`. 2. `Hero`, `Coffre` et `Quete` (fournies **sans héritage**) implémentent `vers_dict()`. 3. `sauvegarder(objets)` renvoie la liste des dictionnaires, en **ignorant silencieusement** les objets qui ne sont pas `Sauvegardable` (le `Nuage`, un simple décor).",
        "Le test vérifie que `Sauvegardable not in Hero.__mro__` : **aucune relation d'héritage**, seulement la bonne forme.",
      ],
      code: `monde = [Hero("Aria", 3), Nuage(),
         Coffre(["rubis"]), Quete("Le dragon", True)]
for d in sauvegarder(monde):
    print(d)

# {'type': 'hero', 'nom': 'Aria', 'niveau': 3}
# {'type': 'coffre', 'contenu': ['rubis']}
# {'type': 'quete', 'titre': 'Le dragon', 'terminee': True}`,
      brut: true,
      retiens: "Des classes sans lien, un même service (vers_dict) : un Protocol, et isinstance pour filtrer.",
      ex: [
        { t: "qcm", q: "Pourquoi un Protocol plutôt qu'une classe abstraite `Sauvegardable` ici ?", o: ["Un Protocol est plus rapide", "Hero, Coffre et Quete n'ont rien en commun à part ce service : pas de code à partager, et pas besoin de modifier leur héritage", "Les ABC ne peuvent pas avoir de méthode vers_dict", "Pour pouvoir utiliser json"], a: 1, why: "Règle du cours : seulement un contrat à respecter → Protocol." },
        { t: "qcm", q: "Que doit faire `sauvegarder` du `Nuage()` ?", o: ["Lever une erreur", "L'ignorer silencieusement", "Renvoyer {} pour lui", "Le transformer en chaîne"], a: 1, why: "L'énoncé : on ignore silencieusement ce qui n'est pas Sauvegardable (isinstance renvoie False)." },
        { t: "py", q: "Énoncé `ex4_sauvegarde.py` · Écris le Protocol `Sauvegardable`, les méthodes `vers_dict()` de `Hero`, `Coffre` et `Quete` (sans héritage), et `sauvegarder(objets)`.", start: `from typing import Protocol, runtime_checkable\n\n\n# TODO : le Protocol Sauvegardable\n\n\nclass Hero:\n    def __init__(self, nom, niveau):\n        self.nom, self.niveau = nom, niveau\n\n    # TODO : vers_dict -> {"type": "hero", "nom": ..., "niveau": ...}\n\n\nclass Coffre:\n    def __init__(self, contenu):\n        self.contenu = list(contenu)\n\n    # TODO : vers_dict -> {"type": "coffre", "contenu": [...]}\n\n\nclass Quete:\n    def __init__(self, titre, terminee=False):\n        self.titre, self.terminee = titre, terminee\n\n    # TODO : vers_dict -> {"type": "quete", "titre": ..., "terminee": ...}\n\n\nclass Nuage:\n    """Un décor : rien à sauvegarder."""\n\n\ndef sauvegarder(objets):\n    # TODO\n    pass\n`, sol: `from typing import Protocol, runtime_checkable\n\n\n@runtime_checkable\nclass Sauvegardable(Protocol):\n    def vers_dict(self) -> dict: ...\n\n\nclass Hero:\n    def __init__(self, nom, niveau):\n        self.nom, self.niveau = nom, niveau\n\n    def vers_dict(self):\n        return {"type": "hero", "nom": self.nom, "niveau": self.niveau}\n\n\nclass Coffre:\n    def __init__(self, contenu):\n        self.contenu = list(contenu)\n\n    def vers_dict(self):\n        return {"type": "coffre", "contenu": list(self.contenu)}\n\n\nclass Quete:\n    def __init__(self, titre, terminee=False):\n        self.titre, self.terminee = titre, terminee\n\n    def vers_dict(self):\n        return {"type": "quete", "titre": self.titre, "terminee": self.terminee}\n\n\nclass Nuage:\n    """Un décor : rien à sauvegarder."""\n\n\ndef sauvegarder(objets):\n    return [o.vers_dict() for o in objets if isinstance(o, Sauvegardable)]`, tests: `monde = [Hero("Aria", 3), Nuage(), Coffre(["rubis"]), Quete("Le dragon", True)]\nassert sauvegarder(monde) == [\n    {"type": "hero", "nom": "Aria", "niveau": 3},\n    {"type": "coffre", "contenu": ["rubis"]},\n    {"type": "quete", "titre": "Le dragon", "terminee": True},\n], "les dictionnaires ne correspondent pas au résultat attendu"\nassert isinstance(Hero("A", 1), Sauvegardable), "Hero doit respecter Sauvegardable"\nassert not isinstance(Nuage(), Sauvegardable), "Nuage ne respecte pas Sauvegardable"\nassert Sauvegardable not in Hero.__mro__, "aucune relation d'héritage !"\nassert Quete("X").vers_dict()["terminee"] is False, "terminee vaut False par défaut"`, need: ["@runtime_checkable", "isinstance("], why: "Chaque classe fournit le service à sa façon ; sauvegarder ne connaît que la forme vers_dict()." },
      ],
    },
    {
      id: "j2b-diamant",
      title: "Héritage multiple : le diamant et le MRO",
      learn: [
        "Une classe peut hériter de **plusieurs mères** : `class Paladin(Guerrier, Mage)`. **Le diamant** : `Guerrier` et `Mage` héritent tous deux de `Personnage`, et les trois ont `se_presenter`. Laquelle est appelée pour un Paladin ?",
        "Le **MRO** (*Method Resolution Order*) est l'ordre de recherche : **la classe, puis ses mères de gauche à droite, chacune une seule fois**, puis leurs mères communes. Ici : Paladin, Guerrier, Mage, Personnage, object → « Guerrier ». Avec `Paladin(Mage, Guerrier)`, la réponse serait « Mage ».",
        "**`super()` suit le MRO, pas « la classe mère »** : dans `Guerrier`, il désigne `Mage` quand l'objet est un Paladin. Puissant, mais déroutant. (L'algorithme s'appelle C3.)",
      ],
      code: `class Personnage:
    def se_presenter(self): return "Personnage"

class Guerrier(Personnage):
    def se_presenter(self): return "Guerrier"

class Mage(Personnage):
    def se_presenter(self): return "Mage"

class Paladin(Guerrier, Mage):
    pass

print(Paladin().se_presenter())
print([k.__name__ for k in Paladin.__mro__])`,
      retiens: "MRO : la classe, puis ses mères de gauche à droite, chacune une fois ; super() suit ce MRO.",
      keys: [
        ["Héritage multiple", "Une classe hérite de plusieurs mères : class C(A, B)."],
        ["Problème du diamant", "Deux mères héritent d'une même grand-mère : quelle version d'une méthode commune utiliser ? Le MRO tranche."],
        ["MRO", "Method Resolution Order : ordre de recherche des méthodes (algorithme C3), visible dans Classe.__mro__."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q5 · Pour `class Paladin(Guerrier, Mage)`, où Python cherche-t-il une méthode d'abord (après Paladin) ?", o: ["Mage", "Personnage", "Guerrier", "object"], a: 2, why: "MRO : Paladin, puis Guerrier, Mage, Personnage, object (de gauche à droite)." },
        { t: "qcm", code: `class Personnage:\n    def se_presenter(self): return "Personnage"\n\nclass Guerrier(Personnage):\n    def se_presenter(self): return "Guerrier"\n\nclass Mage(Personnage):\n    def se_presenter(self): return "Mage"\n\nclass Paladin(Mage, Guerrier):\n    pass\n\nprint(Paladin().se_presenter())`, q: "Prédis l'affichage (ordre des mères inversé).", o: ["`Guerrier`", "`Mage`", "`Personnage`", "Une erreur TypeError"], a: 1, why: "Les mères sont lues de gauche à droite : Mage vient maintenant en premier." },
        { t: "qcm", code: `class Personnage:\n    def titre(self):\n        return "Personnage"\n\nclass Guerrier(Personnage):\n    def titre(self):\n        return "Guerrier+" + super().titre()\n\nclass Mage(Personnage):\n    def titre(self):\n        return "Mage+" + super().titre()\n\nclass Paladin(Guerrier, Mage):\n    pass\n\nprint(Paladin().titre())`, q: "Prédis l'affichage.", o: ["`Guerrier+Personnage`", "`Guerrier+Mage+Personnage`", "`Guerrier+Personnage+Mage`", "`Mage+Guerrier+Personnage`"], a: 1, why: "super() suit le MRO de l'objet (Paladin, Guerrier, Mage, Personnage) : dans Guerrier, super() désigne Mage, pas Personnage." },
        { t: "qcm", code: `class Personnage:\n    pass\nclass Guerrier(Personnage):\n    pass\nclass Mage(Personnage):\n    pass\nclass Paladin(Guerrier, Mage):\n    pass\n\nprint([k.__name__ for k in Paladin.__mro__])`, q: "Prédis l'affichage.", o: ["`['Paladin', 'Guerrier', 'Personnage', 'Mage', 'object']`", "`['Paladin', 'Guerrier', 'Mage', 'Personnage', 'object']`", "`['Paladin', 'Mage', 'Guerrier', 'Personnage', 'object']`", "`['Paladin', 'Personnage', 'object']`"], a: 1, why: "Personnage, mère commune, ne vient qu'après toutes ses filles, et une seule fois." },
        { t: "fill", q: "L'ordre dans lequel Python cherche une méthode s'appelle le ___ (trois lettres).", a: ["MRO"], why: "Method Resolution Order, consultable avec Classe.__mro__." },
      ],
    },
    {
      id: "j2b-mixins",
      title: "Les mixins : de petites capacités à ajouter",
      learn: [
        "Un **mixin** est une **petite classe qui apporte une seule capacité**. Elle ne s'utilise jamais seule : on la **combine** avec une classe principale. `JournalisableMixin` ajoute `journaliser` ; il crée `_journal` au premier appel (test `hasattr`), ce qui lui évite d'avoir un `__init__`. `type(self).__name__` donne le nom de la classe **réelle** de l'objet : « Boss », pas « JournalisableMixin ».",
        "`SerialisableMixin` : `vars(self)` renvoie le dictionnaire des attributs de l'objet, que `json.dumps` transforme en texte JSON. **Règles** : pas d'`__init__` (ou très simple), pas d'état complexe, une seule responsabilité.",
        "`class Boss(JournalisableMixin, SerialisableMixin, Monstre): pass` : un Monstre avec deux capacités en plus. Convention : **suffixe `Mixin`, placé à gauche** de la classe principale. Le corps est vide : `__init__` vient de `Monstre`. Vous en croiserez : Django (`LoginRequiredMixin`), `socketserver.ThreadingMixIn`…",
      ],
      code: `import json

class JournalisableMixin:
    """Ajoute un journal à n'importe quelle classe."""
    def journaliser(self, message):
        if not hasattr(self, "_journal"):
            self._journal = []
        self._journal.append(f"[{type(self).__name__}] {message}")

class SerialisableMixin:
    def vers_json(self):
        return json.dumps(vars(self), ensure_ascii=False)

class Monstre:
    def __init__(self, nom, pv):
        self.nom, self.pv = nom, pv

class Boss(JournalisableMixin, SerialisableMixin, Monstre):
    pass

roi = Boss("Roi Gobelin", 90)
roi.journaliser("entre en scène")
print(roi._journal)
print(SerialisableMixin.vers_json(Monstre("Slime", 20)))`,
      retiens: "Mixin : une petite classe, une capacité, sans état complexe ; on la place à gauche de la classe principale.",
      keys: [["Mixin", "Petite classe qui ajoute une seule capacité, conçue pour être combinée par héritage multiple, jamais utilisée seule."]],
      ex: [
        { t: "qcm", code: `class JournalisableMixin:\n    def journaliser(self, message):\n        if not hasattr(self, "_journal"):\n            self._journal = []\n        self._journal.append(f"[{type(self).__name__}] {message}")\n\nclass Monstre:\n    def __init__(self, nom):\n        self.nom = nom\n\nclass Dragon(JournalisableMixin, Monstre):\n    pass\n\nd = Dragon("Smaug")\nd.journaliser("crache du feu")\nd.journaliser("rugit")\nprint(d._journal)`, q: "Prédis l'affichage.", o: ["`['[Dragon] crache du feu', '[Dragon] rugit']`", "`['[JournalisableMixin] crache du feu', '[JournalisableMixin] rugit']`", "`['[Dragon] rugit']`", "Une erreur AttributeError : _journal"], a: 0, why: "_journal est créé au premier appel, puis complété. type(self) est la classe réelle : Dragon." },
        { t: "qcm", code: `import json\n\nclass SerialisableMixin:\n    def vers_json(self):\n        return json.dumps(vars(self), ensure_ascii=False)\n\nclass Potion(SerialisableMixin):\n    def __init__(self, nom, soin):\n        self.nom, self.soin = nom, soin\n\nprint(Potion("Élixir", 30).vers_json())`, q: "Prédis l'affichage.", o: ["`{\"nom\": \"Élixir\", \"soin\": 30}`", "`{'nom': 'Élixir', 'soin': 30}`", "`{\"nom\": \"Elixir\", \"soin\": \"30\"}`", "`Potion(nom='Élixir', soin=30)`"], a: 0, why: "vars(self) donne les attributs ; json.dumps écrit du JSON (guillemets doubles) ; ensure_ascii=False garde le É." },
        { t: "qcm", q: "Lequel de ces mixins ne respecte PAS les règles du cours ?", o: ["Un mixin qui ajoute seulement journaliser()", "Un mixin avec un gros __init__ qui crée 6 attributs et gère une connexion réseau", "Un mixin sans __init__ qui ajoute vers_json()", "Un mixin nommé SoinMixin"], a: 1, why: "Règles : pas d'__init__ (ou très simple), pas d'état complexe, une seule responsabilité." },
        { t: "fill", q: "Par convention, le nom d'un mixin se termine par ___.", a: ["Mixin"], why: "JournalisableMixin, SerialisableMixin, LoginRequiredMixin…" },
        { t: "py", q: "Écris `SoinMixin` (sans `__init__`) : sa méthode `soigner(points)` ajoute des PV **sans dépasser `pv_max`** et renvoie les PV réellement rendus. Puis `class Paladin(SoinMixin, Hero): pass`.", start: `class Hero:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self.pv = pv_max\n\n\nclass SoinMixin:\n    pass\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self.pv = pv_max\n\n\nclass SoinMixin:\n    def soigner(self, points):\n        avant = self.pv\n        self.pv = min(self.pv_max, self.pv + points)\n        return self.pv - avant\n\n\nclass Paladin(SoinMixin, Hero):\n    pass`, tests: `p = Paladin("Arthur", 100)\np.pv = 70\nassert p.soigner(20) == 20 and p.pv == 90, "70 + 20 = 90, 20 PV rendus"\nassert p.soigner(50) == 10 and p.pv == 100, "plafonné à 100 : seulement 10 PV rendus"\nassert [k.__name__ for k in Paladin.__mro__] == ["Paladin", "SoinMixin", "Hero", "object"], "Paladin(SoinMixin, Hero) : le mixin à gauche"\nassert "__init__" not in vars(SoinMixin), "un mixin n'a pas d'__init__"\nassert not hasattr(Hero("Bob", 10), "soigner"), "Hero seul ne doit pas savoir soigner"`, need: ["class Paladin(SoinMixin, Hero)"], why: "Le mixin n'utilise que pv et pv_max, fournis par la classe principale." },
      ],
    },
    {
      id: "j2b-est-un",
      title: "« Est-un » ou « a-un » : héritage ou composition ?",
      learn: [
        "La question à se poser avant chaque `class X(Y)`. **Est-un** → héritage : un Guerrier **est un** Héros, un Boss **est un** Monstre. **A-un** → **composition** : un Héros **a une** Arme, un Héros **a un** Inventaire. Un Héros est une Arme ? Absurde : composition. Le test : si « X est un Y » est vrai **dans tous les cas d'utilisation** (même comportement), l'héritage est possible. Sinon, X a un Y.",
        "**Composition** : l'objet **range un autre objet dans un attribut** (`self.arme`, `self.inventaire`). Le héros **délègue** : il ne calcule pas les dégâts lui-même, il les demande à son arme. **Souplesse** : on remplace l'objet contenu en cours de partie (`aria.arme = Arme(\"Hache\", 18)`), alors qu'un objet ne peut pas changer de classe mère.",
        "**Le piège de l'inventaire** : un Inventaire est une liste ? Non : il **a** une liste. Hériter de `list` exposerait `append`, `sort`, `clear`… et **contournerait la capacité maximale**. « **Préférez la composition à l'héritage** » (*Design Patterns*, Gang of Four, 1994).",
      ],
      code: `class Arme:
    def __init__(self, nom, degats):
        self.nom, self.degats = nom, degats

class Inventaire:
    def __init__(self):
        self._objets = []

class Hero:
    def __init__(self, nom, arme):
        self.nom = nom
        self.arme = arme                 # A-UN : le héros a une arme
        self.inventaire = Inventaire()   # A-UN : et un inventaire

    def attaquer(self):
        return self.arme.degats          # il délègue à son arme

class Guerrier(Hero):                    # EST-UN : héritage
    pass

aria = Guerrier("Aria", Arme("Épée", 12))
print(aria.attaquer())
aria.arme = Arme("Hache", 18)            # on change d'arme en jeu
print(aria.attaquer())`,
      retiens: "« Est-un » (toujours vrai) → héritage ; « a-un » → composition, dans un attribut. Préférez la composition.",
      keys: [
        ["Composition", "Relation « a-un » : un objet en contient un autre dans un attribut et lui délègue une partie du travail."],
        ["Délégation", "Un objet confie une tâche à un objet qu'il contient (le héros demande les dégâts à son arme)."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q6 · « Un héros a un inventaire » se modélise par…", o: ["class Hero(Inventaire)", "une composition", "un mixin", "un Protocol"], a: 1, why: "Relation « a-un » : le héros possède un objet Inventaire (losange plein en UML)." },
        { t: "qcm", code: `class Inventaire(list):\n    CAPACITE = 2\n    def ajouter(self, objet):\n        if len(self) >= self.CAPACITE:\n            raise ValueError("plein")\n        self.append(objet)\n\nsac = Inventaire()\nsac.ajouter("épée")\nsac.ajouter("arc")\nsac.append("bouclier")\nprint(len(sac))`, q: "Prédis l'affichage (l'inventaire hérite de list).", o: ["`2`", "`3`", "Une erreur ValueError", "Une erreur AttributeError"], a: 1, why: "Le piège : append, hérité de list, contourne la règle de capacité. Avec la composition, seule ajouter() serait exposée." },
        { t: "qcm", q: "Laquelle de ces relations est un « est-un » ?", o: ["Un Héros et son Arme", "Un Boss et un Monstre", "Un Héros et son Inventaire", "Une Équipe et ses Héros"], a: 1, why: "Un Boss est un Monstre dans tous les cas : héritage. Les autres sont des « a-un »." },
        { t: "fill", q: "« Préférez la ___ à l'héritage » (Gang of Four, 1994).", a: ["composition"], why: "Plus souple : on change l'objet contenu en cours de route, et on évite l'explosion du nombre de classes." },
        { t: "py", q: "Écris `Inventaire(capacite)` **par composition** (il A une liste `_objets`, il n'hérite PAS de `list`) : `ajouter(objet)` lève `ValueError` si l'inventaire est plein, `__len__` renvoie le nombre d'objets, `__contains__` permet `\"arc\" in sac`.", start: `class Inventaire:\n    pass\n`, sol: `class Inventaire:\n    def __init__(self, capacite):\n        self.capacite = capacite\n        self._objets = []\n\n    def ajouter(self, objet):\n        if len(self._objets) >= self.capacite:\n            raise ValueError("inventaire plein")\n        self._objets.append(objet)\n\n    def __len__(self):\n        return len(self._objets)\n\n    def __contains__(self, objet):\n        return objet in self._objets`, tests: `sac = Inventaire(2)\nsac.ajouter("épée")\nsac.ajouter("arc")\nassert len(sac) == 2 and "arc" in sac and "hache" not in sac, "len et in doivent fonctionner"\ntry:\n    sac.ajouter("bouclier")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("un inventaire plein doit lever ValueError")\nassert not isinstance(sac, list), "Inventaire ne doit pas hériter de list (composition)"\nassert not hasattr(sac, "append"), "append ne doit pas être exposé : seule ajouter() respecte la capacité"`, need: ["self._objets"], ban: ["(list)"], why: "La liste est cachée dans un attribut : la seule porte d'entrée est ajouter(), qui respecte la capacité." },
      ],
    },
    {
      id: "j2b-explosion",
      title: "L'explosion combinatoire de l'héritage",
      learn: [
        "Le studio veut des montures qui volent, nagent et/ou sprintent. Par héritage : `MontureVolante`, `MontureNageuse`, `MontureRapide`, `MontureVolanteNageuse`, `MontureVolanteRapide`, `MontureNageuseRapide`, `MontureVolanteNageuseRapide`… **3 capacités → 7 sous-classes** (8 classes avec `Monture`), **4 → 15** (16 avec `Monture`). C'est l'**explosion combinatoire**.",
        "Autre limite : **la classe d'un objet est fixée à sa création**. Une monture ne peut pas apprendre à voler en cours de partie.",
        "Par **composition** : **une seule classe `Monture`**, qui contient une **liste de capacités**. Une nouvelle capacité est **une valeur de plus, pas une classe de plus**. `capacites=()` puis `list(capacites)` : chaque monture reçoit **sa propre liste**, ce qui évite le piège de la liste partagée vu au jour 1. Ce raisonnement mène aux patterns **Strategy** et **Decorator**.",
      ],
      code: `class Monture:
    def __init__(self, nom, capacites=()):
        self.nom = nom
        self.capacites = list(capacites)   # A des capacités

VOL, SPRINT = "voler", "sprinter"
griffon = Monture("Griffon", [VOL, SPRINT])
poney = Monture("Poney")
poney.capacites.append(VOL)            # il apprend en cours de partie
print(griffon.capacites, poney.capacites)
print(Monture("A").capacites is Monture("B").capacites)`,
      retiens: "n capacités combinables = 2^n − 1 sous-classes par héritage, mais une seule classe par composition.",
      keys: [["Explosion combinatoire", "Multiplication des sous-classes quand on veut toutes les combinaisons de capacités par héritage (2^n − 1)."]],
      ex: [
        { t: "qcm", q: "Avec 4 capacités combinables, combien de sous-classes de `Monture` faut-il par héritage ?", o: ["4", "8", "15", "16"], a: 2, why: "2^4 − 1 = 15 combinaisons non vides (16 classes en comptant Monture elle-même)." },
        { t: "qcm", q: "Pourquoi une `MontureNageuse` ne peut-elle pas apprendre à voler en cours de partie ?", o: ["Python interdit de modifier un objet", "Un objet ne change pas de classe : sa classe est fixée à la création", "Il faudrait un Protocol", "Les capacités sont privées"], a: 1, why: "Avec la composition, il suffit d'ajouter une capacité à la liste." },
        { t: "qcm", code: `class Monture:\n    def __init__(self, nom, capacites=[]):\n        self.nom = nom\n        self.capacites = capacites\n\na = Monture("A")\nb = Monture("B")\na.capacites.append("voler")\nprint(b.capacites)`, q: "Prédis l'affichage (sans `list(...)`).", o: ["`[]`", "`['voler']`", "Une erreur", "`None`"], a: 1, why: "La liste par défaut est créée une seule fois et partagée : le piège du jour 1. D'où capacites=() puis list(capacites)." },
        { t: "fill", q: "Une seule classe `Monture` qui contient une liste de capacités : on a remplacé l'héritage par la ___.", a: ["composition"], why: "Une capacité de plus est une valeur, pas une classe." },
      ],
    },
    {
      id: "j2b-montures",
      title: "Entraînement 5 · L'écurie : de l'héritage à la composition",
      learn: [
        "Entraînement ★★★ (`exercices/ex5_montures.py`). Un développeur a commencé par l'héritage : Monture, MontureVolante, MontureNageuse, MontureVolanteNageuse… **2^3 = 8 classes** pour 3 capacités, 16 pour 4. Refaites la conception par composition.",
        "Fournie : une dataclass figée `Capacite(nom, bonus_vitesse=0)` et trois constantes `VOL = Capacite(\"voler\", 20)`, `NAGE = Capacite(\"nager\", 5)`, `SPRINT = Capacite(\"sprinter\", 15)`. À écrire : **une seule classe** `Monture(nom, vitesse_de_base, capacites=())` qui **a** des capacités ; `vitesse()` = vitesse de base + somme des bonus ; `peut(nom_capacite) -> bool` ; `ajouter_capacite(capacite)` : une monture apprend en cours de jeu.",
        "Résultat attendu : `Monture(\"Griffon\", 30, [VOL, SPRINT])` a une vitesse de 30 + 20 + 15 = **65**, peut voler mais pas nager. Un `Poney` de vitesse 10 qui apprend `VOL` **deux fois** a une vitesse de **30**, pas 50 : une capacité déjà connue n'est pas ajoutée une seconde fois.",
      ],
      code: `griffon = Monture("Griffon", 30, [VOL, SPRINT])
print(griffon.vitesse(), griffon.peut("nager"))  # 65 False
poney = Monture("Poney", 10)
poney.ajouter_capacite(VOL)        # il apprend à voler !
poney.ajouter_capacite(VOL)        # déjà connu : rien ne change
print(poney.peut("voler"), poney.vitesse())     # True 30`,
      brut: true,
      retiens: "Une seule classe, une liste de capacités : la vitesse et les pouvoirs se calculent à partir de ce qu'elle contient.",
      ex: [
        { t: "qcm", q: "Que vaut `Monture(\"Hippocampe\", 20, [NAGE]).vitesse()` ?", o: ["`20`", "`25`", "`45`", "`5`"], a: 1, why: "20 + 5 (bonus de NAGE) = 25." },
        { t: "qcm", q: "Pourquoi le test ajoute-t-il `VOL` deux fois au poney et attend une vitesse de 30 ?", o: ["Un oubli du prof", "Pour vérifier qu'une capacité déjà connue n'est pas ajoutée deux fois (sinon 10 + 20 + 20 = 50)", "Parce que VOL vaut 10", "Parce que ajouter_capacite remplace la liste"], a: 1, why: "ajouter_capacite doit ignorer un doublon. Capacite étant une dataclass, == compare les champs : `capacite in self.capacites` suffit." },
        { t: "py", q: "Énoncé `ex5_montures.py` · Écris `Monture(nom, vitesse_de_base, capacites=())` avec `vitesse()`, `peut(nom_capacite)` et `ajouter_capacite(capacite)` (sans doublon). `Capacite`, `VOL`, `NAGE` et `SPRINT` sont fournis.", start: `from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Capacite:\n    nom: str\n    bonus_vitesse: int = 0\n\n\nVOL = Capacite("voler", 20)\nNAGE = Capacite("nager", 5)\nSPRINT = Capacite("sprinter", 15)\n\n\nclass Monture:\n    def __init__(self, nom, vitesse_de_base, capacites=()):\n        # TODO : la monture A une liste de capacités\n        pass\n\n    # TODO : vitesse(), peut(nom_capacite), ajouter_capacite(capacite)\n`, sol: `from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Capacite:\n    nom: str\n    bonus_vitesse: int = 0\n\n\nVOL = Capacite("voler", 20)\nNAGE = Capacite("nager", 5)\nSPRINT = Capacite("sprinter", 15)\n\n\nclass Monture:\n    def __init__(self, nom, vitesse_de_base, capacites=()):\n        self.nom = nom\n        self.vitesse_de_base = vitesse_de_base\n        self.capacites = list(capacites)\n\n    def vitesse(self):\n        return self.vitesse_de_base + sum(c.bonus_vitesse for c in self.capacites)\n\n    def peut(self, nom_capacite):\n        return any(c.nom == nom_capacite for c in self.capacites)\n\n    def ajouter_capacite(self, capacite):\n        if capacite not in self.capacites:\n            self.capacites.append(capacite)`, tests: `griffon = Monture("Griffon", 30, [VOL, SPRINT])\nassert griffon.vitesse() == 65 and griffon.peut("voler") and not griffon.peut("nager"), "Griffon : 65, vole, ne nage pas"\nhippocampe = Monture("Hippocampe", 20, [NAGE])\nassert hippocampe.vitesse() == 25, "Hippocampe : 20 + 5 = 25"\nponey = Monture("Poney", 10)\nponey.ajouter_capacite(VOL)\nponey.ajouter_capacite(VOL)\nassert poney.peut("voler") and poney.vitesse() == 30, "Poney : VOL appris une seule fois, vitesse 30"\nassert Monture("A", 1).capacites is not Monture("B", 1).capacites, "chaque monture doit avoir sa propre liste"\nliste = [NAGE]\nm = Monture("C", 1, liste)\nm.ajouter_capacite(VOL)\nassert liste == [NAGE], "la liste passée au constructeur ne doit pas être modifiée : copie-la avec list()"`, need: ["list(capacites)"], why: "Une seule classe : les pouvoirs sont des valeurs dans une liste, qu'on peut enrichir en cours de jeu." },
      ],
    },
    {
      id: "j2b-uml-relations",
      title: "Les relations entre classes en UML",
      learn: [
        "Six relations à connaître. **Association** `Hero → Monstre` : « connaît », « utilise » (attaque). **Agrégation** `Equipe ◇— Hero` : un tout et des parties **qui vivent sans lui**. **Composition** `Hero ◆— Inventaire` : les parties **naissent et meurent avec le tout**.",
        "**Héritage** `Guerrier —▷ Hero` : « est-un », trait plein, pointe triangulaire creuse vers la mère. **Réalisation** `Potion - - ▷ Consommable` : implémente une interface / un Protocol (pointillés). **Dépendance** `combat - - > Hero` : utilise **temporairement** (un paramètre).",
        "**Multiplicités** : combien d'objets de chaque côté du lien. `1` exactement un ; `0..1` zéro ou un ; `*` (ou `0..*`) zéro ou plusieurs ; `1..*` au moins un ; `2..5` entre deux et cinq.",
      ],
      code: `Association    Hero ───────> Monstre       « connaît / utilise »
Agrégation     Equipe ◇────── Hero         parties indépendantes
Composition    Hero ◆──────── Inventaire   parties liées au tout
Héritage       Guerrier ─────▷ Hero        « est-un »
Réalisation    Potion - - - -▷ Consommable  implémente un contrat
Dépendance     combat - - - -> Hero        usage temporaire

Multiplicités : 1 · 0..1 · * (0..*) · 1..* · 2..5`,
      brut: true,
      retiens: "◇ agrégation (parties indépendantes), ◆ composition (parties liées), ▷ plein héritage, ▷ pointillé réalisation.",
      keys: [
        ["Agrégation (◇)", "Un tout et des parties qui existent sans lui et peuvent être partagées (une équipe et ses héros)."],
        ["Composition UML (◆)", "Les parties naissent et meurent avec le tout (un héros et son inventaire)."],
        ["Réalisation", "Flèche pointillée à pointe creuse : la classe implémente une interface ou un Protocol."],
        ["Multiplicité", "Nombre d'objets de chaque côté d'un lien UML : 1, 0..1, *, 1..*…"],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q8 · En UML, une flèche pleine à pointe triangulaire creuse signifie…", o: ["composition", "dépendance", "héritage", "association"], a: 2, why: "Héritage (généralisation), de la fille vers la mère. En pointillés : réalisation d'une interface." },
        { t: "qcm", q: "Une équipe regroupe des héros ; si l'équipe est dissoute, les héros existent toujours. Quelle relation ?", o: ["Composition ◆", "Agrégation ◇", "Héritage ▷", "Dépendance"], a: 1, why: "Les parties vivent sans le tout : agrégation (losange vide)." },
        { t: "qcm", q: "Que signifie la multiplicité `1..*` ?", o: ["Exactement un", "Zéro ou un", "Au moins un", "Zéro ou plusieurs"], a: 2, why: "1..* : un minimum de 1, pas de maximum. * seul (0..*) autorise zéro." },
        { t: "qcm", q: "`Potion` respecte le Protocol `Consommable` sans en hériter. Quelle flèche ?", o: ["Héritage, trait plein ▷", "Réalisation, pointillés ▷", "Composition ◆", "Association simple"], a: 1, why: "On implémente un contrat : réalisation, en pointillés." },
        { t: "fill", q: "Le losange plein ◆ représente la ___ : les parties disparaissent avec le tout.", a: ["composition"], why: "Le losange vide ◇ est l'agrégation." },
      ],
    },
    {
      id: "j2b-uml-code",
      title: "Les relations UML, en code",
      learn: [
        "**Composition ◆** : la partie est **créée par le tout**, dans son `__init__` (`self.inventaire = Inventaire()`), et disparaît avec lui. **Agrégation ◇** : la partie **existe sans le tout** et peut être partagée : elle est **reçue** en paramètre (`self.heros = heros`).",
        "**Association** : un lien sans possession, par exemple une méthode `attaquer(self, monstre)`. **En cas de doute, une association simple suffit.** **Dépendance** : usage temporaire, par exemple les paramètres d'une fonction `combat(hero, monstre)`.",
        "**Héritage ▷** (trait plein vers une classe mère) : `class Guerrier(Hero)`. **Réalisation - - ▷** (pointillé vers une interface ou un Protocol) : une classe qui respecte un Protocol.",
      ],
      code: `class Inventaire:
    pass

class Hero:
    def __init__(self, nom):
        self.nom = nom
        self.inventaire = Inventaire()    # composition : créé ici

    def attaquer(self, monstre):          # association
        ...

class Equipe:
    def __init__(self, heros):
        self.heros = heros                # agrégation : reçus

class Guerrier(Hero): ...                 # héritage

def combat(hero, monstre): ...            # dépendance : paramètres

aria = Hero("Aria")
equipe = Equipe([aria])
del equipe                                # l'équipe disparaît...
print(aria.nom, type(aria.inventaire).__name__)   # ...Aria et son inventaire restent`,
      retiens: "Créé dans __init__ → composition ; reçu en paramètre et gardé → agrégation ; simple paramètre → dépendance.",
      ex: [
        { t: "qcm", q: "Dans `Equipe.__init__(self, heros): self.heros = heros`, quelle relation entre Equipe et Hero ?", o: ["Composition", "Agrégation", "Héritage", "Réalisation"], a: 1, why: "Les héros sont reçus de l'extérieur et existent sans l'équipe : agrégation." },
        { t: "qcm", q: "Dans `Hero.__init__`, la ligne `self.inventaire = Inventaire()` traduit…", o: ["une agrégation", "une composition", "une dépendance", "un héritage"], a: 1, why: "L'inventaire est créé par le héros, pour lui seul : il vit et meurt avec lui." },
        { t: "qcm", q: "`def combat(hero, monstre): ...` crée quel lien avec Hero ?", o: ["Composition", "Dépendance : usage temporaire par paramètre", "Agrégation", "Héritage"], a: 1, why: "combat utilise le héros le temps de l'appel, sans le garder : dépendance (flèche pointillée)." },
        { t: "qcm", q: "Tu hésites entre agrégation, composition et association pour un lien. Que conseille le cours ?", o: ["Toujours la composition", "Une association simple suffit", "Ne rien dessiner", "Un héritage"], a: 1, why: "En cas de doute, une association simple suffit : mieux vaut un lien juste qu'une nuance fausse." },
      ],
    },
    {
      id: "j2b-quete",
      title: "Quête 2 · Les classes de héros",
      learn: [
        "PyQuest v0.2 : le studio veut trois classes de héros et des boss qui s'énervent. **Interdiction de copier-coller** : tout le code commun doit vivre dans une classe abstraite. **1.** `Personnage` (abstraite) : `pv`, `est_vivant`, `recevoir_degats`, `attaquer`, `__str__` ; méthode abstraite `degats_de_base()`. **2.** `Hero(Personnage)` : niveau, XP, arme, inventaire ; attribut `PV_DE_DEPART` ; méthode abstraite `capacite_speciale()`.",
        "**3.** `Guerrier`, `Mage`, `Archer` : Coup puissant (×2), Boule de feu (mana), Double tir (+25 % de critique avec `super()`). **4.** `Monstre(Personnage)` et `Boss(Monstre)` : le boss fait +50 % de dégâts sous la moitié de ses PV. **5.** Protocol `Consommable` : `Potion`, `PotionDeMana`, `Parchemin` ; `Hero.utiliser(objet, cible)`. **6.** `combat()` : capacité spéciale tous les 3 tours.",
        "Le support ne donne pas toutes les règles chiffrées (mana, critique, hasard). Les exercices ci-dessous **fixent des règles précises** pour pouvoir être notés ; ils couvrent les étapes 1, 3, 4 et 6. Bonus du prof : un `Voleur` sans modifier les autres classes, un `JournalisableMixin` pour le Boss, le diagramme Mermaid, et le Dragon (« héritage ou composition ? »).",
      ],
      code: `«abstract» Personnage
  + nom: str
  # _pv: int
  degats_de_base(): int      {abstract}
  + attaquer(cible, rng): int
        ▲                        ▲
      Hero                    Monstre
  + niveau: int             + degats: int
  + arme: Arme              + degats_de_base(): int
  capacite_speciale(cible)  {abstract}
  + utiliser(objet, cible)       ▲
     ▲     ▲     ▲              Boss
 Guerrier Mage Archer

Hero ◆──── 1 Inventaire
«protocol» Consommable : nom: str, utiliser(cible): str
Potion, PotionDeMana, Parchemin le respectent sans hériter.`,
      brut: true,
      retiens: "Le commun dans la classe abstraite, la différence dans chaque fille, les capacités par composition ou Protocol.",
      ex: [
        { t: "py", q: "Étapes 1 et 4 · Écris `Personnage(nom, pv_max)` **abstraite** : propriété `pv` (lecture seule, stockée dans `_pv`), propriété `est_vivant`, `recevoir_degats(d)` (jamais sous 0), `attaquer(cible)` qui inflige `degats_de_base()` à la cible et renvoie ce nombre, `__str__` → `\"<nom> (<pv>/<pv_max> PV)\"`, et la méthode abstraite `degats_de_base()`. Puis `Monstre(nom, pv_max, degats)` et `Boss(Monstre)` : +50 % (arrondi à l'entier inférieur) **strictement** sous la moitié de ses PV.", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Personnage(ABC):\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    @property\n    def pv(self):\n        return self._pv\n\n    @property\n    def est_vivant(self):\n        return self._pv > 0\n\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\n    @abstractmethod\n    def degats_de_base(self):\n        """Chaque personnage calcule ses dégâts."""\n\n    def attaquer(self, cible):\n        degats = self.degats_de_base()\n        cible.recevoir_degats(degats)\n        return degats\n\n    def __str__(self):\n        return f"{self.nom} ({self._pv}/{self.pv_max} PV)"\n\n\nclass Monstre(Personnage):\n    def __init__(self, nom, pv_max, degats):\n        super().__init__(nom, pv_max)\n        self.degats = degats\n\n    def degats_de_base(self):\n        return self.degats\n\n\nclass Boss(Monstre):\n    def degats_de_base(self):\n        base = super().degats_de_base()\n        if self.pv < self.pv_max / 2:\n            return int(base * 1.5)\n        return base`, tests: `try:\n    Personnage("X", 1)\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Personnage doit être abstraite")\nslime = Monstre("Slime", 20, 3)\nroi = Boss("Roi Gobelin", 100, 10)\nassert str(roi) == "Roi Gobelin (100/100 PV)", "__str__ : 'Roi Gobelin (100/100 PV)'"\nassert roi.attaquer(slime) == 10 and slime.pv == 10, "Roi Gobelin non enragé : 10 dégâts"\nroi.recevoir_degats(60)\nassert roi.attaquer(slime) == 15 and slime.pv == 0 and not slime.est_vivant, "enragé (40 PV) : 15 dégâts, le slime meurt"\nroi.recevoir_degats(999)\nassert roi.pv == 0, "les PV ne descendent pas sous 0"\ntry:\n    roi.pv = 50\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("pv doit être en lecture seule")\nb = Boss("B", 100, 7)\nb.recevoir_degats(50)\nassert b.degats_de_base() == 7, "50 PV pile : pas encore enragé"\nassert "attaquer" not in vars(Monstre) and "attaquer" not in vars(Boss), "attaquer ne doit être écrit que dans Personnage"`, need: ["@abstractmethod", "super().__init__(", "super().degats_de_base()"], why: "Toute la mécanique de combat vit dans Personnage ; Monstre et Boss ne changent que le calcul des dégâts." },
        { t: "py", q: "Étape 3 · `Hero(nom, degats_arme)` est fourni (abstrait, avec `capacite_speciale(cible)` abstraite). Écris : `Guerrier` (capacité : inflige `2 * degats_de_base()` à la cible, renvoie ce nombre) ; `Mage` (attribut `mana = 30` à la création ; capacité : si `mana >= 10`, retire 10 de mana et inflige 25, sinon 0 dégât) ; `Archer` (redéfinit `degats_de_base` : +25 % arrondi à l'entier inférieur, avec `super()` ; capacité : deux attaques normales, renvoie le total).", start: `from abc import ABC, abstractmethod\n\n\nclass Cible:\n    def __init__(self, pv):\n        self.pv = pv\n\n    def recevoir_degats(self, d):\n        self.pv = max(0, self.pv - d)\n\n\nclass Hero(ABC):\n    PV_DE_DEPART = 100\n\n    def __init__(self, nom, degats_arme):\n        self.nom = nom\n        self.degats_arme = degats_arme\n        self.pv = Hero.PV_DE_DEPART\n\n    def degats_de_base(self):\n        return self.degats_arme\n\n    def attaquer(self, cible):\n        d = self.degats_de_base()\n        cible.recevoir_degats(d)\n        return d\n\n    @abstractmethod\n    def capacite_speciale(self, cible):\n        """Renvoie les dégâts infligés."""\n\n\n# Guerrier, Mage, Archer\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Cible:\n    def __init__(self, pv):\n        self.pv = pv\n\n    def recevoir_degats(self, d):\n        self.pv = max(0, self.pv - d)\n\n\nclass Hero(ABC):\n    PV_DE_DEPART = 100\n\n    def __init__(self, nom, degats_arme):\n        self.nom = nom\n        self.degats_arme = degats_arme\n        self.pv = Hero.PV_DE_DEPART\n\n    def degats_de_base(self):\n        return self.degats_arme\n\n    def attaquer(self, cible):\n        d = self.degats_de_base()\n        cible.recevoir_degats(d)\n        return d\n\n    @abstractmethod\n    def capacite_speciale(self, cible):\n        """Renvoie les dégâts infligés."""\n\n\nclass Guerrier(Hero):\n    def capacite_speciale(self, cible):\n        d = 2 * self.degats_de_base()\n        cible.recevoir_degats(d)\n        return d\n\n\nclass Mage(Hero):\n    def __init__(self, nom, degats_arme):\n        super().__init__(nom, degats_arme)\n        self.mana = 30\n\n    def capacite_speciale(self, cible):\n        if self.mana < 10:\n            return 0\n        self.mana -= 10\n        cible.recevoir_degats(25)\n        return 25\n\n\nclass Archer(Hero):\n    def degats_de_base(self):\n        return int(super().degats_de_base() * 1.25)\n\n    def capacite_speciale(self, cible):\n        return self.attaquer(cible) + self.attaquer(cible)`, tests: `c = Cible(200)\nassert Guerrier("Brakk", 12).capacite_speciale(c) == 24 and c.pv == 176, "Guerrier : 2 x 12 = 24"\nm = Mage("Lyra", 4)\nassert m.pv == 100 and m.mana == 30, "Mage : 100 PV, 30 de mana"\nassert [m.capacite_speciale(c) for _ in range(4)] == [25, 25, 25, 0] and m.mana == 0, "3 boules de feu, puis plus de mana"\nassert c.pv == 101, "176 - 75 = 101"\na = Archer("Sylas", 10)\nassert a.degats_de_base() == 12, "Archer : 10 x 1.25 = 12 (arrondi inférieur)"\nassert a.capacite_speciale(c) == 24 and c.pv == 77, "Double tir : 12 + 12"\nfor k in (Guerrier, Mage, Archer):\n    assert issubclass(k, Hero), k.__name__ + " doit hériter de Hero"`, need: ["super().degats_de_base()", "super().__init__("], why: "Chaque classe de héros n'écrit que sa capacité ; l'Archer étend le calcul de base au lieu de le recopier." },
        { t: "py", q: "Étape 6 · Écris `combat(hero, monstre)` : à chaque tour (numéroté à partir de 1), le héros utilise `capacite_speciale(monstre)` si le numéro du tour est un multiple de 3, sinon `attaquer(monstre)` ; puis, si le monstre est encore vivant, il riposte avec `attaquer(hero)`. Le combat s'arrête dès qu'un des deux tombe. Renvoie `(nom_du_vainqueur, nombre_de_tours)`.", start: `class Combattant:\n    def __init__(self, nom, pv, degats, special=None):\n        self.nom, self.pv, self.degats = nom, pv, degats\n        self.special = special if special is not None else degats\n\n    @property\n    def est_vivant(self):\n        return self.pv > 0\n\n    def attaquer(self, cible):\n        cible.pv = max(0, cible.pv - self.degats)\n\n    def capacite_speciale(self, cible):\n        cible.pv = max(0, cible.pv - self.special)\n\n\ndef combat(hero, monstre):\n    pass\n`, sol: `class Combattant:\n    def __init__(self, nom, pv, degats, special=None):\n        self.nom, self.pv, self.degats = nom, pv, degats\n        self.special = special if special is not None else degats\n\n    @property\n    def est_vivant(self):\n        return self.pv > 0\n\n    def attaquer(self, cible):\n        cible.pv = max(0, cible.pv - self.degats)\n\n    def capacite_speciale(self, cible):\n        cible.pv = max(0, cible.pv - self.special)\n\n\ndef combat(hero, monstre):\n    tour = 0\n    while hero.est_vivant and monstre.est_vivant:\n        tour += 1\n        if tour % 3 == 0:\n            hero.capacite_speciale(monstre)\n        else:\n            hero.attaquer(monstre)\n        if monstre.est_vivant:\n            monstre.attaquer(hero)\n    vainqueur = hero if hero.est_vivant else monstre\n    return vainqueur.nom, tour`, tests: `h = Combattant("Aria", 100, 10, special=30)\nm = Combattant("Troll", 50, 5)\nassert combat(h, m) == ("Aria", 3), "tours 1 et 2 : 10 + 10, tour 3 : spéciale 30 -> le troll tombe au tour 3"\nassert h.pv == 90, "le troll riposte aux tours 1 et 2 seulement (2 x 5)"\nh2 = Combattant("Bob", 20, 1)\nm2 = Combattant("Dragon", 500, 15)\nassert combat(h2, m2) == ("Dragon", 2), "Bob tombe au tour 2"\nh3 = Combattant("Cid", 100, 5, special=100)\nassert combat(h3, Combattant("Ogre", 60, 1)) == ("Cid", 3), "la spéciale du tour 3 achève l'ogre"`, need: ["% 3", "capacite_speciale("], why: "combat ne connaît que attaquer, capacite_speciale et est_vivant : il marchera avec n'importe quelle classe de héros." },
        { t: "qcm", q: "Bonus · Le Dragon : un Boss volant qui attaque deux fois par tour. Que conseille le cours ?", o: ["Créer BossVolant, BossDoubleAttaque, BossVolantDoubleAttaque…", "Dragon hérite de Boss (il EST un boss) et reçoit ses capacités (vol, double attaque) par composition", "Faire hériter Dragon de Monture", "Un if isinstance(monstre, Dragon) dans combat()"], a: 1, why: "« Est-un » pour le lien principal (un Dragon est un Boss), « a-un » pour les capacités combinables : on évite l'explosion combinatoire." },
        { t: "qcm", q: "Bonus · Ajouter un `Voleur` sans modifier aucune autre classe illustre…", o: ["le principe de substitution de Liskov", "le principe ouvert/fermé", "la composition", "le name mangling"], a: 1, why: "Ouvert à l'extension (une nouvelle classe), fermé à la modification (rien d'autre ne change)." },
      ],
    },
  ],
});
