/* Jour 9 · POO (2) : héritage, super(), polymorphisme, méthodes spéciales,
   classmethod/staticmethod, classes abstraites, dataclasses, exceptions personnalisées, projet.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j9",
  label: "Jour 9",
  title: "POO : héritage et méthodes spéciales",
  summary: "Spécialiser une classe par héritage, réutiliser le parent avec super(), traiter des objets différents de la même façon, surcharger les opérateurs, écrire des dataclasses et ses propres exceptions.",
  bricks: [
    {
      id: "j9-heritage",
      title: "L'héritage",
      learn: [
        "L'**héritage** crée une classe **à partir d'une autre** : `class Chien(Animal):`. La classe **enfant** (`Chien`) reçoit automatiquement tous les attributs et toutes les méthodes de la classe **parente** (`Animal`), et peut en ajouter.",
        "On l'utilise quand il y a une relation **« est un »** : un chien **est un** animal, un compte épargne **est un** compte. Le code commun est écrit **une seule fois**, dans le parent.",
        "Toute classe hérite au minimum de `object`, la classe racine de Python : c'est de là que viennent le `__repr__` et le `__eq__` par défaut.",
      ],
      code: `class Animal:
    def __init__(self, nom):
        self.nom = nom

    def manger(self):
        return f"{self.nom} mange"

class Chien(Animal):
    def aboyer(self):
        return f"{self.nom} : Wouf !"

rex = Chien("Rex")
print(rex.manger())    # hérité d'Animal
print(rex.aboyer())    # propre à Chien
print(isinstance(rex, Animal), issubclass(Chien, Animal))`,
      retiens: "class Enfant(Parent) : l'enfant hérite de tout le parent et peut ajouter. Relation « est un ».",
      keys: [
        ["Héritage", "Une classe enfant reçoit les attributs et méthodes de sa classe parente."],
        ["Classe parente", "Classe dont on hérite (aussi appelée classe de base ou superclasse)."],
        ["Classe enfant", "Classe qui hérite (sous-classe)."],
      ],
      ex: [
        { t: "qcm", code: `class A:\n    def f(self):\n        return "A.f"\n\nclass B(A):\n    pass\n\nprint(B().f())`, q: "Prédis l'affichage.", o: ["`A.f`", "Une erreur AttributeError", "`None`", "`B.f`"], a: 0, why: "B n'a rien défini, mais il hérite de f depuis A." },
        { t: "qcm", q: "Quelle relation justifie l'héritage ?", o: ["Une voiture a un moteur", "Un étudiant est une personne", "Un panier contient des articles", "Une classe utilise un fichier"], a: 1, why: "« est un » → héritage ; « a un » / « contient » → composition." },
        { t: "py", q: "Écris `Vehicule(marque)` avec une méthode `decrire()` qui renvoie `\"Véhicule Renault\"`, puis `Voiture(Vehicule)` qui ajoute une méthode `klaxonner()` renvoyant `\"Tut !\"`.", start: ``, sol: `class Vehicule:\n    def __init__(self, marque):\n        self.marque = marque\n\n    def decrire(self):\n        return f"Véhicule {self.marque}"\n\nclass Voiture(Vehicule):\n    def klaxonner(self):\n        return "Tut !"`, tests: `v = Voiture("Renault")\nassert v.decrire() == "Véhicule Renault", "Voiture doit hériter de decrire"\nassert v.klaxonner() == "Tut !", "klaxonner doit renvoyer 'Tut !'"\nassert issubclass(Voiture, Vehicule), "Voiture doit hériter de Vehicule"\nassert not hasattr(Vehicule("X"), "klaxonner"), "klaxonner ne doit exister que dans Voiture"`, need: ["class Voiture(Vehicule)"], why: "Voiture n'a pas besoin de redéfinir __init__ ni decrire : elle les hérite." },
      ],
    },
    {
      id: "j9-super",
      title: "Redéfinir une méthode et super()",
      learn: [
        "Une classe enfant peut **redéfinir** (*override*) une méthode du parent en écrivant une méthode **du même nom** : c'est la version de l'enfant qui est utilisée pour ses objets.",
        "`super()` donne accès à la version du **parent**. Cas le plus courant : dans le `__init__` de l'enfant, appeler `super().__init__(…)` pour que le parent initialise ses attributs, puis ajouter ceux de l'enfant.",
        "Oublier `super().__init__` est une erreur fréquente : les attributs du parent n'existent alors pas, et on obtient une `AttributeError` plus loin.",
      ],
      code: `class Compte:
    def __init__(self, titulaire, solde=0):
        self.titulaire = titulaire
        self.solde = solde

    def decrire(self):
        return f"{self.titulaire} : {self.solde} €"

class CompteEpargne(Compte):
    def __init__(self, titulaire, solde=0, taux=0.03):
        super().__init__(titulaire, solde)   # le parent fait sa part
        self.taux = taux

    def decrire(self):                         # redéfinition
        return super().decrire() + f" (taux {self.taux:.0%})"

    def appliquer_interets(self):
        self.solde = round(self.solde * (1 + self.taux), 2)

e = CompteEpargne("Ana", 1000)
e.appliquer_interets()
print(e.decrire())`,
      retiens: "Redéfinir = même nom dans l'enfant. super().methode() appelle la version du parent.",
      keys: [
        ["Redéfinition (override)", "L'enfant réécrit une méthode du parent sous le même nom."],
        ["super()", "Accès aux méthodes de la classe parente."],
      ],
      ex: [
        { t: "qcm", code: `class A:\n    def nom(self):\n        return "A"\n\nclass B(A):\n    def nom(self):\n        return "B" + super().nom()\n\nprint(B().nom())`, q: "Prédis l'affichage.", o: ["`B`", "`BA`", "`AB`", "`A`"], a: 1, why: "La version de B est utilisée, et elle appelle celle de A via super()." },
        { t: "qcm", code: `class A:\n    def __init__(self):\n        self.x = 1\n\nclass B(A):\n    def __init__(self):\n        self.y = 2\n\nprint(B().x)`, q: "Prédis ce qui se passe.", o: ["`1`", "`2`", "Une erreur AttributeError", "`None`"], a: 2, why: "B redéfinit __init__ sans appeler super().__init__() : x n'est jamais créé." },
        { t: "fill", q: "Dans le `__init__` d'une classe enfant, on initialise le parent avec ___().__init__(...).", a: ["super"], why: "super().__init__(…) laisse le parent créer ses propres attributs." },
        { t: "py", q: "Écris `Etudiant(Personne)` : son `__init__(nom, age, ecole)` appelle `super().__init__` puis range `ecole` ; sa méthode `presenter()` renvoie celle du parent suivie de `\", étudiant à \"` et de l'école.", start: `class Personne:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\n    def presenter(self):\n        return f"{self.nom}, {self.age} ans"\n`, sol: `class Personne:\n    def __init__(self, nom, age):\n        self.nom = nom\n        self.age = age\n\n    def presenter(self):\n        return f"{self.nom}, {self.age} ans"\n\nclass Etudiant(Personne):\n    def __init__(self, nom, age, ecole):\n        super().__init__(nom, age)\n        self.ecole = ecole\n\n    def presenter(self):\n        return super().presenter() + f", étudiant à {self.ecole}"`, tests: `e = Etudiant("Léo", 20, "Ynov")\nassert (e.nom, e.age, e.ecole) == ("Léo", 20, "Ynov"), "les trois attributs doivent exister"\nassert e.presenter() == "Léo, 20 ans, étudiant à Ynov", "presenter doit renvoyer 'Léo, 20 ans, étudiant à Ynov'"\nassert Personne("Ana", 19).presenter() == "Ana, 19 ans", "Personne ne doit pas changer"`, need: ["super().__init__", "super().presenter"], why: "On réutilise le parent au lieu de recopier son code." },
      ],
    },
    {
      id: "j9-polymorphisme",
      title: "Le polymorphisme",
      learn: [
        "Le **polymorphisme** : des objets de classes **différentes** répondent à **la même méthode**, chacun à sa façon. On peut alors les traiter **de la même manière** dans une boucle : `for f in formes: print(f.aire())`, sans se soucier de leur type exact.",
        "Le code appelant ne contient plus de `if type == …` : ajouter une nouvelle forme ne demande qu'une nouvelle classe avec sa méthode `aire`.",
        "Python pratique aussi le **duck typing** (« si ça cancane comme un canard… ») : peu importe la classe, du moment que l'objet possède la méthode appelée. `len()` marche sur tout objet qui a `__len__`.",
      ],
      code: `import math

class Forme:
    def aire(self):
        raise NotImplementedError

class Carre(Forme):
    def __init__(self, c):
        self.c = c
    def aire(self):
        return self.c ** 2

class Cercle(Forme):
    def __init__(self, r):
        self.r = r
    def aire(self):
        return math.pi * self.r ** 2

formes = [Carre(2), Cercle(1), Carre(3)]
for f in formes:
    print(type(f).__name__, round(f.aire(), 2))
print(round(sum(f.aire() for f in formes), 2))`,
      retiens: "Même méthode, comportements différents : on traite tous les objets de la même façon.",
      keys: [
        ["Polymorphisme", "Des objets de classes différentes répondent à la même méthode, chacun à sa façon."],
        ["Duck typing", "On utilise un objet pour ce qu'il sait faire, pas pour sa classe."],
      ],
      ex: [
        { t: "qcm", code: `class Chat:\n    def cri(self):\n        return "Miaou"\n\nclass Vache:\n    def cri(self):\n        return "Meuh"\n\nprint(" ".join(a.cri() for a in [Chat(), Vache(), Chat()]))`, q: "Prédis l'affichage.", o: ["`Miaou Meuh Miaou`", "`Miaou Miaou Meuh`", "Une erreur AttributeError", "`cri cri cri`"], a: 0, why: "Chaque objet utilise sa propre méthode cri, même sans parent commun (duck typing)." },
        { t: "qcm", q: "Quel est l'avantage principal du polymorphisme ?", o: ["Le code est plus rapide", "Le code appelant n'a pas besoin de tester le type : on ajoute une classe sans le modifier", "On n'a plus besoin de classes", "Il évite les erreurs de syntaxe"], a: 1, why: "La boucle for f in formes: f.aire() marche pour toute nouvelle forme." },
        { t: "py", q: "Écris deux classes `Employe(salaire)` et `Freelance(taux_jour, jours)`, chacune avec une méthode `cout()` (le salaire, ou taux × jours), puis `masse_salariale(personnes)` qui renvoie la somme des `cout()` d'une liste mélangée.", start: ``, sol: `class Employe:\n    def __init__(self, salaire):\n        self.salaire = salaire\n\n    def cout(self):\n        return self.salaire\n\nclass Freelance:\n    def __init__(self, taux_jour, jours):\n        self.taux_jour = taux_jour\n        self.jours = jours\n\n    def cout(self):\n        return self.taux_jour * self.jours\n\ndef masse_salariale(personnes):\n    return sum(p.cout() for p in personnes)`, tests: `equipe = [Employe(2500), Freelance(400, 5), Employe(3000)]\nassert masse_salariale(equipe) == 7500, "2500 + 2000 + 3000 = 7500"\nassert masse_salariale([]) == 0, "une équipe vide coûte 0"`, ban: ["isinstance", "type("], why: "masse_salariale ne regarde pas le type : elle appelle cout() sur chacun." },
      ],
    },
    {
      id: "j9-speciales",
      title: "Méthodes spéciales : opérateurs et len",
      learn: [
        "Les méthodes spéciales permettent à tes objets d'utiliser la syntaxe de Python. `__len__` → `len(obj)`. `__add__(self, autre)` → `a + b`. `__lt__` → `a < b` (et donc `sorted`, `min`, `max`). `__contains__` → `x in obj`. `__getitem__` → `obj[i]`.",
        "Une méthode comme `__add__` doit **renvoyer un nouvel objet** sans modifier les opérandes : `Vecteur(1, 2) + Vecteur(3, 4)` donne `Vecteur(4, 6)`.",
        "On parle de **surcharge d'opérateurs**. À utiliser quand le sens est évident (additionner des vecteurs, des durées, des montants), pas pour surprendre.",
      ],
      code: `class Vecteur:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, autre):
        return Vecteur(self.x + autre.x, self.y + autre.y)

    def __mul__(self, k):
        return Vecteur(self.x * k, self.y * k)

    def __eq__(self, autre):
        return (self.x, self.y) == (autre.x, autre.y)

    def __repr__(self):
        return f"Vecteur({self.x}, {self.y})"

a = Vecteur(1, 2)
b = Vecteur(3, 4)
print(a + b, a * 3, a + b == Vecteur(4, 6))`,
      retiens: "__add__ pour +, __lt__ pour <, __len__ pour len(), __contains__ pour in : renvoie un nouvel objet.",
      keys: [
        ["Surcharge d'opérateurs", "Définir __add__, __lt__… pour que +, < … fonctionnent sur ses objets."],
        ["__len__", "Méthode appelée par len(objet)."],
        ["__lt__", "Méthode appelée par a < b, utilisée aussi par sorted, min et max."],
      ],
      ex: [
        { t: "qcm", code: `class Sac:\n    def __init__(self):\n        self.objets = ["a", "b", "c"]\n    def __len__(self):\n        return len(self.objets)\n\nprint(len(Sac()))`, q: "Prédis l'affichage.", o: ["`3`", "`1`", "Une erreur TypeError", "`['a', 'b', 'c']`"], a: 0, why: "len(objet) appelle objet.__len__()." },
        { t: "qcm", code: `class P:\n    def __init__(self, v):\n        self.v = v\n\nprint(P(1) + P(2))`, q: "Prédis ce qui se passe.", o: ["`3`", "Une erreur TypeError", "`P(3)`", "Une erreur AttributeError"], a: 1, why: "Sans __add__, Python ne sait pas additionner deux P : « unsupported operand type(s) »." },
        { t: "py", q: "Écris `Montant(euros)` avec `__add__` (renvoie un nouveau `Montant` dont les euros s'additionnent), `__lt__` (compare les euros) et `__repr__` (`Montant(12.5)`). `sorted` doit alors marcher.", start: `class Montant:\n    def __init__(self, euros):\n        self.euros = euros\n`, sol: `class Montant:\n    def __init__(self, euros):\n        self.euros = euros\n\n    def __add__(self, autre):\n        return Montant(self.euros + autre.euros)\n\n    def __lt__(self, autre):\n        return self.euros < autre.euros\n\n    def __repr__(self):\n        return f"Montant({self.euros})"`, tests: `a = Montant(10); b = Montant(2.5)\nc = a + b\nassert isinstance(c, Montant) and c.euros == 12.5, "Montant(10) + Montant(2.5) doit donner Montant(12.5)"\nassert a.euros == 10, "+ ne doit pas modifier a"\nassert b < a and not a < b, "< doit comparer les euros"\nassert repr(sorted([a, b, Montant(5)])) == "[Montant(2.5), Montant(5), Montant(10)]", "sorted doit utiliser __lt__"`, need: ["__add__", "__lt__"], why: "sorted n'a besoin que de < : __lt__ suffit." },
        { t: "py", q: "Écris `Playlist(titres)` (une liste de chaînes) avec `__len__`, `__contains__(titre)` et `__getitem__(i)` qui renvoie le i-ème titre.", start: `class Playlist:\n    def __init__(self, titres):\n        self.titres = list(titres)\n`, sol: `class Playlist:\n    def __init__(self, titres):\n        self.titres = list(titres)\n\n    def __len__(self):\n        return len(self.titres)\n\n    def __contains__(self, titre):\n        return titre in self.titres\n\n    def __getitem__(self, i):\n        return self.titres[i]`, tests: `p = Playlist(["Intro", "Solo", "Final"])\nassert len(p) == 3, "len(p) doit valoir 3"\nassert "Solo" in p and "Bis" not in p, "in doit chercher dans les titres"\nassert p[0] == "Intro" and p[-1] == "Final", "p[i] doit renvoyer le i-ème titre"\nassert [t for t in p] == ["Intro", "Solo", "Final"], "avec __getitem__, l'objet devient parcourable"`, need: ["__len__", "__contains__", "__getitem__"], why: "Avec __getitem__, Python sait même parcourir l'objet dans un for." },
      ],
    },
    {
      id: "j9-classmethod",
      title: "@classmethod et @staticmethod",
      learn: [
        "Une **méthode de classe** (`@classmethod`) reçoit la **classe** (`cls`) au lieu de l'objet. Usage principal : les **constructeurs alternatifs**, comme `Date.depuis_texte(\"16/11/2026\")` qui découpe le texte puis renvoie `cls(jour, mois, annee)`.",
        "Une **méthode statique** (`@staticmethod`) ne reçoit **ni** l'objet **ni** la classe : c'est une fonction ordinaire rangée dans la classe parce qu'elle s'y rattache logiquement (`Date.est_bissextile(2028)`).",
        "Les méthodes ordinaires (avec `self`) restent le cas général : utilise les deux autres seulement quand tu n'as pas besoin d'un objet.",
      ],
      code: `class Date:
    def __init__(self, jour, mois, annee):
        self.jour, self.mois, self.annee = jour, mois, annee

    @classmethod
    def depuis_texte(cls, texte):
        j, m, a = texte.split("/")
        return cls(int(j), int(m), int(a))

    @staticmethod
    def est_bissextile(annee):
        return annee % 4 == 0 and (annee % 100 != 0 or annee % 400 == 0)

    def __repr__(self):
        return f"Date({self.jour}, {self.mois}, {self.annee})"

d = Date.depuis_texte("16/11/2026")
print(d)
print(Date.est_bissextile(2028), Date.est_bissextile(1900))`,
      retiens: "@classmethod (cls) : constructeur alternatif. @staticmethod : fonction utilitaire rangée dans la classe.",
      keys: [
        ["@classmethod", "Méthode qui reçoit la classe (cls) ; sert surtout de constructeur alternatif."],
        ["@staticmethod", "Méthode sans self ni cls : une fonction rangée dans la classe."],
      ],
      ex: [
        { t: "qcm", q: "Quel est le premier paramètre d'une `@classmethod` ?", o: ["`self` (l'objet)", "`cls` (la classe)", "Aucun", "Le nom de la méthode"], a: 1, why: "Une méthode de classe reçoit la classe elle-même." },
        { t: "qcm", code: `class M:\n    @staticmethod\n    def carre(x):\n        return x * x\n\nprint(M.carre(4), M().carre(3))`, q: "Prédis l'affichage.", o: ["`16 9`", "Une erreur TypeError", "`16`", "`8 6`"], a: 0, why: "Une méthode statique s'appelle sur la classe ou sur un objet, sans self." },
        { t: "py", q: "Ajoute à `Point` une méthode de classe `origine()` qui renvoie `Point(0, 0)`, et une méthode de classe `depuis_tuple(t)` qui crée un point à partir d'un tuple `(x, y)`.", start: `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n`, sol: `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    @classmethod\n    def origine(cls):\n        return cls(0, 0)\n\n    @classmethod\n    def depuis_tuple(cls, t):\n        x, y = t\n        return cls(x, y)`, tests: `o = Point.origine()\nassert isinstance(o, Point) and (o.x, o.y) == (0, 0), "Point.origine() doit renvoyer Point(0, 0)"\np = Point.depuis_tuple((3, -1))\nassert (p.x, p.y) == (3, -1), "depuis_tuple((3, -1)) doit créer Point(3, -1)"`, need: ["@classmethod", "cls("], why: "cls(…) plutôt que Point(…) : une sous-classe de Point obtiendrait des objets de son propre type." },
      ],
    },
    {
      id: "j9-abstraites",
      title: "Classes abstraites",
      learn: [
        "Une **classe abstraite** définit un **contrat** : les méthodes que toutes les classes enfants **doivent** fournir. On ne peut pas l'instancier directement. En Python : hériter de `ABC` et marquer les méthodes avec `@abstractmethod` (module `abc`).",
        "Si une classe enfant oublie une méthode abstraite, l'instancier lève une `TypeError` **dès la création**, au lieu d'une erreur plus tard au moment de l'appel.",
        "C'est la version formelle du `raise NotImplementedError` vu avec le polymorphisme.",
      ],
      code: `from abc import ABC, abstractmethod

class Forme(ABC):
    @abstractmethod
    def aire(self):
        ...

    def decrire(self):              # méthode concrète partagée
        return f"{type(self).__name__} d'aire {self.aire():.1f}"

class Carre(Forme):
    def __init__(self, c):
        self.c = c
    def aire(self):
        return self.c ** 2

print(Carre(3).decrire())
try:
    Forme()
except TypeError as e:
    print("Impossible :", e)`,
      retiens: "ABC + @abstractmethod : un contrat que chaque enfant doit remplir ; la classe abstraite ne s'instancie pas.",
      keys: [
        ["Classe abstraite", "Classe-contrat, non instanciable, qui impose des méthodes à ses enfants."],
        ["@abstractmethod", "Marque une méthode que chaque sous-classe doit définir."],
      ],
      ex: [
        { t: "qcm", code: `from abc import ABC, abstractmethod\n\nclass A(ABC):\n    @abstractmethod\n    def f(self):\n        ...\n\nclass B(A):\n    pass\n\nB()`, q: "Prédis ce qui se passe.", o: ["Un objet B est créé", "Une erreur TypeError à la création", "Une erreur AttributeError", "Une erreur NameError"], a: 1, why: "B n'a pas défini f : Python refuse de l'instancier." },
        { t: "qcm", q: "À quoi sert une classe abstraite ?", o: ["À rendre le code plus rapide", "À imposer un contrat de méthodes à toutes les sous-classes", "À cacher des attributs", "À éviter l'héritage"], a: 1, why: "Elle garantit que chaque enfant fournit les méthodes attendues." },
        { t: "py", q: "Écris la classe abstraite `Paiement` avec une méthode abstraite `payer(montant)`, et deux classes concrètes : `Carte` (`payer(20)` renvoie `\"Carte : 20 €\"`) et `Especes` (`payer(20)` renvoie `\"Espèces : 20 €\"`).", start: `from abc import ABC, abstractmethod\n`, sol: `from abc import ABC, abstractmethod\n\nclass Paiement(ABC):\n    @abstractmethod\n    def payer(self, montant):\n        ...\n\nclass Carte(Paiement):\n    def payer(self, montant):\n        return f"Carte : {montant} €"\n\nclass Especes(Paiement):\n    def payer(self, montant):\n        return f"Espèces : {montant} €"`, tests: `assert Carte().payer(20) == "Carte : 20 €", "Carte().payer(20) doit renvoyer 'Carte : 20 €'"\nassert Especes().payer(5) == "Espèces : 5 €", "Especes().payer(5) doit renvoyer 'Espèces : 5 €'"\ntry:\n    Paiement()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Paiement doit être abstraite (non instanciable)")`, need: ["ABC", "@abstractmethod"], why: "Paiement fixe le contrat ; chaque moyen de paiement le remplit." },
      ],
    },
    {
      id: "j9-dataclass",
      title: "Les dataclasses",
      learn: [
        "Beaucoup de classes servent surtout à **porter des données**. Le décorateur `@dataclass` (module `dataclasses`) écrit pour toi `__init__`, `__repr__` et `__eq__` à partir de **champs annotés** : `nom: str`, `prix: float = 0.0`.",
        "On garde la possibilité d'ajouter des méthodes. `@dataclass(frozen=True)` rend les objets **immuables** (et utilisables comme clés de dict).",
        "Piège connu : pour un champ liste, on écrit `field(default_factory=list)`, jamais `= []` (même raison que les valeurs par défaut des fonctions).",
      ],
      code: `from dataclasses import dataclass, field

@dataclass
class Produit:
    nom: str
    prix: float
    quantite: int = 1

    def total(self):
        return self.prix * self.quantite

@dataclass
class Panier:
    articles: list = field(default_factory=list)

p = Produit("stylo", 1.5, 4)
print(p)
print(p == Produit("stylo", 1.5, 4), p.total())
print(Panier())`,
      retiens: "@dataclass + champs annotés = __init__, __repr__ et __eq__ écrits automatiquement.",
      keys: [
        ["@dataclass", "Génère __init__, __repr__ et __eq__ à partir des champs annotés."],
        ["field(default_factory=list)", "Valeur par défaut mutable sûre dans une dataclass."],
      ],
      ex: [
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass P:\n    x: int\n    y: int = 0\n\nprint(P(3))`, q: "Prédis l'affichage.", o: ["`P(x=3, y=0)`", "`<__main__.P object at …>`", "`(3, 0)`", "Une erreur TypeError"], a: 0, why: "La dataclass a généré un __repr__ lisible, avec y à sa valeur par défaut." },
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass P:\n    x: int\n\nprint(P(1) == P(1))`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "Une erreur TypeError", "`1`"], a: 0, why: "La dataclass génère __eq__ qui compare les champs." },
        { t: "py", q: "Écris la dataclass `Contact` avec `nom: str`, `email: str` et `favori: bool = False`, plus une méthode `domaine()` qui renvoie ce qui suit le `@` de l'email.", start: `from dataclasses import dataclass\n`, sol: `from dataclasses import dataclass\n\n@dataclass\nclass Contact:\n    nom: str\n    email: str\n    favori: bool = False\n\n    def domaine(self):\n        return self.email.split("@")[1]`, tests: `c = Contact("Ana", "ana@ecole.fr")\nassert c.favori is False, "favori doit valoir False par défaut"\nassert c.domaine() == "ecole.fr", "domaine() doit renvoyer 'ecole.fr'"\nassert c == Contact("Ana", "ana@ecole.fr"), "l'égalité doit comparer les champs"\nassert repr(c) == "Contact(nom='Ana', email='ana@ecole.fr', favori=False)", "le repr doit être celui généré par @dataclass"`, need: ["@dataclass"], ban: ["__init__"], why: "Pas besoin d'écrire __init__ : la dataclass s'en charge." },
      ],
    },
    {
      id: "j9-exceptions",
      title: "Créer ses propres exceptions",
      learn: [
        "Une exception est une **classe**. On crée la sienne en **héritant** d'`Exception` (ou d'une exception plus précise comme `ValueError`) : `class SoldeInsuffisant(Exception): pass`.",
        "Avantage : l'appelant peut rattraper **exactement** ce cas (`except SoldeInsuffisant:`) sans confondre avec d'autres erreurs. Le nom de la classe documente le problème.",
        "Comme `except` suit l'héritage, `except Exception:` rattrape aussi tes exceptions, et une exception qui hérite de `ValueError` est rattrapée par `except ValueError:`.",
      ],
      code: `class SoldeInsuffisant(Exception):
    pass

class Compte:
    def __init__(self, solde):
        self.solde = solde

    def retirer(self, montant):
        if montant > self.solde:
            raise SoldeInsuffisant(f"il manque {montant - self.solde} €")
        self.solde -= montant

c = Compte(50)
try:
    c.retirer(80)
except SoldeInsuffisant as e:
    print("Refusé :", e)
print(issubclass(SoldeInsuffisant, Exception))`,
      retiens: "class MonErreur(Exception): pass, puis raise MonErreur(\"…\") et except MonErreur.",
      keys: [["Exception personnalisée", "Classe qui hérite d'Exception pour nommer un cas d'erreur précis."]],
      ex: [
        { t: "qcm", code: `class E(ValueError):\n    pass\n\ntry:\n    raise E("oups")\nexcept ValueError as e:\n    print("attrapée :", e)`, q: "Prédis l'affichage.", o: ["`attrapée : oups`", "Une erreur E non rattrapée", "`oups`", "Rien"], a: 0, why: "E hérite de ValueError : except ValueError la rattrape aussi." },
        { t: "qcm", q: "De quelle classe hériter pour créer sa propre exception ?", o: ["`object`", "`Exception` (ou une de ses sous-classes)", "`BaseError`", "`Error`"], a: 1, why: "Toutes les exceptions « normales » héritent d'Exception." },
        { t: "py", q: "Crée `StockInsuffisant(Exception)` et la fonction `retirer_stock(stock, produit, qte)` qui diminue `stock[produit]` de `qte`, ou lève `StockInsuffisant` si la quantité disponible ne suffit pas (un produit absent compte pour 0).", start: ``, sol: `class StockInsuffisant(Exception):\n    pass\n\ndef retirer_stock(stock, produit, qte):\n    dispo = stock.get(produit, 0)\n    if qte > dispo:\n        raise StockInsuffisant(f"{produit} : {dispo} disponible(s), {qte} demandé(s)")\n    stock[produit] = dispo - qte`, tests: `s = {"pommes": 5}\nretirer_stock(s, "pommes", 3)\nassert s["pommes"] == 2, "il doit rester 2 pommes"\nfor produit, qte in [("pommes", 9), ("kiwis", 1)]:\n    try:\n        retirer_stock(s, produit, qte)\n    except StockInsuffisant:\n        pass\n    else:\n        raise AssertionError(f"retirer {qte} {produit} doit lever StockInsuffisant")\nassert issubclass(StockInsuffisant, Exception), "StockInsuffisant doit hériter d'Exception"`, need: ["class StockInsuffisant(Exception)", "raise StockInsuffisant"], why: "get(produit, 0) traite le produit absent ; la nouvelle exception nomme le problème." },
      ],
    },
    {
      id: "j9-projet",
      title: "Projet : gestion d'une médiathèque",
      learn: [
        "Ce dernier exercice assemble toute la POO : une **classe abstraite** pour le contrat commun, l'**héritage** avec `super()`, le **polymorphisme** (chaque média donne sa durée d'emprunt), la **composition** (la médiathèque contient des médias), une **exception personnalisée** et une **méthode spéciale**.",
        "Méthode de travail : lis l'énoncé, écris d'abord les classes les plus simples, lance **Exécuter** souvent avec quelques `print`, puis **Valide**. Les messages des tests te disent ce qui manque.",
      ],
      code: `from abc import ABC, abstractmethod

class Media(ABC):
    def __init__(self, titre):
        self.titre = titre
        self.emprunte = False

    @abstractmethod
    def duree_emprunt(self):
        ...

class Livre(Media):
    def duree_emprunt(self):
        return 21

class Film(Media):
    def duree_emprunt(self):
        return 7

for m in [Livre("Dune"), Film("Alien")]:
    print(m.titre, m.duree_emprunt(), "jours")`,
      retiens: "Contrat (ABC), spécialisation (héritage), même appel pour tous (polymorphisme), assemblage (composition).",
      ex: [
        { t: "qcm", q: "Dans le projet, pourquoi `duree_emprunt` est-elle abstraite dans `Media` ?", o: ["Pour qu'elle soit plus rapide", "Chaque type de média doit fournir sa propre durée : on l'impose par contrat", "Parce que Media n'a pas de titre", "Pour pouvoir créer des Media directement"], a: 1, why: "Le parent ne peut pas connaître la durée ; chaque enfant la définit." },
        { t: "py", q: "Complète la médiathèque. `Livre(titre, pages)` et `Film(titre, minutes)` héritent de `Media` (appelle `super().__init__`). Durées : livre 21 jours, film 7 jours. `Mediatheque` contient une liste `medias`, et propose `ajouter(m)`, `__len__`, et `emprunter(titre)` qui marque le média et **renvoie sa durée**, ou lève `Indisponible` (une exception à créer) si le titre est absent ou déjà emprunté.", start: `from abc import ABC, abstractmethod\n\nclass Media(ABC):\n    def __init__(self, titre):\n        self.titre = titre\n        self.emprunte = False\n\n    @abstractmethod\n    def duree_emprunt(self):\n        ...\n`, sol: `from abc import ABC, abstractmethod\n\nclass Media(ABC):\n    def __init__(self, titre):\n        self.titre = titre\n        self.emprunte = False\n\n    @abstractmethod\n    def duree_emprunt(self):\n        ...\n\nclass Indisponible(Exception):\n    pass\n\nclass Livre(Media):\n    def __init__(self, titre, pages):\n        super().__init__(titre)\n        self.pages = pages\n\n    def duree_emprunt(self):\n        return 21\n\nclass Film(Media):\n    def __init__(self, titre, minutes):\n        super().__init__(titre)\n        self.minutes = minutes\n\n    def duree_emprunt(self):\n        return 7\n\nclass Mediatheque:\n    def __init__(self):\n        self.medias = []\n\n    def ajouter(self, m):\n        self.medias.append(m)\n\n    def __len__(self):\n        return len(self.medias)\n\n    def emprunter(self, titre):\n        for m in self.medias:\n            if m.titre == titre and not m.emprunte:\n                m.emprunte = True\n                return m.duree_emprunt()\n        raise Indisponible(titre)`, tests: `mt = Mediatheque()\nmt.ajouter(Livre("Dune", 600)); mt.ajouter(Film("Alien", 117))\nassert len(mt) == 2, "len(mediatheque) doit valoir 2"\nassert mt.medias[0].pages == 600 and mt.medias[1].minutes == 117, "Livre et Film gardent pages et minutes"\nassert mt.medias[0].emprunte is False, "super().__init__ doit initialiser emprunte à False"\nassert mt.emprunter("Alien") == 7, "emprunter un film renvoie 7"\nassert mt.emprunter("Dune") == 21, "emprunter un livre renvoie 21"\nassert issubclass(Indisponible, Exception), "Indisponible doit hériter d'Exception"\nfor titre in ("Dune", "Inconnu"):\n    try:\n        mt.emprunter(titre)\n    except Indisponible:\n        pass\n    else:\n        raise AssertionError(f"emprunter('{titre}') doit lever Indisponible")`, need: ["super().__init__", "class Indisponible", "__len__"], why: "Chaque morceau de POO a sa place : contrat, héritage, polymorphisme, composition, exception." },
      ],
    },
  ],
});
