/* Jour 8 · POO (1) : classes et objets. Classe, instance, __init__, self, attributs, méthodes,
   état, attributs de classe, __str__/__repr__, encapsulation et property, composition, égalité.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j8",
  label: "Jour 8",
  title: "POO : classes et objets",
  summary: "Modéliser avec des classes : créer des objets avec __init__, leur donner des attributs et des méthodes, distinguer attributs d'instance et de classe, les afficher, protéger leurs données et les assembler.",
  bricks: [
    {
      id: "j8-pourquoi",
      title: "Classes et objets : l'idée",
      learn: [
        "La **programmation orientée objet** (POO) regroupe dans une même entité des **données** (les **attributs**) et les **actions** sur ces données (les **méthodes**). Un compte bancaire a un solde (donnée) et sait déposer ou retirer (actions).",
        "Une **classe** est un **plan** (le modèle « Compte ») ; un **objet**, ou **instance**, est une réalisation concrète de ce plan (le compte d'Ana, celui de Léo). Une classe, beaucoup d'objets, chacun avec ses propres valeurs.",
        "Tu utilises déjà des objets : `\"abc\"` est une instance de la classe `str`, et `upper()` est une de ses méthodes ; `[1, 2]` est une instance de `list`, qui a `append()`. La POO te permet de **créer tes propres types**.",
      ],
      code: `s = "bonjour"
l = [3, 1, 2]
print(type(s), type(l))
print(s.upper())        # méthode de l'objet s
l.sort()                # méthode qui modifie l'objet l
print(l)
print(isinstance(s, str), isinstance(l, str))`,
      retiens: "Classe = plan ; objet (instance) = réalisation du plan, avec ses données et ses méthodes.",
      keys: [
        ["POO", "Programmation orientée objet : données et comportements regroupés dans des objets."],
        ["Classe", "Modèle qui définit les attributs et les méthodes d'un type d'objet."],
        ["Objet / instance", "Réalisation concrète d'une classe, avec ses propres valeurs."],
        ["Attribut", "Donnée attachée à un objet."],
        ["Méthode", "Fonction définie dans une classe, appelée sur un objet."],
      ],
      ex: [
        { t: "qcm", q: "Dans un programme de bibliothèque, « Livre » et « le livre *Dune* en rayon B3 » sont respectivement…", o: ["Deux classes", "Une classe et une instance", "Deux instances", "Une instance et une classe"], a: 1, why: "Livre est le modèle ; Dune en B3 est un objet précis construit sur ce modèle." },
        { t: "qcm", code: `print(isinstance([1, 2], list))`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "`list`", "Une erreur TypeError"], a: 0, why: "[1, 2] est une instance de la classe list." },
        { t: "qcm", q: "Pour une classe `Voiture`, lequel est un **attribut** plutôt qu'une **méthode** ?", o: ["démarrer", "freiner", "couleur", "klaxonner"], a: 2, why: "La couleur est une donnée ; démarrer, freiner, klaxonner sont des actions." },
        { t: "fill", q: "Un objet créé à partir d'une classe s'appelle une ___ de cette classe.", a: ["instance"], why: "Instance et objet sont synonymes." },
      ],
    },
    {
      id: "j8-init",
      title: "Créer une classe : __init__ et self",
      learn: [
        "On définit une classe avec `class Nom:` (nom en **CamelCase** : `CompteBancaire`). La méthode spéciale `__init__` (le **constructeur**) s'exécute **à la création** de chaque objet : on y donne leurs valeurs initiales aux attributs.",
        "Le premier paramètre de chaque méthode est **`self`** : l'objet en cours. `self.nom = nom` crée l'attribut `nom` **sur cet objet**. On ne passe pas `self` à l'appel : Python le fait.",
        "On crée un objet en **appelant la classe** comme une fonction : `a = Personne(\"Ana\", 19)`. Python crée l'objet, appelle `__init__(objet, \"Ana\", 19)`, puis le renvoie. On lit ses attributs avec un point : `a.nom`.",
      ],
      code: `class Personne:
    def __init__(self, nom, age):
        self.nom = nom
        self.age = age

a = Personne("Ana", 19)
b = Personne("Léo", 22)
print(a.nom, a.age)
print(b.nom, b.age)
b.age = 23            # on peut modifier un attribut
print(b.age)`,
      retiens: "__init__(self, …) initialise l'objet ; self.attribut = valeur. On crée avec Classe(arguments).",
      keys: [
        ["__init__", "Constructeur : méthode appelée à la création de l'objet pour initialiser ses attributs."],
        ["self", "Premier paramètre d'une méthode : l'objet sur lequel elle travaille."],
        ["CamelCase", "Convention pour les noms de classe : CompteBancaire."],
      ],
      ex: [
        { t: "qcm", code: `class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien("Rex")\nprint(c.nom)`, q: "Prédis l'affichage.", o: ["`Rex`", "`nom`", "`Chien`", "`self.nom`"], a: 0, why: "__init__ a rangé \"Rex\" dans l'attribut nom de l'objet c." },
        { t: "qcm", code: `class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nc = Chien()`, q: "Prédis ce qui se passe.", o: ["c.nom vaut None", "Une erreur TypeError", "Une erreur NameError", "c est créé sans nom"], a: 1, why: "__init__ attend l'argument nom : « missing 1 required positional argument »." },
        { t: "qcm", code: `class Point:\n    def __init__(self, x, y):\n        x = x\n        y = y\n\np = Point(1, 2)\nprint(p.x)`, q: "Prédis ce qui se passe (oubli fréquent).", o: ["`1`", "Une erreur AttributeError", "`None`", "Une erreur TypeError"], a: 1, why: "Sans self., x et y sont de simples variables locales : l'objet n'a pas d'attribut x." },
        { t: "py", q: "Crée la classe `Livre` dont le constructeur reçoit `titre`, `auteur` et `pages`, et les range en attributs. Crée ensuite `dune = Livre(\"Dune\", \"Herbert\", 600)`.", start: `class Livre:\n    pass\n`, sol: `class Livre:\n    def __init__(self, titre, auteur, pages):\n        self.titre = titre\n        self.auteur = auteur\n        self.pages = pages\n\ndune = Livre("Dune", "Herbert", 600)\nprint(dune.titre, dune.pages)`, tests: `l = Livre("Ça", "King", 1100)\nassert (l.titre, l.auteur, l.pages) == ("Ça", "King", 1100), "les attributs titre, auteur, pages doivent être rangés sur l'objet"\nassert dune.auteur == "Herbert", "dune.auteur doit valoir 'Herbert'"`, need: ["__init__", "self."], why: "Chaque paramètre est recopié dans un attribut self.xxx." },
      ],
    },
    {
      id: "j8-methodes",
      title: "Les méthodes",
      learn: [
        "Une **méthode** est une fonction définie **dans** la classe, avec `self` en premier paramètre. Elle a accès aux attributs de l'objet via `self` : `self.largeur * self.hauteur`.",
        "On l'appelle sur un objet : `r.aire()`. Python traduit en `Rectangle.aire(r)` : c'est pour ça que `self` reçoit l'objet.",
        "Une méthode peut en appeler une autre de la même classe avec `self.autre_methode()`. Les méthodes peuvent renvoyer une valeur ou modifier l'objet.",
      ],
      code: `class Rectangle:
    def __init__(self, largeur, hauteur):
        self.largeur = largeur
        self.hauteur = hauteur

    def aire(self):
        return self.largeur * self.hauteur

    def perimetre(self):
        return 2 * (self.largeur + self.hauteur)

    def est_carre(self):
        return self.largeur == self.hauteur

    def decrire(self):
        return f"{self.largeur}x{self.hauteur}, aire {self.aire()}"

r = Rectangle(3, 4)
print(r.aire(), r.perimetre(), r.est_carre())
print(r.decrire())`,
      retiens: "Une méthode reçoit self et y lit les attributs ; on l'appelle objet.methode().",
      ex: [
        { t: "qcm", code: `class A:\n    def __init__(self, v):\n        self.v = v\n    def double(self):\n        return self.v * 2\n\nprint(A(5).double())`, q: "Prédis l'affichage.", o: ["`10`", "`5`", "`None`", "Une erreur TypeError"], a: 0, why: "A(5) crée l'objet, double() renvoie 5 × 2." },
        { t: "qcm", code: `class A:\n    def dire(self):\n        return "salut"\n\nprint(A.dire)`, q: "Que montre cet affichage ?", o: ["`salut`", "La fonction elle-même (pas d'appel, il manque l'objet et les parenthèses)", "`None`", "Une erreur SyntaxError"], a: 1, why: "Sans parenthèses ni objet, on obtient la fonction, pas son résultat. Il faudrait A().dire()." },
        { t: "qcm", code: `class A:\n    def f():\n        return 1\n\nprint(A().f())`, q: "Prédis ce qui se passe.", o: ["`1`", "Une erreur TypeError", "`None`", "Une erreur NameError"], a: 1, why: "Oubli de self : Python passe l'objet en argument, mais f n'attend aucun paramètre." },
        { t: "py", q: "Ajoute à `Cercle` les méthodes `aire()` (π r²) et `diametre()` (2 r). Utilise `math.pi`.", start: `import math\n\nclass Cercle:\n    def __init__(self, rayon):\n        self.rayon = rayon\n`, sol: `import math\n\nclass Cercle:\n    def __init__(self, rayon):\n        self.rayon = rayon\n\n    def aire(self):\n        return math.pi * self.rayon ** 2\n\n    def diametre(self):\n        return 2 * self.rayon`, tests: `c = Cercle(2)\nassert c.diametre() == 4, "Cercle(2).diametre() doit renvoyer 4"\nassert abs(c.aire() - 12.566370614) < 1e-6, "Cercle(2).aire() doit renvoyer environ 12.566"\nassert Cercle(1).diametre() == 2, "Cercle(1).diametre() doit renvoyer 2"`, need: ["def aire(self)", "def diametre(self)"], why: "Chaque méthode lit self.rayon." },
      ],
    },
    {
      id: "j8-etat",
      title: "L'état d'un objet",
      learn: [
        "Les attributs forment l'**état** de l'objet. Une méthode peut le **modifier** : `self.solde += montant`. Le changement persiste : l'objet « se souvient ».",
        "Chaque instance a **son propre état**, indépendant des autres : déposer sur le compte d'Ana ne change pas celui de Léo.",
        "Une bonne classe garde son état **cohérent** : c'est la méthode `retirer` qui vérifie que le solde suffit, plutôt que de laisser chacun modifier `solde` n'importe comment.",
      ],
      code: `class Compte:
    def __init__(self, titulaire, solde=0):
        self.titulaire = titulaire
        self.solde = solde

    def deposer(self, montant):
        self.solde += montant

    def retirer(self, montant):
        if montant > self.solde:
            raise ValueError("solde insuffisant")
        self.solde -= montant

ana = Compte("Ana", 100)
leo = Compte("Léo")
ana.deposer(50)
ana.retirer(30)
leo.deposer(10)
print(ana.solde, leo.solde)`,
      retiens: "Les méthodes modifient l'état via self ; chaque objet a son propre état.",
      keys: [["État", "Ensemble des valeurs des attributs d'un objet à un instant donné."]],
      ex: [
        { t: "qcm", code: `class C:\n    def __init__(self):\n        self.n = 0\n    def plus(self):\n        self.n += 1\n\na = C()\nb = C()\na.plus()\na.plus()\nb.plus()\nprint(a.n, b.n)`, q: "Prédis l'affichage.", o: ["`2 1`", "`3 3`", "`1 1`", "`2 2`"], a: 0, why: "Chaque objet a son propre n." },
        { t: "qcm", code: `class C:\n    def __init__(self):\n        self.n = 0\n    def plus(self):\n        n = self.n + 1\n\nc = C()\nc.plus()\nprint(c.n)`, q: "Prédis l'affichage.", o: ["`1`", "`0`", "Une erreur", "`None`"], a: 1, why: "n = … crée une variable locale ; l'attribut self.n n'est pas modifié." },
        { t: "py", q: "Écris la classe `Compteur` : attribut `valeur` à 0 au départ, méthodes `incrementer()` (+1), `reinitialiser()` (remet à 0) et `ajouter(n)` (+n).", start: `class Compteur:\n    pass\n`, sol: `class Compteur:\n    def __init__(self):\n        self.valeur = 0\n\n    def incrementer(self):\n        self.valeur += 1\n\n    def ajouter(self, n):\n        self.valeur += n\n\n    def reinitialiser(self):\n        self.valeur = 0`, tests: `c = Compteur()\nassert c.valeur == 0, "valeur doit commencer à 0"\nc.incrementer(); c.incrementer(); c.ajouter(5)\nassert c.valeur == 7, "après 2 incrementer et ajouter(5), valeur doit valoir 7"\nc.reinitialiser()\nassert c.valeur == 0, "reinitialiser doit remettre valeur à 0"\nd = Compteur(); d.incrementer()\nassert c.valeur == 0 and d.valeur == 1, "deux compteurs doivent être indépendants"`, why: "Les méthodes modifient self.valeur ; chaque Compteur a la sienne." },
        { t: "py", q: "Complète `Compte` avec une méthode `virer(montant, destinataire)` qui retire `montant` de ce compte et le dépose sur le compte `destinataire` (en réutilisant `retirer` et `deposer`).", start: `class Compte:\n    def __init__(self, titulaire, solde=0):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def deposer(self, montant):\n        self.solde += montant\n\n    def retirer(self, montant):\n        if montant > self.solde:\n            raise ValueError("solde insuffisant")\n        self.solde -= montant\n`, sol: `class Compte:\n    def __init__(self, titulaire, solde=0):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def deposer(self, montant):\n        self.solde += montant\n\n    def retirer(self, montant):\n        if montant > self.solde:\n            raise ValueError("solde insuffisant")\n        self.solde -= montant\n\n    def virer(self, montant, destinataire):\n        self.retirer(montant)\n        destinataire.deposer(montant)`, tests: `a = Compte("Ana", 100); b = Compte("Léo", 5)\na.virer(40, b)\nassert (a.solde, b.solde) == (60, 45), "après le virement de 40 : Ana 60, Léo 45"\ntry:\n    a.virer(1000, b)\nexcept ValueError:\n    pass\nassert (a.solde, b.solde) == (60, 45), "un virement refusé ne doit rien changer"`, need: ["self.retirer", ".deposer("], why: "En retirant d'abord, une erreur de solde arrête le virement avant tout dépôt." },
      ],
    },
    {
      id: "j8-attributs-classe",
      title: "Attributs de classe et d'instance",
      learn: [
        "Un **attribut d'instance** (`self.x = …` dans `__init__`) est propre à chaque objet. Un **attribut de classe** est défini **directement dans la classe**, hors des méthodes : il est **partagé** par toutes les instances.",
        "On s'en sert pour les constantes communes (`taux_tva = 0.2`) ou un compteur d'objets créés (`Classe.nombre += 1` dans `__init__`).",
        "Piège : `self.attribut = …` sur un attribut de classe crée un **nouvel attribut d'instance** qui masque celui de la classe, pour cet objet seulement. Pour modifier l'attribut partagé, on passe par la classe : `Produit.taux_tva = …`.",
      ],
      code: `class Produit:
    taux_tva = 0.2          # attribut de classe
    nombre = 0

    def __init__(self, nom, prix_ht):
        self.nom = nom          # attributs d'instance
        self.prix_ht = prix_ht
        Produit.nombre += 1

    def prix_ttc(self):
        return round(self.prix_ht * (1 + self.taux_tva), 2)

a = Produit("stylo", 1.5)
b = Produit("livre", 10)
print(a.prix_ttc(), b.prix_ttc(), Produit.nombre)
b.taux_tva = 0.055      # masque, seulement pour b
print(a.prix_ttc(), b.prix_ttc(), Produit.taux_tva)`,
      retiens: "Attribut de classe : partagé, défini dans la classe. Attribut d'instance : self.x, propre à chaque objet.",
      keys: [
        ["Attribut de classe", "Défini dans le corps de la classe, partagé par toutes les instances."],
        ["Attribut d'instance", "Défini sur self, propre à chaque objet."],
      ],
      ex: [
        { t: "qcm", code: `class A:\n    total = 0\n    def __init__(self):\n        A.total += 1\n\nA(); A(); A()\nprint(A.total)`, q: "Prédis l'affichage.", o: ["`3`", "`1`", "`0`", "Une erreur"], a: 0, why: "A.total est partagé : chaque création l'augmente." },
        { t: "qcm", code: `class A:\n    x = 1\n\na = A()\nb = A()\na.x = 5\nprint(a.x, b.x, A.x)`, q: "Prédis l'affichage.", o: ["`5 5 5`", "`5 1 1`", "`5 1 5`", "`1 1 1`"], a: 1, why: "a.x = 5 crée un attribut d'instance sur a seulement ; b et la classe gardent 1." },
        { t: "py", q: "Écris la classe `Eleve` avec un attribut de classe `effectif` (0 au départ) qui compte les élèves créés, et un attribut d'instance `nom`.", start: `class Eleve:\n    pass\n`, sol: `class Eleve:\n    effectif = 0\n\n    def __init__(self, nom):\n        self.nom = nom\n        Eleve.effectif += 1`, tests: `depart = Eleve.effectif\na = Eleve("Ana"); b = Eleve("Léo")\nassert Eleve.effectif == depart + 2, "effectif doit augmenter de 1 à chaque élève créé"\nassert a.nom == "Ana" and b.nom == "Léo", "chaque élève garde son nom"`, need: ["Eleve.effectif"], why: "Eleve.effectif += 1 modifie l'attribut partagé ; self.effectif += 1 créerait un attribut par objet." },
      ],
    },
    {
      id: "j8-str-repr",
      title: "Afficher un objet : __str__ et __repr__",
      learn: [
        "Par défaut, `print(objet)` affiche quelque chose comme `<__main__.Point object at 0x…>` : peu utile. Les **méthodes spéciales** (entourées de doubles soulignés, *dunder*) permettent de personnaliser le comportement de l'objet.",
        "`__str__(self)` renvoie le texte **pour l'utilisateur**, utilisé par `print()` et `str()`. `__repr__(self)` renvoie le texte **pour le développeur**, idéalement du code qui recrée l'objet : `Point(1, 2)`. Il est utilisé dans la console et à l'intérieur des listes.",
        "Si seul `__repr__` est défini, `print` l'utilise aussi. Commence donc par `__repr__`, et ajoute `__str__` si un affichage plus convivial est utile.",
      ],
      code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

    def __str__(self):
        return f"({self.x} ; {self.y})"

p = Point(1, 2)
print(p)
print(repr(p))
print([p, Point(0, 5)])`,
      retiens: "__str__ pour print (lisible), __repr__ pour le développeur et les listes (précis).",
      keys: [
        ["Méthode spéciale (dunder)", "Méthode __nom__ que Python appelle pour un comportement précis (affichage, +, len…)."],
        ["__str__", "Texte lisible renvoyé à print() et str()."],
        ["__repr__", "Texte précis pour le développeur, utilisé dans la console et les listes."],
      ],
      ex: [
        { t: "qcm", code: `class A:\n    def __str__(self):\n        return "un A"\n\nprint(A())`, q: "Prédis l'affichage.", o: ["`un A`", "`<__main__.A object at …>`", "`A()`", "`None`"], a: 0, why: "print appelle __str__." },
        { t: "qcm", code: `class A:\n    def __str__(self):\n        return "un A"\n    def __repr__(self):\n        return "A()"\n\nprint([A(), A()])`, q: "Prédis l'affichage.", o: ["`[un A, un A]`", "`[A(), A()]`", "`['un A', 'un A']`", "`un A un A`"], a: 1, why: "Dans une liste, chaque élément est affiché avec son __repr__." },
        { t: "qcm", code: `class A:\n    def __str__(self):\n        print("un A")\n\nprint(A())`, q: "Prédis ce qui se passe.", o: ["`un A`", "`un A` puis une erreur TypeError", "`None`", "Rien"], a: 1, why: "__str__ doit RENVOYER une chaîne. Ici il affiche puis renvoie None : « __str__ returned non-string »." },
        { t: "py", q: "Ajoute à `Duree` (en minutes) un `__str__` qui renvoie le format `1 h 05` (heures, puis minutes sur 2 chiffres) et un `__repr__` qui renvoie `Duree(65)`.", start: `class Duree:\n    def __init__(self, minutes):\n        self.minutes = minutes\n`, sol: `class Duree:\n    def __init__(self, minutes):\n        self.minutes = minutes\n\n    def __str__(self):\n        return f"{self.minutes // 60} h {self.minutes % 60:02}"\n\n    def __repr__(self):\n        return f"Duree({self.minutes})"`, tests: `assert str(Duree(65)) == "1 h 05", "str(Duree(65)) doit valoir '1 h 05'"\nassert str(Duree(150)) == "2 h 30", "str(Duree(150)) doit valoir '2 h 30'"\nassert repr(Duree(65)) == "Duree(65)", "repr(Duree(65)) doit valoir 'Duree(65)'"`, need: ["__str__", "__repr__"], why: "// et % découpent les minutes ; :02 complète avec un zéro." },
      ],
    },
    {
      id: "j8-encapsulation",
      title: "Encapsulation et property",
      learn: [
        "L'**encapsulation**, c'est **protéger l'état** d'un objet : ne laisser le modifier que par des méthodes qui gardent les données valides. Python n'interdit rien, il repose sur des **conventions** : un nom qui commence par `_` (`self._solde`) signifie « interne, ne pas toucher de l'extérieur ».",
        "Un double souligné (`self.__secret`) déclenche un renommage automatique (`_Classe__secret`) qui rend l'accès accidentel difficile. On l'utilise rarement.",
        "Le décorateur `@property` transforme une méthode en **attribut en lecture** : `c.solde` au lieu de `c.solde()`. Avec `@solde.setter`, on contrôle aussi l'écriture : `c.solde = -5` peut alors lever une erreur.",
      ],
      code: `class Thermostat:
    def __init__(self, temperature):
        self.temperature = temperature    # passe par le setter

    @property
    def temperature(self):
        return self._temperature

    @temperature.setter
    def temperature(self, valeur):
        if not 5 <= valeur <= 30:
            raise ValueError(f"température hors limites : {valeur}")
        self._temperature = valeur

t = Thermostat(19)
t.temperature = 21
print(t.temperature)
try:
    t.temperature = 80
except ValueError as e:
    print("Refusé :", e)`,
      retiens: "_attribut = interne ; @property pour lire comme un attribut, .setter pour valider l'écriture.",
      keys: [
        ["Encapsulation", "Protéger l'état d'un objet : on ne le modifie que par des méthodes qui le gardent valide."],
        ["_attribut", "Convention : attribut interne, à ne pas utiliser de l'extérieur."],
        ["@property", "Décorateur qui fait d'une méthode un attribut calculé en lecture."],
      ],
      ex: [
        { t: "qcm", q: "Que signifie le `_` dans `self._solde` ?", o: ["Python interdit l'accès", "Convention : attribut interne, à ne pas modifier de l'extérieur", "L'attribut est une constante", "L'attribut est partagé entre instances"], a: 1, why: "Python ne bloque pas l'accès : c'est un contrat entre développeurs." },
        { t: "qcm", code: `class R:\n    def __init__(self, l, h):\n        self.l = l\n        self.h = h\n    @property\n    def aire(self):\n        return self.l * self.h\n\nr = R(2, 3)\nprint(r.aire)`, q: "Prédis l'affichage.", o: ["`6`", "La méthode elle-même", "Une erreur TypeError", "`None`"], a: 0, why: "Avec @property, on lit r.aire sans parenthèses : la méthode est appelée automatiquement." },
        { t: "qcm", code: `class R:\n    @property\n    def aire(self):\n        return 6\n\nr = R()\nr.aire = 10`, q: "Prédis ce qui se passe.", o: ["r.aire vaut 10", "Une erreur AttributeError", "Rien", "Une erreur TypeError"], a: 1, why: "Une property sans setter est en lecture seule : on ne peut pas l'affecter." },
        { t: "py", q: "Écris `Produit(nom, prix)` où `prix` est une **property** : la lecture renvoie `self._prix`, l'écriture lève `ValueError` si le prix est négatif. Le constructeur doit passer par le setter.", start: `class Produit:\n    def __init__(self, nom, prix):\n        self.nom = nom\n        self.prix = prix\n`, sol: `class Produit:\n    def __init__(self, nom, prix):\n        self.nom = nom\n        self.prix = prix\n\n    @property\n    def prix(self):\n        return self._prix\n\n    @prix.setter\n    def prix(self, valeur):\n        if valeur < 0:\n            raise ValueError("prix négatif")\n        self._prix = valeur`, tests: `p = Produit("stylo", 1.5)\nassert p.prix == 1.5, "p.prix doit valoir 1.5"\np.prix = 2\nassert p._prix == 2, "le setter doit ranger la valeur dans _prix"\nfor essai in ("p.prix = -1", "Produit('x', -3)"):\n    try:\n        exec(essai)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(essai + " doit lever ValueError")`, need: ["@property", ".setter"], why: "self.prix = prix dans __init__ appelle déjà le setter : la validation s'applique dès la création." },
      ],
    },
    {
      id: "j8-composition",
      title: "Composition : des objets dans des objets",
      learn: [
        "Un objet peut contenir d'autres objets dans ses attributs : un `Panier` contient une **liste** d'`Article`, une `Classe` contient des `Eleve`. C'est la **composition** : on construit des objets complexes en assemblant des objets simples.",
        "Chaque classe garde **sa** responsabilité : l'article connaît son prix, le panier sait additionner les prix de ses articles (`sum(a.prix for a in self.articles)`).",
        "On dit qu'un panier **« a des »** articles (composition), alors qu'un livre numérique **« est un »** livre (héritage, jour 9).",
      ],
      code: `class Article:
    def __init__(self, nom, prix, quantite=1):
        self.nom = nom
        self.prix = prix
        self.quantite = quantite

    def total(self):
        return self.prix * self.quantite

class Panier:
    def __init__(self):
        self.articles = []        # chaque panier a SA liste

    def ajouter(self, article):
        self.articles.append(article)

    def total(self):
        return sum(a.total() for a in self.articles)

p = Panier()
p.ajouter(Article("pain", 1.1, 2))
p.ajouter(Article("lait", 0.95))
print(len(p.articles), round(p.total(), 2))`,
      retiens: "Composition : un objet « a des » objets dans ses attributs ; chacun garde sa responsabilité.",
      keys: [["Composition", "Un objet contient d'autres objets dans ses attributs (relation « a un »)."]],
      ex: [
        { t: "qcm", q: "Dans `Panier.__init__`, pourquoi `self.articles = []` et pas un attribut de classe `articles = []` ?", o: ["C'est pareil", "Un attribut de classe serait partagé : tous les paniers auraient la même liste", "Les listes sont interdites en attribut de classe", "Pour aller plus vite"], a: 1, why: "La liste doit être propre à chaque panier : elle est créée dans __init__." },
        { t: "qcm", q: "Quelle relation entre `Voiture` et `Moteur` ?", o: ["Une voiture est un moteur (héritage)", "Une voiture a un moteur (composition)", "Aucune", "Un moteur est une voiture"], a: 1, why: "« a un » se traduit par un attribut : self.moteur = Moteur()." },
        { t: "py", q: "Écris `Classe` (une classe d'école) : `__init__(self, nom)` avec une liste vide `eleves`, `inscrire(eleve)` qui ajoute un objet `Eleve`, et `moyenne()` qui renvoie la moyenne des `note` des élèves (ou `None` s'il n'y en a pas).", start: `class Eleve:\n    def __init__(self, nom, note):\n        self.nom = nom\n        self.note = note\n\nclass Classe:\n    pass\n`, sol: `class Eleve:\n    def __init__(self, nom, note):\n        self.nom = nom\n        self.note = note\n\nclass Classe:\n    def __init__(self, nom):\n        self.nom = nom\n        self.eleves = []\n\n    def inscrire(self, eleve):\n        self.eleves.append(eleve)\n\n    def moyenne(self):\n        if not self.eleves:\n            return None\n        return sum(e.note for e in self.eleves) / len(self.eleves)`, tests: `c = Classe("B2")\nassert c.moyenne() is None, "une classe vide doit renvoyer None"\nc.inscrire(Eleve("Ana", 14)); c.inscrire(Eleve("Léo", 10))\nassert c.moyenne() == 12, "la moyenne de 14 et 10 doit valoir 12"\nd = Classe("B3")\nassert d.eleves == [], "chaque classe doit avoir sa propre liste d'élèves"`, need: ["self.eleves"], why: "La classe délègue : elle lit e.note pour chaque élève." },
      ],
    },
    {
      id: "j8-egalite",
      title: "Identité, égalité et __eq__",
      learn: [
        "`a is b` teste l'**identité** : est-ce **le même objet** en mémoire ? `a == b` teste l'**égalité** : ont-ils la **même valeur** ? Pour tes classes, `==` compare par défaut… l'identité : deux `Point(1, 2)` créés séparément ne sont pas égaux.",
        "On définit l'égalité avec `__eq__(self, autre)` : `return isinstance(autre, Point) and (self.x, self.y) == (autre.x, autre.y)`. Le test `isinstance` évite une erreur quand on compare à autre chose.",
        "Rappel : `is` sert surtout pour `None` (`if x is None:`). Pour comparer des valeurs, utilise `==`.",
      ],
      code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, autre):
        return isinstance(autre, Point) and (self.x, self.y) == (autre.x, autre.y)

a = Point(1, 2)
b = Point(1, 2)
c = a
print(a == b, a is b, a is c)
print(a == "texte")
print(Point(0, 0) in [Point(1, 1), Point(0, 0)])`,
      retiens: "is = même objet ; == = même valeur, défini par __eq__ pour tes classes.",
      keys: [
        ["Identité (is)", "Deux noms désignent le même objet."],
        ["__eq__", "Méthode spéciale qui définit le comportement de ==."],
      ],
      ex: [
        { t: "qcm", code: `class P:\n    def __init__(self, x):\n        self.x = x\n\nprint(P(1) == P(1))`, q: "Prédis l'affichage (sans __eq__).", o: ["`True`", "`False`", "Une erreur TypeError", "`1`"], a: 1, why: "Sans __eq__, == compare l'identité : ce sont deux objets différents." },
        { t: "qcm", q: "Pour tester si `x` vaut `None`, on écrit…", o: ["`x == None`", "`x is None`", "`x = None`", "`None in x`"], a: 1, why: "None est un objet unique : on teste l'identité avec is." },
        { t: "py", q: "Ajoute un `__eq__` à `Carte` : deux cartes sont égales si elles ont la même `valeur` et la même `couleur`. Comparer une carte à autre chose qu'une `Carte` doit renvoyer `False`.", start: `class Carte:\n    def __init__(self, valeur, couleur):\n        self.valeur = valeur\n        self.couleur = couleur\n`, sol: `class Carte:\n    def __init__(self, valeur, couleur):\n        self.valeur = valeur\n        self.couleur = couleur\n\n    def __eq__(self, autre):\n        return isinstance(autre, Carte) and (self.valeur, self.couleur) == (autre.valeur, autre.couleur)`, tests: `assert Carte("As", "pique") == Carte("As", "pique"), "deux As de pique doivent être égaux"\nassert Carte("As", "pique") != Carte("As", "cœur"), "des couleurs différentes : pas égales"\nassert (Carte("Roi", "trèfle") == "Roi") is False, "comparer à une chaîne doit renvoyer False"\nassert Carte("7", "cœur") in [Carte("8", "cœur"), Carte("7", "cœur")], "in doit utiliser __eq__"`, need: ["__eq__", "isinstance"], why: "in et != utilisent aussi __eq__." },
      ],
    },
    {
      id: "j8-synthese",
      title: "Synthèse : une petite bibliothèque",
      learn: [
        "Modéliser un problème en objets, c'est se demander : **quels sont les objets** (les noms du problème : livre, adhérent, bibliothèque), **que savent-ils** (attributs), **que savent-ils faire** (méthodes) et **qui contient qui** (composition).",
        "Chaque règle métier vit dans la classe concernée : c'est le livre qui sait s'il est disponible, la bibliothèque qui sait chercher parmi ses livres. Les erreurs (emprunter un livre déjà pris) lèvent une exception claire.",
      ],
      code: `class Livre:
    def __init__(self, titre, auteur):
        self.titre = titre
        self.auteur = auteur
        self.emprunte = False

    def __repr__(self):
        etat = "emprunté" if self.emprunte else "disponible"
        return f"<{self.titre} ({etat})>"

class Bibliotheque:
    def __init__(self):
        self.livres = []

    def ajouter(self, livre):
        self.livres.append(livre)

    def disponibles(self):
        return [l for l in self.livres if not l.emprunte]

b = Bibliotheque()
b.ajouter(Livre("Dune", "Herbert"))
b.ajouter(Livre("Ça", "King"))
b.livres[0].emprunte = True
print(b.livres, b.disponibles())`,
      retiens: "Noms du problème → classes ; ce qu'ils savent → attributs ; ce qu'ils font → méthodes.",
      ex: [
        { t: "qcm", q: "Où placer la règle « on ne peut pas emprunter un livre déjà emprunté » ?", o: ["Dans le programme principal", "Dans une méthode `emprunter` de `Livre` (ou de `Bibliotheque`)", "Dans `__repr__`", "Nulle part : on fait confiance à l'utilisateur"], a: 1, why: "La règle vit avec les données qu'elle protège : l'objet garantit sa propre cohérence." },
        { t: "py", q: "Complète : `Livre.emprunter()` (lève `ValueError` si déjà emprunté, sinon marque emprunté), `Livre.rendre()`, et `Bibliotheque.chercher(auteur)` qui renvoie la liste des **titres** de cet auteur.", start: `class Livre:\n    def __init__(self, titre, auteur):\n        self.titre = titre\n        self.auteur = auteur\n        self.emprunte = False\n\nclass Bibliotheque:\n    def __init__(self):\n        self.livres = []\n\n    def ajouter(self, livre):\n        self.livres.append(livre)\n`, sol: `class Livre:\n    def __init__(self, titre, auteur):\n        self.titre = titre\n        self.auteur = auteur\n        self.emprunte = False\n\n    def emprunter(self):\n        if self.emprunte:\n            raise ValueError(f"{self.titre} est déjà emprunté")\n        self.emprunte = True\n\n    def rendre(self):\n        self.emprunte = False\n\nclass Bibliotheque:\n    def __init__(self):\n        self.livres = []\n\n    def ajouter(self, livre):\n        self.livres.append(livre)\n\n    def chercher(self, auteur):\n        return [l.titre for l in self.livres if l.auteur == auteur]`, tests: `b = Bibliotheque()\nfor t, a in [("Ça", "King"), ("Dune", "Herbert"), ("Misery", "King")]:\n    b.ajouter(Livre(t, a))\nassert b.chercher("King") == ["Ça", "Misery"], "chercher('King') doit renvoyer ['Ça', 'Misery']"\nassert b.chercher("Hugo") == [], "un auteur absent donne une liste vide"\nl = b.livres[1]\nl.emprunter()\nassert l.emprunte is True, "emprunter doit marquer le livre"\ntry:\n    l.emprunter()\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("emprunter un livre déjà emprunté doit lever ValueError")\nl.rendre()\nassert l.emprunte is False, "rendre doit libérer le livre"`, need: ["def emprunter", "def chercher"], why: "Chaque classe s'occupe de ses propres données." },
      ],
    },
  ],
});
