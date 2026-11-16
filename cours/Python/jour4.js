/* Jour 4 · Listes et tuples : créer, modifier, supprimer, tranches, références et copies,
   recherche, tri, enumerate et zip, listes imbriquées, tuples, compréhensions.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j4",
  label: "Jour 4",
  title: "Listes et tuples",
  summary: "Ranger plusieurs valeurs dans une liste, la modifier, la trier, la parcourir avec enumerate et zip, comprendre les références, utiliser les tuples et écrire des compréhensions.",
  bricks: [
    {
      id: "j4-listes",
      title: "Créer une liste",
      learn: [
        "Une **liste** range plusieurs valeurs **dans un ordre** : `notes = [12, 15, 9]`. Elle s'écrit entre crochets, éléments séparés par des virgules. Elle peut mélanger les types, et être vide : `[]`.",
        "Comme une chaîne, c'est une **séquence** : `len(notes)`, `notes[0]`, `notes[-1]`, les tranches `notes[1:]` et `for n in notes:` fonctionnent pareil.",
        "`list(...)` convertit en liste : `list(\"abc\")` donne `['a', 'b', 'c']`, `list(range(4))` donne `[0, 1, 2, 3]`.",
      ],
      code: `notes = [12, 15, 9, 18]
print(notes, len(notes))
print(notes[0], notes[-1], notes[1:3])
vide = []
print(vide, len(vide))
print(list("abc"), list(range(4)))`,
      retiens: "Une liste est une séquence ordonnée entre crochets : index, tranches, len et for marchent.",
      keys: [["Liste", "Séquence ordonnée et modifiable de valeurs, écrite entre crochets."]],
      ex: [
        { t: "qcm", code: `fruits = ["pomme", "kiwi", "poire"]\nprint(fruits[1])`, q: "Prédis l'affichage.", o: ["`pomme`", "`kiwi`", "`poire`", "`['kiwi']`"], a: 1, why: "L'index 1 est le deuxième élément." },
        { t: "qcm", code: `print(len([1, [2, 3], 4]))`, q: "Prédis l'affichage.", o: ["`4`", "`3`", "`2`", "`5`"], a: 1, why: "Trois éléments : 1, la liste [2, 3] (qui compte pour un), et 4." },
        { t: "qcm", code: `l = [10, 20, 30]\nprint(l[1:])`, q: "Prédis l'affichage.", o: ["`[20, 30]`", "`20`", "`[10, 20]`", "`[20]`"], a: 0, why: "Une tranche de liste est une liste." },
        { t: "py", q: "Crée la liste `jours` des 5 jours de la semaine de travail (`\"lundi\"` à `\"vendredi\"`), puis affiche le premier et le dernier, séparés par un espace.", start: ``, sol: `jours = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"]\nprint(jours[0], jours[-1])`, tests: `assert jours == ["lundi", "mardi", "mercredi", "jeudi", "vendredi"], "jours doit contenir les 5 jours dans l'ordre, en minuscules"`, out: "lundi vendredi", why: "jours[-1] donne le dernier sans compter les éléments." },
      ],
    },
    {
      id: "j4-modifier",
      title: "Modifier une liste : ajouter",
      learn: [
        "Contrairement aux chaînes, une liste est **modifiable** (mutable). `l[0] = 99` remplace un élément.",
        "`l.append(x)` ajoute `x` **à la fin**. `l.insert(i, x)` insère `x` à la position `i`. `l.extend(autre)` ajoute **tous** les éléments d'une autre liste (comme `l += autre`).",
        "Ces méthodes **modifient la liste sur place** et renvoient `None`. Piège classique : `l = l.append(4)` détruit la liste (l vaut alors `None`).",
      ],
      code: `l = [1, 2, 3]
l[0] = 99
l.append(4)
l.insert(1, "x")
l.extend([5, 6])
print(l)
r = l.append(7)
print(r)`,
      retiens: "append ajoute un élément à la fin, extend en ajoute plusieurs ; elles modifient la liste et renvoient None.",
      keys: [
        ["Mutable", "Modifiable sur place (list, dict, set)."],
        ["append()", "Ajoute un élément à la fin de la liste."],
        ["extend()", "Ajoute tous les éléments d'une autre séquence."],
      ],
      ex: [
        { t: "qcm", code: `l = [1, 2]\nl.append([3, 4])\nprint(l)`, q: "Prédis l'affichage.", o: ["`[1, 2, 3, 4]`", "`[1, 2, [3, 4]]`", "`[[1, 2], [3, 4]]`", "Une erreur TypeError"], a: 1, why: "append ajoute UN élément : ici la liste [3, 4] entière. extend aurait donné [1, 2, 3, 4]." },
        { t: "qcm", code: `l = [1, 2]\nl = l.append(3)\nprint(l)`, q: "Prédis l'affichage.", o: ["`[1, 2, 3]`", "`None`", "`3`", "`[1, 2]`"], a: 1, why: "append modifie la liste et renvoie None : on vient d'écraser l avec None." },
        { t: "fill", q: "Pour ajouter `x` à la fin de la liste `l` : `l.___(x)`.", a: ["append"], why: "insert(i, x) pour une autre position." },
        { t: "py", q: "Pars d'une liste vide `carres` et, avec une boucle et `append`, remplis-la avec les carrés de 1 à 6. Affiche-la.", start: `carres = []\n`, sol: `carres = []\nfor i in range(1, 7):\n    carres.append(i ** 2)\nprint(carres)`, tests: `assert carres == [1, 4, 9, 16, 25, 36], "carres doit valoir [1, 4, 9, 16, 25, 36]"`, need: ["append"], why: "Le schéma « liste vide + append dans une boucle » est fondamental." },
      ],
    },
    {
      id: "j4-supprimer",
      title: "Retirer des éléments",
      learn: [
        "`l.pop()` retire et **renvoie** le dernier élément ; `l.pop(i)` celui d'index `i`. `l.remove(x)` retire la **première occurrence de la valeur** `x` (`ValueError` si absente). `del l[i]` supprime par index, sans rien renvoyer.",
        "Différence clé : `pop` et `del` travaillent par **position**, `remove` par **valeur**. `l.clear()` vide tout.",
        "Ne retire pas d'éléments d'une liste **pendant** que tu la parcours avec `for` : des éléments seraient sautés. Construis plutôt une nouvelle liste (compréhension, fin du jour).",
      ],
      code: `l = ["a", "b", "c", "b", "d"]
dernier = l.pop()
print(dernier, l)
l.remove("b")
print(l)
del l[0]
print(l)`,
      retiens: "pop(i) et del par position, remove(x) par valeur (la première trouvée).",
      keys: [
        ["pop()", "Retire et renvoie un élément (le dernier par défaut)."],
        ["remove(x)", "Retire la première occurrence de la valeur x."],
      ],
      ex: [
        { t: "qcm", code: `l = [5, 3, 5, 1]\nl.remove(5)\nprint(l)`, q: "Prédis l'affichage.", o: ["`[3, 1]`", "`[3, 5, 1]`", "`[5, 3, 1]`", "`[5, 3, 5]`"], a: 1, why: "remove ne retire que la première occurrence de la valeur 5." },
        { t: "qcm", code: `l = [10, 20, 30]\nx = l.pop(0)\nprint(x, l)`, q: "Prédis l'affichage.", o: ["`10 [20, 30]`", "`30 [10, 20]`", "`0 [10, 20, 30]`", "`[20, 30] 10`"], a: 0, why: "pop(0) retire et renvoie l'élément d'index 0." },
        { t: "qcm", code: `l = [1, 2]\nl.remove(3)`, q: "Prédis ce qui se passe.", o: ["Rien", "Une erreur ValueError", "Une erreur IndexError", "l devient []"], a: 1, why: "La valeur 3 n'est pas dans la liste : remove lève ValueError. Teste avec in avant si besoin." },
        { t: "py", q: "`pile = [\"A\", \"B\", \"C\"]`. Retire avec `pop` le dernier élément dans `sommet`, puis retire la valeur `\"A\"` avec `remove`. Affiche `sommet` et `pile`.", start: `pile = ["A", "B", "C"]\n`, sol: `pile = ["A", "B", "C"]\nsommet = pile.pop()\npile.remove("A")\nprint(sommet, pile)`, tests: `assert sommet == "C", "sommet doit valoir 'C'"\nassert pile == ["B"], "pile doit valoir ['B']"`, need: ["pop", "remove"], why: "pop renvoie la valeur retirée ; remove ne renvoie rien." },
      ],
    },
    {
      id: "j4-references",
      title: "Références et copies",
      learn: [
        "Une variable ne **contient** pas la liste : elle la **désigne**. Après `b = a`, `a` et `b` sont **deux noms pour la même liste**. Modifier l'une par `b.append(4)` se voit donc aussi par `a`.",
        "Pour une **vraie copie** : `b = a.copy()`, `b = a[:]` ou `b = list(a)`. `a is b` dit si deux noms désignent le **même objet** ; `a == b` compare seulement les contenus.",
        "Ce n'était pas visible avec les chaînes et les nombres car ils sont immuables. Avec les listes (mutables), c'est une source de bugs fréquente.",
      ],
      code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)
c = a.copy()
c.append(5)
print(a, c)
print(a == b, a is b, a is c)`,
      retiens: "b = a ne copie pas : deux noms, une seule liste. Pour copier : a.copy() ou a[:].",
      keys: [
        ["Référence", "Un nom désigne un objet ; plusieurs noms peuvent désigner le même."],
        ["copy()", "Crée une nouvelle liste avec les mêmes éléments."],
        ["is", "Teste si deux noms désignent le même objet (identité)."],
      ],
      ex: [
        { t: "qcm", code: `x = [1, 2]\ny = x\ny[0] = 99\nprint(x)`, q: "Prédis l'affichage.", o: ["`[1, 2]`", "`[99, 2]`", "`[99]`", "Une erreur TypeError"], a: 1, why: "x et y désignent la même liste : la modification se voit des deux côtés." },
        { t: "qcm", code: `x = [1, 2]\ny = x[:]\ny[0] = 99\nprint(x)`, q: "Prédis l'affichage.", o: ["`[1, 2]`", "`[99, 2]`", "`[99, 1, 2]`", "`None`"], a: 0, why: "x[:] fabrique une copie : y est une autre liste." },
        { t: "qcm", code: `a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b)`, q: "Prédis l'affichage.", o: ["`True True`", "`True False`", "`False False`", "`False True`"], a: 1, why: "Même contenu (==), mais deux listes distinctes (is est faux)." },
        { t: "py", q: "Garde `originale` intacte : crée `triee`, une **copie** de `originale`, puis ajoute `0` à la fin de `triee` seulement.", start: `originale = [3, 1, 2]\ntriee = originale\ntriee.append(0)\nprint(originale, triee)`, sol: `originale = [3, 1, 2]\ntriee = originale.copy()\ntriee.append(0)\nprint(originale, triee)`, tests: `assert originale == [3, 1, 2], "originale ne doit pas changer"\nassert triee == [3, 1, 2, 0], "triee doit valoir [3, 1, 2, 0]"\nassert triee is not originale, "triee doit être une autre liste"`, why: "Le code de départ modifie aussi originale : il faut copier." },
      ],
    },
    {
      id: "j4-chercher",
      title: "Chercher et résumer une liste",
      learn: [
        "`x in l` teste la présence ; `l.index(x)` donne la position de la première occurrence (`ValueError` si absente) ; `l.count(x)` compte les occurrences.",
        "Fonctions de résumé : `sum(l)` (somme), `min(l)`, `max(l)`, `len(l)`. La moyenne s'écrit `sum(l) / len(l)` (attention à la liste vide : division par zéro).",
        "`min` et `max` marchent aussi sur des chaînes (ordre alphabétique) et sur plusieurs arguments : `max(3, 7, 5)`.",
      ],
      code: `notes = [12, 15, 9, 18, 15]
print(15 in notes, notes.index(15), notes.count(15))
print(sum(notes), min(notes), max(notes))
print(f"Moyenne : {sum(notes) / len(notes):.2f}")
print(max(["kiwi", "abricot", "zeste"]))`,
      retiens: "in, index, count pour chercher ; sum, min, max, len pour résumer.",
      keys: [["sum / min / max", "Somme, plus petit, plus grand élément d'une séquence."]],
      ex: [
        { t: "qcm", code: `l = [4, 8, 4, 2]\nprint(l.index(4), l.count(4))`, q: "Prédis l'affichage.", o: ["`0 2`", "`2 2`", "`0 1`", "`[0, 2] 2`"], a: 0, why: "index donne la première position (0) ; count compte les deux 4." },
        { t: "qcm", code: `print(max("python"))`, q: "Prédis l'affichage.", o: ["`y`", "`p`", "`t`", "`n`"], a: 0, why: "Une chaîne est une séquence de lettres ; la plus grande dans l'ordre alphabétique est y." },
        { t: "qcm", code: `vide = []\nprint(sum(vide) / len(vide))`, q: "Prédis ce qui se passe.", o: ["`0`", "`0.0`", "Une erreur ZeroDivisionError", "`None`"], a: 2, why: "sum([]) vaut 0 et len([]) vaut 0 : 0 / 0 est interdit." },
        { t: "py", q: "Avec `temperatures`, crée `ecart` (max − min) et `moyenne` (arrondie à 1 décimale avec `round(x, 1)`).", start: `temperatures = [14, 17, 21, 19, 12, 16, 20]\n`, sol: `temperatures = [14, 17, 21, 19, 12, 16, 20]\necart = max(temperatures) - min(temperatures)\nmoyenne = round(sum(temperatures) / len(temperatures), 1)\nprint(ecart, moyenne)`, tests: `assert ecart == 9, "ecart doit valoir 21 - 12 = 9"\nassert moyenne == 17.0, "moyenne doit valoir 17.0"`, need: ["max(", "min(", "sum("], why: "119 / 7 = 17.0 ; 21 − 12 = 9." },
      ],
    },
    {
      id: "j4-trier",
      title: "Trier : sort et sorted",
      learn: [
        "`l.sort()` trie **la liste elle-même** (sur place) et renvoie `None`. `sorted(l)` **renvoie une nouvelle liste** triée et laisse `l` intacte. `reverse=True` trie dans l'ordre décroissant.",
        "`key=` choisit **selon quoi** trier : `sorted(mots, key=len)` trie par longueur, `key=str.lower` ignore la casse. On donne le nom de la fonction, **sans parenthèses**.",
        "`l.reverse()` (ou `l[::-1]` pour une copie) inverse l'ordre sans trier. Les chaînes se trient par ordre des codes : les majuscules passent avant les minuscules.",
      ],
      code: `l = [5, 2, 9, 1]
print(sorted(l), l)
l.sort(reverse=True)
print(l)
mots = ["kiwi", "Banane", "abricot", "fig"]
print(sorted(mots))
print(sorted(mots, key=str.lower))
print(sorted(mots, key=len))`,
      retiens: "sort() modifie la liste ; sorted() renvoie une nouvelle liste. key= dit selon quoi trier.",
      keys: [
        ["sort()", "Trie la liste sur place, renvoie None."],
        ["sorted()", "Renvoie une nouvelle liste triée."],
        ["key=", "Fonction appliquée à chaque élément pour décider de l'ordre."],
      ],
      ex: [
        { t: "qcm", code: `l = [3, 1, 2]\nr = l.sort()\nprint(r)`, q: "Prédis l'affichage.", o: ["`[1, 2, 3]`", "`None`", "`[3, 1, 2]`", "Une erreur TypeError"], a: 1, why: "sort trie sur place et renvoie None. Pour récupérer une liste triée : sorted(l)." },
        { t: "qcm", code: `print(sorted(["b", "A", "a", "B"]))`, q: "Prédis l'affichage.", o: ["`['A', 'B', 'a', 'b']`", "`['a', 'A', 'b', 'B']`", "`['A', 'a', 'B', 'b']`", "`['b', 'a', 'B', 'A']`"], a: 0, why: "Les majuscules ont des codes plus petits que les minuscules : elles passent avant." },
        { t: "qcm", code: `print(sorted(["ccc", "a", "bb"], key=len, reverse=True))`, q: "Prédis l'affichage.", o: ["`['a', 'bb', 'ccc']`", "`['ccc', 'bb', 'a']`", "`['bb', 'ccc', 'a']`", "`['ccc', 'a', 'bb']`"], a: 1, why: "Tri par longueur, du plus long au plus court." },
        { t: "py", q: "Crée `podium` : les 3 meilleures notes de `notes`, de la plus haute à la plus basse, **sans modifier** `notes`.", start: `notes = [12, 17, 9, 15, 19, 11]\n`, sol: `notes = [12, 17, 9, 15, 19, 11]\npodium = sorted(notes, reverse=True)[:3]\nprint(podium)`, tests: `assert podium == [19, 17, 15], "podium doit valoir [19, 17, 15]"\nassert notes == [12, 17, 9, 15, 19, 11], "notes ne doit pas être modifiée"`, need: ["sorted"], why: "sorted renvoie une copie triée ; [:3] garde les trois premiers." },
      ],
    },
    {
      id: "j4-enumerate-zip",
      title: "Parcourir avec enumerate et zip",
      learn: [
        "`for i, x in enumerate(l):` donne à la fois la **position** `i` et l'**élément** `x`. C'est mieux que `for i in range(len(l)):` suivi de `l[i]`. `enumerate(l, 1)` fait commencer la numérotation à 1.",
        "`zip(a, b)` parcourt **deux listes en parallèle** : `for nom, note in zip(noms, notes):`. Il s'arrête à la plus courte.",
        "Ces deux fonctions renvoient des paires qu'on **déballe** directement dans la boucle (on y revient avec les tuples).",
      ],
      code: `courses = ["pain", "lait", "œufs"]
for i, article in enumerate(courses, 1):
    print(f"{i}. {article}")

noms = ["Ana", "Léo", "Zoé"]
notes = [14, 11, 17]
for nom, note in zip(noms, notes):
    print(nom, note)`,
      retiens: "enumerate donne (index, élément) ; zip associe deux listes élément par élément.",
      keys: [
        ["enumerate()", "Donne des paires (index, élément) pour parcourir avec la position."],
        ["zip()", "Associe plusieurs séquences élément par élément."],
      ],
      ex: [
        { t: "qcm", code: `for i, c in enumerate("ab"):\n    print(i, c, end=" ")`, q: "Prédis l'affichage.", o: ["`0 a 1 b`", "`1 a 2 b`", "`a 0 b 1`", "`0 1`"], a: 0, why: "enumerate commence à 0 par défaut et donne (index, élément)." },
        { t: "qcm", code: `print(list(zip([1, 2, 3], "ab")))`, q: "Prédis l'affichage.", o: ["`[(1, 'a'), (2, 'b')]`", "`[(1, 'a'), (2, 'b'), (3, None)]`", "`[1, 'a', 2, 'b']`", "Une erreur ValueError"], a: 0, why: "zip s'arrête à la séquence la plus courte : 2 paires." },
        { t: "py", q: "Affiche chaque élève avec sa note, une ligne chacun, au format `Ana : 14/20`, avec `zip`.", start: `eleves = ["Ana", "Léo", "Zoé"]\nnotes = [14, 11, 17]\n`, sol: `eleves = ["Ana", "Léo", "Zoé"]\nnotes = [14, 11, 17]\nfor e, n in zip(eleves, notes):\n    print(f"{e} : {n}/20")`, out: "Ana : 14/20\nLéo : 11/20\nZoé : 17/20", need: ["zip"], why: "zip associe le 1er élève à la 1re note, etc." },
        { t: "py", q: "Trouve dans `pos_max` la **position** de la plus grande valeur de `l`, avec `enumerate` (sans `index` ni `max`).", start: `l = [4, 11, 7, 15, 3]\n`, sol: `l = [4, 11, 7, 15, 3]\npos_max = 0\nfor i, x in enumerate(l):\n    if x > l[pos_max]:\n        pos_max = i\nprint(pos_max)`, tests: `assert pos_max == 3, "la plus grande valeur (15) est en position 3"`, need: ["enumerate"], ban: [".index(", "max("], why: "On garde la position du meilleur vu jusqu'ici." },
      ],
    },
    {
      id: "j4-imbriquees",
      title: "Listes de listes",
      learn: [
        "Une liste peut contenir des listes : c'est un **tableau à deux dimensions**. `grille[1]` est la deuxième ligne, `grille[1][2]` le troisième élément de cette ligne.",
        "On la parcourt avec deux boucles imbriquées : `for ligne in grille:` puis `for case in ligne:`.",
        "Piège : `[[0] * 3] * 2` crée deux fois **la même** ligne (références). Pour des lignes indépendantes : `[[0] * 3 for _ in range(2)]` (compréhension, fin du jour).",
      ],
      code: `grille = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]
print(grille[1], grille[1][2])
total = 0
for ligne in grille:
    for case in ligne:
        total += case
print(total)`,
      retiens: "grille[ligne][colonne] ; deux boucles imbriquées pour tout parcourir.",
      ex: [
        { t: "qcm", code: `m = [[1, 2], [3, 4], [5, 6]]\nprint(m[2][0])`, q: "Prédis l'affichage.", o: ["`5`", "`2`", "`3`", "`6`"], a: 0, why: "m[2] est [5, 6], et son index 0 est 5." },
        { t: "qcm", code: `m = [[1, 2], [3, 4]]\nprint(len(m), len(m[0]))`, q: "Prédis l'affichage.", o: ["`2 2`", "`4 2`", "`2 4`", "`4 4`"], a: 0, why: "2 lignes, chacune de 2 éléments." },
        { t: "py", q: "Crée `sommes`, la liste des sommes de chaque ligne de `tableau`.", start: `tableau = [[3, 5, 1], [10, 0, 2], [7, 7, 7]]\n`, sol: `tableau = [[3, 5, 1], [10, 0, 2], [7, 7, 7]]\nsommes = []\nfor ligne in tableau:\n    sommes.append(sum(ligne))\nprint(sommes)`, tests: `assert sommes == [9, 12, 21], "sommes doit valoir [9, 12, 21]"`, why: "Une boucle sur les lignes, sum() pour chaque ligne." },
        { t: "py", q: "Crée `colonne`, la liste des éléments de la **deuxième colonne** (index 1) de `tableau`.", start: `tableau = [[3, 5, 1], [10, 0, 2], [7, 8, 9]]\n`, sol: `tableau = [[3, 5, 1], [10, 0, 2], [7, 8, 9]]\ncolonne = []\nfor ligne in tableau:\n    colonne.append(ligne[1])\nprint(colonne)`, tests: `assert colonne == [5, 0, 8], "colonne doit valoir [5, 0, 8]"`, why: "Pour une colonne, on prend le même index dans chaque ligne." },
      ],
    },
    {
      id: "j4-tuples",
      title: "Les tuples et le déballage",
      learn: [
        "Un **tuple** est une séquence **immuable**, écrite entre parenthèses : `point = (3, 4)`. On lit `point[0]`, mais `point[0] = 5` est une `TypeError`. Un tuple d'un seul élément s'écrit avec une virgule : `(5,)`.",
        "On s'en sert pour les valeurs qui vont ensemble et ne doivent pas changer : coordonnées, couleur RVB, date. Ce sont aussi les paires que donnent `enumerate` et `zip`.",
        "Le **déballage** affecte chaque élément à un nom : `x, y = point`. Le nombre de noms doit correspondre (sinon `ValueError`). `premier, *reste = [1, 2, 3, 4]` met le reste dans une liste.",
      ],
      code: `point = (3, 4)
x, y = point
print(x, y, point[1])
rvb = (255, 128, 0)
print(len(rvb), type(rvb))
premier, *reste = [1, 2, 3, 4]
print(premier, reste)
print(type((5)), type((5,)))`,
      retiens: "Tuple = séquence immuable ; x, y = t déballe ses éléments.",
      keys: [
        ["Tuple", "Séquence immuable écrite entre parenthèses : (3, 4)."],
        ["Déballage", "a, b = séquence : chaque élément va dans un nom."],
      ],
      ex: [
        { t: "qcm", code: `t = (1, 2, 3)\nt[0] = 9`, q: "Prédis ce qui se passe.", o: ["t devient (9, 2, 3)", "Une erreur TypeError", "Une erreur IndexError", "Rien"], a: 1, why: "Un tuple est immuable : on ne peut pas remplacer ses éléments." },
        { t: "qcm", code: `a, b = (1, 2, 3)`, q: "Prédis ce qui se passe.", o: ["a = 1, b = 2", "a = 1, b = (2, 3)", "Une erreur ValueError", "a = (1, 2), b = 3"], a: 2, why: "Trois valeurs pour deux noms : « too many values to unpack ». Avec *b, ça marcherait." },
        { t: "qcm", code: `print(type((7)))`, q: "Prédis l'affichage.", o: ["`<class 'tuple'>`", "`<class 'int'>`", "`<class 'list'>`", "`7`"], a: 1, why: "Les parenthèses seules ne font pas un tuple : c'est la virgule. (7,) serait un tuple." },
        { t: "py", q: "`personnes` contient des tuples `(nom, age)`. Affiche chaque personne au format `Ana a 19 ans` en **déballant** le tuple dans le `for`.", start: `personnes = [("Ana", 19), ("Léo", 22), ("Zoé", 17)]\n`, sol: `personnes = [("Ana", 19), ("Léo", 22), ("Zoé", 17)]\nfor nom, age in personnes:\n    print(f"{nom} a {age} ans")`, out: "Ana a 19 ans\nLéo a 22 ans\nZoé a 17 ans", need: ["for nom, age in"], why: "for nom, age in personnes déballe chaque tuple au passage." },
      ],
    },
    {
      id: "j4-comprehensions",
      title: "Les compréhensions de liste",
      learn: [
        "Une **compréhension** construit une liste en une ligne : `[expression for x in sequence]`. `[x ** 2 for x in range(5)]` donne `[0, 1, 4, 9, 16]`. C'est l'équivalent de « liste vide + boucle + append ».",
        "Avec un **filtre** : `[x for x in l if x > 0]` ne garde que les éléments qui passent la condition. On peut combiner : `[m.upper() for m in mots if len(m) > 3]`.",
        "C'est très idiomatique, mais garde-les **simples** : si ça ne tient pas lisiblement sur une ligne, une boucle normale est préférable.",
      ],
      code: `carres = [x ** 2 for x in range(1, 6)]
print(carres)
notes = [12, 7, 15, 9, 18]
print([n for n in notes if n >= 10])
mots = ["chat", "ours", "loup", "Éléphant"]
print([m.upper() for m in mots if len(m) > 4])
print([0] * 3, [[0] * 2 for _ in range(3)])`,
      retiens: "[expr for x in seq if condition] : transformer et filtrer en une ligne.",
      keys: [["Compréhension de liste", "[expr for x in seq if cond] : construit une liste en transformant et filtrant."]],
      ex: [
        { t: "qcm", code: `print([c * 2 for c in "abc"])`, q: "Prédis l'affichage.", o: ["`['aa', 'bb', 'cc']`", "`'aabbcc'`", "`['abc', 'abc']`", "`[2, 4, 6]`"], a: 0, why: "Pour chaque caractère, on calcule c * 2 : la liste des caractères doublés." },
        { t: "qcm", code: `print([x for x in range(10) if x % 3 == 0])`, q: "Prédis l'affichage.", o: ["`[0, 3, 6, 9]`", "`[3, 6, 9]`", "`[0, 1, 2]`", "`[True, False, …]`"], a: 0, why: "Le filtre garde 0, 3, 6, 9 (0 % 3 vaut 0)." },
        { t: "py", q: "En **une compréhension**, crée `longueurs` : la longueur de chaque mot de `phrase`.", start: `phrase = "les compréhensions sont pratiques"\n`, sol: `phrase = "les compréhensions sont pratiques"\nlongueurs = [len(m) for m in phrase.split()]\nprint(longueurs)`, tests: `assert longueurs == [3, 14, 4, 9], "longueurs doit valoir [3, 14, 4, 9]"`, need: ["for", "["], ban: ["append"], why: "On transforme chaque mot de phrase.split() en sa longueur." },
        { t: "py", q: "En **une compréhension**, crée `admis` : les noms des élèves dont la note est au moins 10 (utilise `zip`).", start: `noms = ["Ana", "Léo", "Zoé", "Tom"]\nnotes = [14, 8, 17, 10]\n`, sol: `noms = ["Ana", "Léo", "Zoé", "Tom"]\nnotes = [14, 8, 17, 10]\nadmis = [n for n, note in zip(noms, notes) if note >= 10]\nprint(admis)`, tests: `assert admis == ["Ana", "Zoé", "Tom"], "admis doit valoir ['Ana', 'Zoé', 'Tom']"`, need: ["zip", " if "], ban: ["append"], why: "zip associe noms et notes, le if filtre, l'expression garde le nom." },
      ],
    },
  ],
});
