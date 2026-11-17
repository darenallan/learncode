/* Jour 2 (1/2) · Jour_2_Heritage_polymorphisme_abstraction.pptx, parties 01 et 02 :
   héritage, super(), redéfinition, isinstance et MRO simple, polymorphisme, duck typing.
   Entraînement 1 (les PNJ du village) : énoncé EXO/jour 2/ex1_pnj.py. */
COURS.day("poo", {
  id: "j2a",
  label: "Jour 2 (1/2)",
  title: "Héritage et polymorphisme",
  summary: "Factoriser avec class Fille(Mere), initialiser la partie héritée avec super().__init__, redéfinir et étendre une méthode, isinstance et __mro__, puis le polymorphisme : un même appel, des comportements différents, sans if sur les types.",
  bricks: [
    {
      id: "j2a-copier-coller",
      title: "Le problème : Hero et Monstre se ressemblent trop",
      learn: [
        "Fin du jour 1, PyQuest a deux classes : `Hero` et `Monstre`. Regardez-les côte à côte : **le même code** pour `nom`, `pv_max`, `_pv`, la propriété `est_vivant` et la méthode `recevoir_degats`. Seul `degats` est propre au monstre.",
        "Message du studio : « On veut des **guerriers**, des **mages**, des **archers**, et des **boss** qui s'énervent quand ils sont blessés. » Si on copie-colle encore, `recevoir_degats` existera en 6 exemplaires : **chaque bug sera à corriger à 6 endroits**, et on finira par en oublier un.",
        "La solution du jour : **factoriser**. On écrit une seule fois ce qui est commun, dans une classe mère, et chaque classe ne garde que ce qui lui est propre. C'est l'**héritage**.",
      ],
      code: `class Hero:
    def __init__(self, nom, pv_max=100):
        self.nom = nom
        self.pv_max = pv_max
        self._pv = pv_max

    def recevoir_degats(self, degats):
        self._pv = max(0, self._pv - degats)

class Monstre:
    def __init__(self, nom, pv, degats):
        self.nom = nom              # recopié
        self.pv_max = pv            # recopié
        self._pv = pv               # recopié
        self.degats = degats        # le seul vrai ajout

    def recevoir_degats(self, degats):
        self._pv = max(0, self._pv - degats)   # recopié mot pour mot

print(Hero.recevoir_degats is Monstre.recevoir_degats)   # deux copies distinctes`,
      retiens: "Du code recopié, c'est un bug à corriger à plusieurs endroits. On factorise le commun dans une classe mère.",
      keys: [["Factoriser", "Écrire une seule fois le code commun à plusieurs classes, au lieu de le recopier."]],
      ex: [
        { t: "qcm", q: "Pourquoi copier-coller `recevoir_degats` dans 6 classes est-il dangereux ?", o: ["Le programme devient plus lent", "Un bug devra être corrigé 6 fois, et on risque d'en oublier un", "Python interdit deux méthodes du même nom", "Les objets prennent plus de mémoire"], a: 1, why: "Le code fonctionne, mais il devient fragile : une correction faite à un endroit et oubliée ailleurs crée des comportements différents." },
        { t: "qcm", q: "Dans `Hero` et `Monstre`, qu'est-ce qui est **propre** au monstre ?", o: ["`nom`", "`_pv`", "`degats`", "`recevoir_degats`"], a: 2, why: "nom, pv_max, _pv, est_vivant et recevoir_degats sont communs : ils iront dans la classe mère. Seul degats reste dans Monstre." },
        { t: "qcm", q: "Le studio veut Guerrier, Mage, Archer et Boss en plus de Hero et Monstre. Sans héritage, combien de copies de `recevoir_degats` ?", o: ["1", "4", "6", "2"], a: 2, why: "Une par classe : Hero, Monstre, Guerrier, Mage, Archer, Boss. Avec l'héritage, une seule." },
        { t: "fill", q: "Écrire une seule fois le code commun à plusieurs classes, c'est ___ le code.", a: ["factoriser"], why: "Le but de l'héritage : factoriser dans la classe mère." },
      ],
    },
    {
      id: "j2a-heritage",
      title: "L'héritage : class Fille(Mere)",
      learn: [
        "La classe mère `Personnage` regroupe **tout ce qui est commun** : le nom, les PV, `est_vivant` et `recevoir_degats`. On écrit ensuite `class Hero(Personnage)` : **entre parenthèses, la classe mère**. `Hero` reçoit automatiquement **tous ses attributs et toutes ses méthodes**, y compris son `__init__`.",
        "Rien n'est recopié : `recevoir_degats` n'est écrit qu'une fois. **Un bug corrigé dans `Personnage` est corrigé pour toutes les filles.** La fille peut **enrichir** : elle ajoute ses propres méthodes (`saluer`) et ses propres attributs.",
        "Vocabulaire : **mère** / parente / **super-classe** ; **fille** / enfant / **sous-classe**. On dit aussi que `Hero` **dérive** de `Personnage`.",
      ],
      code: `class Personnage:
    def __init__(self, nom, pv_max):
        self.nom = nom
        self.pv_max = pv_max
        self._pv = pv_max

    @property
    def est_vivant(self):
        return self._pv > 0

    def recevoir_degats(self, degats):
        self._pv = max(0, self._pv - degats)

class Hero(Personnage):          # Hero hérite de Personnage
    def saluer(self):            # et ajoute ce qui lui est propre
        return f"Je suis {self.nom}"

aria = Hero("Aria", 100)         # __init__ hérité
aria.recevoir_degats(30)         # méthode héritée
print(aria._pv, aria.est_vivant, aria.saluer())`,
      retiens: "class Fille(Mere) : la fille reçoit tout ce que sait faire la mère, et peut l'enrichir.",
      keys: [
        ["Héritage", "Mécanisme par lequel une classe fille reçoit les attributs et méthodes de sa classe mère : class Fille(Mere)."],
        ["Classe mère", "Classe dont on hérite ; aussi parente ou super-classe."],
        ["Classe fille", "Classe qui hérite ; aussi enfant ou sous-classe."],
      ],
      ex: [
        { t: "qcm", code: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self._pv = pv_max\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\nclass Hero(Personnage):\n    def saluer(self):\n        return f"Je suis {self.nom}"\n\naria = Hero("Aria", 100)\naria.recevoir_degats(30)\nprint(aria._pv, aria.saluer())`, q: "Prédis l'affichage.", o: ["`70 Je suis Aria`", "`100 Je suis Aria`", "Une erreur AttributeError", "Une erreur TypeError : Hero n'a pas d'__init__"], a: 0, why: "Hero n'a pas d'__init__ : c'est celui de Personnage qui s'exécute. recevoir_degats est hérité : 100 − 30 = 70." },
        { t: "qcm", q: "Dans `class Monstre(Personnage):`, que désigne `Personnage` ?", o: ["La classe fille", "La classe mère", "Un paramètre du constructeur", "Un attribut de Monstre"], a: 1, why: "Entre parenthèses après le nom de la classe : la classe mère dont on hérite." },
        { t: "qcm", q: "Lequel n'est PAS un synonyme de « classe mère » ?", o: ["Super-classe", "Classe parente", "Sous-classe", "Classe de base"], a: 2, why: "Sous-classe = classe fille. Mère, parente, super-classe et classe de base désignent la même chose." },
        { t: "fill", q: "Pour que `Monstre` hérite de `Personnage`, on écrit `class Monstre(___):`.", a: ["Personnage"], why: "La classe mère se met entre parenthèses." },
        { t: "py", q: "Écris `Guerrier`, fille de `Personnage`, **sans recopier** son code : elle ajoute seulement la méthode `crier()` qui renvoie `\"<nom> pousse un cri de guerre !\"`.", start: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\n\nclass Guerrier:\n    pass\n`, sol: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\n\nclass Guerrier(Personnage):\n    def crier(self):\n        return f"{self.nom} pousse un cri de guerre !"`, tests: `g = Guerrier("Brakk", 120)\nassert g.crier() == "Brakk pousse un cri de guerre !", "crier() renvoie le mauvais texte"\ng.recevoir_degats(50)\nassert g._pv == 70, "recevoir_degats doit être hérité de Personnage"\nassert issubclass(Guerrier, Personnage), "Guerrier doit hériter de Personnage"\nassert "recevoir_degats" not in vars(Guerrier) and "__init__" not in vars(Guerrier), "ne recopie pas __init__ ni recevoir_degats : hérite-les"`, need: ["class Guerrier(Personnage)"], why: "La fille n'écrit que ce qui lui est propre ; tout le reste vient de la mère." },
      ],
    },
    {
      id: "j2a-super-init",
      title: "super().__init__() : initialiser la partie héritée",
      learn: [
        "Le problème : `Monstre` veut un attribut de plus (`degats`), donc il écrit **son propre `__init__`**, qui **remplace** celui de `Personnage`. Sans rien faire, `nom`, `pv_max` et `_pv` ne seraient jamais créés.",
        "`super().__init__(nom, pv)` **appelle le `__init__` de la mère** : il crée ces trois attributs sur notre objet. La fille ajoute ensuite ce qui lui est propre : `self.degats = degats`. On l'écrit en **première ligne**, pour que la partie commune existe avant le reste.",
        "Si on l'oublie : `AttributeError: 'Monstre' object has no attribute '_pv'` dès le premier appel à `recevoir_degats`. Lecture du résultat ci-dessous : 20 − 25 est ramené à 0 par `max(0, …)`, donc `est_vivant` vaut `False`.",
      ],
      code: `class Personnage:
    def __init__(self, nom, pv_max):
        self.nom = nom
        self.pv_max = pv_max
        self._pv = pv_max

    @property
    def est_vivant(self):
        return self._pv > 0

    def recevoir_degats(self, degats):
        self._pv = max(0, self._pv - degats)

class Monstre(Personnage):
    def __init__(self, nom, pv, degats):
        super().__init__(nom, pv)    # on réutilise l'__init__ parent
        self.degats = degats         # puis on ajoute ce qui est propre

slime = Monstre("Slime", 20, 3)
slime.recevoir_degats(25)            # méthode héritée
print(slime.nom, slime.est_vivant, slime.degats)`,
      retiens: "Une fille qui écrit son __init__ appelle d'abord super().__init__(...) pour créer la partie commune.",
      keys: [["super()", "Donne accès à la classe suivante dans l'ordre d'héritage (MRO) ; super().__init__(...) initialise la partie héritée."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q1 · Que fait `super().__init__(nom)` dans l'`__init__` d'une classe fille ?", o: ["Crée un nouvel objet de la classe mère", "Appelle l'initialisation de la classe mère", "Rend la classe abstraite", "Supprime l'__init__ de la mère"], a: 1, why: "Aucun nouvel objet n'est créé : le __init__ de la mère travaille sur le même self, celui de la fille." },
        { t: "qcm", code: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self._pv = pv_max\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n\nclass Monstre(Personnage):\n    def __init__(self, nom, pv, degats):\n        self.degats = degats\n\nslime = Monstre("Slime", 20, 3)\nslime.recevoir_degats(5)\nprint(slime._pv)`, q: "Prédis ce qui se passe (super() a été oublié).", o: ["`15`", "`20`", "Une erreur AttributeError", "Une erreur TypeError"], a: 2, why: "Le __init__ de Monstre remplace celui de Personnage : _pv n'est jamais créé. La lecture self._pv échoue : AttributeError." },
        { t: "qcm", code: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self._pv = pv_max\n    def recevoir_degats(self, degats):\n        self._pv = max(0, self._pv - degats)\n    @property\n    def est_vivant(self):\n        return self._pv > 0\n\nclass Monstre(Personnage):\n    def __init__(self, nom, pv, degats):\n        super().__init__(nom, pv)\n        self.degats = degats\n\nslime = Monstre("Slime", 20, 3)\nslime.recevoir_degats(25)\nprint(slime.nom, slime.est_vivant, slime.degats)`, q: "Prédis l'affichage.", o: ["`Slime True 3`", "`Slime False 3`", "`Slime False 25`", "Une erreur AttributeError"], a: 1, why: "20 − 25 = −5, ramené à 0 : le slime n'est plus vivant. degats vaut toujours 3." },
        { t: "fill", q: "Dans la fille, la première ligne de `__init__` est `___().__init__(nom, pv)`.", a: ["super"], why: "super() donne accès à la classe mère (plus précisément : la suivante dans le MRO)." },
        { t: "py", q: "Écris `Mage(nom, pv_max, mana)`, fille de `Personnage` : son `__init__` appelle celui de la mère puis ajoute l'attribut `mana`. Ajoute `lancer_sort(cout)` : si `mana >= cout`, retire le coût et renvoie `True`, sinon renvoie `False`.", start: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n\nclass Mage(Personnage):\n    def __init__(self, nom, pv_max, mana):\n        self.mana = mana\n`, sol: `class Personnage:\n    def __init__(self, nom, pv_max):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n\n\nclass Mage(Personnage):\n    def __init__(self, nom, pv_max, mana):\n        super().__init__(nom, pv_max)\n        self.mana = mana\n\n    def lancer_sort(self, cout):\n        if self.mana >= cout:\n            self.mana -= cout\n            return True\n        return False`, tests: `m = Mage("Lyra", 70, 30)\nassert (m.nom, m.pv_max, m._pv) == ("Lyra", 70, 70), "la partie héritée (nom, pv_max, _pv) doit être initialisée par super().__init__"\nassert m.mana == 30, "mana doit valoir 30"\nassert m.lancer_sort(20) is True and m.mana == 10, "lancer_sort(20) : True, il reste 10"\nassert m.lancer_sort(20) is False and m.mana == 10, "pas assez de mana : False, rien ne change"`, need: ["super().__init__("], why: "La mère crée nom, pv_max et _pv ; la fille n'ajoute que mana." },
      ],
    },
    {
      id: "j2a-redefinir",
      title: "Redéfinir une méthode",
      learn: [
        "**Redéfinir** (*override*) : la fille réécrit une méthode de la mère, **avec le même nom**. Sur un `Boss`, c'est **sa** version de `degats_de_base` qui est appelée.",
        "Pourquoi ? Python cherche d'abord l'attribut **dans la classe de l'objet**, puis **remonte vers les parents**. `Boss` possède `degats_de_base` : la recherche s'arrête là. Pour réutiliser le calcul de la mère au lieu de le recopier : `super().degats_de_base()`.",
        "Lecture de l'exemple : `super().degats_de_base()` renvoie 10 (version de `Monstre`). `enrage` devient `True` sous la moitié des PV : 40 < 50. Le boss inflige alors `int(10 * 1.5)`, soit 15.",
      ],
      code: `class Monstre:
    def __init__(self, nom, pv, degats):
        self.nom, self.pv, self.pv_max = nom, pv, pv
        self.degats = degats

    def degats_de_base(self):
        return self.degats

class Boss(Monstre):
    def degats_de_base(self):              # redéfinition
        base = super().degats_de_base()    # version parente
        enrage = self.pv < self.pv_max / 2
        return int(base * 1.5) if enrage else base

roi = Boss("Roi Gobelin", 100, 10)
print(roi.degats_de_base())
roi.pv = 40
print(roi.degats_de_base())`,
      retiens: "Même nom dans la fille = redéfinition ; Python cherche d'abord dans la classe de l'objet, super() rappelle la version de la mère.",
      keys: [["Redéfinition (override)", "Une classe fille réécrit une méthode de sa mère sous le même nom ; c'est sa version qui s'exécute pour ses objets."]],
      ex: [
        { t: "qcm", code: `class Monstre:\n    def __init__(self, nom, pv, degats):\n        self.nom, self.pv, self.pv_max = nom, pv, pv\n        self.degats = degats\n    def degats_de_base(self):\n        return self.degats\n\nclass Boss(Monstre):\n    def degats_de_base(self):\n        base = super().degats_de_base()\n        enrage = self.pv < self.pv_max / 2\n        return int(base * 1.5) if enrage else base\n\nroi = Boss("Roi Gobelin", 100, 10)\nroi.pv = 50\nprint(roi.degats_de_base())`, q: "Prédis l'affichage (attention : PV = 50 pile).", o: ["`10`", "`15`", "`15.0`", "`5`"], a: 0, why: "50 < 50 est faux : le boss n'est pas enragé. Il faut descendre strictement sous la moitié." },
        { t: "qcm", code: `class Monstre:\n    def cri(self):\n        return "Grr"\n\nclass Boss(Monstre):\n    def cri(self):\n        return "GRAAAH"\n\nmonstres = [Monstre(), Boss()]\nprint([m.cri() for m in monstres])`, q: "Prédis l'affichage.", o: ["`['Grr', 'Grr']`", "`['Grr', 'GRAAAH']`", "`['GRAAAH', 'GRAAAH']`", "Une erreur : cri est défini deux fois"], a: 1, why: "Pour chaque objet, Python cherche cri dans SA classe d'abord : Monstre → \"Grr\", Boss → \"GRAAAH\"." },
        { t: "qcm", q: "Où Python cherche-t-il `roi.degats_de_base` quand `roi` est un `Boss` ?", o: ["Dans Monstre d'abord, puis dans Boss", "Dans Boss d'abord, puis il remonte vers Monstre, puis object", "Seulement dans Monstre", "Au hasard parmi les classes"], a: 1, why: "La recherche part de la classe de l'objet et remonte : la première définition trouvée gagne." },
        { t: "fill", q: "Réécrire dans la fille une méthode de la mère, avec le même nom, c'est la ___ (en anglais : override).", a: ["redéfinir", "redéfinition", "redefinition", "redefinir", "surcharge"], why: "On dit redéfinition. (« Surcharge » est souvent employé à tort en français ; en Python, il n'y a pas de vraie surcharge par signature.)" },
        { t: "py", q: "Écris `MonstreBlinde(Monstre)` : il redéfinit `recevoir_degats` pour ne subir que **la moitié** des dégâts (division entière), en réutilisant la version de `Monstre` avec `super()`.", start: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom = nom\n        self.pv = pv\n\n    def recevoir_degats(self, degats):\n        self.pv = max(0, self.pv - degats)\n\n\nclass MonstreBlinde(Monstre):\n    pass\n`, sol: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom = nom\n        self.pv = pv\n\n    def recevoir_degats(self, degats):\n        self.pv = max(0, self.pv - degats)\n\n\nclass MonstreBlinde(Monstre):\n    def recevoir_degats(self, degats):\n        super().recevoir_degats(degats // 2)`, tests: `t = MonstreBlinde("Tortue", 40)\nt.recevoir_degats(11)\nassert t.pv == 35, "11 // 2 = 5 dégâts : 40 - 5 = 35"\nt.recevoir_degats(100)\nassert t.pv == 0, "les PV ne descendent pas sous 0 (règle de Monstre, réutilisée)"\nm = Monstre("Slime", 20)\nm.recevoir_degats(11)\nassert m.pv == 9, "Monstre ne doit pas changer"\nassert vars(MonstreBlinde)["recevoir_degats"].__code__.co_names.count("max") == 0, "ne recopie pas max(0, ...) : délègue à super()"`, need: ["super().recevoir_degats("], why: "La fille ne recalcule pas la borne à 0 : elle transforme les dégâts puis délègue à la mère." },
      ],
    },
    {
      id: "j2a-etendre",
      title: "Étendre une méthode avec super()",
      learn: [
        "Même principe pour `__str__` : `Boss` reprend le texte produit par `Monstre` et **ajoute seulement** « [BOSS] » : `return super().__str__() + \" [BOSS]\"`.",
        "Pourquoi passer par `super()` ? **Si le format change dans `Monstre`, `Boss` suit automatiquement.** Sans lui, il faudrait modifier les deux classes.",
        "**Trois choix pour une fille** : **hériter** la méthode telle quelle (ne rien écrire), la **remplacer** entièrement (la réécrire sans `super()`), ou l'**étendre** (la réécrire en appelant `super()`). Ici, `Boss` n'a pas d'`__init__` : c'est celui de `Monstre` qui s'exécute pour `Boss(\"Roi Gobelin\", 100, 10)`.",
      ],
      code: `class Monstre:
    def __init__(self, nom, pv, degats):
        self.nom, self.pv, self.pv_max = nom, pv, pv
        self.degats = degats

    def degats_de_base(self):
        return self.degats

    def __str__(self):
        return f"{self.nom} — PV {self.pv}/{self.pv_max}"

class Boss(Monstre):
    def degats_de_base(self):
        base = super().degats_de_base()
        enrage = self.pv < self.pv_max / 2
        return int(base * 1.5) if enrage else base

    def __str__(self):
        return super().__str__() + " [BOSS]"

roi = Boss("Roi Gobelin", 100, 10)
print(roi, roi.degats_de_base())
roi.pv = 40
print(roi, roi.degats_de_base())`,
      retiens: "Hériter (ne rien écrire), remplacer (réécrire), ou étendre (réécrire + super().methode()).",
      ex: [
        { t: "qcm", code: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom, self.pv = nom, pv\n    def __str__(self):\n        return f"{self.nom} ({self.pv} PV)"\n\nclass Boss(Monstre):\n    def __str__(self):\n        return super().__str__() + " [BOSS]"\n\nprint(Boss("Roi", 90))`, q: "Prédis l'affichage.", o: ["`Roi (90 PV) [BOSS]`", "`[BOSS]`", "`Roi (90 PV)`", "`<__main__.Boss object at …>`"], a: 0, why: "Boss étend __str__ : il récupère le texte de Monstre et ajoute \" [BOSS]\"." },
        { t: "qcm", q: "Un collègue écrit `def __str__(self): return f\"{self.nom} — PV {self.pv}/{self.pv_max} [BOSS]\"` dans `Boss`. Quel est le défaut ?", o: ["Aucun, c'est équivalent", "Le format est recopié : si Monstre change son affichage, Boss ne suivra pas", "f-string interdite dans __str__", "Boss perd ses PV"], a: 1, why: "C'est un remplacement, avec le format de la mère recopié. super().__str__() garde une seule source de vérité." },
        { t: "qcm", q: "Une fille n'écrit pas du tout `degats_de_base`. Que se passe-t-il pour ses objets ?", o: ["Une erreur à l'appel", "Elle hérite la méthode de la mère telle quelle", "La méthode renvoie None", "Il faut appeler super() à la main"], a: 1, why: "Premier des trois choix : hériter. Python trouve la méthode en remontant vers la mère." },
        { t: "py", q: "Écris `Boss(Monstre)` qui **étend** `__str__` : texte de `Monstre` + `\" [BOSS]\"`, et en plus `\" [ENRAGÉ]\"` quand ses PV sont strictement sous la moitié de `pv_max`.", start: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom, self.pv, self.pv_max = nom, pv, pv\n\n    def __str__(self):\n        return f"{self.nom} — PV {self.pv}/{self.pv_max}"\n\n\nclass Boss(Monstre):\n    pass\n`, sol: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom, self.pv, self.pv_max = nom, pv, pv\n\n    def __str__(self):\n        return f"{self.nom} — PV {self.pv}/{self.pv_max}"\n\n\nclass Boss(Monstre):\n    def __str__(self):\n        texte = super().__str__() + " [BOSS]"\n        if self.pv < self.pv_max / 2:\n            texte += " [ENRAGÉ]"\n        return texte`, tests: `roi = Boss("Roi Gobelin", 100)\nassert str(roi) == "Roi Gobelin — PV 100/100 [BOSS]", "attendu : 'Roi Gobelin — PV 100/100 [BOSS]'"\nroi.pv = 40\nassert str(roi) == "Roi Gobelin — PV 40/100 [BOSS] [ENRAGÉ]", "sous la moitié : ajoute ' [ENRAGÉ]'"\nMonstre.__str__ = lambda self: f"<{self.nom}>"\nassert str(roi) == "<Roi Gobelin> [BOSS] [ENRAGÉ]", "si le format de Monstre change, Boss doit suivre : utilise super().__str__()"`, need: ["super().__str__()"], why: "Le dernier test change l'affichage de Monstre : seul un Boss qui étend avec super() suit automatiquement." },
      ],
    },
    {
      id: "j2a-isinstance",
      title: "isinstance, issubclass et __mro__",
      learn: [
        "`isinstance(objet, Classe)` est vrai si l'objet est de cette classe **ou d'une de ses filles** : un `Boss` **est aussi** un `Monstre`. L'inverse est faux : un simple `Monstre` n'est pas un `Boss`. `issubclass(Fille, Mere)` pose la même question entre deux classes.",
        "`Boss.__mro__` donne l'**ordre dans lequel Python cherche une méthode** : `Boss`, puis `Monstre`, puis `object`. `Boss.__bases__` ne donne que les mères **directes** : `(Monstre,)`. **Toute classe hérite d'`object`** : c'est lui qui fournit `__str__`, `__eq__`… par défaut. En UML, l'héritage est une **flèche pleine à pointe creuse**, de la fille vers la mère.",
        "Préférez `isinstance` à `type(x) == Boss`, qui **ignore l'héritage**. Mais s'il faut beaucoup de `isinstance` pour choisir un comportement, le **polymorphisme** (partie suivante) fera mieux.",
      ],
      code: `class Monstre:
    pass

class Boss(Monstre):
    pass

roi = Boss()
slime = Monstre()
print(isinstance(roi, Boss))         # True
print(isinstance(roi, Monstre))      # True : un Boss EST un Monstre
print(isinstance(slime, Boss))       # False
print(issubclass(Boss, Monstre))     # True
print([k.__name__ for k in Boss.__mro__])
print(Boss.__bases__[0].__name__)    # la mère directe`,
      retiens: "isinstance tient compte de l'héritage (un Boss est un Monstre) ; __mro__ donne l'ordre de recherche, jusqu'à object.",
      keys: [
        ["isinstance(obj, C)", "Vrai si obj est de la classe C ou d'une de ses sous-classes."],
        ["__mro__", "Method Resolution Order : tuple des classes dans l'ordre où Python cherche un attribut."],
        ["object", "Classe mère de toutes les classes Python ; fournit __str__, __eq__… par défaut."],
      ],
      ex: [
        { t: "qcm", code: `class Monstre:\n    pass\nclass Boss(Monstre):\n    pass\n\nslime = Monstre()\nroi = Boss()\nprint(isinstance(slime, Boss), isinstance(roi, Monstre))`, q: "Prédis l'affichage.", o: ["`True True`", "`False True`", "`False False`", "`True False`"], a: 1, why: "Un Boss est un Monstre (True), mais un Monstre n'est pas forcément un Boss (False)." },
        { t: "qcm", code: `class Monstre:\n    pass\nclass Boss(Monstre):\n    pass\n\nroi = Boss()\nprint(type(roi) == Monstre, isinstance(roi, Monstre))`, q: "Prédis l'affichage.", o: ["`True True`", "`False True`", "`False False`", "`True False`"], a: 1, why: "type() donne la classe exacte (Boss) et ignore l'héritage. isinstance en tient compte." },
        { t: "qcm", code: `class Monstre:\n    pass\nclass Boss(Monstre):\n    pass\n\nprint([k.__name__ for k in Boss.__mro__])`, q: "Prédis l'affichage.", o: ["`['Boss', 'Monstre']`", "`['Boss', 'Monstre', 'object']`", "`['object', 'Monstre', 'Boss']`", "`['Monstre']`"], a: 1, why: "Le MRO part de la classe elle-même et finit toujours par object." },
        { t: "fill", q: "Toute classe Python hérite, directement ou non, de la classe ___.", a: ["object"], why: "C'est d'object que viennent __str__, __eq__, __repr__… par défaut." },
        { t: "qcm", q: "En UML, comment dessine-t-on « `Boss` hérite de `Monstre` » ?", o: ["Un losange plein côté Boss", "Une flèche pleine à pointe triangulaire creuse, de Boss vers Monstre", "Une flèche en pointillés de Monstre vers Boss", "Un simple trait sans flèche"], a: 1, why: "La flèche va de la fille vers la mère, pointe creuse (▷), trait plein." },
        { t: "py", q: "Écris `compter_monstres(objets)` qui renvoie combien d'éléments de la liste sont des `Monstre` (les boss comptent aussi, les héros non).", start: `class Monstre:\n    pass\n\nclass Boss(Monstre):\n    pass\n\nclass Hero:\n    pass\n\n\ndef compter_monstres(objets):\n    pass\n`, sol: `class Monstre:\n    pass\n\nclass Boss(Monstre):\n    pass\n\nclass Hero:\n    pass\n\n\ndef compter_monstres(objets):\n    return sum(1 for o in objets if isinstance(o, Monstre))`, tests: `assert compter_monstres([Monstre(), Boss(), Hero(), Boss()]) == 3, "2 boss + 1 monstre = 3 (un Boss EST un Monstre)"\nassert compter_monstres([Hero()]) == 0, "un héros n'est pas un monstre"\nassert compter_monstres([]) == 0, "liste vide : 0"`, need: ["isinstance("], ban: ["type("], why: "isinstance(o, Monstre) accepte aussi les filles ; type(o) == Monstre oublierait les boss." },
      ],
    },
    {
      id: "j2a-pnj",
      title: "Entraînement 1 · Les PNJ du village",
      learn: [
        "Premier entraînement du jour (★☆☆, `exercices/ex1_pnj.py`). Les personnages non joueurs (**PNJ**) du village parlent au héros. `PNJ(nom).parler()` renvoie `\"Bonjour, je suis <nom>.\"`.",
        "`Marchand(nom, articles)` **étend** `parler()` avec `super()` : il ajoute `\" J'ai N articles à vendre.\"`. `Garde(nom)` la **remplace** entièrement : `\"Halte ! On ne passe pas.\"`. `Aubergiste(nom, prix_chambre)` **hérite de `Marchand`** avec la liste `[\"chambre\"]`, et ajoute `\" Une chambre coûte P pièces.\"` à la phrase du marchand. Enfin `visiter(pnjs)` renvoie la liste de ce que dit chacun.",
        "Le test vérifie aussi la hiérarchie : un `Aubergiste` est un `Marchand` et un `PNJ`, et `Aubergiste.__mro__ == (Aubergiste, Marchand, PNJ, object)`.",
      ],
      code: `village = [PNJ("Tom"),
           Marchand("Gilda", ["épée", "bouclier"]),
           Garde("Bors"),
           Aubergiste("Mia", 5)]
for phrase in visiter(village):
    print(phrase)

# Bonjour, je suis Tom.
# Bonjour, je suis Gilda. J'ai 2 articles à vendre.
# Halte ! On ne passe pas.
# Bonjour, je suis Mia. J'ai 1 articles à vendre. Une chambre coûte 5 pièces.`,
      brut: true,
      retiens: "Étendre avec super() quand on complète la phrase de la mère ; remplacer quand on dit tout autre chose.",
      ex: [
        { t: "qcm", q: "Pour `Garde`, faut-il appeler `super().parler()` ?", o: ["Oui, toujours", "Non : sa phrase remplace entièrement celle de PNJ", "Oui, sinon le garde n'a pas de nom", "Non, car Garde n'hérite pas de PNJ"], a: 1, why: "« Halte ! On ne passe pas. » ne contient pas « Bonjour, je suis … » : c'est une redéfinition complète. Garde hérite quand même de PNJ (et de son __init__)." },
        { t: "qcm", q: "Pourquoi l'aubergiste dit-il « J'ai 1 articles à vendre » ?", o: ["Un bug du test", "Il hérite de Marchand avec la liste [\"chambre\"], et la phrase du marchand compte les articles", "Parce que prix_chambre vaut 1", "Parce que super() ajoute toujours 1"], a: 1, why: "Aubergiste appelle super().__init__(nom, [\"chambre\"]) : un seul article. (Le pluriel fautif vient de l'énoncé.)" },
        { t: "qcm", q: "Quel est `Aubergiste.__mro__` ?", o: ["`(Aubergiste, PNJ, Marchand, object)`", "`(Aubergiste, Marchand, PNJ, object)`", "`(Aubergiste, Marchand, object)`", "`(Aubergiste, object)`"], a: 1, why: "La classe, puis sa mère Marchand, puis la mère de Marchand (PNJ), puis object." },
        { t: "py", q: "Énoncé `ex1_pnj.py` · Écris `PNJ`, `Marchand`, `Garde`, `Aubergiste` et `visiter(pnjs)` comme décrit dans la leçon. `Marchand` et `Aubergiste` étendent `parler()` avec `super()`.", start: `class PNJ:\n    # TODO\n    pass\n\n\n# TODO : Marchand, Garde, Aubergiste\n\n\ndef visiter(pnjs):\n    # TODO\n    pass\n`, sol: `class PNJ:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def parler(self):\n        return f"Bonjour, je suis {self.nom}."\n\n\nclass Marchand(PNJ):\n    def __init__(self, nom, articles):\n        super().__init__(nom)\n        self.articles = list(articles)\n\n    def parler(self):\n        return super().parler() + f" J'ai {len(self.articles)} articles à vendre."\n\n\nclass Garde(PNJ):\n    def parler(self):\n        return "Halte ! On ne passe pas."\n\n\nclass Aubergiste(Marchand):\n    def __init__(self, nom, prix_chambre):\n        super().__init__(nom, ["chambre"])\n        self.prix_chambre = prix_chambre\n\n    def parler(self):\n        return super().parler() + f" Une chambre coûte {self.prix_chambre} pièces."\n\n\ndef visiter(pnjs):\n    return [p.parler() for p in pnjs]`, tests: `village = [PNJ("Tom"), Marchand("Gilda", ["épée", "bouclier"]), Garde("Bors"), Aubergiste("Mia", 5)]\nassert visiter(village) == [\n    "Bonjour, je suis Tom.",\n    "Bonjour, je suis Gilda. J'ai 2 articles à vendre.",\n    "Halte ! On ne passe pas.",\n    "Bonjour, je suis Mia. J'ai 1 articles à vendre. Une chambre coûte 5 pièces.",\n], "les phrases ne correspondent pas au résultat attendu"\nassert isinstance(village[3], Marchand) and isinstance(village[3], PNJ), "un Aubergiste doit être un Marchand et un PNJ"\nassert Aubergiste.__mro__ == (Aubergiste, Marchand, PNJ, object), "Aubergiste doit hériter de Marchand, qui hérite de PNJ"\nassert Garde("Bors").nom == "Bors", "Garde doit hériter du __init__ de PNJ"`, need: ["super().parler()", "class Aubergiste(Marchand)"], why: "Chaque classe n'écrit que sa différence ; visiter ne fait qu'appeler parler() sur chacun." },
      ],
    },
    {
      id: "j2a-polymorphisme",
      title: "Le polymorphisme : une boucle, trois comportements",
      learn: [
        "**Polymorphisme** : le **même appel**, `hero.capacite_speciale()`, donne un **résultat différent selon la classe de l'objet**. Guerrier, Mage et Archer héritent de `Hero` et redéfinissent chacun `capacite_speciale`.",
        "Le code appelant ne connaît que `Hero` : **la boucle ne sait pas, et n'a pas besoin de savoir, qui est guerrier ou mage**. Python choisit la méthode **à l'exécution**, selon le type réel de l'objet : il la cherche dans la classe de `hero`.",
        "**Chaque classe porte sa règle** : celle du Mage est dans `Mage`, pas dans la boucle. Dans `Hero`, `raise NotImplementedError` annonce la méthode sans savoir la réaliser.",
      ],
      code: `class Hero:
    def __init__(self, nom):
        self.nom = nom

    def capacite_speciale(self):
        raise NotImplementedError

class Guerrier(Hero):
    def capacite_speciale(self):
        return f"{self.nom} assène un Coup puissant !"

class Mage(Hero):
    def capacite_speciale(self):
        return f"{self.nom} lance une Boule de feu !"

class Archer(Hero):
    def capacite_speciale(self):
        return f"{self.nom} décoche un Double tir !"

equipe = [Guerrier("Brakk"), Mage("Lyra"), Archer("Sylas")]
for hero in equipe:
    print(hero.capacite_speciale())`,
      retiens: "Polymorphisme : un même appel, un comportement propre à chaque classe ; l'appelant ne teste pas le type.",
      keys: [["Polymorphisme", "Un même appel de méthode produit un comportement différent selon la classe réelle de l'objet."]],
      ex: [
        { t: "qcm", code: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n    def capacite_speciale(self):\n        raise NotImplementedError\n\nclass Guerrier(Hero):\n    def capacite_speciale(self):\n        return f"{self.nom} : Coup puissant"\n\nclass Mage(Hero):\n    def capacite_speciale(self):\n        return f"{self.nom} : Boule de feu"\n\nequipe = [Mage("Lyra"), Guerrier("Brakk")]\nprint(equipe[0].capacite_speciale())`, q: "Prédis l'affichage.", o: ["`Lyra : Boule de feu`", "`Lyra : Coup puissant`", "Une erreur NotImplementedError", "`None`"], a: 0, why: "equipe[0] est un Mage : Python prend la méthode de Mage, pas celle de Hero." },
        { t: "qcm", q: "Dans la boucle `for hero in equipe: print(hero.capacite_speciale())`, comment Python sait-il quelle version appeler ?", o: ["Grâce au nom de la variable hero", "À l'exécution, selon la classe réelle de chaque objet", "Il appelle toujours celle de Hero", "Il faut un if sur le type"], a: 1, why: "La liaison se fait à l'exécution : chaque objet répond avec la méthode de sa propre classe." },
        { t: "fill", q: "Un même appel qui produit un comportement différent selon l'objet, c'est le ___.", a: ["polymorphisme"], why: "Du grec : « plusieurs formes »." },
        { t: "py", q: "Écris `Pretre(Hero)` (capacité : `\"<nom> invoque une Lumière sacrée !\"`) et la fonction `tour_special(equipe)` qui renvoie la liste des capacités de chaque héros, **sans aucun `if`**.", start: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def capacite_speciale(self):\n        raise NotImplementedError\n\n\nclass Guerrier(Hero):\n    def capacite_speciale(self):\n        return f"{self.nom} assène un Coup puissant !"\n\n\ndef tour_special(equipe):\n    pass\n`, sol: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def capacite_speciale(self):\n        raise NotImplementedError\n\n\nclass Guerrier(Hero):\n    def capacite_speciale(self):\n        return f"{self.nom} assène un Coup puissant !"\n\n\nclass Pretre(Hero):\n    def capacite_speciale(self):\n        return f"{self.nom} invoque une Lumière sacrée !"\n\n\ndef tour_special(equipe):\n    return [h.capacite_speciale() for h in equipe]`, tests: `assert tour_special([Guerrier("Brakk"), Pretre("Elya")]) == ["Brakk assène un Coup puissant !", "Elya invoque une Lumière sacrée !"], "les capacités ne correspondent pas"\nassert issubclass(Pretre, Hero), "Pretre doit hériter de Hero"\nassert tour_special([]) == [], "équipe vide : liste vide"`, need: ["class Pretre(Hero)"], ban: ["if ", "isinstance"], why: "tour_special ne connaît que capacite_speciale() : chaque classe répond à sa façon." },
      ],
    },
    {
      id: "j2a-ouvert-ferme",
      title: "Ajouter une classe sans toucher au reste",
      learn: [
        "Ajouter un `Voleur` : **une nouvelle classe, et c'est tout**. La boucle et les autres classes ne changent pas d'une ligne.",
        "C'est le **principe ouvert/fermé** (le O de SOLID, jour 3) : le code est **ouvert à l'extension** (on ajoute des classes), **fermé à la modification** (on ne retouche pas ce qui marche).",
        "`raise NotImplementedError` dans `Hero` : la mère annonce la méthode sans savoir la réaliser. Limite : **l'oubli n'est signalé qu'à l'appel**. Un `Hero(\"Inconnu\")` se crée sans problème, et c'est seulement `capacite_speciale()` qui plante. Les **classes abstraites** (partie 03) le signalent dès la création de l'objet.",
      ],
      code: `class Hero:
    def __init__(self, nom):
        self.nom = nom
    def capacite_speciale(self):
        raise NotImplementedError

class Guerrier(Hero):
    def capacite_speciale(self):
        return f"{self.nom} assène un Coup puissant !"

class Voleur(Hero):                      # une nouvelle classe
    def capacite_speciale(self):
        return f"{self.nom} tente un Vol à la tire !"

equipe = [Guerrier("Brakk"), Voleur("Nyx")]
for hero in equipe:                      # la boucle n'a pas changé
    print(hero.capacite_speciale())

Hero("Inconnu").capacite_speciale()      # NotImplementedError`,
      codeErr: true,
      retiens: "Ouvert à l'extension, fermé à la modification : une nouvelle classe, et le reste ne bouge pas.",
      keys: [
        ["Principe ouvert/fermé", "Le O de SOLID : on étend le comportement en ajoutant du code (une classe), sans modifier le code existant."],
        ["NotImplementedError", "Exception levée par une méthode annoncée mais pas réalisée ; l'oubli n'est détecté qu'à l'appel."],
      ],
      ex: [
        { t: "qcm", code: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n    def capacite_speciale(self):\n        raise NotImplementedError\n\nclass Barde(Hero):\n    pass\n\nb = Barde("Lino")\nprint(b.nom)\nprint(b.capacite_speciale())`, q: "Prédis ce qui se passe (Barde a oublié sa capacité).", o: ["Une erreur dès `Barde(\"Lino\")`", "`Lino`, puis une erreur NotImplementedError", "`Lino` puis `None`", "Une erreur TypeError"], a: 1, why: "La création réussit et le nom s'affiche : l'oubli n'est découvert qu'à l'appel de capacite_speciale." },
        { t: "qcm", q: "Pour ajouter le Voleur, qu'a-t-on modifié dans le code existant ?", o: ["La boucle for", "La classe Hero", "Rien : on a seulement ajouté une classe", "Toutes les classes filles"], a: 2, why: "C'est tout l'intérêt : le code qui marche reste fermé à la modification." },
        { t: "fill", q: "Le principe « ouvert à l'extension, fermé à la modification » est le principe ___/fermé.", a: ["ouvert"], why: "Le O de SOLID, étudié au jour 3." },
        { t: "qcm", q: "Quel est le défaut de `raise NotImplementedError` par rapport à une classe abstraite ?", o: ["Il est plus lent", "L'oubli n'est signalé qu'à l'appel de la méthode, pas à la création de l'objet", "Il empêche l'héritage", "Il n'existe pas en Python 3"], a: 1, why: "Avec ABC et @abstractmethod, Python refuse de créer un objet incomplet : l'erreur arrive bien plus tôt." },
      ],
    },
    {
      id: "j2a-if-types",
      title: "Remplacer les if sur les types par du polymorphisme",
      learn: [
        "**Avant** : une fonction `capacite(hero)` avec un `if` par type : `if hero.classe == \"guerrier\"`, `elif hero.classe == \"mage\"`… Et un nouveau `elif` à chaque nouvelle classe, **partout** dans le code où on teste le type.",
        "**Après** : chaque classe **sait faire** : `Guerrier.capacite()` renvoie `self.degats * 2`, `Mage.capacite()` renvoie 25. L'appel tient en une seule ligne, pour toujours : `total = hero.capacite()`.",
        "À retenir : **une chaîne de `if/elif` qui teste le type d'un objet est presque toujours un polymorphisme qui s'ignore**. C'est un « **code smell** » classique, on le reverra au jour 3.",
      ],
      code: `# AVANT : un if par type... dans tout le code
def capacite(hero):
    if hero.classe == "guerrier":
        return hero.degats * 2
    elif hero.classe == "mage":
        return 25
    elif hero.classe == "archer":
        return hero.degats + hero.degats

# APRÈS : chaque classe sait faire
class Hero:
    def __init__(self, degats):
        self.degats = degats

class Guerrier(Hero):
    def capacite(self):
        return self.degats * 2

class Mage(Hero):
    def capacite(self):
        return 25

equipe = [Guerrier(10), Mage(4)]
print(sum(hero.capacite() for hero in equipe))   # une seule ligne`,
      retiens: "Un if/elif sur le type d'un objet = un polymorphisme qui s'ignore. Chaque classe porte sa règle.",
      keys: [["Code smell", "Signe dans le code qui indique souvent un problème de conception (ex. if/elif sur les types)."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q2 · Une chaîne de `if/elif` qui teste le type d'un objet indique souvent…", o: ["un code très performant", "un manque de polymorphisme", "un héritage multiple", "une classe abstraite"], a: 1, why: "Chaque classe devrait porter son comportement ; l'appelant fait juste objet.methode()." },
        { t: "qcm", code: `class Hero:\n    def __init__(self, degats):\n        self.degats = degats\n\nclass Guerrier(Hero):\n    def capacite(self):\n        return self.degats * 2\n\nclass Mage(Hero):\n    def capacite(self):\n        return 25\n\nequipe = [Guerrier(10), Mage(4)]\nprint(sum(hero.capacite() for hero in equipe))`, q: "Prédis l'affichage.", o: ["`45`", "`29`", "`14`", "`50`"], a: 0, why: "Guerrier : 10 × 2 = 20 ; Mage : 25 (ses dégâts ne comptent pas). 20 + 25 = 45." },
        { t: "qcm", q: "Avec la version « avant », que faut-il faire pour ajouter un Voleur ?", o: ["Rien", "Ajouter un elif dans chaque fonction qui teste hero.classe", "Créer une classe Voleur seulement", "Renommer les classes"], a: 1, why: "Chaque fonction qui teste le type doit être retrouvée et modifiée : c'est exactement ce que le polymorphisme évite." },
        { t: "py", q: "Remplace la fonction à `if` par du polymorphisme : écris `Guerrier`, `Mage` et `Archer` (filles de `Hero`) avec une méthode `capacite()` : guerrier `degats * 2`, mage `25`, archer `degats + degats`. Puis `puissance_totale(equipe)` qui fait la somme, **sans `if`**.", start: `class Hero:\n    def __init__(self, degats):\n        self.degats = degats\n\n\n# À remplacer :\ndef capacite(hero):\n    if hero.classe == "guerrier":\n        return hero.degats * 2\n    elif hero.classe == "mage":\n        return 25\n    elif hero.classe == "archer":\n        return hero.degats + hero.degats\n\n\ndef puissance_totale(equipe):\n    pass\n`, sol: `class Hero:\n    def __init__(self, degats):\n        self.degats = degats\n\n\nclass Guerrier(Hero):\n    def capacite(self):\n        return self.degats * 2\n\n\nclass Mage(Hero):\n    def capacite(self):\n        return 25\n\n\nclass Archer(Hero):\n    def capacite(self):\n        return self.degats + self.degats\n\n\ndef puissance_totale(equipe):\n    return sum(h.capacite() for h in equipe)`, tests: `assert puissance_totale([Guerrier(10), Mage(4), Archer(7)]) == 59, "20 + 25 + 14 = 59"\nassert puissance_totale([]) == 0, "équipe vide : 0"\nfor c in (Guerrier, Mage, Archer):\n    assert issubclass(c, Hero) and "capacite" in vars(c), c.__name__ + " doit hériter de Hero et écrire sa propre capacite()"`, need: ["def capacite(self)"], ban: ["if ", "elif", "isinstance"], why: "Chaque règle vit dans sa classe ; la somme ne dépend plus des types." },
      ],
    },
    {
      id: "j2a-duck",
      title: "Le duck typing : « si ça cancane comme un canard… »",
      learn: [
        "**Duck typing** : Python **ne vérifie pas le type** de l'objet. Il vérifie seulement, **au moment de l'appel**, que la méthode existe. « *If it walks like a duck and quacks like a duck, it's a duck.* » On regarde **ce que l'objet sait faire**, pas ce qu'il est.",
        "`Potion` et `Parchemin` n'ont **aucune classe mère commune**, mais toutes deux ont `utiliser(cible)` : `utiliser_tout` les accepte sans distinction. Le calcul : 50 + 20 − 15 = 55. Le polymorphisme en Python n'exige donc **pas** l'héritage.",
        "**Risque** : une faute de frappe (`utilser`) n'est détectée **qu'à l'exécution**, par une `AttributeError`. Les **Protocol** (partie 03) apportent une vérification avant l'exécution.",
      ],
      code: `class Potion:
    def __init__(self, soin):
        self.soin = soin
    def utiliser(self, cible):
        cible.pv += self.soin

class Parchemin:                     # aucun lien avec Potion !
    def __init__(self, degats):
        self.degats = degats
    def utiliser(self, cible):
        cible.pv -= self.degats

class Cible:
    pv = 50

def utiliser_tout(objets, cible):
    for objet in objets:
        objet.utiliser(cible)        # on demande juste « utiliser »

c = Cible()
utiliser_tout([Potion(20), Parchemin(15)], c)
print(c.pv)`,
      retiens: "Duck typing : peu importe la classe, il suffit d'avoir la bonne méthode. Une faute de nom ne se voit qu'à l'exécution.",
      keys: [["Duck typing", "Style où l'on se fie aux méthodes qu'un objet possède, pas à sa classe : « s'il cancane, c'est un canard »."]],
      ex: [
        { t: "qcm", code: `class Potion:\n    def __init__(self, soin):\n        self.soin = soin\n    def utiliser(self, cible):\n        cible.pv += self.soin\n\nclass Parchemin:\n    def __init__(self, degats):\n        self.degats = degats\n    def utiliser(self, cible):\n        cible.pv -= self.degats\n\nclass Cible:\n    pv = 50\n\nc = Cible()\nfor o in [Potion(20), Parchemin(15), Potion(5)]:\n    o.utiliser(c)\nprint(c.pv)`, q: "Prédis l'affichage.", o: ["`60`", "`55`", "`50`", "`40`"], a: 0, why: "50 + 20 − 15 + 5 = 60. Aucun lien d'héritage n'est nécessaire : chaque objet a utiliser." },
        { t: "qcm", code: `class Parchemin:\n    def utilser(self, cible):\n        cible.pv -= 15\n\nclass Cible:\n    pv = 50\n\nParchemin().utiliser(Cible())`, q: "Prédis ce qui se passe (faute de frappe dans la classe).", o: ["La cible perd 15 PV", "Une erreur AttributeError, à l'exécution", "Python refuse de définir la classe", "Une erreur TypeError"], a: 1, why: "Rien n'est vérifié avant l'appel : c'est au moment de chercher utiliser que l'AttributeError apparaît." },
        { t: "qcm", q: "Qu'est-ce que Python vérifie quand on appelle `objet.utiliser(cible)` ?", o: ["Que objet hérite d'une classe Consommable", "Seulement que objet possède un attribut utiliser, au moment de l'appel", "Le type de cible", "Rien du tout, même pas l'existence de la méthode"], a: 1, why: "C'est le duck typing : on cherche la méthode à l'exécution ; si elle n'existe pas, AttributeError." },
        { t: "py", q: "Sans hériter de rien, écris `Bombe(degats)` dont `utiliser(cible)` retire `degats` PV à la cible **sans descendre sous 0**. Elle doit marcher avec la fonction `utiliser_tout` fournie, sans la modifier.", start: `class Potion:\n    def __init__(self, soin):\n        self.soin = soin\n\n    def utiliser(self, cible):\n        cible.pv += self.soin\n\n\ndef utiliser_tout(objets, cible):\n    for objet in objets:\n        objet.utiliser(cible)\n\n\nclass Bombe:\n    pass\n`, sol: `class Potion:\n    def __init__(self, soin):\n        self.soin = soin\n\n    def utiliser(self, cible):\n        cible.pv += self.soin\n\n\ndef utiliser_tout(objets, cible):\n    for objet in objets:\n        objet.utiliser(cible)\n\n\nclass Bombe:\n    def __init__(self, degats):\n        self.degats = degats\n\n    def utiliser(self, cible):\n        cible.pv = max(0, cible.pv - self.degats)`, tests: `class Cible:\n    def __init__(self, pv):\n        self.pv = pv\nc = Cible(50)\nutiliser_tout([Potion(20), Bombe(30)], c)\nassert c.pv == 40, "50 + 20 - 30 = 40"\nutiliser_tout([Bombe(99)], c)\nassert c.pv == 0, "les PV ne descendent pas sous 0"\nassert Bombe.__bases__ == (object,), "Bombe ne doit hériter de rien : c'est du duck typing"`, need: ["def utiliser(self, cible)"], why: "utiliser_tout ne demande qu'une méthode utiliser(cible) : la Bombe convient sans aucun lien avec Potion." },
      ],
    },
  ],
});
