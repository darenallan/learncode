/* Jour 5 · Dictionnaires et ensembles : clés/valeurs, get, parcours, compter, imbrication,
   compréhensions de dict, sets et opérations, choisir sa structure.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j5",
  label: "Jour 5",
  title: "Dictionnaires et ensembles",
  summary: "Associer des clés à des valeurs, lire sans erreur avec get, parcourir avec items, compter des occurrences, structurer des données imbriquées, utiliser les ensembles et choisir la bonne structure.",
  bricks: [
    {
      id: "j5-dict",
      title: "Créer et lire un dictionnaire",
      learn: [
        "**Pense à un vrai dictionnaire** : on cherche un mot (la **clé**) pour trouver sa définition (la **valeur**). En Python : `ages = {\"Ana\": 19, \"Léo\": 22}`, et `ages[\"Ana\"]` donne `19`. On cherche par nom, pas par position.",
        "Une clé absente donne une `KeyError`. Pour vérifier avant : `\"Ana\" in ages` (le `in` regarde les **clés**, pas les valeurs).",
        "Chaque clé est **unique** (la répéter écrase l'ancienne valeur) et ne doit pas pouvoir changer : texte, nombre, tuple. Une liste ne peut pas être une clé. Le dictionnaire garde l'ordre dans lequel on a ajouté les clés.",
      ],
      code: `ages = {"Ana": 19, "Léo": 22, "Zoé": 17}
print(ages["Léo"])
print("Ana" in ages, 19 in ages)
print(len(ages))
vide = {}
print(vide, type(vide))`,
      retiens: "d[cle] lit la valeur ; une clé absente donne KeyError ; in teste les clés.",
      keys: [
        ["Dictionnaire", "Ensemble de paires clé → valeur : {\"Ana\": 19}."],
        ["Clé", "Identifiant unique et immuable d'une valeur dans un dict."],
        ["KeyError", "Erreur levée quand on lit une clé absente."],
      ],
      ex: [
        { t: "qcm", code: `d = {"a": 1, "b": 2}\nprint(d["b"])`, q: "Prédis l'affichage.", o: ["`2`", "`b`", "`1`", "`('b', 2)`"], a: 0, why: "On lit la valeur associée à la clé \"b\"." },
        { t: "qcm", code: `d = {"a": 1}\nprint(d["z"])`, q: "Prédis ce qui se passe.", o: ["`None`", "`0`", "Une erreur KeyError", "Une erreur IndexError"], a: 2, why: "La clé \"z\" n'existe pas : KeyError. La méthode get permet d'éviter l'erreur (brique suivante)." },
        { t: "qcm", code: `d = {"x": 10}\nprint(10 in d)`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "Une erreur TypeError", "`10`"], a: 1, why: "in teste les clés. 10 est une valeur, pas une clé. Pour les valeurs : 10 in d.values()." },
        { t: "qcm", code: `d = {"a": 1, "a": 2}\nprint(d)`, q: "Prédis l'affichage.", o: ["`{'a': 1, 'a': 2}`", "`{'a': 2}`", "`{'a': 1}`", "Une erreur KeyError"], a: 1, why: "Une clé est unique : la seconde valeur écrase la première." },
        { t: "py", q: "Crée le dictionnaire `capitales` : France → Paris, Italie → Rome, Japon → Tokyo. Affiche la capitale du Japon en la lisant dans le dictionnaire.", start: ``, sol: `capitales = {"France": "Paris", "Italie": "Rome", "Japon": "Tokyo"}\nprint(capitales["Japon"])`, tests: `assert capitales == {"France": "Paris", "Italie": "Rome", "Japon": "Tokyo"}, "capitales n'a pas le bon contenu"`, out: "Tokyo", why: "Clés = pays, valeurs = capitales." },
      ],
    },
    {
      id: "j5-modifier",
      title: "Ajouter, modifier, supprimer ; get",
      learn: [
        "`d[cle] = valeur` **ajoute** la clé si elle n'existe pas, ou **remplace** sa valeur sinon. `del d[cle]` supprime ; `d.pop(cle)` supprime et te rend la valeur.",
        "`d.get(cle)` lit **sans risque** : il renvoie `None` si la clé n'existe pas, au lieu d'une erreur. `d.get(cle, defaut)` renvoie `defaut` à la place.",
        "`d.update(autre)` ajoute ou remplace toutes les paires d'un autre dictionnaire.",
      ],
      code: `stock = {"pommes": 10, "poires": 4}
stock["kiwis"] = 7
stock["pommes"] = 8
del stock["poires"]
print(stock)
print(stock.get("bananes"), stock.get("bananes", 0))
stock.update({"kiwis": 9, "figues": 2})
print(stock)`,
      retiens: "d[k] = v ajoute ou remplace ; d.get(k, defaut) lit sans KeyError.",
      keys: [["get()", "d.get(cle, defaut) : la valeur si la clé existe, sinon defaut (None par défaut)."]],
      ex: [
        { t: "qcm", code: `d = {"a": 1}\nd["a"] = 5\nd["b"] = 2\nprint(d)`, q: "Prédis l'affichage.", o: ["`{'a': 5, 'b': 2}`", "`{'a': 1, 'a': 5, 'b': 2}`", "`{'a': 1, 'b': 2}`", "Une erreur KeyError"], a: 0, why: "\"a\" existe : remplacée. \"b\" n'existe pas : ajoutée." },
        { t: "qcm", code: `d = {"a": 1}\nprint(d.get("z", "inconnu"))`, q: "Prédis l'affichage.", o: ["`None`", "`inconnu`", "Une erreur KeyError", "`z`"], a: 1, why: "La clé est absente : get renvoie la valeur par défaut fournie." },
        { t: "fill", q: "Pour lire `d[\"x\"]` sans risquer de `KeyError`, on écrit `d.___(\"x\")`.", a: ["get"], why: "get renvoie None (ou la valeur par défaut) si la clé manque." },
        { t: "py", q: "Panier : ajoute 2 au nombre de `\"pommes\"` (qui existe) et 3 `\"citrons\"` (qui n'existe pas encore), **avec get** pour que le même code marche dans les deux cas.", start: `panier = {"pommes": 4, "lait": 1}\n`, sol: `panier = {"pommes": 4, "lait": 1}\npanier["pommes"] = panier.get("pommes", 0) + 2\npanier["citrons"] = panier.get("citrons", 0) + 3\nprint(panier)`, tests: `assert panier == {"pommes": 6, "lait": 1, "citrons": 3}, "panier doit valoir {'pommes': 6, 'lait': 1, 'citrons': 3}"`, need: ["get("], why: "get(cle, 0) donne 0 quand la clé manque : on peut toujours ajouter." },
      ],
    },
    {
      id: "j5-parcourir",
      title: "Parcourir un dictionnaire",
      learn: [
        "`for cle in d:` parcourt les **clés**. `d.keys()`, `d.values()` et `d.items()` donnent les clés, les valeurs, ou les **paires** `(cle, valeur)`.",
        "La forme la plus utile : `for cle, valeur in d.items():`, qui déballe chaque paire.",
        "Pour trier l'affichage : `sorted(d)` donne les clés triées ; `sorted(d.items(), key=lambda p: p[1])` trie par valeur (`lambda` est expliqué au jour 6).",
      ],
      code: `notes = {"Ana": 14, "Léo": 11, "Zoé": 17}
for nom in notes:
    print(nom, end=" ")
print()
for nom, note in notes.items():
    print(f"{nom} : {note}")
print(list(notes.values()), sum(notes.values()))`,
      retiens: "for cle, valeur in d.items() parcourt les paires.",
      keys: [["items()", "Les paires (clé, valeur) d'un dictionnaire."]],
      ex: [
        { t: "qcm", code: `d = {"x": 1, "y": 2}\nfor k in d:\n    print(k, end=" ")`, q: "Prédis l'affichage.", o: ["`x y`", "`1 2`", "`('x', 1) ('y', 2)`", "`x 1 y 2`"], a: 0, why: "Parcourir un dict donne ses clés." },
        { t: "qcm", code: `d = {"x": 1, "y": 2}\nprint(sum(d.values()))`, q: "Prédis l'affichage.", o: ["`3`", "`xy`", "Une erreur TypeError", "`2`"], a: 0, why: "values() donne 1 et 2 ; leur somme vaut 3." },
        { t: "py", q: "Affiche chaque produit et son prix au format `pain : 1.10 €`, une ligne par produit, avec `items()`.", start: `prix = {"pain": 1.1, "lait": 0.95, "beurre": 2.4}\n`, sol: `prix = {"pain": 1.1, "lait": 0.95, "beurre": 2.4}\nfor produit, p in prix.items():\n    print(f"{produit} : {p:.2f} €")`, out: "pain : 1.10 €\nlait : 0.95 €\nbeurre : 2.40 €", need: ["items()"], why: "items() donne les paires ; on les déballe dans le for." },
        { t: "py", q: "Trouve dans `meilleur` le nom de l'élève qui a la meilleure note, en parcourant `notes.items()`.", start: `notes = {"Ana": 14, "Léo": 11, "Zoé": 17, "Tom": 15}\n`, sol: `notes = {"Ana": 14, "Léo": 11, "Zoé": 17, "Tom": 15}\nmeilleur = None\nfor nom, note in notes.items():\n    if meilleur is None or note > notes[meilleur]:\n        meilleur = nom\nprint(meilleur)`, tests: `assert meilleur == "Zoé", "meilleur doit valoir 'Zoé'"`, need: ["items()"], why: "Même schéma que le maximum, en gardant la clé. (Version courte : max(notes, key=notes.get).)" },
      ],
    },
    {
      id: "j5-compter",
      title: "Compter avec un dictionnaire",
      learn: [
        "**Pense à un tableau de votes** : chaque candidat a sa case, et on ajoute un bâton à chaque voix. Le dictionnaire fait pareil : chaque élément est une clé, sa valeur est son nombre d'apparitions.",
        "La formule à retenir : `compte[x] = compte.get(x, 0) + 1`. Elle marche pour les lettres d'un texte, les mots, les votes, les catégories…",
        "Python propose aussi `collections.Counter`, qui fait tout en une ligne (avec `most_common()` pour le classement). Mais il faut savoir l'écrire à la main.",
      ],
      code: `votes = ["oui", "non", "oui", "blanc", "oui", "non"]
compte = {}
for v in votes:
    compte[v] = compte.get(v, 0) + 1
print(compte)

from collections import Counter
print(Counter(votes).most_common(1))`,
      retiens: "compte[x] = compte.get(x, 0) + 1 : le schéma pour compter.",
      keys: [["Counter", "collections.Counter : dictionnaire spécialisé dans le comptage."]],
      ex: [
        { t: "qcm", code: `c = {}\nfor l in "abca":\n    c[l] = c.get(l, 0) + 1\nprint(c)`, q: "Prédis l'affichage.", o: ["`{'a': 2, 'b': 1, 'c': 1}`", "`{'a': 1, 'b': 1, 'c': 1}`", "`{'abca': 1}`", "`[2, 1, 1]`"], a: 0, why: "a apparaît deux fois, b et c une fois. L'ordre est celui de la première apparition." },
        { t: "qcm", q: "Pourquoi `c[l] += 1` seul plante au premier passage d'une lettre ?", o: ["+= n'existe pas pour les dict", "La clé n'existe pas encore : KeyError", "Il faut une liste", "Ça ne plante pas"], a: 1, why: "c[l] += 1 lit d'abord c[l], qui n'existe pas. get(l, 0) évite le problème." },
        { t: "py", q: "Compte dans le dictionnaire `freq` le nombre d'occurrences de chaque **mot** de `texte` (en minuscules).", start: `texte = "Le chat voit le chien et le chat fuit"\n`, sol: `texte = "Le chat voit le chien et le chat fuit"\nfreq = {}\nfor mot in texte.lower().split():\n    freq[mot] = freq.get(mot, 0) + 1\nprint(freq)`, tests: `assert freq == {"le": 3, "chat": 2, "voit": 1, "chien": 1, "et": 1, "fuit": 1}, "mauvais comptage : 'le' doit valoir 3 et 'chat' 2"`, need: ["split", "get("], ban: ["Counter"], why: "lower() d'abord, sinon « Le » et « le » seraient deux mots différents." },
      ],
    },
    {
      id: "j5-imbrication",
      title: "Données imbriquées",
      learn: [
        "Les vraies données mélangent les structures : une **liste de dictionnaires** (une fiche par élève, comme un tableau ou un fichier JSON), un **dictionnaire de listes** (les notes de chaque élève)…",
        "On y accède en enchaînant les crochets : `eleves[0][\"nom\"]` (le 1er élève, son nom), `notes[\"Ana\"][-1]` (la dernière note d'Ana).",
        "Pour ne pas se perdre, demande-toi à chaque étage : « c'est une liste (on utilise une **position**) ou un dictionnaire (on utilise une **clé**) ? »",
      ],
      code: `eleves = [
    {"nom": "Ana", "notes": [14, 16]},
    {"nom": "Léo", "notes": [9, 12, 11]},
]
print(eleves[1]["nom"], eleves[1]["notes"][0])
for e in eleves:
    moyenne = sum(e["notes"]) / len(e["notes"])
    print(f"{e['nom']} : {moyenne:.1f}")`,
      retiens: "À chaque niveau : liste → index, dictionnaire → clé.",
      ex: [
        { t: "qcm", code: `d = {"a": [1, 2, 3], "b": [4]}\nprint(d["a"][-1])`, q: "Prédis l'affichage.", o: ["`3`", "`[1, 2, 3]`", "`4`", "Une erreur KeyError"], a: 0, why: "d[\"a\"] est la liste [1, 2, 3], et son dernier élément est 3." },
        { t: "qcm", code: `l = [{"x": 1}, {"x": 2}]\nprint(l[1]["x"])`, q: "Prédis l'affichage.", o: ["`2`", "`1`", "`{'x': 2}`", "Une erreur TypeError"], a: 0, why: "l[1] est le dictionnaire {\"x\": 2}, puis on lit sa clé \"x\"." },
        { t: "py", q: "`films` est une liste de dictionnaires. Crée `titres_recents` : la liste des titres des films sortis **après 2010**.", start: `films = [\n    {"titre": "Inception", "annee": 2010},\n    {"titre": "Parasite", "annee": 2019},\n    {"titre": "Amélie", "annee": 2001},\n    {"titre": "Dune", "annee": 2021},\n]\n`, sol: `films = [\n    {"titre": "Inception", "annee": 2010},\n    {"titre": "Parasite", "annee": 2019},\n    {"titre": "Amélie", "annee": 2001},\n    {"titre": "Dune", "annee": 2021},\n]\ntitres_recents = [f["titre"] for f in films if f["annee"] > 2010]\nprint(titres_recents)`, tests: `assert titres_recents == ["Parasite", "Dune"], "titres_recents doit valoir ['Parasite', 'Dune']"`, why: "2010 n'est pas « après 2010 » : Inception est exclu." },
        { t: "py", q: "`notes` associe chaque élève à la liste de ses notes. Crée `moyennes` : un dictionnaire élève → moyenne (arrondie à 1 décimale avec `round`).", start: `notes = {"Ana": [14, 16, 15], "Léo": [9, 12], "Zoé": [18, 17, 19, 20]}\n`, sol: `notes = {"Ana": [14, 16, 15], "Léo": [9, 12], "Zoé": [18, 17, 19, 20]}\nmoyennes = {}\nfor nom, liste in notes.items():\n    moyennes[nom] = round(sum(liste) / len(liste), 1)\nprint(moyennes)`, tests: `assert moyennes == {"Ana": 15.0, "Léo": 10.5, "Zoé": 18.5}, "moyennes attendues : Ana 15.0, Léo 10.5, Zoé 18.5"`, why: "Pour chaque paire (nom, liste), on calcule la moyenne de la liste." },
      ],
    },
    {
      id: "j5-comprehension-dict",
      title: "Les compréhensions de dictionnaire",
      learn: [
        "Comme pour les listes, on peut fabriquer un dictionnaire en une ligne : `{cle: valeur for x in sequence}`. `{x: x ** 2 for x in range(4)}` → `{0: 0, 1: 1, 2: 4, 3: 9}`.",
        "Avec un filtre : `{k: v for k, v in d.items() if v >= 10}`. Pour **inverser** clés et valeurs : `{v: k for k, v in d.items()}` (si les valeurs sont toutes différentes).",
        "`dict(zip(cles, valeurs))` fabrique aussi un dictionnaire à partir de deux listes.",
      ],
      code: `carres = {x: x ** 2 for x in range(1, 5)}
print(carres)
notes = {"Ana": 14, "Léo": 8, "Zoé": 17}
print({n: v for n, v in notes.items() if v >= 10})
print({v: k for k, v in {"un": 1, "deux": 2}.items()})
print(dict(zip(["a", "b"], [1, 2])))`,
      retiens: "{k: v for … in … if …} : construire ou filtrer un dict en une ligne.",
      ex: [
        { t: "qcm", code: `print({c: len(c) for c in ["ab", "cde"]})`, q: "Prédis l'affichage.", o: ["`{'ab': 2, 'cde': 3}`", "`[2, 3]`", "`{2: 'ab', 3: 'cde'}`", "`{'ab', 'cde'}`"], a: 0, why: "Chaque mot devient une clé, sa longueur la valeur." },
        { t: "qcm", code: `d = {"a": 1, "b": 1}\nprint({v: k for k, v in d.items()})`, q: "Prédis l'affichage.", o: ["`{1: 'a', 1: 'b'}`", "`{1: 'b'}`", "`{1: 'a'}`", "Une erreur KeyError"], a: 1, why: "Deux clés identiques (1) : la dernière écrase la première. Inverser n'est sûr que si les valeurs sont uniques." },
        { t: "py", q: "En **une compréhension**, crée `prix_ttc` à partir de `prix_ht` : chaque prix multiplié par 1.2 et arrondi à 2 décimales.", start: `prix_ht = {"stylo": 1.5, "cahier": 2.75, "sac": 25.0}\n`, sol: `prix_ht = {"stylo": 1.5, "cahier": 2.75, "sac": 25.0}\nprix_ttc = {k: round(v * 1.2, 2) for k, v in prix_ht.items()}\nprint(prix_ttc)`, tests: `assert prix_ttc == {"stylo": 1.8, "cahier": 3.3, "sac": 30.0}, "prix_ttc attendu : stylo 1.8, cahier 3.3, sac 30.0"`, need: ["for", "{"], ban: ["prix_ttc[", "prix_ttc = {}"], why: "{k: round(v * 1.2, 2) for k, v in prix_ht.items()}." },
      ],
    },
    {
      id: "j5-set",
      title: "Les ensembles (set)",
      learn: [
        "**Pense à une collection d'autocollants** : chaque modèle n'y est qu'une fois, et l'ordre n'a pas d'importance. Un **ensemble** (`set`) est ça : `{1, 2, 3}`, **sans doublons**, **sans ordre**.",
        "`set(liste)` supprime d'un coup les doublons d'une liste. Et `x in s` est **très rapide**, même sur un énorme ensemble. On ajoute avec `s.add(x)`, on retire avec `s.discard(x)` (pas d'erreur si absent).",
        "Pièges : `{}` est un **dictionnaire** vide ; l'ensemble vide s'écrit `set()`. Et un ensemble n'a pas de positions : `s[0]` donne une `TypeError`.",
      ],
      code: `l = [3, 1, 3, 2, 1, 3]
s = set(l)
print(s, len(s))
s.add(5)
s.discard(42)
print(3 in s, s)
print(type({}), type(set()))
print(sorted(set("abracadabra")))`,
      retiens: "set : pas de doublons, pas d'ordre, in très rapide. Vide : set(), pas {}.",
      keys: [
        ["Ensemble (set)", "Collection sans doublons et sans ordre : {1, 2, 3}."],
        ["set()", "Ensemble vide ({} est un dictionnaire vide)."],
      ],
      ex: [
        { t: "qcm", code: `print(len(set([1, 1, 2, 2, 2, 3])))`, q: "Prédis l'affichage.", o: ["`6`", "`3`", "`1`", "`2`"], a: 1, why: "Les doublons disparaissent : il reste {1, 2, 3}." },
        { t: "qcm", code: `print(type({}))`, q: "Prédis l'affichage.", o: ["`<class 'set'>`", "`<class 'dict'>`", "`<class 'list'>`", "`<class 'tuple'>`"], a: 1, why: "{} est le dictionnaire vide. L'ensemble vide s'écrit set()." },
        { t: "qcm", code: `s = {10, 20}\nprint(s[0])`, q: "Prédis ce qui se passe.", o: ["`10`", "`20`", "Une erreur TypeError", "Une erreur IndexError"], a: 2, why: "Un set n'a pas d'ordre, donc pas d'index : TypeError." },
        { t: "py", q: "Crée `nb_villes` : le nombre de villes **différentes** dans `visites`, avec un ensemble.", start: `visites = ["Lyon", "Paris", "Lyon", "Nice", "Paris", "Lyon", "Brest"]\n`, sol: `visites = ["Lyon", "Paris", "Lyon", "Nice", "Paris", "Lyon", "Brest"]\nnb_villes = len(set(visites))\nprint(nb_villes)`, tests: `assert nb_villes == 4, "il y a 4 villes différentes"`, need: ["set("], why: "set() élimine les doublons ; len() compte ce qui reste." },
      ],
    },
    {
      id: "j5-ensembles-operations",
      title: "Opérations sur les ensembles",
      learn: [
        "Les ensembles font les opérations des maths, comme les cercles qui se chevauchent : **union** `a | b` (dans l'un ou l'autre), **intersection** `a & b` (dans les deux), **différence** `a - b` (dans a, pas dans b), **différence symétrique** `a ^ b` (dans un seul des deux).",
        "`a <= b` répond à « a est-il entièrement dans b ? ».",
        "Usage typique : trouver ce que deux listes ont en commun, ce qui manque, comparer deux groupes.",
      ],
      code: `info = {"Ana", "Léo", "Zoé", "Tom"}
maths = {"Léo", "Tom", "Inès"}
print(sorted(info & maths))
print(sorted(info | maths))
print(sorted(info - maths))
print(sorted(info ^ maths))
print({"Léo"} <= maths)`,
      retiens: "| union, & intersection, - différence, ^ l'un ou l'autre mais pas les deux.",
      keys: [
        ["Union |", "Éléments présents dans au moins un des ensembles."],
        ["Intersection &", "Éléments présents dans les deux ensembles."],
        ["Différence -", "Éléments du premier absents du second."],
      ],
      ex: [
        { t: "qcm", code: `print({1, 2, 3} & {2, 3, 4})`, q: "Prédis l'affichage.", o: ["`{2, 3}`", "`{1, 2, 3, 4}`", "`{1, 4}`", "`{1}`"], a: 0, why: "& garde les éléments communs." },
        { t: "qcm", code: `print({1, 2, 3} - {2, 3, 4})`, q: "Prédis l'affichage.", o: ["`{1}`", "`{4}`", "`{1, 4}`", "`{2, 3}`"], a: 0, why: "Dans le premier mais pas dans le second : seulement 1." },
        { t: "fill", q: "L'opérateur d'**union** de deux ensembles est ___.", a: ["|"], why: "| = union, & = intersection." },
        { t: "py", q: "Crée `a_inviter` : la liste **triée** des amis de Lina qui ne sont **pas** amis de Max (différence d'ensembles).", start: `amis_lina = ["Ana", "Léo", "Zoé", "Tom", "Inès"]\namis_max = ["Léo", "Inès", "Paul"]\n`, sol: `amis_lina = ["Ana", "Léo", "Zoé", "Tom", "Inès"]\namis_max = ["Léo", "Inès", "Paul"]\na_inviter = sorted(set(amis_lina) - set(amis_max))\nprint(a_inviter)`, tests: `assert a_inviter == ["Ana", "Tom", "Zoé"], "a_inviter doit valoir ['Ana', 'Tom', 'Zoé']"`, need: ["set(", "-"], why: "On convertit en ensembles, on fait la différence, puis sorted() renvoie une liste triée." },
      ],
    },
    {
      id: "j5-choisir",
      title: "Choisir la bonne structure",
      learn: [
        "**Liste** : une suite **ordonnée**, avec doublons, qu'on modifie (une file d'attente, des notes). **Tuple** : une suite **figée** (des coordonnées). **Dictionnaire** : on retrouve par **nom** (un annuaire, un stock, des compteurs). **Ensemble** : chaque élément **une seule fois**, et des tests « est-il dedans ? » rapides.",
        "Modifiables : `list`, `dict`, `set`. Figés : `str`, `int`, `float`, `bool`, `tuple`. Seuls les objets figés peuvent être **clés de dictionnaire** ou **éléments d'un ensemble**.",
        "Les bonnes questions : « je retrouve une donnée par sa **position** ou par un **nom** ? Les doublons ont-ils un sens ? Doit-elle changer ? »",
      ],
      code: `coord = (48.85, 2.35)              # tuple : fixe
courses = ["pain", "lait", "pain"]    # liste : ordre, doublons
stock = {"pain": 3, "lait": 1}        # dict : accès par nom
vus = set(courses)                    # set : unicité
print(coord, courses, stock, sorted(vus))
positions = {(0, 0): "départ", (2, 3): "trésor"}
print(positions[(2, 3)])`,
      retiens: "Position → liste/tuple ; nom → dict ; unicité → set. Clés et éléments de set : immuables.",
      keys: [["Hashable", "Objet immuable utilisable comme clé de dict ou élément de set."]],
      ex: [
        { t: "qcm", q: "Tu veux associer chaque numéro d'étudiant à son nom et le retrouver vite. Quelle structure ?", o: ["Une liste", "Un tuple", "Un dictionnaire", "Un ensemble"], a: 2, why: "Accès par clé (le numéro) : c'est le rôle du dictionnaire." },
        { t: "qcm", code: `d = {[1, 2]: "a"}`, q: "Prédis ce qui se passe.", o: ["Un dict avec la clé [1, 2]", "Une erreur TypeError", "Une erreur KeyError", "Un set"], a: 1, why: "Une liste est mutable, donc pas hashable : elle ne peut pas être une clé. Un tuple (1, 2) marcherait." },
        { t: "qcm", q: "Quelle structure garde l'ordre ET les doublons ET se modifie ?", o: ["set", "tuple", "list", "dict"], a: 2, why: "Le tuple garde l'ordre et les doublons mais ne se modifie pas ; le set n'a ni ordre ni doublons." },
        { t: "py", q: "Construis `grille` : un dictionnaire dont les clés sont des tuples `(ligne, colonne)` pour ligne et colonne de 0 à 2, et la valeur `\".\"` partout (9 cases). Puis place `\"X\"` en `(1, 1)`.", start: ``, sol: `grille = {(l, c): "." for l in range(3) for c in range(3)}\ngrille[(1, 1)] = "X"\nprint(len(grille), grille[(1, 1)])`, tests: `assert len(grille) == 9, "grille doit avoir 9 cases"\nassert grille[(1, 1)] == "X", "la case (1, 1) doit valoir 'X'"\nassert grille[(0, 2)] == ".", "les autres cases doivent valoir '.'"`, why: "Un tuple est immuable : il peut servir de clé. Deux for dans la compréhension parcourent toutes les cases." },
      ],
    },
  ],
});
