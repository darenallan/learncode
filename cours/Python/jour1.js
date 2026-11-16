/* Jour 1 · Premiers pas : afficher, variables, nombres, chaînes, types, input, booléens, erreurs.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j1",
  label: "Jour 1",
  title: "Premiers pas : valeurs et variables",
  summary: "Afficher avec print, nommer des valeurs, calculer avec les nombres, manipuler des chaînes, convertir les types, lire une saisie, comparer, et lire un message d'erreur.",
  bricks: [
    {
      id: "j1-print",
      title: "Afficher avec print",
      learn: [
        "Un programme Python est une suite d'**instructions** exécutées **de haut en bas**, une par ligne. La plus simple est `print(...)` : elle **affiche** ce qu'on lui donne, puis passe à la ligne.",
        "On peut donner plusieurs valeurs à `print`, séparées par des virgules : elles s'affichent séparées par **un espace**. Deux options changent ce comportement : `sep=` (le séparateur) et `end=` (ce qui est écrit à la fin, un retour à la ligne par défaut).",
        "Tout ce qui suit un `#` sur une ligne est un **commentaire** : Python l'ignore. On s'en sert pour expliquer son code.",
      ],
      code: `# Mon premier programme
print("Bonjour !")
print("J'ai", 20, "ans")
print("a", "b", "c", sep="-")
print("sans retour", end=" ")
print("à la ligne")`,
      retiens: "print affiche ses valeurs séparées par un espace, puis va à la ligne ; sep et end changent ces deux règles.",
      keys: [
        ["print()", "Affiche des valeurs ; sep= choisit le séparateur, end= la fin de ligne."],
        ["Commentaire", "Texte après # : ignoré par Python, sert à expliquer le code."],
      ],
      ex: [
        { t: "qcm", code: `print("x", "y")`, q: "Prédis l'affichage.", o: ["`xy`", "`x y`", "`x, y`", "`\"x\" \"y\"`"], a: 1, why: "Plusieurs valeurs : print les sépare par un espace. Les guillemets délimitent la chaîne, ils ne s'affichent pas." },
        { t: "qcm", code: `print("x", "y", sep="")`, q: "Prédis l'affichage.", o: ["`x y`", "`xy`", "`x,y`", "`x\"\"y`"], a: 1, why: "sep=\"\" remplace l'espace par une chaîne vide : les valeurs sont collées." },
        { t: "fill", q: "En Python, un commentaire commence par le caractère ___.", a: ["#"], why: "Tout ce qui suit # sur la ligne est ignoré." },
        { t: "py", q: "Avec **un seul** `print` et l'option `sep`, affiche la date `2026-11-16` à partir des trois nombres `2026`, `11` et `16`.", start: `print(2026, 11, 16)`, sol: `print(2026, 11, 16, sep="-")`, out: "2026-11-16", need: ["sep="], why: "Sans sep, print mettrait des espaces : `2026 11 16`." },
        { t: "py", q: "Affiche `1 2 3` sur une seule ligne avec **trois** appels à `print` (un par nombre). Indice : l'option `end`.", start: `print(1)\nprint(2)\nprint(3)`, sol: `print(1, end=" ")\nprint(2, end=" ")\nprint(3)`, out: "1 2 3", need: ["end="], why: "end=\" \" remplace le retour à la ligne par un espace ; le dernier print garde son retour à la ligne." },
      ],
    },
    {
      id: "j1-variables",
      title: "Variables et affectation",
      learn: [
        "Une **variable** est un **nom** qui désigne une valeur. On la crée par une **affectation** : `age = 20`. Le signe `=` ne veut pas dire « égal » : il veut dire « le nom de gauche désigne maintenant la valeur de droite ».",
        "On peut **réaffecter** une variable : `age = age + 1` calcule d'abord la droite (20 + 1), puis range le résultat sous le nom `age`. Une variable n'existe qu'après sa première affectation.",
        "Règles de nommage : lettres, chiffres et `_`, sans commencer par un chiffre ; la casse compte (`Age` et `age` sont deux noms différents). L'usage Python est le **snake_case** : `note_finale`. On peut affecter plusieurs noms d'un coup (`x, y = 1, 2`) et même **échanger** deux valeurs : `x, y = y, x`.",
      ],
      code: `age = 20
nom = "Ana"
age = age + 1
print(nom, age)

x, y = 1, 2
x, y = y, x
print(x, y)`,
      retiens: "= range la valeur de droite sous le nom de gauche. La droite est calculée d'abord.",
      keys: [
        ["Variable", "Nom qui désigne une valeur."],
        ["Affectation", "nom = valeur : le nom désigne désormais cette valeur."],
        ["snake_case", "Convention de nommage Python : mots en minuscules séparés par _."],
      ],
      ex: [
        { t: "qcm", q: "Lequel de ces noms de variable est **invalide** ?", o: ["`note_2`", "`_total`", "`2eme_note`", "`NoteFinale`"], a: 2, why: "Un nom ne peut pas commencer par un chiffre. NoteFinale est valide (mais l'usage Python préfère note_finale)." },
        { t: "qcm", code: `a = 5\nb = a\na = 7\nprint(b)`, q: "Prédis l'affichage.", o: ["`7`", "`5`", "`12`", "`a`"], a: 1, why: "b = a donne à b la valeur 5. Réaffecter a ensuite ne change pas b." },
        { t: "fill", q: "Le signe `=` ne teste pas l'égalité : il ___ une valeur à un nom.", a: ["affecte", "assigne", "attribue", "donne"], why: "C'est l'affectation. Le test d'égalité s'écrit == (brique sur les booléens)." },
        { t: "py", q: "Échange les valeurs de `a` et `b` **en une seule ligne**, sans réécrire les nombres 3 et 8.", start: `a = 3\nb = 8\n# échange ici\nprint(a, b)`, sol: `a = 3\nb = 8\na, b = b, a\nprint(a, b)`, tests: `assert a == 8 and b == 3, "a doit valoir 8 et b doit valoir 3"`, out: "8 3", why: "a, b = b, a calcule d'abord le couple de droite (8, 3), puis l'affecte." },
        { t: "py", q: "Un compteur part de `0`. Augmente-le de 5, puis multiplie-le par 3, en réaffectant `compteur` à chaque fois. Affiche-le.", start: `compteur = 0\n`, sol: `compteur = 0\ncompteur = compteur + 5\ncompteur = compteur * 3\nprint(compteur)`, tests: `assert compteur == 15, "compteur devrait valoir 15"`, out: "15", why: "(0 + 5) × 3 = 15. On aurait aussi pu écrire compteur += 5 puis compteur *= 3." },
      ],
    },
    {
      id: "j1-nombres",
      title: "Nombres et opérateurs",
      learn: [
        "Python a deux types de nombres courants : les **entiers** (`int`) comme `42`, et les **flottants** (`float`) à virgule, écrits avec un **point** : `3.5`.",
        "Opérateurs : `+`, `-`, `*`, `/` (division **toujours flottante** : `7 / 2` donne `3.5`, `10 / 5` donne `2.0`), `//` (division **entière** : `7 // 2` donne `3`), `%` (le **reste** : `7 % 2` donne `1`), `**` (puissance : `2 ** 10` donne `1024`).",
        "Priorités : `**` d'abord, puis `* / // %`, puis `+ -`. Les parenthèses forcent l'ordre. Attention : les flottants sont des **approximations** binaires, donc `0.1 + 0.2` donne `0.30000000000000004`. On écrit aussi `x += 1` pour `x = x + 1` (de même `-=`, `*=`…).",
      ],
      code: `print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)
print(2 + 3 * 4, (2 + 3) * 4)
print(0.1 + 0.2)
n = 10
n += 5
print(n)`,
      retiens: "/ donne toujours un float ; // le quotient entier ; % le reste.",
      keys: [
        ["int / float", "Entier (42) / nombre à virgule écrit avec un point (3.5)."],
        ["//", "Division entière (quotient)."],
        ["%", "Modulo : le reste de la division entière."],
        ["**", "Puissance."],
      ],
      ex: [
        { t: "qcm", code: `print(10 / 5)`, q: "Prédis l'affichage.", o: ["`2`", "`2.0`", "`5`", "`0.5`"], a: 1, why: "/ renvoie toujours un float, même quand la division tombe juste." },
        { t: "qcm", code: `print(17 % 5, 17 // 5)`, q: "Prédis l'affichage.", o: ["`2 3`", "`3 2`", "`3.4 3`", "`2 3.4`"], a: 0, why: "17 = 5 × 3 + 2 : le reste est 2, le quotient entier 3." },
        { t: "qcm", code: `print(2 + 3 ** 2 * 2)`, q: "Prédis l'affichage.", o: ["`50`", "`20`", "`38`", "`100`"], a: 1, why: "** d'abord : 3 ** 2 = 9 ; puis * : 9 × 2 = 18 ; puis + : 2 + 18 = 20." },
        { t: "fill", q: "Pour savoir si un entier `n` est pair, on teste `n % 2 == ___`.", a: ["0"], why: "Un nombre pair a un reste nul quand on le divise par 2." },
        { t: "py", q: "On partage `pizzas = 8` parts entre `amis = 3` personnes. Crée `par_ami` (le nombre entier de parts par personne) et `reste` (les parts qui restent), **en calculant** à partir des deux variables.", start: `pizzas = 8\namis = 3\n`, sol: `pizzas = 8\namis = 3\npar_ami = pizzas // amis\nreste = pizzas % amis\nprint(par_ami, reste)`, tests: `assert par_ami == 2, "par_ami devrait valoir 2"\nassert reste == 2, "reste devrait valoir 2"\nassert isinstance(par_ami, int), "par_ami doit être un entier : utilise //"`, need: ["//", "%"], why: "8 // 3 = 2 parts chacun, 8 % 3 = 2 parts qui restent." },
      ],
    },
    {
      id: "j1-types",
      title: "Types et conversions",
      learn: [
        "Chaque valeur a un **type**, que `type(...)` révèle : `int`, `float`, `str` (chaîne de texte), `bool` (vrai/faux). Le type décide de ce qu'on peut faire : `\"5\" + 3` est une erreur, car on ne peut pas additionner du texte et un nombre.",
        "On **convertit** avec le nom du type : `int(\"42\")` donne `42`, `float(\"3.5\")` donne `3.5`, `str(42)` donne `\"42\"`. `int(3.9)` **tronque** vers zéro : `3`.",
        "Une conversion impossible lève une erreur : `int(\"douze\")` ou `int(\"3.5\")` donnent une `ValueError`. Pour une chaîne décimale, il faut passer par `float` : `int(float(\"3.5\"))`.",
      ],
      code: `print(type(42), type(3.5), type("42"), type(True))
print(int("42") + 1)
print(str(42) + "1")
print(int(3.9), float("2.5") * 2)`,
      retiens: "Le type décide des opérations possibles. On convertit avec int(), float(), str().",
      keys: [
        ["type()", "Renvoie le type d'une valeur."],
        ["str", "Type des chaînes de caractères (texte)."],
        ["Conversion", "int(), float(), str(), bool() fabriquent une valeur d'un autre type."],
      ],
      ex: [
        { t: "qcm", code: `print(type(7 / 7))`, q: "Prédis l'affichage.", o: ["`<class 'int'>`", "`<class 'float'>`", "`<class 'str'>`", "`1`"], a: 1, why: "La division / renvoie toujours un float (ici 1.0)." },
        { t: "qcm", code: `print("5" + 3)`, q: "Prédis ce qui se passe.", o: ["`8`", "`53`", "Une erreur TypeError", "`5 3`"], a: 2, why: "On ne peut pas additionner str et int. Il faut choisir : int(\"5\") + 3 donne 8, \"5\" + str(3) donne \"53\"." },
        { t: "qcm", code: `print(int(3.99))`, q: "Prédis l'affichage.", o: ["`4`", "`3`", "`3.99`", "Une erreur ValueError"], a: 1, why: "int() tronque : il coupe la partie décimale, il n'arrondit pas. Pour arrondir : round(3.99)." },
        { t: "qcm", code: `print(int("3.5"))`, q: "Prédis ce qui se passe.", o: ["`3`", "`3.5`", "`4`", "Une erreur ValueError"], a: 3, why: "int() n'accepte pas une chaîne décimale. Il faut int(float(\"3.5\")) qui donne 3." },
        { t: "py", q: "`prix` est une **chaîne** `\"19.90\"`. Crée `total`, le prix de 3 articles, sous forme de nombre.", start: `prix = "19.90"\n`, sol: `prix = "19.90"\ntotal = float(prix) * 3\nprint(total)`, tests: `assert isinstance(total, float), "total doit être un nombre (float), pas une chaîne"\nassert abs(total - 59.7) < 1e-9, "total devrait valoir 59.7"`, why: "\"19.90\" * 3 répéterait le texte ! Il faut d'abord float(prix)." },
      ],
    },
    {
      id: "j1-chaines",
      title: "Les chaînes de caractères",
      learn: [
        "Une **chaîne** (`str`) est du texte entre guillemets simples `'...'` ou doubles `\"...\"`. Les deux se valent ; on choisit celui qui évite les conflits : `\"l'été\"` ou `'il a dit \"oui\"'`.",
        "`+` **concatène** (colle) deux chaînes, `*` **répète** une chaîne : `\"ha\" * 3` donne `\"hahaha\"`. `len(...)` donne la **longueur** (nombre de caractères, espaces compris).",
        "On ne peut concaténer que des chaînes : `\"Âge : \" + 20` est une `TypeError`. Il faut convertir : `\"Âge : \" + str(20)`, ou utiliser une f-string (brique suivante).",
      ],
      code: `prenom = "Ana"
message = "Salut " + prenom + " !"
print(message)
print("ha" * 3)
print(len(prenom), len("l'été"))
print('Il a dit "oui"', "et l'autre aussi")`,
      retiens: "+ colle, * répète, len() compte. Seules des chaînes se concatènent entre elles.",
      keys: [
        ["Concaténation", "Coller deux chaînes avec +."],
        ["len()", "Nombre d'éléments : ici, de caractères."],
      ],
      ex: [
        { t: "qcm", code: `print(len("Bonjour !"))`, q: "Prédis l'affichage.", o: ["`8`", "`9`", "`7`", "`10`"], a: 1, why: "7 lettres + l'espace + le point d'exclamation = 9 caractères." },
        { t: "qcm", code: `print("ab" * 2 + "c")`, q: "Prédis l'affichage.", o: ["`abc abc`", "`ababc`", "`abcabc`", "`ab2c`"], a: 1, why: "* passe avant + : \"ab\" * 2 = \"abab\", puis + \"c\"." },
        { t: "fill", q: "Pour connaître le nombre de caractères d'une chaîne `s`, on écrit ___(s).", a: ["len"], why: "len() marche aussi pour les listes, les dictionnaires…" },
        { t: "py", q: "Crée `ligne`, une chaîne faite de **30** signes `=`, sans les taper un par un. Affiche-la.", start: ``, sol: `ligne = "=" * 30\nprint(ligne)`, tests: `assert ligne == "=" * 30, "ligne doit contenir exactement 30 signes ="`, need: ["*"], why: "La répétition * évite les erreurs de comptage." },
        { t: "py", q: "Avec `prenom = \"Lina\"` et `age = 19`, affiche exactement `Lina a 19 ans` **par concaténation** avec `+`.", start: `prenom = "Lina"\nage = 19\nprint(prenom + " a " + age + " ans")`, sol: `prenom = "Lina"\nage = 19\nprint(prenom + " a " + str(age) + " ans")`, out: "Lina a 19 ans", need: ["+"], why: "age est un int : il faut str(age) pour le coller à du texte. Le code de départ lève une TypeError." },
      ],
    },
    {
      id: "j1-fstrings",
      title: "Les f-strings",
      learn: [
        "Une **f-string** est une chaîne précédée de `f` : `f\"Bonjour {nom}\"`. Chaque `{...}` est **remplacé par la valeur** de l'expression qu'il contient, convertie en texte automatiquement. On peut y mettre un calcul : `f\"{2 + 3}\"` donne `\"5\"`.",
        "Après `:` on précise un **format** : `{x:.2f}` affiche 2 décimales (arrondi), `{n:5}` réserve 5 caractères, `{n:03}` complète avec des zéros (`007`).",
        "C'est la façon la plus lisible de construire un message en Python moderne : pas besoin de `str()`, pas de `+` en cascade.",
      ],
      code: `nom = "Ana"
note = 15.456
print(f"{nom} a eu {note:.1f}/20")
print(f"2 + 3 = {2 + 3}")
print(f"Commande n°{7:03}")`,
      retiens: "f\"...{expr}...\" insère la valeur ; {x:.2f} donne 2 décimales.",
      keys: [
        ["f-string", "Chaîne f\"...\" où chaque {expression} est remplacée par sa valeur."],
        [":.2f", "Format : nombre à 2 décimales."],
      ],
      ex: [
        { t: "qcm", code: `x = 3\nprint(f"{x} * 2 = {x * 2}")`, q: "Prédis l'affichage.", o: ["`3 * 2 = 6`", "`{x} * 2 = {x * 2}`", "`x * 2 = 6`", "`3 * 2 = x * 2`"], a: 0, why: "Chaque {…} est évalué : x donne 3, x * 2 donne 6. Le reste est recopié tel quel." },
        { t: "qcm", code: `print(f"{2 / 3:.2f}")`, q: "Prédis l'affichage.", o: ["`0.66`", "`0.67`", "`0.6666666666666666`", "`.67`"], a: 1, why: ".2f arrondit à 2 décimales : 0.666… devient 0.67." },
        { t: "qcm", code: `nom = "Léo"\nprint("Salut {nom}")`, q: "Prédis l'affichage.", o: ["`Salut Léo`", "`Salut {nom}`", "Une erreur NameError", "`Salut nom`"], a: 1, why: "Sans le f devant les guillemets, les accolades restent du texte ordinaire. Oubli très fréquent." },
        { t: "fill", q: "Pour afficher `pi` avec 3 décimales : `f\"{pi:___}\"`.", a: [".3f"], why: ".3f : 3 chiffres après la virgule, format flottant." },
        { t: "py", q: "Avec `qte = 3` et `prix = 4.5`, affiche exactement `3 x 4.50 € = 13.50 €` avec **une** f-string.", start: `qte = 3\nprix = 4.5\n`, sol: `qte = 3\nprix = 4.5\nprint(f"{qte} x {prix:.2f} € = {qte * prix:.2f} €")`, out: "3 x 4.50 € = 13.50 €", need: ["{"], why: "Le calcul qte * prix se fait directement dans les accolades, formaté avec :.2f." },
      ],
    },
    {
      id: "j1-input",
      title: "Lire une saisie avec input",
      learn: [
        "`input()` attend que l'utilisateur tape une ligne et la **renvoie**. Le texte entre parenthèses est une invite affichée avant : `input(\"Ton prénom ? \")`.",
        "**Piège majeur** : `input()` renvoie **toujours une chaîne**, même si l'utilisateur tape un nombre. Pour calculer, il faut convertir : `age = int(input())`.",
        "Dans cette page, les exercices fournissent les lignes tapées à l'avance (on te les indique). Dans le bac à sable, tu peux les écrire toi-même dans « Entrées pour input() ».",
      ],
      code: `nom = input("Ton prénom ? ")
age = int(input("Ton âge ? "))
print()
print(f"{nom} aura {age + 1} ans l'an prochain")`,
      stdin: "Ana\n19",
      retiens: "input() renvoie toujours une chaîne : convertis avec int() ou float() avant de calculer.",
      keys: [["input()", "Lit une ligne tapée par l'utilisateur et la renvoie sous forme de chaîne."]],
      ex: [
        { t: "qcm", q: "L'utilisateur tape `42`. Quel est le type de `input()` ?", o: ["`int`", "`str`", "`float`", "Ça dépend de ce qui est tapé"], a: 1, why: "input() renvoie toujours un str. C'est à toi de convertir." },
        { t: "qcm", code: `n = input()\nprint(n * 2)`, stdin: "4", q: "L'utilisateur tape `4`. Prédis l'affichage.", o: ["`8`", "`44`", "`4 4`", "Une erreur TypeError"], a: 1, why: "n vaut la chaîne \"4\" ; une chaîne * 2 se répète : \"44\"." },
        { t: "fill", q: "Pour lire un nombre entier : `n = ___(input())`.", a: ["int"], why: "int() convertit la chaîne lue en entier." },
        { t: "py", q: "On tape deux nombres (`7` puis `5`), un par ligne. Lis-les avec `input()` (sans invite) et affiche **leur somme**.", stdin: "7\n5", start: `a = input()\nb = input()\nprint(a + b)`, sol: `a = int(input())\nb = int(input())\nprint(a + b)`, out: "12", why: "Le code de départ affiche 75 : il colle deux chaînes. Il faut convertir avec int()." },
      ],
    },
    {
      id: "j1-booleens",
      title: "Booléens et comparaisons",
      learn: [
        "Le type `bool` n'a que deux valeurs : `True` et `False` (avec majuscule). On les obtient par des **comparaisons** : `==` (égal), `!=` (différent), `<`, `<=`, `>`, `>=`. Ne confonds pas `==` (comparer) et `=` (affecter).",
        "On combine avec `and` (les deux vrais), `or` (au moins un vrai), `not` (inverse). Python évalue **en court-circuit** : dans `a or b`, si `a` est vrai, `b` n'est même pas calculé.",
        "Python permet de **chaîner** : `12 < age < 20` veut dire `12 < age and age < 20`. Les chaînes se comparent aussi : `\"a\" == \"A\"` est `False` (la casse compte).",
      ],
      code: `age = 17
print(age >= 18)
print(age > 12 and age < 20)
print(12 < age < 20)
print(not True, "a" == "A", 3 != 4)`,
      retiens: "== compare, = affecte. and, or, not combinent ; or s'arrête au premier vrai.",
      keys: [
        ["bool", "Type des valeurs True et False."],
        ["==", "Teste l'égalité (à ne pas confondre avec = qui affecte)."],
        ["Court-circuit", "and/or s'arrêtent dès que le résultat est connu."],
      ],
      ex: [
        { t: "qcm", code: `print(3 == 3.0)`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "Une erreur TypeError", "`3`"], a: 0, why: "== compare les valeurs : l'entier 3 et le flottant 3.0 sont égaux." },
        { t: "qcm", code: `print(5 > 3 or 1 / 0)`, q: "Prédis ce qui se passe.", o: ["`True`", "Une erreur ZeroDivisionError", "`False`", "`1`"], a: 0, why: "Court-circuit : 5 > 3 est vrai, donc or ne calcule pas 1 / 0." },
        { t: "qcm", code: `x = 7\nprint(1 < x < 5)`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "Une erreur SyntaxError", "`7`"], a: 1, why: "1 < 7 est vrai mais 7 < 5 est faux : la chaîne entière est fausse." },
        { t: "fill", q: "L'opérateur qui teste l'égalité s'écrit ___.", a: ["=="], why: "Un seul = affecte ; deux == comparent." },
        { t: "py", q: "Avec `age = 15`, crée le booléen `ado` qui vaut `True` si `age` est compris entre 13 et 19 inclus. Utilise une comparaison, pas `True` écrit à la main.", start: `age = 15\n`, sol: `age = 15\nado = 13 <= age <= 19\nprint(ado)`, tests: `assert ado is True, "avec age = 15, ado doit valoir True"`, ban: ["= True", "=True"], why: "13 <= age <= 19 donne directement un booléen." },
      ],
    },
    {
      id: "j1-erreurs",
      title: "Lire un message d'erreur",
      learn: [
        "Quand Python rencontre un problème, il s'arrête et affiche une **trace** (traceback). **Lis la dernière ligne d'abord** : elle donne le **type d'erreur** et un message. La ligne `line N` au-dessus dit où chercher.",
        "Les plus courantes : `NameError` (nom inconnu : faute de frappe, variable pas encore créée), `TypeError` (opération impossible entre ces types), `ValueError` (bon type, mauvaise valeur : `int(\"abc\")`), `ZeroDivisionError`, `SyntaxError` (code mal écrit : parenthèse, deux-points oubliés), `IndentationError` (décalage incorrect).",
        "Une erreur n'est pas un échec : c'est une **information**. Le réflexe : lire, comprendre, corriger une seule chose, relancer.",
      ],
      code: `prix = 10
print(Prix * 2)`,
      codeErr: true,
      retiens: "Lis la dernière ligne de la trace : type d'erreur + message. Puis la ligne indiquée.",
      keys: [
        ["Traceback", "Trace affichée lors d'une erreur ; la dernière ligne donne le type et le message."],
        ["NameError", "Nom inconnu : faute de frappe ou variable pas encore définie."],
        ["ValueError", "Valeur inacceptable pour l'opération (ex. int(\"abc\"))."],
      ],
      ex: [
        { t: "qcm", q: "Dans une trace d'erreur, que lire en premier ?", o: ["La première ligne", "La dernière ligne", "Le nom du fichier", "Rien, on relance"], a: 1, why: "La dernière ligne donne le type d'erreur et son message ; le reste dit où." },
        { t: "qcm", code: `print(10 / 0)`, q: "Prédis ce qui se passe.", o: ["`0`", "`inf`", "Une erreur ZeroDivisionError", "Une erreur ValueError"], a: 2, why: "Diviser par zéro est interdit : ZeroDivisionError." },
        { t: "qcm", code: `print(int("douze"))`, q: "Prédis ce qui se passe.", o: ["`12`", "Une erreur TypeError", "Une erreur ValueError", "Une erreur NameError"], a: 2, why: "int reçoit bien une chaîne (bon type), mais elle ne représente pas un nombre : ValueError." },
        { t: "qcm", code: `nombre = 4\nprint(nombr + 1)`, q: "Prédis ce qui se passe.", o: ["`5`", "Une erreur NameError", "Une erreur TypeError", "`nombr1`"], a: 1, why: "nombr n'a jamais été défini : faute de frappe, NameError." },
        { t: "py", q: "Ce programme plante. On tape `41` : corrige-le pour qu'il affiche `42`.", stdin: "41", start: `nb = input()\nprint(nb + 1)`, sol: `nb = int(input())\nprint(nb + 1)`, out: "42", why: "TypeError : nb est une chaîne. La conversion int() règle le problème." },
      ],
    },
  ],
});
