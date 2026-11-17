/* Jour 1 (2/2) · Jour1.pptx, parties 04 à 06, quête et boss de fin : @classmethod,
   @staticmethod, __str__/__repr__, len/in/for, dataclasses, UML et Mermaid, tests pytest.
   Entraînements 3 (durée des sorts), 4 (armurerie), 5 (du diagramme au code), Quête 1. */
COURS.day("poo", {
  id: "j1b",
  label: "Jour 1 (2/2)",
  title: "Méthodes spéciales, dataclasses et UML",
  summary: "Constructeurs alternatifs et méthodes statiques, __str__ et __repr__, un Inventaire qui marche avec len, in et for, les dataclasses (frozen, order, field, __post_init__), le diagramme de classes UML, Mermaid et les tests pytest.",
  bricks: [
    {
      id: "j1b-classmethod",
      title: "@classmethod : les constructeurs alternatifs",
      learn: [
        "Le problème : une classe n'a qu'un seul `__init__`, donc une seule façon « officielle » de créer un objet. La solution : une `@classmethod` reçoit **la classe** (`cls`) et **renvoie un nouvel objet**, créé depuis un dictionnaire, un fichier, au hasard…",
        "On l'appelle **sur la classe**, pas sur un objet, puisque l'objet n'existe pas encore : `Hero.depuis_dict({...})`.",
        "Pourquoi `cls` et pas `Hero` ? Avec `cls(...)`, `Mage.depuis_dict(...)` crée un **Mage**. Avec `Hero(...)`, on obtiendrait un simple Hero, même depuis une classe fille.",
      ],
      code: `class Hero:
    def __init__(self, nom, pv_max=100):
        self.nom = nom
        self.pv_max = pv_max

    @classmethod
    def depuis_dict(cls, data):     # cls = la classe
        return cls(data["nom"], data.get("pv_max", 100))

class Mage(Hero):
    pass

h = Hero.depuis_dict({"nom": "Aria", "pv_max": 90})
m = Mage.depuis_dict({"nom": "Zed"})
print(type(h).__name__, type(m).__name__)`,
      retiens: "@classmethod reçoit cls et renvoie cls(...) : un autre moyen de créer un objet, qui marche aussi pour les classes filles.",
      keys: [
        ["@classmethod", "Méthode qui reçoit la classe (cls) : sert de constructeur alternatif."],
        ["cls", "Premier paramètre d'une méthode de classe : la classe sur laquelle on l'appelle."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q4 · Quel décorateur pour un constructeur alternatif `Hero.depuis_dict(d)` ?", o: ["`@staticmethod`", "`@property`", "`@classmethod`", "`@dataclass`"], a: 2, why: "@classmethod reçoit la classe (cls), ce qui permet de faire return cls(…), même dans une classe fille." },
        { t: "qcm", code: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n    @classmethod\n    def depuis_dict(cls, data):\n        return Hero(data["nom"])\n\nclass Mage(Hero):\n    pass\n\nprint(type(Mage.depuis_dict({"nom": "Zed"})).__name__)`, q: "Prédis l'affichage (le piège).", o: ["`Mage`", "`Hero`", "`cls`", "Une erreur TypeError"], a: 1, why: "La méthode écrit Hero(...) au lieu de cls(...) : on obtient un Hero même depuis Mage." },
        { t: "fill", q: "Le premier paramètre d'une `@classmethod` s'appelle par convention ___.", a: ["cls"], why: "self pour l'objet, cls pour la classe." },
        { t: "py", q: "Ajoute à `Monstre` une méthode de classe `depuis_texte(texte)` qui crée un monstre depuis `\"Gobelin;30;6\"` (nom, pv, degats), avec `cls(...)`.", start: `class Monstre:\n    def __init__(self, nom, pv, degats):\n        self.nom = nom\n        self.pv = pv\n        self.degats = degats\n`, sol: `class Monstre:\n    def __init__(self, nom, pv, degats):\n        self.nom = nom\n        self.pv = pv\n        self.degats = degats\n\n    @classmethod\n    def depuis_texte(cls, texte):\n        nom, pv, degats = texte.split(";")\n        return cls(nom, int(pv), int(degats))`, tests: `g = Monstre.depuis_texte("Gobelin;30;6")\nassert (g.nom, g.pv, g.degats) == ("Gobelin", 30, 6), "attendu Gobelin, 30, 6 (pv et degats en int)"\nclass Boss(Monstre):\n    pass\nassert type(Boss.depuis_texte("Dragon;300;40")) is Boss, "avec cls(...), Boss.depuis_texte doit créer un Boss"`, need: ["@classmethod", "cls("], why: "split découpe le texte, int convertit, cls(...) construit un objet de la bonne classe." },
      ],
    },
    {
      id: "j1b-staticmethod",
      title: "@staticmethod et comment choisir",
      learn: [
        "`@staticmethod` ne reçoit **rien** : ni `self` ni `cls`. C'est une fonction ordinaire, **rangée dans la classe** parce qu'elle lui est liée. Lancer un dé n'a besoin ni d'un héros ni de la classe.",
        "Comment choisir : **méthode normale** (reçoit `self`) pour lire ou modifier les données de l'objet ; **@classmethod** (reçoit `cls`) pour créer des objets autrement ; **@staticmethod** (ne reçoit rien) pour une fonction utilitaire liée à la classe.",
      ],
      code: `import random

class Hero:
    @staticmethod
    def lancer_de(faces=20):        # ni self ni cls
        return random.randint(1, faces)

print(1 <= Hero.lancer_de() <= 20)`,
      retiens: "self → données de l'objet ; cls → créer des objets ; rien (@staticmethod) → utilitaire rangé dans la classe.",
      keys: [["@staticmethod", "Méthode sans self ni cls : une fonction utilitaire rangée dans la classe."]],
      ex: [
        { t: "qcm", q: "Une méthode doit vérifier si un nom de héros est valide (non vide, moins de 20 lettres), sans objet ni classe. Quel type ?", o: ["Méthode normale", "@classmethod", "@staticmethod", "@property"], a: 2, why: "Elle n'a besoin que de son paramètre : c'est un utilitaire lié à la classe." },
        { t: "qcm", q: "Quel type de méthode reçoit `cls` ?", o: ["Méthode normale", "@classmethod", "@staticmethod", "Toutes"], a: 1, why: "Normale : self ; classmethod : cls ; staticmethod : rien." },
        { t: "py", q: "Ajoute à `Hero` une méthode statique `nom_valide(nom)` qui renvoie `True` si le nom, sans espaces autour, fait entre 1 et 20 caractères.", start: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n`, sol: `class Hero:\n    def __init__(self, nom):\n        self.nom = nom\n\n    @staticmethod\n    def nom_valide(nom):\n        return 1 <= len(nom.strip()) <= 20`, tests: `assert Hero.nom_valide("Aria") is True, "Aria est un nom valide"\nassert Hero.nom_valide("   ") is False, "un nom vide (espaces) est invalide"\nassert Hero.nom_valide("x" * 21) is False, "21 caractères : trop long"\nassert Hero("Bob").nom_valide("Zed") is True, "une méthode statique s'appelle aussi sur un objet"`, need: ["@staticmethod"], ban: ["def nom_valide(self", "cls"], why: "Ni self ni cls : la méthode ne dépend que de son paramètre." },
      ],
    },
    {
      id: "j1b-str",
      title: "__str__ : l'affichage pour le joueur",
      learn: [
        "Les **méthodes spéciales** (« dunder », double underscore) sont déclenchées par Python, presque jamais appelées directement : `__init__` par `Hero(\"Aria\")`, `__str__` par `print(h)`, `__repr__` par `repr(h)`, `__eq__` par `==`, `__lt__` par `<` et `sorted()`, `__add__` par `+`, `__len__` par `len()`, `__contains__` par `in`, `__iter__` par `for`.",
        "Sans rien définir, `print(slime)` affiche la classe et l'adresse mémoire : `<__main__.Monstre object at 0x7f...>`, illisible. `__str__` est appelée par `print(objet)` et `str(objet)`.",
        "Elle **renvoie** une chaîne avec `return` ; elle ne fait **pas** de `print`. Son public : **le joueur** ; un texte joli et lisible pour l'interface du jeu.",
      ],
      code: `class Monstre:
    def __init__(self, nom, pv):
        self.nom = nom
        self.pv = pv

    def __str__(self):       # pour le joueur
        return f"{self.nom} (PV {self.pv})"

slime = Monstre("Slime", 20)
print(slime)`,
      retiens: "__str__ renvoie (return) le texte lisible pour le joueur ; print() et str() l'appellent.",
      keys: [
        ["Méthode spéciale (dunder)", "Méthode __nom__ déclenchée par Python : print, len, in, +, ==…"],
        ["__str__", "Texte lisible pour l'utilisateur, appelé par print() et str()."],
      ],
      ex: [
        { t: "qcm", code: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom = nom\n        self.pv = pv\n    def __str__(self):\n        return f"{self.nom} (PV {self.pv})"\n\nprint(Monstre("Slime", 20))`, q: "Prédis l'affichage.", o: ["`Slime (PV 20)`", "`<__main__.Monstre object at 0x…>`", "`Monstre(Slime, 20)`", "`None`"], a: 0, why: "print appelle __str__." },
        { t: "qcm", q: "Quelle méthode spéciale est déclenchée par `x in sac` ?", o: ["`__iter__`", "`__contains__`", "`__in__`", "`__len__`"], a: 1, why: "__contains__ pour in, __iter__ pour for, __len__ pour len." },
        { t: "py", q: "Ajoute à `Hero` un `__str__` qui renvoie `Aria (niv. 1) — PV 100/100`, comme dans la démo de PyQuest.", start: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.niveau = 1\n        self.pv_max = pv_max\n        self.pv = pv_max\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.niveau = 1\n        self.pv_max = pv_max\n        self.pv = pv_max\n\n    def __str__(self):\n        return f"{self.nom} (niv. {self.niveau}) — PV {self.pv}/{self.pv_max}"`, tests: `a = Hero("Aria")\nassert str(a) == "Aria (niv. 1) — PV 100/100", "str(Hero('Aria')) ne donne pas le bon texte"\na.pv = 97\nassert str(a) == "Aria (niv. 1) — PV 97/100", "le texte doit suivre les PV actuels"`, need: ["def __str__(self)", "return"], why: "__str__ renvoie une chaîne construite avec une f-string." },
      ],
    },
    {
      id: "j1b-repr",
      title: "__repr__ et qui appelle quoi",
      learn: [
        "`__repr__` est appelée par `repr(objet)`, la console interactive et le débogueur. Son public : **le développeur**. Un texte précis et sans ambiguïté, idéalement **du code Python qui recrée l'objet**. Le `!r` dans `{self.nom!r}` demande le repr de la valeur : pour une chaîne, il ajoute les guillemets (`'Slime'`), ce qui permet de repérer un nom vide `''` ou un espace en trop `'Slime '`.",
        "**Qui appelle quoi ?** `print(slime)` appelle `__str__` ; `print([slime])` appelle `__repr__`, car une liste (comme un tuple ou un dictionnaire) affiche ses éléments avec repr ; `f\"{slime!r}\"` force le repr (sans `!r`, la f-string utilise `__str__`).",
        "**Si vous n'en écrivez qu'une, écrivez `__repr__`** : quand `__str__` manque, Python utilise `__repr__`. L'inverse n'est pas vrai.",
      ],
      code: `class Monstre:
    def __init__(self, nom, pv):
        self.nom = nom
        self.pv = pv
    def __str__(self):
        return f"{self.nom} (PV {self.pv})"
    def __repr__(self):
        return f"Monstre(nom={self.nom!r}, pv={self.pv})"

slime = Monstre("Slime", 20)
print(slime)
print([slime])          # une liste affiche les repr
print(f"{slime!r}")`,
      retiens: "print → __str__ ; liste, console, !r → __repr__. Une seule à écrire ? __repr__.",
      keys: [
        ["__repr__", "Texte précis pour le développeur, idéalement du code qui recrée l'objet."],
        ["!r", "Dans une f-string, demande le repr de la valeur (guillemets pour une chaîne)."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q5 · Quelle méthode est appelée par `print(objet)` ?", o: ["`__repr__` uniquement", "`__str__` (ou `__repr__` s'il n'existe pas)", "`__print__`", "`__init__`"], a: 1, why: "print utilise __str__, et se rabat sur __repr__ si __str__ n'est pas défini." },
        { t: "qcm", code: `class Monstre:\n    def __init__(self, nom, pv):\n        self.nom = nom\n        self.pv = pv\n    def __str__(self):\n        return f"{self.nom} (PV {self.pv})"\n    def __repr__(self):\n        return f"Monstre(nom={self.nom!r}, pv={self.pv})"\n\nprint([Monstre("Slime", 20)])`, q: "Prédis l'affichage.", o: ["`[Slime (PV 20)]`", "`[Monstre(nom='Slime', pv=20)]`", "`['Slime (PV 20)']`", "`[Monstre(nom=Slime, pv=20)]`"], a: 1, why: "Une liste affiche ses éléments avec repr ; !r ajoute les guillemets autour du nom." },
        { t: "qcm", code: `class Monstre:\n    def __init__(self, nom):\n        self.nom = nom\n    def __repr__(self):\n        return f"Monstre({self.nom!r})"\n\nprint(Monstre("Slime"))`, q: "Prédis l'affichage (pas de __str__).", o: ["`Monstre('Slime')`", "`<__main__.Monstre object at …>`", "`Slime`", "`Monstre(Slime)`"], a: 0, why: "Sans __str__, print se rabat sur __repr__." },
        { t: "py", q: "Ajoute à `Potion` un `__repr__` qui renvoie `Potion(nom='Petite potion', soin=20)` (utilise `!r` pour le nom).", start: `class Potion:\n    def __init__(self, nom, soin):\n        self.nom = nom\n        self.soin = soin\n`, sol: `class Potion:\n    def __init__(self, nom, soin):\n        self.nom = nom\n        self.soin = soin\n\n    def __repr__(self):\n        return f"Potion(nom={self.nom!r}, soin={self.soin})"`, tests: `p = Potion("Petite potion", 20)\nassert repr(p) == "Potion(nom='Petite potion', soin=20)", "repr incorrect"\nassert str([p]) == "[Potion(nom='Petite potion', soin=20)]", "une liste doit afficher le repr"\nassert str(p) == repr(p), "sans __str__, str() doit se rabattre sur __repr__"`, need: ["__repr__", "!r"], why: "Avec !r, le nom est entouré de guillemets : le texte ressemble à du code qui recrée l'objet." },
      ],
    },
    {
      id: "j1b-inventaire",
      title: "len, in, for : l'Inventaire",
      learn: [
        "`Inventaire(capacite=5)` stocke ses objets dans `self._objets` (interne). `ajouter` est **la seule porte d'entrée**, et elle vérifie la règle avant d'ajouter : `if len(self) >= self.capacite: raise ValueError(\"Inventaire plein\")`. `raise` arrête la méthode : `append` n'est jamais exécuté si l'inventaire est plein. `len(self)` appelle notre propre `__len__`.",
        "Trois méthodes spéciales : `__len__` (pour `len(sac)`), `__contains__` (pour `\"clé\" in sac`), `__iter__` (pour `for o in sac` et `list(sac)`). Chacune **délègue à la liste interne**. `iter(self._objets)` renvoie un **itérateur**, l'objet qui donne les éléments un par un. Sans `__len__`, `len(sac)` provoquerait une `TypeError`.",
        "C'est de l'encapsulation : `_objets` reste cachée ; `sac._objets.append(...)` contournerait la capacité. **Pourquoi ne pas hériter de `list` ?** On hériterait aussi de `append`, `extend`, `insert`… qui ignorent tous la capacité : ici, on n'expose que ce qui a du sens. Bonus : `__getitem__` permet `sac[0]` ; sans `__bool__`, Python utilise `__len__` : un sac vide vaut `False`.",
      ],
      code: `class Inventaire:
    def __init__(self, capacite=5):
        self.capacite = capacite
        self._objets = []

    def ajouter(self, objet):
        if len(self) >= self.capacite:
            raise ValueError("Inventaire plein")
        self._objets.append(objet)

    def __len__(self):
        return len(self._objets)

    def __contains__(self, objet):
        return objet in self._objets

    def __iter__(self):
        return iter(self._objets)

sac = Inventaire(capacite=2)
sac.ajouter("potion"); sac.ajouter("clé")
print(len(sac), "clé" in sac, list(sac))`,
      retiens: "__len__, __contains__, __iter__ font marcher len, in et for ; ajouter reste la seule porte d'entrée.",
      keys: [
        ["__len__ / __contains__ / __iter__", "Méthodes appelées par len(), in et for."],
        ["Itérateur", "Objet qui donne les éléments un par un (renvoyé par iter())."],
        ["Délégation", "La méthode transmet le travail à un objet interne (ici la liste _objets)."],
      ],
      ex: [
        { t: "qcm", code: `class Inventaire:\n    def __init__(self, capacite=5):\n        self.capacite = capacite\n        self._objets = []\n    def ajouter(self, objet):\n        if len(self) >= self.capacite:\n            raise ValueError("Inventaire plein")\n        self._objets.append(objet)\n    def __len__(self):\n        return len(self._objets)\n    def __contains__(self, objet):\n        return objet in self._objets\n    def __iter__(self):\n        return iter(self._objets)\n\nsac = Inventaire(capacite=2)\nsac.ajouter("potion"); sac.ajouter("clé")\nprint(len(sac), "clé" in sac, list(sac))`, q: "Prédis l'affichage.", o: ["`2 True ['potion', 'clé']`", "`2 False ['potion', 'clé']`", "Une erreur ValueError", "`2 True <list_iterator>`"], a: 0, why: "len → __len__, in → __contains__, list() parcourt avec __iter__." },
        { t: "qcm", q: "Avec le même sac plein (2/2), que fait `sac.ajouter(\"épée\")` ?", o: ["Ajoute l'épée en 3e position", "Lève ValueError : Inventaire plein", "Remplace la potion", "Ne fait rien, sans erreur"], a: 1, why: "2 >= 2 est vrai, donc raise : l'épée n'est pas ajoutée." },
        { t: "qcm", q: "Pourquoi `Inventaire` n'hérite-t-il pas de `list` ?", o: ["C'est interdit en Python", "On hériterait de append, extend, insert… qui ignorent la capacité", "list n'a pas de __len__", "Pour aller plus vite"], a: 1, why: "On n'expose que ce qui a du sens : la règle de capacité ne peut pas être contournée." },
        { t: "py", q: "Complète `Inventaire` : `__len__`, `__contains__`, `__iter__` (en déléguant à `_objets`), et `retirer(objet)` qui retire l'objet ou lève `ValueError` s'il est absent.", start: `class Inventaire:\n    def __init__(self, capacite=5):\n        self.capacite = capacite\n        self._objets = []\n\n    def ajouter(self, objet):\n        if len(self) >= self.capacite:\n            raise ValueError("Inventaire plein")\n        self._objets.append(objet)\n`, sol: `class Inventaire:\n    def __init__(self, capacite=5):\n        self.capacite = capacite\n        self._objets = []\n\n    def ajouter(self, objet):\n        if len(self) >= self.capacite:\n            raise ValueError("Inventaire plein")\n        self._objets.append(objet)\n\n    def retirer(self, objet):\n        if objet not in self._objets:\n            raise ValueError(f"{objet} absent de l'inventaire")\n        self._objets.remove(objet)\n\n    def __len__(self):\n        return len(self._objets)\n\n    def __contains__(self, objet):\n        return objet in self._objets\n\n    def __iter__(self):\n        return iter(self._objets)`, tests: `s = Inventaire(capacite=2)\nassert len(s) == 0 and not s, "un sac vide : len 0 et faux"\ns.ajouter("potion"); s.ajouter("clé")\nassert len(s) == 2 and "clé" in s and list(s) == ["potion", "clé"], "len, in et list doivent marcher"\ntry:\n    s.ajouter("épée")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("un sac plein doit lever ValueError")\ns.retirer("potion")\nassert list(s) == ["clé"], "retirer doit enlever l'objet"\ntry:\n    s.retirer("dragon")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("retirer un objet absent doit lever ValueError")`, need: ["__len__", "__contains__", "__iter__"], why: "Chaque méthode spéciale délègue à la liste interne ; le sac vide vaut False grâce à __len__." },
      ],
    },
    {
      id: "j1b-duree",
      title: "Entraînement 3 · La durée des sorts",
      learn: [
        "Troisième entraînement (★★☆) : une classe `Duree(minutes, secondes=0)`. Sortie attendue du support : `Duree(1, 75)` s'affiche `2 min 15 s` et son repr est `Duree(2, 15)` (les secondes en trop sont reportées) ; `Duree.depuis_secondes(135) == d` vaut `True` ; `Duree(0, 50) + Duree(0, 20)` donne `1 min 10 s` ; `sorted()` trie une liste de durées.",
        "Ce qu'il faut combiner : `__str__`, `__repr__`, une `@classmethod`, `__eq__`, `__add__` (qui **renvoie une nouvelle** durée) et `__lt__` (utilisé par `sorted`). Astuce du prof : `divmod(total, 60)` donne `(minutes, secondes)`. L'énoncé exige aussi `Duree(2, 0) >= Duree(1, 59)` : Python ne déduit pas `>=` de `<` ; le décorateur `@functools.total_ordering` génère `<=`, `>` et `>=` à partir de `__eq__` et `__lt__`. Une durée négative lève `ValueError`. Pour les rapides : `__mul__` (une durée × 2) et `__bool__`.",
      ],
      code: `d = Duree(1, 75)
print(d, repr(d))                         # 2 min 15 s Duree(2, 15)
print(Duree.depuis_secondes(135) == d)    # True
print(Duree(0, 50) + Duree(0, 20))        # 1 min 10 s
sorts = [Duree(3), Duree(0, 45), Duree(1, 30)]
print(sorted(sorts))`,
      brut: true,
      retiens: "Normaliser dans __init__ (divmod), puis chaque opérateur travaille sur le total en secondes.",
      ex: [
        { t: "qcm", code: `print(divmod(135, 60))`, q: "Prédis l'affichage.", o: ["`(2, 15)`", "`(15, 2)`", "`2.25`", "`(2, 25)`"], a: 0, why: "135 = 2 × 60 + 15 : divmod renvoie (quotient, reste)." },
        { t: "qcm", q: "Pour que `sorted(sorts)` fonctionne, quelle méthode spéciale est indispensable ?", o: ["`__add__`", "`__lt__`", "`__eq__`", "`__str__`"], a: 1, why: "sorted compare les éléments avec < : __lt__ suffit." },
        { t: "qcm", code: `class Duree:\n    def __init__(self, s):\n        self.s = s\n    def __eq__(self, autre):\n        return self.s == autre.s\n    def __lt__(self, autre):\n        return self.s < autre.s\n\nprint(Duree(120) >= Duree(119))`, q: "Prédis ce qui se passe (seuls `__eq__` et `__lt__` sont écrits).", o: ["`True`", "`False`", "Une erreur TypeError", "Une erreur AttributeError"], a: 2, why: "Python ne déduit pas >= de < et == : il cherche __ge__ (puis __le__ de l'autre côté), ne trouve rien et lève TypeError. Le décorateur @functools.total_ordering génère les comparaisons manquantes." },
        { t: "py", q: "Énoncé `ex3_duree.py` · Écris `Duree(minutes=0, secondes=0)` : normalise avec `divmod` (attributs `minutes` et `secondes`) et refuse une durée totale négative (`ValueError`) ; `__str__` (`2 min 15 s`), `__repr__` (`Duree(2, 15)`), la méthode de classe `depuis_secondes(s)`, `__eq__`, `__add__`, `__lt__`, et toutes les autres comparaisons grâce à `@total_ordering` (module `functools`).", start: `class Duree:\n    def __init__(self, minutes=0, secondes=0):\n        self.minutes = minutes\n        self.secondes = secondes\n`, sol: `from functools import total_ordering\n\n@total_ordering\nclass Duree:\n    def __init__(self, minutes=0, secondes=0):\n        total = minutes * 60 + secondes\n        if total < 0:\n            raise ValueError("durée négative")\n        self.minutes, self.secondes = divmod(total, 60)\n\n    @classmethod\n    def depuis_secondes(cls, s):\n        return cls(0, s)\n\n    def total(self):\n        return self.minutes * 60 + self.secondes\n\n    def __str__(self):\n        return f"{self.minutes} min {self.secondes} s"\n\n    def __repr__(self):\n        return f"Duree({self.minutes}, {self.secondes})"\n\n    def __eq__(self, autre):\n        return isinstance(autre, Duree) and self.total() == autre.total()\n\n    def __add__(self, autre):\n        return Duree(0, self.total() + autre.total())\n\n    def __lt__(self, autre):\n        return self.total() < autre.total()`, tests: `d = Duree(1, 75)\nassert (d.minutes, d.secondes) == (2, 15), "Duree(1, 75) doit être normalisée en 2 min 15 s"\nassert str(d) == "2 min 15 s" and repr(d) == "Duree(2, 15)", "str ou repr incorrect"\nassert Duree.depuis_secondes(135) == d, "depuis_secondes(135) doit être égale à Duree(2, 15)"\ns = Duree(0, 50) + Duree(0, 20)\nassert isinstance(s, Duree) and str(s) == "1 min 10 s", "50 s + 20 s = 1 min 10 s"\nassert repr(sorted([Duree(3), Duree(0, 45), Duree(1, 30)])) == "[Duree(0, 45), Duree(1, 30), Duree(3, 0)]", "sorted doit trier les durées"\nassert Duree(1) != "1 min", "comparer à autre chose qu'une Duree doit donner False"\nassert Duree(0, 30) < Duree(1, 0) and Duree(2, 0) >= Duree(1, 59) and Duree(1) <= Duree(0, 60), "<, >= et <= doivent fonctionner"\nassert repr(Duree()) == "Duree(0, 0)", "Duree() vaut 0 min 0 s"\ntry:\n    Duree(0, -5)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("Duree(0, -5) doit lever ValueError")`, need: ["divmod", "@classmethod", "__lt__", "__add__", "total_ordering"], why: "Tout passe par le total en secondes : comparaison, addition, normalisation." },
      ],
    },
    {
      id: "j1b-dataclass",
      title: "@dataclass : le même résultat en 4 lignes",
      learn: [
        "Une classe `Arme` classique demande un `__init__`, un `__repr__` et un `__eq__` répétitifs. `@dataclass` (module `dataclasses`) **génère `__init__`, `__repr__` et `__eq__`** à partir des **annotations de type**. Idéal pour les objets qui transportent surtout des données : armes, potions, coordonnées, messages…",
        "Les annotations (`nom: str`) **déclarent les champs** : sans annotation, la dataclass ne voit pas l'attribut. `Arme(\"Épée\", 8)` remplit `nom` et `degats` ; `critique` prend sa valeur par défaut. Deux armes sont égales si tous leurs champs sont égaux (sans `__eq__`, `==` ne reconnaît que le même objet).",
        "Les champs avec valeur par défaut viennent **en dernier**, comme les paramètres d'une fonction. Python **ne vérifie pas les types** à l'exécution : c'est le rôle d'outils comme mypy. Les dataclasses existent depuis Python 3.7.",
      ],
      code: `from dataclasses import dataclass

@dataclass
class Arme:
    nom: str
    degats: int
    critique: float = 0.1

epee = Arme("Épée", 8)
print(epee)
print(epee == Arme("Épée", 8))`,
      retiens: "@dataclass + annotations = __init__, __repr__ et __eq__ générés. Les champs par défaut en dernier.",
      keys: [
        ["@dataclass", "Décorateur qui génère __init__, __repr__ et __eq__ depuis les champs annotés."],
        ["Annotation de type", "nom: str : déclare un champ de dataclass ; non vérifiée à l'exécution."],
      ],
      ex: [
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass Arme:\n    nom: str\n    degats: int\n    critique: float = 0.1\n\nprint(Arme("Épée", 8))`, q: "Prédis l'affichage.", o: ["`Arme(nom='Épée', degats=8, critique=0.1)`", "`Arme('Épée', 8)`", "`<__main__.Arme object at …>`", "`Épée 8 0.1`"], a: 0, why: "Le __repr__ généré affiche le nom de la classe et chaque champ." },
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass Arme:\n    nom: str\n    degats: int\n\nprint(Arme("Hache", "beaucoup"))`, q: "Prédis ce qui se passe.", o: ["Une erreur TypeError", "`Arme(nom='Hache', degats='beaucoup')`", "Une erreur ValueError", "`Arme(nom='Hache', degats=0)`"], a: 1, why: "Python ne vérifie pas les annotations : c'est le rôle de mypy." },
        { t: "qcm", q: "Que génère `@dataclass` (sans option) ?", o: ["`__init__`, `__repr__`, `__eq__`", "`__init__` seulement", "`__str__` et `__lt__`", "Des getters et setters"], a: 0, why: "Les comparaisons < > viennent avec order=True (brique suivante)." },
        { t: "py", q: "Écris la dataclass `Potion` avec `nom: str` et `soin: int`, puis crée `petite = Potion(\"Petite potion\", 20)`.", start: `from dataclasses import dataclass\n`, sol: `from dataclasses import dataclass\n\n@dataclass\nclass Potion:\n    nom: str\n    soin: int\n\npetite = Potion("Petite potion", 20)`, tests: `assert repr(petite) == "Potion(nom='Petite potion', soin=20)", "repr généré attendu : Potion(nom='Petite potion', soin=20)"\nassert petite == Potion("Petite potion", 20), "l'égalité doit comparer les champs"`, need: ["@dataclass"], ban: ["__init__"], why: "Pas besoin d'écrire __init__ ni __repr__ : la dataclass s'en charge." },
      ],
    },
    {
      id: "j1b-frozen-order",
      title: "frozen=True et order=True",
      learn: [
        "`frozen=True` rend l'objet **immuable** : une fois créé, on ne peut plus modifier ses attributs (`FrozenInstanceError: cannot assign to field 'degats'`). Parfait pour une arme qui ne change pas. Un objet figé est aussi **hashable** : il peut servir de clé de dictionnaire ou être rangé dans un set.",
        "`order=True` génère `<`, `<=`, `>` et `>=` : Python compare les champs **un par un, dans l'ordre où ils sont déclarés**.",
        "D'où `degats` en **premier** : 8 < 12, donc l'Épée est « plus petite » que la Hache, et `min(armes)` la renvoie. L'ordre des champs compte pour le tri.",
      ],
      code: `from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Arme:
    degats: int          # l'ordre compte pour le tri
    nom: str

armes = [Arme(12, "Hache"), Arme(8, "Épée")]
print(min(armes).nom)
print(sorted(armes)[-1].nom)`,
      retiens: "frozen=True : immuable et hashable. order=True : < > comparent les champs dans l'ordre de déclaration.",
      keys: [
        ["frozen=True", "Dataclass immuable (et hashable) : FrozenInstanceError à toute modification."],
        ["order=True", "Génère < <= > >= en comparant les champs dans l'ordre de déclaration."],
      ],
      ex: [
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass(frozen=True, order=True)\nclass Arme:\n    degats: int\n    nom: str\n\narmes = [Arme(12, "Hache"), Arme(8, "Épée")]\nprint(min(armes).nom)`, q: "Prédis l'affichage.", o: ["`Épée`", "`Hache`", "Une erreur TypeError", "`8`"], a: 0, why: "order=True compare d'abord degats : 8 < 12." },
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Arme:\n    degats: int\n    nom: str\n\na = Arme(12, "Hache")\na.degats = 99`, q: "Prédis ce qui se passe.", o: ["degats vaut 99", "Une erreur FrozenInstanceError", "Une erreur TypeError", "Rien"], a: 1, why: "frozen=True interdit toute modification après création." },
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass(order=True)\nclass Arme:\n    nom: str\n    degats: int\n\nprint(min([Arme("Hache", 12), Arme("Épée", 8)]).nom)`, q: "Prédis l'affichage (les champs sont dans l'autre ordre).", o: ["`Épée`", "`Hache`", "Une erreur TypeError", "`8`"], a: 1, why: "Le premier champ est nom : \"Hache\" < \"Épée\" (H avant É dans l'ordre des codes). L'ordre de déclaration décide du tri." },
        { t: "py", q: "Écris la dataclass `Potion` **immuable** et **ordonnable** par soin : champs `soin: int` puis `nom: str`. Vérifie qu'on peut en mettre dans un `set`.", start: `from dataclasses import dataclass\n`, sol: `from dataclasses import dataclass\n\n@dataclass(frozen=True, order=True)\nclass Potion:\n    soin: int\n    nom: str`, tests: `p = [Potion(50, "Grande"), Potion(20, "Petite")]\nassert min(p).nom == "Petite", "min doit renvoyer la potion qui soigne le moins"\nassert len({Potion(20, "Petite"), Potion(20, "Petite")}) == 1, "une potion figée doit être hashable (set)"\ntry:\n    p[0].soin = 999\nexcept Exception as e:\n    assert type(e).__name__ == "FrozenInstanceError", "la modification doit lever FrozenInstanceError"\nelse:\n    raise AssertionError("la potion doit être immuable (frozen=True)")`, need: ["frozen=True", "order=True"], why: "soin en premier pour trier par soin ; frozen pour l'immuabilité (et le hash)." },
      ],
    },
    {
      id: "j1b-field",
      title: "field() : régler chaque champ",
      learn: [
        "`field(...)` règle un champ en détail. `default=\"commune\"` donne la valeur par défaut. `compare=False` **exclut le champ des comparaisons** : `rarete` est ignorée par `==`, par `<` et par le tri ; deux épées identiques sauf la rareté sont égales.",
        "`default_factory=list` : Python appelle `list()` **à chaque création**. Chaque coffre a donc **sa propre liste**.",
        "Python **refuse** `objets: list = []` dans une dataclass : la classe ne se définit même pas (`ValueError: mutable default`). Il protège contre le piège de la liste partagée vu le matin.",
      ],
      code: `from dataclasses import dataclass, field

@dataclass(frozen=True, order=True)
class Arme:
    degats: int
    nom: str
    rarete: str = field(default="commune", compare=False)

@dataclass
class Coffre:
    nom: str
    objets: list = field(default_factory=list)  # PAS = []

print(Arme(8, "Épée") == Arme(8, "Épée", rarete="rare"))
c1 = Coffre("bois"); c2 = Coffre("fer")
c1.objets.append("clé")
print(c1.objets, c2.objets)`,
      retiens: "field(default_factory=list) pour une liste par objet ; compare=False pour ignorer un champ dans == et le tri.",
      keys: [
        ["field()", "Règle un champ de dataclass : default, default_factory, compare…"],
        ["default_factory", "Fonction appelée à chaque création pour fabriquer la valeur par défaut."],
        ["compare=False", "Exclut le champ de ==, < et du tri."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q7 · Dans une dataclass, comment déclarer une liste vide par défaut ?", o: ["`objets: list = []`", "`objets: list = None`", "`objets: list = field(default_factory=list)`", "`objets = list`"], a: 2, why: "default_factory crée une nouvelle liste pour chaque objet. Python refuse même = [] dans une dataclass." },
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass Coffre:\n    objets: list = []`, q: "Prédis ce qui se passe.", o: ["Une classe dont tous les coffres partagent la liste", "Une erreur ValueError dès la définition", "Une erreur TypeError à la création", "Rien de particulier"], a: 1, why: "La dataclass refuse une valeur par défaut mutable : « mutable default … is not allowed »." },
        { t: "qcm", code: `from dataclasses import dataclass, field\n\n@dataclass\nclass Arme:\n    nom: str\n    rarete: str = field(default="commune", compare=False)\n\nprint(Arme("Épée") == Arme("Épée", "légendaire"))`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "Une erreur TypeError", "`commune`"], a: 0, why: "compare=False : la rareté est ignorée par ==." },
        { t: "py", q: "Écris la dataclass `Coffre` avec `nom: str`, `objets: list` (une liste **par coffre**, vide par défaut) et `verrouille: bool = True`.", start: `from dataclasses import dataclass, field\n`, sol: `from dataclasses import dataclass, field\n\n@dataclass\nclass Coffre:\n    nom: str\n    objets: list = field(default_factory=list)\n    verrouille: bool = True`, tests: `c1, c2 = Coffre("bois"), Coffre("fer")\nc1.objets.append("clé")\nassert c1.objets == ["clé"] and c2.objets == [], "chaque coffre doit avoir sa propre liste"\nassert c2.verrouille is True, "verrouille vaut True par défaut"`, need: ["default_factory=list"], why: "list() est appelée à chaque création : une liste neuve par coffre." },
      ],
    },
    {
      id: "j1b-post-init",
      title: "__post_init__ : valider les données",
      learn: [
        "Le problème : la dataclass écrit `__init__` à notre place ; on ne peut donc pas y ajouter nos vérifications. La solution : si la classe définit `__post_init__`, le `__init__` généré **l'appelle automatiquement à la fin**.",
        "À ce moment, les attributs existent déjà : on peut lire `self.degats` et vérifier sa valeur. Si la donnée est invalide, on lève une erreur avec `raise` : la création échoue et **aucun objet invalide n'existe**.",
        "Compatible avec `frozen=True` : on **lit** les attributs sans les modifier.",
      ],
      code: `from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Arme:
    degats: int
    nom: str

    def __post_init__(self):   # validation après __init__
        if self.degats <= 0:
            raise ValueError("dégâts > 0 obligatoires")

print(Arme(8, "Épée"))
try:
    baton = Arme(0, "Bâton")
except ValueError as e:
    print("Refusé :", e)`,
      retiens: "__post_init__ s'exécute juste après le __init__ généré : on y valide, et raise empêche tout objet invalide.",
      keys: [["__post_init__", "Méthode appelée par le __init__ généré d'une dataclass, juste après l'initialisation."]],
      ex: [
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass Arme:\n    degats: int\n    def __post_init__(self):\n        if self.degats <= 0:\n            raise ValueError("dégâts > 0 obligatoires")\n\nArme(0)`, q: "Prédis ce qui se passe.", o: ["Une arme à 0 dégât est créée", "Une erreur ValueError", "Une erreur TypeError", "degats est remplacé par 1"], a: 1, why: "__post_init__ est appelée automatiquement et lève l'erreur : aucun objet invalide n'existe." },
        { t: "qcm", q: "Quand `__post_init__` est-elle appelée ?", o: ["Avant __init__", "À la fin du __init__ généré, attributs déjà remplis", "Seulement si on l'appelle soi-même", "À la destruction de l'objet"], a: 1, why: "Les attributs existent déjà : on peut les lire pour valider." },
        { t: "py", q: "Ajoute un `__post_init__` à la dataclass `Potion` : `soin` doit être compris entre 1 et 100, sinon `ValueError`.", start: `from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Potion:\n    nom: str\n    soin: int\n`, sol: `from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Potion:\n    nom: str\n    soin: int\n\n    def __post_init__(self):\n        if not 1 <= self.soin <= 100:\n            raise ValueError("le soin doit être entre 1 et 100")`, tests: `assert Potion("Petite", 20).soin == 20, "une potion valide doit se créer"\nfor mauvais in (0, 101, -5):\n    try:\n        Potion("X", mauvais)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f"Potion('X', {mauvais}) doit lever ValueError")`, need: ["__post_init__", "raise ValueError"], why: "La validation lit self.soin sans le modifier : compatible avec frozen=True." },
      ],
    },
    {
      id: "j1b-armurerie",
      title: "Entraînement 4 · L'armurerie",
      learn: [
        "Quatrième entraînement (★★☆) : une `Armurerie` qui range des `Arme` (dataclass figée, ordonnée par dégâts, rareté exclue des comparaisons). Sortie attendue du support : avec Excalibur (25, légendaire), Hache (12, rare) et Arc (10, rare), `plus_puissante().nom` donne `Excalibur`, et `[a.nom for a in forge.par_rarete(\"rare\")]` donne `['Arc', 'Hache']`.",
        "Astuce du prof : `max()` fonctionne directement sur des armes ordonnables, avec `default=None` pour une liste vide. Et `sorted()` les trie par dégâts, ce qui explique l'ordre Arc (10) puis Hache (12).",
        "L'énoncé (`exercices/ex4_armurerie.py`) précise : `Arme` valide ses champs dans `__post_init__` (dégâts `<= 0` ou rareté hors de `RARETES` → `ValueError`), et `Armurerie` est elle aussi une dataclass, dont le champ `armes` utilise `field(default_factory=list)` pour éviter le piège de la liste par défaut. L'ordre des champs (`degats` avant `nom`) décide de l'ordre de tri.",
      ],
      code: `forge = Armurerie("La Forge du Nain")
forge.ajouter(Arme(25, "Excalibur", "légendaire"))
forge.ajouter(Arme(12, "Hache", "rare"))
forge.ajouter(Arme(10, "Arc", "rare"))
print(forge.plus_puissante().nom)   # Excalibur
print([a.nom for a in forge.par_rarete("rare")])
# ['Arc', 'Hache']`,
      brut: true,
      retiens: "Avec order=True, max() et sorted() marchent directement ; default=None gère la liste vide.",
      ex: [
        { t: "qcm", q: "Pourquoi `par_rarete(\"rare\")` donne-t-il `['Arc', 'Hache']` et pas `['Hache', 'Arc']` (l'ordre d'ajout) ?", o: ["Par ordre alphabétique des noms", "sorted() trie par dégâts, le premier champ : Arc (10) avant Hache (12)", "Par rareté", "Au hasard"], a: 1, why: "order=True compare d'abord degats ; rarete est exclue (compare=False)." },
        { t: "qcm", code: `print(max([], default=None))`, q: "Prédis l'affichage.", o: ["`None`", "Une erreur ValueError", "`[]`", "`0`"], a: 0, why: "Sans default, max([]) lèverait ValueError ; default=None renvoie None." },
        { t: "qcm", q: "Dans l'énoncé, `Armurerie` est une dataclass avec un champ `armes`. Pourquoi `armes: list = []` est-il refusé ?", o: ["Une dataclass ne peut pas contenir de liste", "Python lève ValueError : une liste par défaut serait partagée par toutes les armureries ; il faut `field(default_factory=list)`", "Il faut écrire `armes: list = None`", "Les listes doivent être frozen"], a: 1, why: "C'est le piège de la liste partagée du jour 1. dataclasses le bloque (ValueError: mutable default) ; default_factory=list crée une nouvelle liste pour chaque objet." },
        { t: "py", q: "Énoncé `ex4_armurerie.py` · 1. La dataclass `Arme(degats, nom, rarete=\"commune\")`, figée et ordonnée (dégâts puis nom, `rarete` exclue des comparaisons) : son `__post_init__` refuse des dégâts `<= 0` et une rareté absente de `RARETES` (`ValueError`). 2. La dataclass `Armurerie(nom)` avec un champ `armes` (une liste propre à chaque armurerie), `ajouter(arme)`, `plus_puissante()` (`None` si vide) et `par_rarete(rarete)` qui renvoie les armes de cette rareté **triées**.", start: `from dataclasses import dataclass, field\n\nRARETES = ("commune", "rare", "épique", "légendaire")\n\n# Arme, puis Armurerie\n`, sol: `from dataclasses import dataclass, field\n\nRARETES = ("commune", "rare", "épique", "légendaire")\n\n@dataclass(frozen=True, order=True)\nclass Arme:\n    degats: int\n    nom: str\n    rarete: str = field(default="commune", compare=False)\n\n    def __post_init__(self):\n        if self.degats <= 0:\n            raise ValueError("dégâts invalides")\n        if self.rarete not in RARETES:\n            raise ValueError("rareté inconnue")\n\n@dataclass\nclass Armurerie:\n    nom: str\n    armes: list = field(default_factory=list)\n\n    def ajouter(self, arme):\n        self.armes.append(arme)\n\n    def plus_puissante(self):\n        return max(self.armes, default=None)\n\n    def par_rarete(self, rarete):\n        return sorted(a for a in self.armes if a.rarete == rarete)`, tests: `assert Armurerie("Vide").plus_puissante() is None, "une armurerie vide renvoie None"\nforge = Armurerie("La Forge du Nain")\nfor a in [Arme(8, "Épée courte"), Arme(25, "Excalibur", "légendaire"), Arme(12, "Hache", "rare"), Arme(10, "Arc", "rare")]:\n    forge.ajouter(a)\nassert forge.plus_puissante().nom == "Excalibur", "la plus puissante est Excalibur"\nassert [a.nom for a in forge.par_rarete("rare")] == ["Arc", "Hache"], "attendu ['Arc', 'Hache']"\nassert forge.par_rarete("épique") == [], "une rareté absente donne une liste vide"\nassert Armurerie("A").armes is not Armurerie("B").armes, "chaque armurerie doit avoir SA liste"\nassert Arme(5, "B") < Arme(5, "C"), "à dégâts égaux, on compare le nom"\nfor args in ((5, "Bâton", "mythique"), (0, "Brindille")):\n    try:\n        Arme(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError("Arme" + repr(args) + " doit lever ValueError")\ntry:\n    forge.armes[0].degats = 99\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("Arme doit être figée (frozen)")`, need: ["__post_init__", "default_factory", "order=True", "max("], why: "order=True rend les armes comparables : max et sorted n'ont besoin d'aucune clé ; default_factory donne une liste neuve à chaque armurerie." },
      ],
    },
    {
      id: "j1b-uml-lire",
      title: "Lire une classe UML",
      learn: [
        "**UML** (Unified Modeling Language) est un langage graphique standard pour dessiner avant de coder et parler la même langue que toute l'équipe. Le module utilise deux diagrammes : le **diagramme de classes** (aujourd'hui) et le diagramme de séquence (jour 4).",
        "Une classe UML est un **rectangle en 3 cases** : **1.** le nom (en italique si elle est abstraite) ; **2.** les attributs : `visibilité nom: type = valeur par défaut` ; **3.** les méthodes : `visibilité nom(paramètres): type de retour`. Un attribut de classe se **souligne** ; on n'écrit pas `self`, ni les méthodes spéciales évidentes comme `__init__`. Une propriété se note `«property»`.",
        "**Visibilité** : `+` public (`nom`, tout le monde y accède), `#` protégé (`_pv`, la classe et ses filles, par convention), `-` privé (`__code`, la classe seule, name mangling), `~` paquet (pas d'équivalent en Python). Aujourd'hui, une seule relation : l'**association** simple « utilise / connaît ».",
      ],
      code: `Hero
-------------------------------
+ nom: str
- _pv: int
+ pv_max: int
+ niveau: int = 1
+ nb_heros: int            (souligné : attribut de classe)
-------------------------------
+ attaquer(cible: Monstre): int
+ boire(potion: Potion): int
+ gagner_xp(points: int): bool
+ est_vivant: bool  «property»`,
      brut: true,
      retiens: "3 cases : nom, attributs, méthodes. + public, # protégé (_x), - privé (__x). Pas de self, pas de __init__.",
      keys: [
        ["UML", "Unified Modeling Language : langage graphique standard de conception."],
        ["Diagramme de classes", "Rectangles en 3 cases (nom, attributs, méthodes) reliés par des relations."],
        ["Visibilité UML", "+ public, # protégé, - privé, ~ paquet."],
        ["Association", "Relation « utilise / connaît » entre deux classes."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q8 · En UML, que signifie le symbole `-` devant un attribut ?", o: ["Attribut supprimé", "Attribut privé", "Attribut négatif", "Attribut optionnel"], a: 1, why: "+ public, # protégé, - privé. En Python : nom, _nom, __nom." },
        { t: "qcm", q: "En UML, comment repère-t-on un attribut de classe (comme `nb_heros`) ?", o: ["Il est en italique", "Il est souligné", "Il commence par #", "Il est en majuscules"], a: 1, why: "Souligné = attribut de classe ; italique = abstrait." },
        { t: "qcm", q: "Quel élément n'apparaît PAS dans une méthode d'un diagramme de classes UML ?", o: ["Le type de retour", "Les paramètres", "`self`", "La visibilité"], a: 2, why: "On n'écrit pas self (ni les méthodes spéciales évidentes comme __init__)." },
        { t: "fill", q: "En UML, un attribut protégé est précédé du symbole ___.", a: ["#"], why: "# protégé correspond à _attribut en Python." },
        { t: "qcm", q: "`+ gagner_xp(points: int): bool` se traduit en Python par…", o: ["`def gagner_xp(points) -> int:`", "`def gagner_xp(self, points: int) -> bool:`", "`gagner_xp: bool = points`", "`def _gagner_xp(self, points):`"], a: 1, why: "+ = public (pas de _), self ajouté en Python, : bool = type de retour." },
      ],
    },
    {
      id: "j1b-uml-code",
      title: "Du diagramme au code, et Mermaid",
      learn: [
        "Une classe UML devient une `class` : le nom, puis les attributs, puis les méthodes. `+ nom: str` est public (`self.nom`) ; `- _pv: int` est interne (`self._pv`). `+ boire(p: Potion): int` est une méthode qui reçoit une Potion et renvoie un int ; `self` ne figure pas dans le diagramme.",
        "La flèche « boit » de `Hero` vers `Potion` est une **association** : Hero utilise Potion ; dans le code, c'est le paramètre `p: Potion`. `Potion` ne porte que des données : une dataclass suffit. `boire` renvoie les PV **réellement** gagnés : la différence entre avant et après.",
        "**Mermaid** décrit un diagramme **en texte** (`classDiagram`, `class Hero { … }`, `Hero --> Potion : boit`) : il se versionne avec le code dans Git, et s'affiche automatiquement dans GitHub, GitLab et VS Code (extension « Markdown Preview Mermaid Support ») ; mermaid.live permet de tester sans rien installer. **Pour le projet : le diagramme de classes est attendu en Mermaid dans le README.**",
      ],
      code: `classDiagram
    class Hero {
        +str nom
        -int _pv
        +attaquer(cible) int
        +boire(potion) int
    }
    class Potion {
        +str nom
        +int soin
    }
    Hero --> Potion : boit`,
      brut: true,
      retiens: "Diagramme → code : 3 cases → class ; - → _attribut ; association → paramètre. Mermaid = le diagramme en texte, dans le README.",
      keys: [
        ["Mermaid", "Langage texte qui décrit des diagrammes, affiché par GitHub, GitLab et VS Code."],
        ["classDiagram", "Mot-clé Mermaid qui commence un diagramme de classes."],
      ],
      ex: [
        { t: "qcm", q: "Dans Mermaid, que trace `Hero --> Potion : boit` ?", o: ["Un héritage de Potion vers Hero", "Une association de Hero vers Potion, libellée « boit »", "Une composition", "Un commentaire"], a: 1, why: "--> est une association orientée, avec son libellé après les deux-points." },
        { t: "qcm", q: "Dans le code, comment se traduit l'association « Hero boit Potion » ?", o: ["Hero hérite de Potion", "Le paramètre `p: Potion` de la méthode `boire`", "Un attribut de classe", "Un import"], a: 1, why: "Hero utilise une Potion qu'on lui passe : c'est un paramètre." },
        { t: "fill", q: "Un diagramme Mermaid de classes commence par le mot-clé ___.", a: ["classDiagram"], why: "Ensuite : class Nom { … } et les relations." },
        { t: "py", q: "Traduis le diagramme : `Potion` (dataclass : `+ nom: str`, `+ soin: int`, `+ est_puissante(): bool` vrai si soin ≥ 50) et `Hero` (`+ nom: str`, `- _pv: int` à 100, `+ boire(p: Potion): int` qui soigne sans dépasser 100 et renvoie les PV réellement gagnés).", start: `from dataclasses import dataclass\n`, sol: `from dataclasses import dataclass\n\n@dataclass\nclass Potion:\n    nom: str\n    soin: int\n\n    def est_puissante(self) -> bool:\n        return self.soin >= 50\n\nclass Hero:\n    def __init__(self, nom: str):\n        self.nom = nom\n        self._pv = 100\n\n    def boire(self, p: Potion) -> int:\n        avant = self._pv\n        self._pv = min(100, self._pv + p.soin)\n        return self._pv - avant`, tests: `assert Potion("Grande", 50).est_puissante() is True and Potion("Petite", 20).est_puissante() is False, "est_puissante : soin >= 50"\nh = Hero("Aria")\nassert h._pv == 100, "_pv commence à 100"\nh._pv = 70\nassert h.boire(Potion("Petite", 20)) == 20 and h._pv == 90, "70 + 20 = 90, gain 20"\nassert h.boire(Potion("Grande", 50)) == 10 and h._pv == 100, "plafond à 100 : gain réel 10"`, need: ["@dataclass", "def boire(self"], why: "Le gain réel est la différence avant/après : il tient compte du plafond." },
      ],
    },
    {
      id: "j1b-coffre",
      title: "Entraînement 5 · Du diagramme au code",
      learn: [
        "Cinquième entraînement (★☆☆), format fréquent au contrôle : traduire ce diagramme. `Coffre` : `- _verrouille: bool`, `- _contenu: list`, `+ code: str {lecture seule}`, `+ ouvrir(code: str): bool`, `+ fermer(): None`, `+ prendre_tout(): list`, `+ est_verrouille: bool «property»`.",
        "Les deux pièges signalés par le prof : `{lecture seule}` doit devenir **une propriété sans setter** ; `«property»` devient **une propriété calculée** (sans parenthèses à l'usage). Le constructeur n'apparaît pas dans le diagramme (pas de `__init__` en UML) : on choisit `Coffre(code, contenu=None)`.",
      ],
      code: `Coffre
------------------------------
- _verrouille: bool
- _contenu: list
+ code: str  {lecture seule}
------------------------------
+ ouvrir(code: str): bool
+ fermer(): None
+ prendre_tout(): list   (PermissionError si verrouillé)
+ est_verrouille: bool  «property»

Un Coffre contient 0..* objets (des chaînes).`,
      brut: true,
      retiens: "{lecture seule} → propriété sans setter ; «property» → propriété calculée ; - → _attribut.",
      ex: [
        { t: "qcm", q: "Comment traduire `+ code: str {lecture seule}` ?", o: ["`self.code = code`", "Une propriété `code` sans setter, qui lit `_code`", "Un attribut de classe", "`self.__code = code`"], a: 1, why: "Public en lecture, mais toute écriture doit lever AttributeError." },
        { t: "qcm", q: "Comment s'utilise `est_verrouille`, noté `«property»` ?", o: ["`c.est_verrouille()`", "`c.est_verrouille`", "`Coffre.est_verrouille(c)`", "`c._verrouille()`"], a: 1, why: "Une propriété se lit sans parenthèses." },
        { t: "py", q: "Écris `Coffre(code, contenu=None)` d'après le diagramme. Il commence verrouillé. `ouvrir(code)` déverrouille et renvoie `True` si le code est bon, sinon `False`. `fermer()` reverrouille. `prendre_tout()` renvoie le contenu et vide le coffre s'il est ouvert ; s'il est verrouillé, il lève `PermissionError`.", start: ``, sol: `class Coffre:\n    def __init__(self, code, contenu=None):\n        self._code = code\n        self._contenu = list(contenu or [])\n        self._verrouille = True\n\n    @property\n    def code(self):\n        return self._code\n\n    @property\n    def est_verrouille(self):\n        return self._verrouille\n\n    def ouvrir(self, code):\n        if code == self._code:\n            self._verrouille = False\n            return True\n        return False\n\n    def fermer(self):\n        self._verrouille = True\n\n    def prendre_tout(self):\n        if self._verrouille:\n            raise PermissionError("coffre verrouillé")\n        objets, self._contenu = self._contenu, []\n        return objets`, tests: `c = Coffre("1234", ["or", "clé"])\nassert c.est_verrouille is True and c.code == "1234", "le coffre commence verrouillé"\ntry:\n    c.prendre_tout()\nexcept PermissionError:\n    pass\nelse:\n    raise AssertionError("verrouillé : prendre_tout doit lever PermissionError")\nassert c.ouvrir("0000") is False and c.est_verrouille is True, "mauvais code : reste verrouillé"\nassert c.ouvrir("1234") is True and c.est_verrouille is False, "bon code : déverrouillé"\nassert c.prendre_tout() == ["or", "clé"] and c.prendre_tout() == [], "prendre_tout vide le coffre"\nc.fermer()\nassert c.est_verrouille is True, "fermer reverrouille"\ntry:\n    c.code = "9999"\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("code doit être en lecture seule")\nv = Coffre("1")\nv.ouvrir("1")\nassert v.prendre_tout() == [], "contenu vide par défaut"`, need: ["@property", "self._verrouille", "self._contenu"], why: "Chaque élément du diagramme a sa traduction : - → _attribut, {lecture seule} → property sans setter, «property» → property calculée." },
      ],
    },
    {
      id: "j1b-pytest",
      title: "Tester avec pytest",
      learn: [
        "Un **test** est une fonction `test_…` dans un fichier `test_….py`. **pytest** les trouve et les lance tout seul (`python -m pytest -q`). `assert` vérifie qu'une condition est vraie ; sinon, le test échoue et pytest affiche les valeurs comparées.",
        "**Un test par comportement** : on **prépare** (un héros à 50 PV max), on **agit** (`h.pv = 999`), on **vérifie** (`h.pv == 50`).",
        "`pytest.raises(ValueError)` vérifie qu'une erreur est bien levée : `with pytest.raises(ValueError): Hero(\"Aria\").recevoir_degats(-5)`. Sans erreur, le test échoue. (Ici, pytest n'est pas installé : les exercices utilisent `assert` et `try/except`, ce qui revient au même.)",
      ],
      code: `# tests/test_pyquest.py
import pytest
from pyquest.personnages import Hero, Monstre

def test_pv_bornes():
    h = Hero("Aria", pv_max=50)
    h.pv = 999
    assert h.pv == 50

def test_degats_negatifs_refuses():
    with pytest.raises(ValueError):
        Hero("Aria").recevoir_degats(-5)`,
      brut: true,
      retiens: "Un test = préparer, agir, vérifier (assert). pytest.raises vérifie qu'une erreur est levée.",
      keys: [
        ["pytest", "Outil de tests : trouve et lance les fonctions test_… des fichiers test_….py."],
        ["assert", "Vérifie une condition ; si elle est fausse, le test échoue."],
        ["pytest.raises", "Vérifie qu'un bloc lève bien l'exception attendue."],
      ],
      ex: [
        { t: "qcm", q: "Comment pytest trouve-t-il les tests ?", o: ["Il lit le README", "Fonctions test_… dans des fichiers test_….py", "Toutes les fonctions du projet", "Celles marquées @test"], a: 1, why: "C'est la convention de nommage qui suffit." },
        { t: "qcm", q: "Que fait `with pytest.raises(ValueError):` si le bloc ne lève aucune erreur ?", o: ["Le test passe", "Le test échoue", "pytest ignore le test", "pytest lève ValueError"], a: 1, why: "On attendait une erreur : son absence est un échec." },
        { t: "fill", q: "Les trois temps d'un test : préparer, agir, ___.", a: ["verifier", "vérifier"], why: "Préparer les objets, agir sur eux, vérifier avec assert." },
        { t: "py", q: "Écris deux tests pour `Hero` : `test_pv_bornes()` (héros à 50 PV max, `h.pv = 999`, vérifie 50) et `test_degats_negatifs_refuses()` (vérifie que `recevoir_degats(-5)` lève `ValueError`, avec `try/except`). Les tests seront lancés sur une version juste **et** sur une version boguée de `Hero`.", start: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n    @property\n    def pv(self):\n        return self._pv\n    @pv.setter\n    def pv(self, valeur):\n        self._pv = max(0, min(valeur, self.pv_max))\n    def recevoir_degats(self, degats):\n        if degats < 0:\n            raise ValueError("dégâts négatifs")\n        self.pv -= degats\n\ndef test_pv_bornes():\n    pass\n\ndef test_degats_negatifs_refuses():\n    pass\n`, sol: `class Hero:\n    def __init__(self, nom, pv_max=100):\n        self.nom = nom\n        self.pv_max = pv_max\n        self._pv = pv_max\n    @property\n    def pv(self):\n        return self._pv\n    @pv.setter\n    def pv(self, valeur):\n        self._pv = max(0, min(valeur, self.pv_max))\n    def recevoir_degats(self, degats):\n        if degats < 0:\n            raise ValueError("dégâts négatifs")\n        self.pv -= degats\n\ndef test_pv_bornes():\n    h = Hero("Aria", pv_max=50)\n    h.pv = 999\n    assert h.pv == 50\n\ndef test_degats_negatifs_refuses():\n    try:\n        Hero("Aria").recevoir_degats(-5)\n    except ValueError:\n        return\n    assert False, "ValueError attendue"`, tests: `test_pv_bornes()\ntest_degats_negatifs_refuses()\nVrai = Hero\nclass Hero(Vrai):\n    @property\n    def pv(self):\n        return self._pv\n    @pv.setter\n    def pv(self, valeur):\n        self._pv = valeur\n    def recevoir_degats(self, degats):\n        self._pv -= degats\nfor t, nom in ((test_pv_bornes, "test_pv_bornes"), (test_degats_negatifs_refuses, "test_degats_negatifs_refuses")):\n    try:\n        t()\n    except AssertionError:\n        pass\n    else:\n        raise AssertionError(nom + " ne détecte pas le bug d'une version boguée de Hero")\nHero = Vrai`, need: ["def test_pv_bornes", "assert"], why: "Un bon test passe sur le code juste ET échoue sur le code bogué : c'est ce qui le rend utile." },
      ],
    },
    {
      id: "j1b-faux-de",
      title: "Tester le hasard : le faux dé",
      learn: [
        "Le hasard se teste mal : un tirage au sort donnerait un résultat différent à chaque lancement. La solution : `attaquer(cible, rng)` **reçoit son générateur de hasard en paramètre**, au lieu d'appeler `random` lui-même.",
        "En jeu, on lui passe un vrai générateur ; en test, un **`FauxDe`** : il lui suffit d'avoir une méthode `random()`. `FauxDe(0.9)` : le tirage vaut toujours 0.9 ; le résultat devient prévisible, et le test peut attendre exactement 2 dégâts (attaque sans arme du support).",
        "C'est une première **injection de dépendance** : l'objet reçoit de l'extérieur ce dont il dépend. Autre option : `random.Random(42)`, un vrai générateur à **graine fixe**, qui donne toujours la même suite.",
      ],
      code: `class FauxDe:                      # un dé truqué pour les tests
    def __init__(self, valeur):
        self.valeur = valeur
    def random(self):
        return self.valeur

def test_attaque_sans_arme():
    h, m = Hero("Aria"), Monstre("Slime", 20, 3, 10)
    assert h.attaquer(m, FauxDe(0.9)) == 2`,
      retiens: "Passer le hasard en paramètre (rng) rend le code testable : un FauxDe en test, un vrai générateur en jeu.",
      keys: [
        ["Injection de dépendance", "L'objet reçoit de l'extérieur ce dont il dépend (ici le générateur de hasard)."],
        ["Graine (seed)", "Valeur de départ d'un générateur : random.Random(42) donne toujours la même suite."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi `attaquer` reçoit-il `rng` en paramètre au lieu d'appeler `random.random()` ?", o: ["Pour aller plus vite", "Pour pouvoir lui passer un faux dé en test et obtenir un résultat prévisible", "Parce que random est interdit dans une classe", "Pour éviter un import"], a: 1, why: "C'est une injection de dépendance : le test contrôle le hasard." },
        { t: "qcm", code: `import random\na = random.Random(42)\nb = random.Random(42)\nprint(a.random() == b.random())`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "Ça change à chaque exécution", "Une erreur TypeError"], a: 0, why: "Même graine, même suite : les deux générateurs donnent le même premier tirage." },
        { t: "fill", q: "Donner à un objet, de l'extérieur, ce dont il dépend s'appelle l'injection de ___.", a: ["dependance", "dépendance", "dependances", "dépendances"], why: "Ici, le générateur de hasard est injecté en paramètre." },
        { t: "py", q: "La fonction `degats_attaque(degats, critique, rng)` double les dégâts si `rng.random() < critique`. Écris la classe `FauxDe(valeur)` (méthode `random()` qui renvoie toujours `valeur`) et les tests `test_critique()` (FauxDe(0.05) avec critique 0.1 : 8 dégâts deviennent 16) et `test_normal()` (FauxDe(0.9) : 8 reste 8).", start: `def degats_attaque(degats, critique, rng):\n    if rng.random() < critique:\n        return degats * 2\n    return degats\n`, sol: `def degats_attaque(degats, critique, rng):\n    if rng.random() < critique:\n        return degats * 2\n    return degats\n\nclass FauxDe:\n    def __init__(self, valeur):\n        self.valeur = valeur\n\n    def random(self):\n        return self.valeur\n\ndef test_critique():\n    assert degats_attaque(8, 0.1, FauxDe(0.05)) == 16\n\ndef test_normal():\n    assert degats_attaque(8, 0.1, FauxDe(0.9)) == 8`, tests: `assert FauxDe(0.3).random() == 0.3 and FauxDe(0.3).random() == 0.3, "FauxDe.random() doit toujours renvoyer la même valeur"\ntest_critique(); test_normal()\nvrai = degats_attaque\ndef degats_attaque(degats, critique, rng):\n    return degats\ntry:\n    test_critique()\nexcept AssertionError:\n    pass\nelse:\n    raise AssertionError("test_critique doit détecter une version sans coup critique")\ndegats_attaque = vrai`, need: ["class FauxDe", "def random(self)"], why: "Le FauxDe rend le tirage prévisible : les deux branches (critique ou non) deviennent testables." },
      ],
    },
    {
      id: "j1b-quete",
      title: "Quête 1 · Le noyau de PyQuest",
      learn: [
        "Le studio veut une première version jouable : un héros qui combat des monstres, avec des armes, des potions et un sac. Étapes : **1.** `objets.py` : la dataclass immuable `Potion(nom, soin)`, sur le modèle de l'Arme ; **2.** `inventaire.py` : `Inventaire` avec capacité, ajouter / retirer, len, in, for et `__str__` ; **3.** `personnages.py` : `Hero` (propriété pv bornée, est_vivant, attaquer avec coups critiques, boire, gagner_xp) ; **4.** `Monstre(nom, pv, degats, xp_donnee)` avec les mêmes règles de PV ; **5.** `combat.py` : `combat(hero, monstre, rng, journal)` au tour par tour ; **6.** tous les tests au vert.",
        "Le diagramme cible : `Hero` (nom, pv_max, _pv, niveau, xp, nb_heros, pv «property», est_vivant «property», attaquer(cible, rng), recevoir_degats, boire, gagner_xp) a 0..1 `Arme` et attaque des `Monstre` ; `Inventaire` contient des objets ; `Arme` et `Potion` sont des «dataclass». **Remarque du prof** : Hero et Monstre se ressemblent énormément (pv, est_vivant, recevoir_degats…). Que se passera-t-il quand le studio voudra des mages, des archers, des boss ? Réponse au jour 2 : l'héritage.",
        "Pour le jour 2 : terminer la quête, relire le diagramme cible et **repérer le code dupliqué entre Hero et Monstre**. Défis bonus : butin, potion de force, barre de vie `Aria ❤ ███████░░░ 70/100`, arène.",
      ],
      code: `$ python -m pyquest.jeu
Aria (niv. 1) — PV 100/100
Inventaire : Petite potion
Tour 1 : Aria inflige 8 dégâts à Slime
Tour 1 : Slime inflige 3 dégâts à Aria
Tour 2 : Aria inflige 16 dégâts à Slime
Slime est vaincu ! +40 XP
Aria (niv. 1) — PV 97/100`,
      brut: true,
      retiens: "Potion et Arme en dataclass, Inventaire encapsulé, Hero et Monstre qui protègent leurs PV. Repérer ce qui est dupliqué.",
      ex: [
        { t: "qcm", q: "Dans la démo, au tour 2, Aria inflige 16 dégâts au lieu de 8. Qu'est-ce qui l'explique ?", o: ["Elle a gagné un niveau", "Un coup critique double les dégâts", "Le slime est plus faible", "Une potion de force"], a: 1, why: "attaquer gère les coups critiques : 8 × 2 = 16. Le tirage vient du rng passé en paramètre." },
        { t: "qcm", q: "Quel problème de conception le prof fait-il remarquer sur le diagramme cible ?", o: ["Il y a trop de dataclasses", "Hero et Monstre dupliquent beaucoup de code (pv, est_vivant, recevoir_degats…)", "L'inventaire est trop grand", "Il manque des getters"], a: 1, why: "C'est le point de départ du jour 2 : l'héritage." },
        { t: "py", q: "Étape 4 : écris `Monstre(nom, pv, degats, xp_donnee)` avec les mêmes règles de PV que le héros : `pv` en propriété bornée entre 0 et les PV de départ (`pv_max`), `recevoir_degats(n)` qui lève `ValueError` si n < 0, `est_vivant` en propriété calculée, et `attaquer(cible)` qui inflige `degats` à la cible et les renvoie.", start: ``, sol: `class Monstre:\n    def __init__(self, nom, pv, degats, xp_donnee):\n        self.nom = nom\n        self.pv_max = pv\n        self._pv = pv\n        self.degats = degats\n        self.xp_donnee = xp_donnee\n\n    @property\n    def pv(self):\n        return self._pv\n\n    @pv.setter\n    def pv(self, valeur):\n        self._pv = max(0, min(valeur, self.pv_max))\n\n    @property\n    def est_vivant(self):\n        return self._pv > 0\n\n    def recevoir_degats(self, n):\n        if n < 0:\n            raise ValueError("dégâts négatifs interdits")\n        self.pv -= n\n\n    def attaquer(self, cible):\n        cible.recevoir_degats(self.degats)\n        return self.degats`, tests: `s = Monstre("Slime", 20, 3, 40)\nassert (s.nom, s.pv, s.degats, s.xp_donnee) == ("Slime", 20, 3, 40), "attributs de départ incorrects"\ns.recevoir_degats(8)\nassert s.pv == 12 and s.est_vivant, "20 - 8 = 12, vivant"\ns.recevoir_degats(16)\nassert s.pv == 0 and s.est_vivant is False, "les PV ne descendent pas sous 0"\ns.pv = 999\nassert s.pv == 20, "pv borné à pv_max"\ntry:\n    s.recevoir_degats(-5)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("des dégâts négatifs doivent lever ValueError")\ng = Monstre("Gobelin", 30, 6, 20)\nassert g.attaquer(s) == 6 and s.pv == 14, "le gobelin inflige 6 dégâts au slime"`, need: ["@property", "@pv.setter", "raise ValueError"], why: "Mêmes règles que Hero : c'est exactement la duplication que l'héritage supprimera au jour 2." },
      ],
    },
  ],
});
