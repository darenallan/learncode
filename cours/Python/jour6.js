/* Jour 6 · Fonctions : def, return, None, paramètres positionnels et nommés, valeurs par défaut,
   portée, retours multiples, *args/**kwargs, fonctions comme valeurs et lambda,
   docstrings et annotations, récursivité.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j6",
  label: "Jour 6",
  title: "Les fonctions",
  summary: "Écrire ses propres fonctions, distinguer return et print, régler les paramètres, comprendre la portée des variables, passer des fonctions en argument, documenter, et penser récursivement.",
  bricks: [
    {
      id: "j6-def",
      title: "Définir et appeler une fonction",
      learn: [
        "Une **fonction** est un bloc de code nommé qu'on peut **réutiliser**. On la définit avec `def nom(parametres):` suivi d'un bloc indenté. La définition **ne fait rien** à elle seule : le code s'exécute à chaque **appel** `nom(arguments)`.",
        "`return valeur` **renvoie** un résultat à l'appelant et **termine** la fonction immédiatement. Le résultat s'utilise comme n'importe quelle valeur : `y = carre(3) + 1`.",
        "Une fonction bien écrite fait **une seule chose**, porte un nom en verbe ou décrit ce qu'elle renvoie (`carre`, `est_pair`, `calculer_moyenne`), et ne dépend que de ses paramètres.",
      ],
      code: `def carre(x):
    return x * x

print(carre(4))
y = carre(3) + 1
print(y)

def est_pair(n):
    return n % 2 == 0

print(est_pair(10), est_pair(7))`,
      retiens: "def définit, l'appel exécute ; return renvoie le résultat et termine la fonction.",
      keys: [
        ["Fonction", "Bloc de code nommé et réutilisable, défini avec def."],
        ["Paramètre", "Nom déclaré entre les parenthèses du def."],
        ["Argument", "Valeur donnée au paramètre lors de l'appel."],
        ["return", "Renvoie une valeur à l'appelant et termine la fonction."],
      ],
      ex: [
        { t: "qcm", code: `def double(x):\n    return x * 2\n\nprint(double(double(3)))`, q: "Prédis l'affichage.", o: ["`6`", "`12`", "`9`", "`3`"], a: 1, why: "double(3) vaut 6, puis double(6) vaut 12." },
        { t: "qcm", code: `def f(x):\n    return x + 1\n    print("fini")\n\nprint(f(1))`, q: "Prédis l'affichage.", o: ["`2`", "`fini` puis `2`", "`2` puis `fini`", "Rien"], a: 0, why: "return termine la fonction : le print qui suit n'est jamais exécuté." },
        { t: "fill", q: "Pour définir une fonction, on commence la ligne par le mot-clé ___.", a: ["def"], why: "def nom(paramètres): puis un bloc indenté." },
        { t: "py", q: "Écris la fonction `aire_rectangle(longueur, largeur)` qui **renvoie** l'aire.", start: `def aire_rectangle(longueur, largeur):\n    pass\n`, sol: `def aire_rectangle(longueur, largeur):\n    return longueur * largeur`, tests: `assert aire_rectangle(3, 4) == 12, "aire_rectangle(3, 4) doit renvoyer 12"\nassert aire_rectangle(2.5, 2) == 5, "aire_rectangle(2.5, 2) doit renvoyer 5"\nassert aire_rectangle(0, 7) == 0, "aire_rectangle(0, 7) doit renvoyer 0"`, why: "pass est une instruction vide, à remplacer par return longueur * largeur." },
        { t: "py", q: "Écris `est_voyelle(c)` qui renvoie `True` si le caractère `c` est une voyelle (minuscule ou majuscule : `aeiouy`), `False` sinon.", start: `def est_voyelle(c):\n    pass\n`, sol: `def est_voyelle(c):\n    return c.lower() in "aeiouy"`, tests: `assert est_voyelle("a") is True, "est_voyelle('a') doit renvoyer True"\nassert est_voyelle("E") is True, "est_voyelle('E') doit renvoyer True (majuscule)"\nassert est_voyelle("z") is False, "est_voyelle('z') doit renvoyer False"`, why: "Renvoyer directement la comparaison : pas besoin de if … return True else return False." },
      ],
    },
    {
      id: "j6-return-print",
      title: "return ou print ? et None",
      learn: [
        "`print` **affiche** une valeur à l'écran ; `return` la **renvoie** au programme qui pourra la réutiliser. Une fonction qui fait `print(x * 2)` au lieu de `return x * 2` ne peut pas servir dans un calcul.",
        "Une fonction sans `return` (ou avec un `return` seul) renvoie la valeur spéciale **`None`** : « rien ». `None` est le seul objet de type `NoneType` ; on le teste avec `is None`.",
        "Règle pratique : les fonctions de **calcul** renvoient ; seul le code **principal** affiche.",
      ],
      code: `def double_affiche(x):
    print(x * 2)

def double(x):
    return x * 2

r1 = double_affiche(5)
r2 = double(5)
print(r1, r2)
print(r1 is None)`,
      retiens: "print montre, return renvoie. Sans return, une fonction renvoie None.",
      keys: [["None", "Valeur spéciale « rien », renvoyée par une fonction sans return."]],
      ex: [
        { t: "qcm", code: `def f(x):\n    print(x)\n\nr = f(3)\nprint(r)`, q: "Prédis l'affichage (deux lignes, dans l'ordre).", o: ["`3` puis `3`", "`3` puis `None`", "`None` puis `3`", "`None`"], a: 1, why: "f affiche 3 puis renvoie None (pas de return) ; on affiche ensuite r, qui vaut None." },
        { t: "qcm", code: `def f(x):\n    print(x * 2)\n\nprint(f(2) + 1)`, q: "Prédis ce qui se passe.", o: ["`5`", "`4` puis `5`", "`4` puis une erreur TypeError", "`None`"], a: 2, why: "f(2) affiche 4 puis renvoie None ; None + 1 est une TypeError." },
        { t: "fill", q: "Une fonction sans instruction `return` renvoie ___.", a: ["None"], why: "None signifie « pas de valeur »." },
        { t: "py", q: "Cette fonction affiche au lieu de renvoyer. Corrige-la pour qu'elle **renvoie** la moyenne de la liste `notes`, et n'affiche rien.", start: `def moyenne(notes):\n    print(sum(notes) / len(notes))\n`, sol: `def moyenne(notes):\n    return sum(notes) / len(notes)`, tests: `assert moyenne([10, 20]) == 15, "moyenne([10, 20]) doit renvoyer 15"\nassert moyenne([12, 13, 17]) == 14, "moyenne([12, 13, 17]) doit renvoyer 14"\nassert __out__ == "", "la fonction ne doit rien afficher"`, ban: ["print"], why: "Avec return, on peut écrire moyenne(notes) > 10 ou round(moyenne(notes), 1)." },
      ],
    },
    {
      id: "j6-parametres",
      title: "Arguments positionnels et nommés",
      learn: [
        "À l'appel, les arguments sont associés aux paramètres **dans l'ordre** (arguments **positionnels**) : dans `puissance(2, 3)`, base = 2 et exposant = 3.",
        "On peut aussi les **nommer** : `puissance(exposant=3, base=2)`. L'ordre n'a alors plus d'importance, et l'appel devient plus lisible. Les positionnels doivent venir **avant** les nommés.",
        "Le nombre d'arguments doit correspondre aux paramètres, sinon `TypeError` (« missing 1 required positional argument »).",
      ],
      code: `def puissance(base, exposant):
    return base ** exposant

print(puissance(2, 3))
print(puissance(3, 2))
print(puissance(exposant=3, base=2))
print(puissance(2, exposant=10))`,
      retiens: "Positionnels : par l'ordre. Nommés : nom=valeur, dans n'importe quel ordre, après les positionnels.",
      keys: [
        ["Argument positionnel", "Associé au paramètre selon sa position."],
        ["Argument nommé", "Associé par son nom : f(x=1)."],
      ],
      ex: [
        { t: "qcm", code: `def f(a, b):\n    return a - b\n\nprint(f(b=2, a=10))`, q: "Prédis l'affichage.", o: ["`8`", "`-8`", "`12`", "Une erreur TypeError"], a: 0, why: "Arguments nommés : a = 10, b = 2, donc 10 − 2 = 8." },
        { t: "qcm", code: `def f(a, b):\n    return a + b\n\nprint(f(1))`, q: "Prédis ce qui se passe.", o: ["`1`", "`None`", "Une erreur TypeError", "Une erreur NameError"], a: 2, why: "Il manque l'argument b : « missing 1 required positional argument »." },
        { t: "py", q: "Écris `presenter(nom, age, ville)` qui **renvoie** `\"Ana, 19 ans, habite à Lyon\"` pour `presenter(\"Ana\", 19, \"Lyon\")`.", start: `def presenter(nom, age, ville):\n    pass\n`, sol: `def presenter(nom, age, ville):\n    return f"{nom}, {age} ans, habite à {ville}"`, tests: `assert presenter("Ana", 19, "Lyon") == "Ana, 19 ans, habite à Lyon", "presenter('Ana', 19, 'Lyon') ne renvoie pas le bon texte"\nassert presenter(ville="Nice", nom="Léo", age=22) == "Léo, 22 ans, habite à Nice", "l'appel avec des arguments nommés doit aussi marcher"`, why: "Une f-string assemble les trois paramètres." },
      ],
    },
    {
      id: "j6-defaut",
      title: "Valeurs par défaut",
      learn: [
        "Un paramètre peut avoir une **valeur par défaut** : `def saluer(nom, salut=\"Bonjour\"):`. Si l'argument est omis, la valeur par défaut est utilisée. Les paramètres avec défaut se placent **après** ceux sans défaut.",
        "C'est ce que fait `print` avec `sep=\" \"` et `end=\"\\n\"`, ou `sorted` avec `reverse=False`.",
        "**Piège célèbre** : ne jamais mettre une valeur **mutable** (liste, dict) par défaut. `def ajouter(x, l=[]):` réutilise **la même liste** à chaque appel. On écrit `l=None` puis `if l is None: l = []` dans la fonction.",
      ],
      code: `def saluer(nom, salut="Bonjour"):
    return f"{salut} {nom} !"

print(saluer("Ana"))
print(saluer("Léo", "Salut"))

def ajouter_piege(x, l=[]):
    l.append(x)
    return l

print(ajouter_piege(1), ajouter_piege(2))`,
      retiens: "Paramètre par défaut : après les autres. Jamais de liste ou de dict comme valeur par défaut : None.",
      keys: [["Valeur par défaut", "Valeur utilisée quand l'argument n'est pas donné : def f(x, n=1)."]],
      ex: [
        { t: "qcm", code: `def f(x, n=2):\n    return x ** n\n\nprint(f(3), f(3, 3))`, q: "Prédis l'affichage.", o: ["`9 27`", "`6 9`", "`9 9`", "`27 27`"], a: 0, why: "f(3) utilise n = 2 : 9 ; f(3, 3) : 27." },
        { t: "qcm", q: "Pourquoi `def f(a=1, b):` est-il refusé ?", o: ["a ne peut pas valoir 1", "Un paramètre sans défaut ne peut pas suivre un paramètre avec défaut", "Il faut des guillemets", "Il manque return"], a: 1, why: "SyntaxError : les paramètres avec valeur par défaut doivent venir après les autres." },
        { t: "qcm", code: `def ajouter(x, l=[]):\n    l.append(x)\n    return l\n\najouter(1)\nprint(ajouter(2))`, q: "Prédis l'affichage (le piège).", o: ["`[2]`", "`[1, 2]`", "`[1]`", "`None`"], a: 1, why: "La liste par défaut est créée une seule fois, à la définition : elle garde le 1 du premier appel." },
        { t: "py", q: "Écris `prix_ttc(ht, taux=0.2)` qui renvoie le prix TTC arrondi à 2 décimales.", start: `def prix_ttc(ht, taux):\n    return ht * (1 + taux)\n`, sol: `def prix_ttc(ht, taux=0.2):\n    return round(ht * (1 + taux), 2)`, tests: `assert prix_ttc(10) == 12.0, "prix_ttc(10) doit renvoyer 12.0 (taux 20 % par défaut)"\nassert prix_ttc(10, 0.055) == 10.55, "prix_ttc(10, 0.055) doit renvoyer 10.55"\nassert prix_ttc(19.99) == 23.99, "prix_ttc(19.99) doit renvoyer 23.99"`, why: "taux=0.2 rend le second argument facultatif." },
      ],
    },
    {
      id: "j6-portee",
      title: "Portée des variables",
      learn: [
        "Les variables créées **dans** une fonction (y compris les paramètres) sont **locales** : elles n'existent que pendant l'appel et sont invisibles à l'extérieur. Deux fonctions peuvent donc utiliser le même nom sans conflit.",
        "Une fonction peut **lire** une variable **globale** (définie au niveau du programme). Mais si elle **affecte** ce nom, Python crée une variable locale : la globale n'est pas modifiée.",
        "Le mot-clé `global` permet de modifier une globale, mais c'est presque toujours une mauvaise idée : mieux vaut **passer en paramètre** et **renvoyer** le résultat.",
      ],
      code: `taux = 0.2          # globale

def ttc(ht):
    total = ht * (1 + taux)   # total est locale, taux est lue
    return total

print(ttc(100))

x = 10
def change():
    x = 99        # crée une x locale
    return x

print(change(), x)`,
      retiens: "Ce qui est créé dans une fonction y reste. Pour transmettre : paramètres en entrée, return en sortie.",
      keys: [
        ["Variable locale", "Créée dans une fonction, n'existe que pendant l'appel."],
        ["Variable globale", "Définie au niveau du programme, lisible depuis les fonctions."],
      ],
      ex: [
        { t: "qcm", code: `def f():\n    y = 5\n\nf()\nprint(y)`, q: "Prédis ce qui se passe.", o: ["`5`", "`None`", "Une erreur NameError", "`0`"], a: 2, why: "y est locale à f : elle n'existe plus après l'appel." },
        { t: "qcm", code: `n = 1\ndef f():\n    n = 2\nf()\nprint(n)`, q: "Prédis l'affichage.", o: ["`1`", "`2`", "Une erreur NameError", "`None`"], a: 0, why: "n = 2 dans f crée une variable locale ; la globale n reste à 1." },
        { t: "qcm", code: `compteur = 0\ndef incrementer():\n    compteur += 1\nincrementer()`, q: "Prédis ce qui se passe.", o: ["compteur vaut 1", "compteur vaut 0", "Une erreur UnboundLocalError", "Une erreur SyntaxError"], a: 2, why: "compteur += 1 affecte, donc compteur est locale… mais elle est lue avant d'avoir une valeur : UnboundLocalError." },
        { t: "py", q: "Réécris `incrementer` **sans global** : elle reçoit la valeur en paramètre et **renvoie** la valeur + 1. Le code principal réaffecte `compteur` deux fois.", start: `compteur = 0\ndef incrementer():\n    global compteur\n    compteur += 1\n\nincrementer()\nincrementer()\nprint(compteur)`, sol: `compteur = 0\ndef incrementer(valeur):\n    return valeur + 1\n\ncompteur = incrementer(compteur)\ncompteur = incrementer(compteur)\nprint(compteur)`, tests: `assert incrementer(5) == 6, "incrementer(5) doit renvoyer 6"\nassert compteur == 2, "compteur doit valoir 2"`, ban: ["global"], why: "Entrée par paramètre, sortie par return : la fonction ne dépend plus d'une variable cachée." },
      ],
    },
    {
      id: "j6-retours-multiples",
      title: "Renvoyer plusieurs valeurs",
      learn: [
        "Une fonction peut renvoyer plusieurs valeurs séparées par des virgules : `return mini, maxi`. Elle renvoie en fait **un tuple**, qu'on **déballe** à l'appel : `a, b = min_max(l)`.",
        "Une fonction peut aussi avoir **plusieurs `return`** dans des branches différentes. Le premier atteint termine la fonction : pratique pour les **cas particuliers** traités en premier (« retour anticipé »).",
      ],
      code: `def min_max(l):
    return min(l), max(l)

r = min_max([4, 9, 1])
print(r, type(r))
petit, grand = min_max([4, 9, 1])
print(petit, grand)

def signe(n):
    if n > 0:
        return "positif"
    if n < 0:
        return "négatif"
    return "nul"

print(signe(-3), signe(0))`,
      retiens: "return a, b renvoie un tuple ; on déballe avec x, y = f(...).",
      ex: [
        { t: "qcm", code: `def f():\n    return 1, 2\n\nprint(f())`, q: "Prédis l'affichage.", o: ["`1 2`", "`(1, 2)`", "`[1, 2]`", "`1`"], a: 1, why: "Plusieurs valeurs renvoyées = un tuple." },
        { t: "qcm", code: `def f(n):\n    if n > 0:\n        return "+"\n    return "-"\n\nprint(f(5), f(-5))`, q: "Prédis l'affichage.", o: ["`+ -`", "`+ +`", "`- -`", "`+`"], a: 0, why: "Pour 5, le premier return est atteint. Pour -5, on passe au second." },
        { t: "py", q: "Écris `division(a, b)` qui renvoie le **quotient entier** et le **reste** de a par b (dans cet ordre).", start: `def division(a, b):\n    pass\n`, sol: `def division(a, b):\n    return a // b, a % b`, tests: `assert division(17, 5) == (3, 2), "division(17, 5) doit renvoyer (3, 2)"\nq, r = division(20, 4)\nassert (q, r) == (5, 0), "division(20, 4) doit renvoyer (5, 0)"`, why: "return a // b, a % b renvoie un tuple de deux valeurs. (La fonction divmod fait la même chose.)" },
        { t: "py", q: "Écris `mention(note)` : `\"ajourné\"` sous 10, `\"passable\"` sous 12, `\"bien\"` sous 16, `\"très bien\"` sinon. Utilise des `return` anticipés (sans `elif`).", start: `def mention(note):\n    pass\n`, sol: `def mention(note):\n    if note < 10:\n        return "ajourné"\n    if note < 12:\n        return "passable"\n    if note < 16:\n        return "bien"\n    return "très bien"`, tests: `assert mention(8) == "ajourné", "mention(8) doit renvoyer 'ajourné'"\nassert mention(10) == "passable", "mention(10) doit renvoyer 'passable'"\nassert mention(15.5) == "bien", "mention(15.5) doit renvoyer 'bien'"\nassert mention(16) == "très bien", "mention(16) doit renvoyer 'très bien'"`, ban: ["elif"], why: "Chaque return sort de la fonction : pas besoin de elif ni de else." },
      ],
    },
    {
      id: "j6-args",
      title: "*args et **kwargs",
      learn: [
        "`def somme(*nombres):` accepte **n'importe quel nombre** d'arguments positionnels, rangés dans le **tuple** `nombres`. C'est ainsi que `print` accepte autant de valeurs qu'on veut.",
        "`def fiche(**infos):` accepte n'importe quels arguments **nommés**, rangés dans le **dictionnaire** `infos`.",
        "À l'appel, `*` et `**` font l'inverse : ils **déballent** une liste ou un dict en arguments : `somme(*[1, 2, 3])`, `fiche(**{\"nom\": \"Ana\"})`.",
      ],
      code: `def somme(*nombres):
    total = 0
    for n in nombres:
        total += n
    return total

print(somme(), somme(4), somme(1, 2, 3))
print(somme(*[10, 20, 30]))

def fiche(**infos):
    for cle, valeur in infos.items():
        print(f"{cle} = {valeur}")

fiche(nom="Ana", age=19)`,
      retiens: "*args reçoit un tuple d'arguments, **kwargs un dict d'arguments nommés.",
      keys: [
        ["*args", "Paramètre qui reçoit tous les arguments positionnels restants dans un tuple."],
        ["**kwargs", "Paramètre qui reçoit tous les arguments nommés restants dans un dict."],
      ],
      ex: [
        { t: "qcm", code: `def f(*a):\n    return a\n\nprint(f(1, 2))`, q: "Prédis l'affichage.", o: ["`(1, 2)`", "`[1, 2]`", "`1 2`", "`3`"], a: 0, why: "*a range les arguments dans un tuple." },
        { t: "qcm", code: `def f(**k):\n    return k\n\nprint(f(x=1))`, q: "Prédis l'affichage.", o: ["`{'x': 1}`", "`(('x', 1),)`", "`x=1`", "`1`"], a: 0, why: "**k range les arguments nommés dans un dictionnaire." },
        { t: "py", q: "Écris `moyenne(*notes)` qui renvoie la moyenne de toutes les notes données, ou `None` si aucune n'est donnée.", start: `def moyenne(*notes):\n    pass\n`, sol: `def moyenne(*notes):\n    if not notes:\n        return None\n    return sum(notes) / len(notes)`, tests: `assert moyenne(10, 20) == 15, "moyenne(10, 20) doit renvoyer 15"\nassert moyenne(12) == 12, "moyenne(12) doit renvoyer 12"\nassert moyenne() is None, "moyenne() sans argument doit renvoyer None"`, need: ["*notes"], why: "notes est un tuple : vide (donc faux) quand aucun argument n'est donné." },
      ],
    },
    {
      id: "j6-lambda",
      title: "Fonctions comme valeurs et lambda",
      learn: [
        "En Python, une fonction est une **valeur** comme une autre : on peut la ranger dans une variable, la mettre dans une liste, la **passer en argument**. Sans parenthèses, `carre` désigne la fonction ; avec, `carre(3)` l'appelle.",
        "C'est ce qu'on fait avec `sorted(mots, key=len)` : on donne la fonction `len` à `sorted`, qui l'appelle sur chaque élément.",
        "`lambda x: expression` crée une **petite fonction anonyme** en une ligne, idéale pour `key=` : `sorted(eleves, key=lambda e: e[1])` trie des tuples selon leur 2e élément. Au-delà d'une expression simple, on écrit un vrai `def`.",
      ],
      code: `def carre(x):
    return x * x

f = carre
print(f(5))
print(list(map(carre, [1, 2, 3])))

eleves = [("Ana", 14), ("Léo", 11), ("Zoé", 17)]
print(sorted(eleves, key=lambda e: e[1]))
print(max(eleves, key=lambda e: e[1]))`,
      retiens: "Une fonction est une valeur : on la passe sans parenthèses. lambda x: expr = petite fonction en une ligne.",
      keys: [
        ["lambda", "Fonction anonyme d'une seule expression : lambda x: x * 2."],
        ["key=", "Fonction donnée à sorted, min, max pour choisir le critère."],
      ],
      ex: [
        { t: "qcm", code: `f = lambda x, y: x * y\nprint(f(3, 4))`, q: "Prédis l'affichage.", o: ["`12`", "`7`", "`34`", "Une erreur TypeError"], a: 0, why: "lambda x, y: x * y est une fonction à deux paramètres." },
        { t: "qcm", code: `print(sorted(["bb", "a", "ccc"], key=lambda s: -len(s)))`, q: "Prédis l'affichage.", o: ["`['a', 'bb', 'ccc']`", "`['ccc', 'bb', 'a']`", "`['bb', 'a', 'ccc']`", "Une erreur TypeError"], a: 1, why: "La clé est l'opposé de la longueur : les plus longues ont la plus petite clé." },
        { t: "qcm", q: "Dans `sorted(l, key=len)`, pourquoi pas `key=len()` ?", o: ["C'est pareil", "len() appellerait la fonction tout de suite (et planterait) : on doit passer la fonction elle-même", "len n'est pas une fonction", "Il faut key=\"len\""], a: 1, why: "Sans parenthèses, on transmet la fonction ; sorted l'appellera sur chaque élément." },
        { t: "py", q: "`produits` est une liste de tuples `(nom, prix)`. Crée `moins_cher`, le **nom** du produit le moins cher, avec `min` et une `lambda`.", start: `produits = [("stylo", 1.5), ("cahier", 2.75), ("gomme", 0.8), ("règle", 1.2)]\n`, sol: `produits = [("stylo", 1.5), ("cahier", 2.75), ("gomme", 0.8), ("règle", 1.2)]\nmoins_cher = min(produits, key=lambda p: p[1])[0]\nprint(moins_cher)`, tests: `assert moins_cher == "gomme", "moins_cher doit valoir 'gomme'"`, need: ["lambda", "min("], why: "min avec key compare les prix ; [0] extrait le nom du tuple trouvé." },
      ],
    },
    {
      id: "j6-doc",
      title: "Docstrings et annotations de type",
      learn: [
        "Une **docstring** est une chaîne entre triples guillemets placée **juste sous le `def`** : elle explique ce que fait la fonction, ses paramètres et ce qu'elle renvoie. `help(f)` l'affiche, et les éditeurs la montrent au survol.",
        "Les **annotations de type** indiquent les types attendus : `def moyenne(notes: list[float]) -> float:`. Python **ne les vérifie pas** à l'exécution ; elles servent à la lecture et aux outils (éditeur, mypy).",
        "Un code professionnel lisible : noms clairs, une docstring courte, des annotations. C'est ce que tu croiseras dans les vrais projets.",
      ],
      code: `def moyenne(notes: list[float]) -> float:
    """Renvoie la moyenne des notes (la liste ne doit pas être vide)."""
    return sum(notes) / len(notes)

print(moyenne([12, 15]))
print(moyenne.__doc__)

def f(x: int) -> int:
    return x * 2

print(f("ha"))   # les annotations ne sont pas vérifiées`,
      retiens: "Docstring sous le def pour expliquer ; annotations pour documenter les types (non vérifiées).",
      keys: [
        ["Docstring", "Chaîne \"\"\"...\"\"\" sous le def qui documente la fonction."],
        ["Annotation de type", "def f(x: int) -> str : types attendus, non vérifiés à l'exécution."],
      ],
      ex: [
        { t: "qcm", code: `def f(x: int) -> int:\n    return x * 2\n\nprint(f("ab"))`, q: "Prédis ce qui se passe.", o: ["Une erreur TypeError", "`abab`", "`None`", "Une erreur SyntaxError"], a: 1, why: "Python ne vérifie pas les annotations : \"ab\" * 2 donne \"abab\"." },
        { t: "qcm", q: "Où se place la docstring d'une fonction ?", o: ["Au-dessus du def", "Comme première instruction du corps, juste sous le def", "Après le return", "Dans un commentaire #"], a: 1, why: "C'est la première instruction du corps : Python la range dans f.__doc__." },
        { t: "py", q: "Écris `celsius_vers_fahrenheit(c: float) -> float` avec une **docstring**, qui renvoie `c * 9 / 5 + 32`.", start: ``, sol: `def celsius_vers_fahrenheit(c: float) -> float:\n    """Convertit une température de degrés Celsius en degrés Fahrenheit."""\n    return c * 9 / 5 + 32`, tests: `assert celsius_vers_fahrenheit(0) == 32, "0 °C = 32 °F"\nassert celsius_vers_fahrenheit(100) == 212, "100 °C = 212 °F"\nassert celsius_vers_fahrenheit.__doc__, "ajoute une docstring sous le def"`, need: ["->", ": float"], why: "La docstring et les annotations ne changent pas le calcul, mais rendent la fonction lisible." },
      ],
    },
    {
      id: "j6-recursivite",
      title: "La récursivité",
      learn: [
        "Une fonction **récursive** s'appelle elle-même sur un problème **plus petit**. Elle a toujours deux parties : un **cas de base** qui s'arrête sans appel récursif, et un **cas récursif** qui se rapproche du cas de base.",
        "Exemple : `factorielle(n) = n × factorielle(n - 1)`, avec `factorielle(0) = 1` comme cas de base. Sans cas de base, les appels ne s'arrêtent jamais : `RecursionError` (environ 1000 niveaux).",
        "La récursivité est naturelle pour les structures imbriquées (dossiers, arbres). Pour une simple répétition, une boucle reste souvent plus simple.",
      ],
      code: `def factorielle(n):
    if n == 0:              # cas de base
        return 1
    return n * factorielle(n - 1)   # cas récursif

print(factorielle(5))

def somme_chiffres(n):
    if n < 10:
        return n
    return n % 10 + somme_chiffres(n // 10)

print(somme_chiffres(2026))`,
      retiens: "Récursivité = cas de base + appel sur un problème plus petit.",
      keys: [
        ["Récursivité", "Fonction qui s'appelle elle-même sur un cas plus petit."],
        ["Cas de base", "Cas résolu directement, qui arrête la récursion."],
        ["RecursionError", "Trop d'appels imbriqués : cas de base manquant ou jamais atteint."],
      ],
      ex: [
        { t: "qcm", code: `def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(4))`, q: "Prédis l'affichage.", o: ["`10`", "`4`", "`24`", "`0`"], a: 0, why: "4 + 3 + 2 + 1 + 0 = 10." },
        { t: "qcm", code: `def f(n):\n    return n * f(n - 1)\n\nprint(f(3))`, q: "Prédis ce qui se passe.", o: ["`6`", "`0`", "Une erreur RecursionError", "`3`"], a: 2, why: "Pas de cas de base : les appels continuent (3, 2, 1, 0, -1…) jusqu'à la limite de Python." },
        { t: "fill", q: "Le cas qui arrête une fonction récursive s'appelle le cas de ___.", a: ["base"], why: "Sans cas de base, la récursion ne s'arrête jamais." },
        { t: "py", q: "Écris `puissance(x, n)` **récursive** (sans `**` ni boucle) : x à la puissance n, pour n ≥ 0.", start: `def puissance(x, n):\n    pass\n`, sol: `def puissance(x, n):\n    if n == 0:\n        return 1\n    return x * puissance(x, n - 1)`, tests: `assert puissance(2, 10) == 1024, "puissance(2, 10) doit renvoyer 1024"\nassert puissance(5, 0) == 1, "puissance(5, 0) doit renvoyer 1"\nassert puissance(3, 3) == 27, "puissance(3, 3) doit renvoyer 27"`, ban: ["**", "for ", "while "], why: "Cas de base : x⁰ = 1. Cas récursif : xⁿ = x × xⁿ⁻¹." },
      ],
    },
  ],
});
