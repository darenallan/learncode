/* Jour 2 · Conditions et boucles : if/elif/else, indentation, valeurs vraies, while, for, range,
   accumulateurs, break/continue, boucles imbriquées, expression conditionnelle.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j2",
  label: "Jour 2",
  title: "Conditions et boucles",
  summary: "Choisir avec if, elif et else, comprendre l'indentation, répéter avec while et for, compter et cumuler, sortir d'une boucle, imbriquer des boucles.",
  bricks: [
    {
      id: "j2-if",
      title: "if et else : choisir",
      learn: [
        "`if condition:` exécute le **bloc** qui suit seulement si la condition est vraie. `else:` donne le bloc à exécuter sinon. Les **deux-points** `:` en fin de ligne sont obligatoires.",
        "Le bloc est défini par l'**indentation** : les lignes décalées de **4 espaces** sous le `if` lui appartiennent. La première ligne revenue à gauche marque la fin du bloc. Pas d'accolades en Python : l'indentation **est** la syntaxe.",
        "Erreurs typiques : oublier `:` (`SyntaxError`), décaler de façon incohérente (`IndentationError`), écrire `=` au lieu de `==` dans la condition.",
      ],
      code: `note = 12
if note >= 10:
    print("Admis")
    print("Bravo")
else:
    print("Ajourné")
print("Fin")   # hors du if : toujours affiché`,
      retiens: "if condition: puis un bloc indenté de 4 espaces. L'indentation délimite le bloc.",
      keys: [
        ["if / else", "Exécute un bloc si la condition est vraie, un autre sinon."],
        ["Bloc", "Lignes indentées sous une ligne terminée par :."],
        ["Indentation", "Décalage de 4 espaces qui définit les blocs en Python."],
      ],
      ex: [
        { t: "qcm", code: `x = 3\nif x > 5:\n    print("grand")\nprint("fini")`, q: "Prédis l'affichage.", o: ["`grand`", "`fini`", "`grand fini`", "Rien"], a: 1, why: "La condition est fausse : le bloc est sauté. print(\"fini\") n'est pas indenté, il s'exécute toujours." },
        { t: "qcm", q: "Que manque-t-il dans `if age >= 18` pour que la ligne soit valide ?", o: ["Des parenthèses", "Les deux-points `:` à la fin", "Le mot `then`", "Un point-virgule"], a: 1, why: "Toute ligne qui ouvre un bloc (if, else, for, while, def…) se termine par :." },
        { t: "fill", q: "En Python, un bloc est délimité par l'___.", a: ["indentation", "indentation de 4 espaces"], why: "Pas d'accolades : c'est le décalage qui dit ce qui est dans le bloc." },
        { t: "py", q: "Avec `temperature = 31`, affiche `Chaud` si la température dépasse 25, sinon `Doux`.", start: `temperature = 31\n`, sol: `temperature = 31\nif temperature > 25:\n    print("Chaud")\nelse:\n    print("Doux")`, out: "Chaud", need: ["if", "else"], why: "31 > 25 : le premier bloc s'exécute." },
        { t: "py", q: "Avec `n = 7`, affiche `pair` ou `impair`.", start: `n = 7\n`, sol: `n = 7\nif n % 2 == 0:\n    print("pair")\nelse:\n    print("impair")`, out: "impair", need: ["%"], why: "n % 2 vaut 0 pour un nombre pair, 1 pour un impair." },
      ],
    },
    {
      id: "j2-elif",
      title: "elif : plusieurs cas",
      learn: [
        "`elif` (contraction de « else if ») ajoute un cas. Python teste les conditions **dans l'ordre** et exécute **le premier bloc dont la condition est vraie**, puis saute tout le reste. Le `else` final attrape tout ce qui n'a pas été pris.",
        "L'ordre compte donc : du cas **le plus strict** au plus large. Avec `if note >= 10` avant `elif note >= 16`, le second ne serait jamais atteint.",
        "Différence avec plusieurs `if` à la suite : des `if` séparés sont **tous** testés, et plusieurs blocs peuvent s'exécuter.",
      ],
      code: `note = 14
if note >= 16:
    mention = "Très bien"
elif note >= 14:
    mention = "Bien"
elif note >= 12:
    mention = "Assez bien"
elif note >= 10:
    mention = "Passable"
else:
    mention = "Ajourné"
print(mention)`,
      retiens: "if / elif / else : seul le premier cas vrai s'exécute. Range les cas du plus strict au plus large.",
      keys: [["elif", "Cas supplémentaire testé seulement si les précédents sont faux."]],
      ex: [
        { t: "qcm", code: `n = 15\nif n > 10:\n    print("A")\nelif n > 5:\n    print("B")\nelse:\n    print("C")`, q: "Prédis l'affichage.", o: ["`A`", "`A B`", "`B`", "`C`"], a: 0, why: "15 > 10 est vrai : A s'affiche et le reste est sauté, même si 15 > 5 est vrai aussi." },
        { t: "qcm", code: `n = 15\nif n > 10:\n    print("A", end=" ")\nif n > 5:\n    print("B")`, q: "Prédis l'affichage.", o: ["`A`", "`A B`", "`B`", "Rien"], a: 1, why: "Deux if séparés sont testés tous les deux. Avec elif, seul A s'afficherait." },
        { t: "qcm", q: "Pourquoi ce code affiche-t-il toujours `Passable` pour une note de 17 : `if note >= 10: ... elif note >= 16: ...` ?", o: ["elif ne marche qu'une fois", "Le premier cas vrai gagne : 17 >= 10 est testé d'abord", "Il faut un else", "Il faut des parenthèses"], a: 1, why: "Les cas sont testés dans l'ordre. Il faut mettre le plus strict (>= 16) en premier." },
        { t: "py", q: "Avec `age = 70`, crée `tarif` : `\"enfant\"` si age < 12, `\"jeune\"` si age < 26, `\"senior\"` si age >= 65, sinon `\"plein\"`. Affiche-le.", start: `age = 70\n`, sol: `age = 70\nif age < 12:\n    tarif = "enfant"\nelif age < 26:\n    tarif = "jeune"\nelif age >= 65:\n    tarif = "senior"\nelse:\n    tarif = "plein"\nprint(tarif)`, tests: `assert tarif == "senior", "avec age = 70, tarif doit valoir senior"`, need: ["elif"], why: "70 n'est ni < 12 ni < 26, mais >= 65." },
      ],
    },
    {
      id: "j2-verite",
      title: "Valeurs vraies et fausses",
      learn: [
        "Une condition n'a pas besoin d'être un booléen : Python juge **toute valeur** vraie ou fausse. Sont **fausses** : `False`, `None`, `0`, `0.0`, la chaîne vide `\"\"`, les collections vides (`[]`, `{}`, `()`). **Tout le reste est vrai.**",
        "D'où l'idiome `if nom:` pour « si nom n'est pas vide », et `if not liste:` pour « si la liste est vide ». `bool(x)` montre comment Python juge `x`.",
        "Piège : `\"0\"` et `\"False\"` sont des chaînes **non vides**, donc vraies.",
      ],
      code: `print(bool(0), bool(42), bool(""), bool("0"), bool([]))
nom = ""
if nom:
    print("Bonjour", nom)
else:
    print("Nom manquant")`,
      retiens: "Faux : 0, \"\", vide, None, False. Tout le reste est vrai.",
      keys: [["Valeur fausse (falsy)", "Valeur jugée fausse dans un if : 0, \"\", [], {}, None, False."]],
      ex: [
        { t: "qcm", code: `print(bool("0"))`, q: "Prédis l'affichage.", o: ["`False`", "`True`", "`0`", "Une erreur ValueError"], a: 1, why: "\"0\" est une chaîne non vide : vraie. Seule la chaîne vide \"\" est fausse." },
        { t: "qcm", code: `panier = []\nif panier:\n    print("plein")\nelse:\n    print("vide")`, q: "Prédis l'affichage.", o: ["`plein`", "`vide`", "Une erreur TypeError", "Rien"], a: 1, why: "Une liste vide est fausse." },
        { t: "qcm", q: "Laquelle de ces valeurs est **vraie** ?", o: ["`0.0`", "`None`", "`\" \"` (un espace)", "`{}`"], a: 2, why: "Une chaîne contenant un espace n'est pas vide : elle est vraie." },
        { t: "py", q: "`pseudo` peut être vide. Affiche `Bienvenue Zoé` s'il contient quelque chose, sinon `Anonyme`. Teste la valeur directement (`if pseudo:`), sans `len` ni `==`.", start: `pseudo = "Zoé"\n`, sol: `pseudo = "Zoé"\nif pseudo:\n    print("Bienvenue", pseudo)\nelse:\n    print("Anonyme")`, out: "Bienvenue Zoé", ban: ["len(", "=="], why: "if pseudo: est l'idiome Python pour « si pseudo n'est pas vide »." },
      ],
    },
    {
      id: "j2-while",
      title: "La boucle while",
      learn: [
        "`while condition:` **répète** son bloc **tant que** la condition est vraie. La condition est testée avant chaque tour ; dès qu'elle est fausse, on passe à la suite.",
        "Il faut que quelque chose **change** dans le bloc pour que la condition devienne fausse un jour. Sinon, c'est une **boucle infinie** : ici, le code est coupé au bout de 5 s.",
        "`while` convient quand on **ne sait pas à l'avance** combien de tours faire : attendre une bonne saisie, doubler jusqu'à dépasser un seuil…",
      ],
      code: `n = 1
while n < 100:
    print(n, end=" ")
    n = n * 2
print()
print("Sorti avec n =", n)`,
      retiens: "while répète tant que c'est vrai ; il faut que la condition finisse par devenir fausse.",
      keys: [
        ["while", "Répète un bloc tant qu'une condition est vraie."],
        ["Boucle infinie", "Boucle dont la condition ne devient jamais fausse."],
      ],
      ex: [
        { t: "qcm", code: `i = 0\nwhile i < 3:\n    print(i, end=" ")\n    i += 1`, q: "Prédis l'affichage.", o: ["`0 1 2`", "`1 2 3`", "`0 1 2 3`", "Une boucle infinie"], a: 0, why: "i vaut 0, 1, 2 ; quand i devient 3, la condition i < 3 est fausse." },
        { t: "qcm", q: "`i = 0` puis `while i < 3:` avec, dans le bloc, seulement `print(i)`. Que se passe-t-il ?", o: ["Affiche 0 1 2", "Affiche 0 une fois", "Boucle infinie : i ne change jamais", "Une erreur SyntaxError"], a: 2, why: "i reste à 0 : la condition reste vraie pour toujours." },
        { t: "fill", q: "Une boucle dont la condition ne devient jamais fausse s'appelle une boucle ___.", a: ["infinie"], why: "Toujours vérifier que le bloc fait évoluer la condition." },
        { t: "py", q: "Un capital de 1000 € gagne 5 % par an. Avec `while`, compte dans `annees` le nombre d'années pour qu'il **dépasse** 2000 €. Affiche `annees`.", start: `capital = 1000\nannees = 0\n`, sol: `capital = 1000\nannees = 0\nwhile capital <= 2000:\n    capital = capital * 1.05\n    annees += 1\nprint(annees)`, tests: `assert annees == 15, "il faut 15 ans pour dépasser 2000 €"`, need: ["while"], why: "On ne sait pas d'avance combien de tours : c'est le cas typique du while. Réponse : 15 ans." },
      ],
    },
    {
      id: "j2-for-range",
      title: "La boucle for et range",
      learn: [
        "`for x in sequence:` exécute le bloc **une fois pour chaque élément**, avec `x` qui prend successivement chaque valeur. C'est la boucle la plus utilisée en Python.",
        "`range` fabrique une suite d'entiers : `range(5)` donne 0, 1, 2, 3, 4 (**5 exclu**) ; `range(2, 6)` donne 2, 3, 4, 5 ; `range(10, 0, -2)` donne 10, 8, 6, 4, 2 (le 3e nombre est le **pas**).",
        "Règle à retenir : **la borne de fin est toujours exclue**. `range(n)` fait exactement `n` tours.",
      ],
      code: `for i in range(5):
    print(i, end=" ")
print()
for i in range(2, 6):
    print(i, end=" ")
print()
for i in range(10, 0, -2):
    print(i, end=" ")`,
      retiens: "range(début, fin, pas) : la fin est exclue. range(n) = n tours de 0 à n-1.",
      keys: [
        ["for … in", "Répète un bloc pour chaque élément d'une séquence."],
        ["range()", "Suite d'entiers range(début, fin, pas), fin exclue."],
      ],
      ex: [
        { t: "qcm", code: `for i in range(3):\n    print(i, end=" ")`, q: "Prédis l'affichage.", o: ["`1 2 3`", "`0 1 2`", "`0 1 2 3`", "`3`"], a: 1, why: "range(3) donne 0, 1, 2 : la borne 3 est exclue." },
        { t: "qcm", code: `print(list(range(1, 10, 3)))`, q: "Prédis l'affichage.", o: ["`[1, 4, 7]`", "`[1, 4, 7, 10]`", "`[3, 6, 9]`", "`[1, 3, 6, 9]`"], a: 0, why: "On part de 1, on avance de 3 : 1, 4, 7 ; 10 est exclu." },
        { t: "fill", q: "Pour compter de 1 à 10 inclus : `range(1, ___)`.", a: ["11"], why: "La fin est exclue : il faut s'arrêter à 11 pour inclure 10." },
        { t: "py", q: "Affiche la table de 7, de `7 x 1 = 7` à `7 x 10 = 70`, une ligne par multiplication.", start: ``, sol: `for i in range(1, 11):\n    print(f"7 x {i} = {7 * i}")`, out: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70", need: ["for"], why: "range(1, 11) donne 1 à 10 ; une f-string forme chaque ligne." },
        { t: "py", q: "Affiche un compte à rebours `5 4 3 2 1 Partez !` sur une ligne, avec `range` et un pas négatif.", start: ``, sol: `for i in range(5, 0, -1):\n    print(i, end=" ")\nprint("Partez !")`, out: "5 4 3 2 1 Partez !", need: ["range(", "-1"], why: "range(5, 0, -1) descend de 5 à 1 : 0 est exclu." },
      ],
    },
    {
      id: "j2-accumuler",
      title: "Compter et cumuler dans une boucle",
      learn: [
        "Beaucoup de programmes suivent le même schéma, l'**accumulateur** : une variable initialisée **avant** la boucle, mise à jour **à chaque tour**, lue **après**.",
        "Pour une somme : `total = 0` puis `total += x`. Pour un compteur : `nb = 0` puis `nb += 1` quand une condition est vraie. Pour un maximum : on part du premier élément et on remplace si on trouve plus grand.",
        "`for` parcourt aussi directement une chaîne, lettre par lettre : `for lettre in \"bonjour\":`.",
      ],
      code: `total = 0
for i in range(1, 101):
    total += i
print("Somme de 1 à 100 :", total)

voyelles = 0
for lettre in "programmation":
    if lettre in "aeiouy":
        voyelles += 1
print("Voyelles :", voyelles)`,
      retiens: "Accumulateur : initialiser avant la boucle, mettre à jour dedans, lire après.",
      keys: [["Accumulateur", "Variable mise à jour à chaque tour pour cumuler un résultat (somme, compte…)."]],
      ex: [
        { t: "qcm", code: `total = 0\nfor i in range(4):\n    total += i\nprint(total)`, q: "Prédis l'affichage.", o: ["`10`", "`6`", "`4`", "`0 1 2 3`"], a: 1, why: "0 + 1 + 2 + 3 = 6 (4 est exclu)." },
        { t: "qcm", code: `for i in range(3):\n    total = 0\n    total += i\nprint(total)`, q: "Prédis l'affichage (piège).", o: ["`3`", "`2`", "`0`", "Une erreur NameError"], a: 1, why: "total = 0 est DANS la boucle : il est remis à zéro à chaque tour. Il ne reste que le dernier i, 2." },
        { t: "fill", q: "Dans une somme, l'accumulateur s'initialise à ___ avant la boucle.", a: ["0", "zero", "zéro"], why: "0 est l'élément neutre de l'addition (1 pour un produit)." },
        { t: "py", q: "Calcule dans `produit` le produit `1 × 2 × … × 6` (factorielle de 6) avec une boucle. Affiche-le.", start: ``, sol: `produit = 1\nfor i in range(1, 7):\n    produit *= i\nprint(produit)`, tests: `assert produit == 720, "6! vaut 720"`, need: ["for"], why: "Pour un produit, on part de 1, pas de 0 (sinon tout vaut 0)." },
        { t: "py", q: "Compte dans `nb` combien de nombres entre 1 et 100 (inclus) sont divisibles par 3 **ou** par 5. Affiche `nb`.", start: `nb = 0\n`, sol: `nb = 0\nfor n in range(1, 101):\n    if n % 3 == 0 or n % 5 == 0:\n        nb += 1\nprint(nb)`, tests: `assert nb == 47, "il y en a 47"`, need: ["for", "%"], why: "33 multiples de 3 + 20 de 5 − 6 de 15 (comptés deux fois) = 47." },
      ],
    },
    {
      id: "j2-break-continue",
      title: "break et continue",
      learn: [
        "`break` **sort immédiatement** de la boucle en cours : on l'utilise quand on a trouvé ce qu'on cherchait. `continue` **passe directement au tour suivant**, en sautant la fin du bloc.",
        "Idiome très courant : `while True:` (boucle volontairement infinie) avec un `break` dedans quand la condition de sortie est remplie. Pratique pour redemander une saisie jusqu'à ce qu'elle soit correcte.",
        "`break` et `continue` n'agissent que sur la boucle **la plus proche** qui les contient.",
      ],
      code: `for n in range(1, 20):
    if n % 7 == 0:
        print("Premier multiple de 7 :", n)
        break

for n in range(6):
    if n == 3:
        continue
    print(n, end=" ")`,
      retiens: "break sort de la boucle ; continue saute au tour suivant.",
      keys: [
        ["break", "Sort immédiatement de la boucle."],
        ["continue", "Passe au tour suivant de la boucle."],
      ],
      ex: [
        { t: "qcm", code: `for i in range(10):\n    if i == 4:\n        break\n    print(i, end=" ")`, q: "Prédis l'affichage.", o: ["`0 1 2 3`", "`0 1 2 3 4`", "`4`", "`0 1 2 3 5 6 7 8 9`"], a: 0, why: "À i = 4, break sort avant le print." },
        { t: "qcm", code: `for i in range(5):\n    if i % 2 == 0:\n        continue\n    print(i, end=" ")`, q: "Prédis l'affichage.", o: ["`0 2 4`", "`1 3`", "`1 2 3 4`", "Rien"], a: 1, why: "continue saute les pairs : seuls 1 et 3 sont affichés." },
        { t: "fill", q: "Pour sortir immédiatement d'une boucle, on écrit ___.", a: ["break"], why: "continue, lui, ne sort pas : il passe au tour suivant." },
        { t: "py", q: "On tape des notes une par ligne ; `-1` signifie « fini ». Avec `while True` et `break`, calcule la **somme** des notes avant le `-1` et affiche-la. Entrées : `12`, `15`, `9`, `-1`.", stdin: "12\n15\n9\n-1", start: `somme = 0\n`, sol: `somme = 0\nwhile True:\n    note = int(input())\n    if note == -1:\n        break\n    somme += note\nprint(somme)`, out: "36", need: ["while True", "break"], why: "La sortie se décide au milieu du tour : while True + break est le plus clair." },
      ],
    },
    {
      id: "j2-imbriquees",
      title: "Boucles imbriquées",
      learn: [
        "Une boucle peut en contenir une autre. Pour **chaque** tour de la boucle extérieure, la boucle intérieure fait **tous** ses tours. Deux boucles de 3 et 4 tours exécutent donc le bloc intérieur 3 × 4 = 12 fois.",
        "C'est le schéma des tableaux à deux dimensions : lignes × colonnes, tables de multiplication, toutes les paires possibles.",
        "Chaque niveau ajoute 4 espaces d'indentation. Le `print()` placé après la boucle intérieure mais dans l'extérieure sert souvent à passer à la ligne.",
      ],
      code: `for ligne in range(1, 4):
    for col in range(1, 5):
        print(ligne * col, end=" ")
    print()`,
      retiens: "Boucle intérieure complète à chaque tour de l'extérieure : n × m exécutions.",
      ex: [
        { t: "qcm", code: `nb = 0\nfor i in range(3):\n    for j in range(4):\n        nb += 1\nprint(nb)`, q: "Prédis l'affichage.", o: ["`7`", "`12`", "`3`", "`4`"], a: 1, why: "3 tours × 4 tours = 12 exécutions du bloc intérieur." },
        { t: "qcm", code: `for i in range(2):\n    for j in range(2):\n        print(i, j, end=" | ")`, q: "Prédis l'affichage.", o: ["`0 0 | 0 1 | 1 0 | 1 1 |`", "`0 0 | 1 1 |`", "`0 1 | 0 1 |`", "`0 0 | 1 0 | 0 1 | 1 1 |`"], a: 0, why: "Pour i = 0, j fait 0 puis 1 ; puis pour i = 1, j refait 0 puis 1." },
        { t: "py", q: "Affiche un triangle de 4 lignes où la ligne n contient n étoiles (`*`, puis `**`, `***`, `****`), avec une boucle.", start: ``, sol: `for n in range(1, 5):\n    print("*" * n)`, out: "*\n**\n***\n****", need: ["for"], why: "Une seule boucle suffit grâce à la répétition de chaîne. Avec deux boucles imbriquées, ça marche aussi." },
        { t: "py", q: "Compte dans `paires` le nombre de couples `(a, b)` avec `a` et `b` entre 1 et 6 (deux dés) dont la somme vaut 7. Affiche `paires`.", start: `paires = 0\n`, sol: `paires = 0\nfor a in range(1, 7):\n    for b in range(1, 7):\n        if a + b == 7:\n            paires += 1\nprint(paires)`, tests: `assert paires == 6, "il y a 6 couples dont la somme vaut 7"`, need: ["for"], why: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) : 6 couples sur 36." },
      ],
    },
    {
      id: "j2-ternaire",
      title: "L'expression conditionnelle",
      learn: [
        "Pour choisir entre deux **valeurs** (et non deux blocs), Python a une forme courte : `valeur_si_vrai if condition else valeur_si_faux`. Exemple : `statut = \"majeur\" if age >= 18 else \"mineur\"`.",
        "C'est une **expression** : elle produit une valeur qu'on peut affecter, afficher ou mettre dans une f-string. Elle ne remplace pas un vrai `if` quand il y a plusieurs instructions.",
        "Pratique pour les pluriels : `f\"{n} article{'s' if n > 1 else ''}\"`.",
      ],
      code: `age = 16
statut = "majeur" if age >= 18 else "mineur"
print(statut)
for n in range(3):
    print(f"{n} article{'s' if n > 1 else ''}")`,
      retiens: "a if condition else b : une valeur ou l'autre, en une ligne.",
      keys: [["Expression conditionnelle", "x if condition else y : vaut x si la condition est vraie, y sinon."]],
      ex: [
        { t: "qcm", code: `x = 0\nprint("nul" if x == 0 else "non nul")`, q: "Prédis l'affichage.", o: ["`nul`", "`non nul`", "`True`", "Une erreur SyntaxError"], a: 0, why: "La condition x == 0 est vraie : on prend la première valeur." },
        { t: "qcm", code: `n = -4\nprint(n if n > 0 else -n)`, q: "Prédis l'affichage.", o: ["`-4`", "`4`", "`0`", "`True`"], a: 1, why: "n > 0 est faux, donc -n = 4 : c'est la valeur absolue (la fonction abs le fait aussi)." },
        { t: "py", q: "Avec `a = 8` et `b = 13`, crée `plus_grand` en **une ligne** avec l'expression conditionnelle (sans `max`). Affiche-le.", start: `a = 8\nb = 13\n`, sol: `a = 8\nb = 13\nplus_grand = a if a > b else b\nprint(plus_grand)`, tests: `assert plus_grand == 13, "plus_grand doit valoir 13"`, need: [" if ", " else "], ban: ["max("], why: "a if a > b else b : la valeur de a si elle est plus grande, sinon celle de b." },
      ],
    },
    {
      id: "j2-fizzbuzz",
      title: "Synthèse : FizzBuzz et devinette",
      learn: [
        "Deux grands classiques assemblent tout ce jour. **FizzBuzz** : pour chaque nombre, afficher `Fizz` s'il est multiple de 3, `Buzz` s'il est multiple de 5, `FizzBuzz` s'il est multiple des deux, le nombre sinon. Le piège : tester d'abord le cas « des deux » (multiple de 15).",
        "**Le jeu de devinette** : répéter une saisie jusqu'à trouver le nombre secret, en disant « plus grand » ou « plus petit », et compter les essais : `while`, `if/elif/else` et un compteur.",
      ],
      code: `for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz", end=" ")
    elif n % 3 == 0:
        print("Fizz", end=" ")
    elif n % 5 == 0:
        print("Buzz", end=" ")
    else:
        print(n, end=" ")`,
      retiens: "Avec elif, le cas le plus particulier passe en premier.",
      ex: [
        { t: "qcm", q: "Dans FizzBuzz, pourquoi tester `n % 15 == 0` en premier ?", o: ["Pour aller plus vite", "Sinon 15 serait pris par le cas « multiple de 3 » et afficherait Fizz", "Parce que 15 est impair", "Ce n'est pas nécessaire"], a: 1, why: "Avec elif, le premier cas vrai gagne : le cas le plus particulier doit passer avant." },
        { t: "py", q: "Écris FizzBuzz de 1 à 15, **un résultat par ligne**.", start: ``, sol: `for n in range(1, 16):\n    if n % 15 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)`, out: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz", need: ["for", "%"], why: "Le cas 15 d'abord, puis 3, puis 5, puis le nombre." },
        { t: "py", q: "Devinette : le secret est `secret = 42`. Lis des nombres avec `input()` jusqu'à trouver le secret. Pour chaque essai faux, affiche `plus grand` ou `plus petit`. À la fin, affiche `Trouvé en N essais`. Entrées : `50`, `30`, `42`.", stdin: "50\n30\n42", start: `secret = 42\nessais = 0\n`, sol: `secret = 42\nessais = 0\nwhile True:\n    n = int(input())\n    essais += 1\n    if n < secret:\n        print("plus grand")\n    elif n > secret:\n        print("plus petit")\n    else:\n        break\nprint(f"Trouvé en {essais} essais")`, out: "plus petit\nplus grand\nTrouvé en 3 essais", need: ["while"], why: "50 > 42 : plus petit ; 30 < 42 : plus grand ; 42 : trouvé au 3e essai." },
      ],
    },
  ],
});
