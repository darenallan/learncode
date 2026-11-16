/* Jour 3 · Les chaînes en détail : index, tranches, immuabilité, méthodes, split/join,
   recherche, parcours, caractères spéciaux, formatage avancé.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j3",
  label: "Jour 3",
  title: "Les chaînes en détail",
  summary: "Accéder à un caractère, découper une tranche, transformer avec les méthodes, découper et recoller avec split et join, chercher dans un texte, formater proprement.",
  bricks: [
    {
      id: "j3-index",
      title: "Accéder à un caractère : l'index",
      learn: [
        "Une chaîne est une **séquence** de caractères numérotés à partir de **0**. `s[0]` est le premier caractère, `s[1]` le deuxième… Le dernier est `s[len(s) - 1]`.",
        "Les **index négatifs** comptent depuis la fin : `s[-1]` est le dernier caractère, `s[-2]` l'avant-dernier. C'est la façon idiomatique d'atteindre la fin.",
        "Un index hors de la chaîne lève une `IndexError` : pour `\"chat\"` (4 caractères), les index valides vont de 0 à 3 (ou de -4 à -1).",
      ],
      code: `mot = "Python"
print(mot[0], mot[1], mot[5])
print(mot[-1], mot[-2])
print(len(mot), mot[len(mot) - 1])`,
      retiens: "Le premier index est 0, le dernier est -1. len(s) - 1 est le dernier index positif.",
      keys: [
        ["Index", "Position d'un élément dans une séquence, à partir de 0."],
        ["Index négatif", "Position comptée depuis la fin : -1 est le dernier élément."],
        ["IndexError", "Erreur levée quand on accède à une position qui n'existe pas."],
      ],
      ex: [
        { t: "qcm", code: `s = "bonjour"\nprint(s[3])`, q: "Prédis l'affichage.", o: ["`n`", "`j`", "`o`", "`bon`"], a: 1, why: "b=0, o=1, n=2, j=3." },
        { t: "qcm", code: `s = "bonjour"\nprint(s[-2])`, q: "Prédis l'affichage.", o: ["`u`", "`r`", "`o`", "`j`"], a: 0, why: "-1 est r, -2 est u." },
        { t: "qcm", code: `s = "chat"\nprint(s[4])`, q: "Prédis ce qui se passe.", o: ["`t`", "Une chaîne vide", "Une erreur IndexError", "`c`"], a: 2, why: "4 caractères : index de 0 à 3. s[4] n'existe pas." },
        { t: "fill", q: "Le dernier caractère d'une chaîne `s` s'écrit `s[___]`.", a: ["-1"], why: "Plus court et plus sûr que s[len(s) - 1]." },
        { t: "py", q: "Avec `nom = \"Diallo\"` et `prenom = \"Lina\"`, crée `initiales` qui vaut `\"L.D.\"` en utilisant les index.", start: `prenom = "Lina"\nnom = "Diallo"\n`, sol: `prenom = "Lina"\nnom = "Diallo"\ninitiales = prenom[0] + "." + nom[0] + "."\nprint(initiales)`, tests: `assert initiales == "L.D.", "initiales doit valoir 'L.D.'"`, need: ["[0]"], why: "prenom[0] et nom[0] donnent les premières lettres." },
      ],
    },
    {
      id: "j3-tranches",
      title: "Les tranches (slices)",
      learn: [
        "`s[a:b]` extrait une **tranche** : du caractère d'index `a` **inclus** à `b` **exclu** (comme `range`). `s[a:b]` contient donc `b - a` caractères.",
        "On peut omettre une borne : `s[:3]` = les 3 premiers, `s[3:]` = tout à partir de l'index 3, `s[-3:]` = les 3 derniers, `s[:]` = une copie entière.",
        "Un 3e nombre donne le **pas** : `s[::2]` prend un caractère sur deux, `s[::-1]` **renverse** la chaîne. Contrairement à l'index simple, une tranche hors limites ne lève pas d'erreur : elle s'arrête au bout.",
      ],
      code: `s = "programmation"
print(s[0:3], s[3:7])
print(s[:4], s[-5:])
print(s[::2])
print(s[::-1])
print(s[5:100])`,
      retiens: "s[a:b] : de a inclus à b exclu. s[::-1] renverse.",
      keys: [
        ["Tranche (slice)", "s[début:fin:pas] : sous-séquence, fin exclue."],
        ["s[::-1]", "La séquence renversée."],
      ],
      ex: [
        { t: "qcm", code: `s = "Bonjour"\nprint(s[1:4])`, q: "Prédis l'affichage.", o: ["`Bon`", "`onj`", "`onjo`", "`njo`"], a: 1, why: "Index 1, 2, 3 : o, n, j. L'index 4 est exclu." },
        { t: "qcm", code: `s = "Bonjour"\nprint(s[-4:])`, q: "Prédis l'affichage.", o: ["`jour`", "`Bonj`", "`our`", "`njour`"], a: 0, why: "Les 4 derniers caractères." },
        { t: "qcm", code: `print("abcdef"[::2])`, q: "Prédis l'affichage.", o: ["`ab`", "`ace`", "`bdf`", "`fedcba`"], a: 1, why: "Un caractère sur deux en partant de l'index 0 : a, c, e." },
        { t: "fill", q: "Pour renverser une chaîne `s` : `s[___]`.", a: ["::-1"], why: "Pas de -1 : on parcourt de la fin vers le début." },
        { t: "py", q: "`fichier = \"rapport_final.pdf\"`. Crée `extension` (les 3 derniers caractères) et `base` (tout sauf les 4 derniers, donc sans le point), avec des tranches.", start: `fichier = "rapport_final.pdf"\n`, sol: `fichier = "rapport_final.pdf"\nextension = fichier[-3:]\nbase = fichier[:-4]\nprint(base, extension)`, tests: `assert extension == "pdf", "extension doit valoir 'pdf'"\nassert base == "rapport_final", "base doit valoir 'rapport_final'"`, need: [":"], why: "fichier[-3:] : la fin ; fichier[:-4] : tout sauf les 4 derniers caractères (.pdf)." },
      ],
    },
    {
      id: "j3-immuable",
      title: "Les chaînes sont immuables",
      learn: [
        "Une chaîne est **immuable** : une fois créée, on ne peut pas la modifier. `s[0] = \"B\"` lève une `TypeError`.",
        "Pour « changer » une chaîne, on en **construit une nouvelle** et on réaffecte le nom : `s = \"B\" + s[1:]`. L'ancienne valeur est simplement abandonnée.",
        "Conséquence importante pour la suite : les méthodes de chaîne (`upper`, `replace`…) **ne modifient pas** la chaîne ; elles **renvoient** une nouvelle chaîne qu'il faut récupérer.",
      ],
      code: `s = "bonjour"
s = "B" + s[1:]
print(s)
t = s.upper()
print(s, t)`,
      retiens: "On ne modifie jamais une chaîne : on en crée une nouvelle et on la réaffecte.",
      keys: [["Immuable", "Qui ne peut pas être modifié après création (str, int, tuple…)."]],
      ex: [
        { t: "qcm", code: `s = "chat"\ns[0] = "C"`, q: "Prédis ce qui se passe.", o: ["s devient `Chat`", "Une erreur TypeError", "Une erreur IndexError", "Rien ne change, sans erreur"], a: 1, why: "Les chaînes sont immuables : l'affectation d'un caractère est interdite." },
        { t: "qcm", code: `s = "salut"\ns.upper()\nprint(s)`, q: "Prédis l'affichage.", o: ["`SALUT`", "`salut`", "`Salut`", "`None`"], a: 1, why: "upper() renvoie une nouvelle chaîne, mais on ne l'a pas récupérée. s n'a pas changé." },
        { t: "fill", q: "Une valeur qui ne peut pas être modifiée après sa création est dite ___.", a: ["immuable", "immutable", "non mutable"], why: "str, int, float, bool et tuple sont immuables ; les listes ne le sont pas." },
        { t: "py", q: "`mot = \"python\"`. Remplace la première lettre par une majuscule en **construisant une nouvelle chaîne** (avec `upper` sur la première lettre et une tranche), et réaffecte `mot`.", start: `mot = "python"\n`, sol: `mot = "python"\nmot = mot[0].upper() + mot[1:]\nprint(mot)`, tests: `assert mot == "Python", "mot doit valoir 'Python'"`, need: ["[1:]"], ban: ["capitalize", "title"], why: "mot[0].upper() donne \"P\", mot[1:] le reste." },
      ],
    },
    {
      id: "j3-methodes",
      title: "Les méthodes de chaîne",
      learn: [
        "Une **méthode** est une fonction attachée à une valeur, appelée avec un point : `s.upper()`. Les plus utiles : `upper()` (majuscules), `lower()` (minuscules), `capitalize()` (première lettre en majuscule), `title()` (chaque mot), `strip()` (retire les espaces au début et à la fin), `replace(a, b)` (remplace toutes les occurrences de `a` par `b`).",
        "Elles **renvoient** une nouvelle chaîne. On peut les **enchaîner** : `s.strip().lower()` retire les espaces puis met en minuscules.",
        "Réflexe pour comparer des saisies : normaliser avec `.strip().lower()` avant le `==`.",
      ],
      code: `s = "  Bonjour le Monde  "
print("[" + s.strip() + "]")
print(s.upper())
print(s.strip().lower())
print("le chat".title())
print("a-b-c".replace("-", "+"))`,
      retiens: "s.methode() renvoie une nouvelle chaîne ; on peut enchaîner : s.strip().lower().",
      keys: [
        ["Méthode", "Fonction attachée à une valeur, appelée avec valeur.methode()."],
        ["strip()", "Retire les espaces (et retours à la ligne) au début et à la fin."],
        ["replace(a, b)", "Remplace toutes les occurrences de a par b."],
      ],
      ex: [
        { t: "qcm", code: `print("  Oui ".strip().lower())`, q: "Prédis l'affichage.", o: ["`oui`", "`  oui `", "`OUI`", "`Oui`"], a: 0, why: "strip() retire les espaces des bords, puis lower() met en minuscules." },
        { t: "qcm", code: `print("banane".replace("an", "AN"))`, q: "Prédis l'affichage.", o: ["`bANane`", "`bANANe`", "`BANANE`", "`banane`"], a: 1, why: "replace remplace **toutes** les occurrences : les deux \"an\"." },
        { t: "fill", q: "Pour mettre une chaîne `s` en minuscules : `s.___()`.", a: ["lower"], why: "upper() fait l'inverse." },
        { t: "py", q: "`reponse` contient la saisie brute `\"  OUI \"`. Crée le booléen `accepte` qui vaut `True` si la réponse, nettoyée et en minuscules, vaut `\"oui\"`.", start: `reponse = "  OUI "\n`, sol: `reponse = "  OUI "\naccepte = reponse.strip().lower() == "oui"\nprint(accepte)`, tests: `assert accepte is True, "accepte doit valoir True"`, need: ["strip", "lower"], why: "Toujours normaliser une saisie avant de la comparer." },
        { t: "py", q: "`phrase = \"le python est un langage\"`. Affiche-la avec une majuscule à chaque mot, puis la même phrase où chaque espace est remplacé par `_`.", start: `phrase = "le python est un langage"\n`, sol: `phrase = "le python est un langage"\nprint(phrase.title())\nprint(phrase.replace(" ", "_"))`, out: "Le Python Est Un Langage\nle_python_est_un_langage", why: "title() et replace() renvoient chacune une nouvelle chaîne ; phrase reste inchangée." },
      ],
    },
    {
      id: "j3-split-join",
      title: "Découper et recoller : split et join",
      learn: [
        "`s.split(sep)` **découpe** une chaîne en **liste** de morceaux, à chaque séparateur : `\"a,b,c\".split(\",\")` donne `['a', 'b', 'c']`. Sans argument, `split()` coupe sur les espaces (même multiples) et ignore ceux des bords.",
        "`sep.join(liste)` fait l'inverse : il **recolle** une liste de chaînes avec `sep` entre chaque : `\"-\".join(['a', 'b', 'c'])` donne `'a-b-c'`. Attention à l'ordre : c'est le **séparateur** qui porte la méthode.",
        "`join` exige des chaînes : pour des nombres, il faut les convertir d'abord. Les listes sont au jour 4 ; ici on s'en sert juste comme résultat de `split`.",
      ],
      code: `ligne = "Ana;19;Lyon"
morceaux = ligne.split(";")
print(morceaux)
print(morceaux[0], morceaux[2])
print("  plusieurs   espaces ici ".split())
print(" / ".join(["Paris", "Lyon", "Nantes"]))`,
      retiens: "split coupe une chaîne en liste ; \"sep\".join(liste) recolle une liste en chaîne.",
      keys: [
        ["split()", "Découpe une chaîne en liste selon un séparateur (espaces par défaut)."],
        ["join()", "sep.join(liste) : recolle des chaînes avec sep entre elles."],
      ],
      ex: [
        { t: "qcm", code: `print("12/05/2026".split("/"))`, q: "Prédis l'affichage.", o: ["`['12', '05', '2026']`", "`[12, 5, 2026]`", "`12 05 2026`", "`['12/05/2026']`"], a: 0, why: "split renvoie une liste de chaînes (pas de nombres)." },
        { t: "qcm", code: `print("-".join("abc"))`, q: "Prédis l'affichage.", o: ["`abc`", "`a-b-c`", "`-abc-`", "Une erreur TypeError"], a: 1, why: "Une chaîne est une séquence de caractères : join recolle 'a', 'b', 'c' avec des tirets." },
        { t: "qcm", code: `print(len("  un deux   trois ".split()))`, q: "Prédis l'affichage.", o: ["`3`", "`5`", "`8`", "`1`"], a: 0, why: "split() sans argument ignore les espaces multiples et ceux des bords : 3 mots." },
        { t: "fill", q: "Pour recoller la liste `mots` avec des espaces : `\" \".___(mots)`.", a: ["join"], why: "C'est le séparateur qui appelle join." },
        { t: "py", q: "`date = \"2026-11-16\"`. Avec `split` puis `join`, crée `date_fr` qui vaut `\"16/11/2026\"`.", start: `date = "2026-11-16"\n`, sol: `date = "2026-11-16"\nannee, mois, jour = date.split("-")\ndate_fr = "/".join([jour, mois, annee])\nprint(date_fr)`, tests: `assert date_fr == "16/11/2026", "date_fr doit valoir '16/11/2026'"`, need: ["split", "join"], why: "On déballe les 3 morceaux, puis on les recolle dans l'ordre jour/mois/année." },
      ],
    },
    {
      id: "j3-chercher",
      title: "Chercher dans une chaîne",
      learn: [
        "`a in s` teste si `a` est **contenu** dans `s` : `\"py\" in \"python\"` vaut `True`. C'est le test le plus lisible.",
        "`s.find(a)` renvoie l'**index** de la première occurrence, ou **-1** si absent. `s.index(a)` fait pareil mais lève une `ValueError` si absent. `s.count(a)` compte les occurrences.",
        "`s.startswith(a)` et `s.endswith(a)` testent le début et la fin : parfait pour les extensions de fichiers ou les préfixes.",
      ],
      code: `email = "lina.diallo@ecole.fr"
print("@" in email)
print(email.find("@"), email.find("#"))
print(email.count("l"))
print(email.endswith(".fr"), email.startswith("lina"))
print(email[email.find("@") + 1:])`,
      retiens: "in pour tester, find pour la position (-1 si absent), count pour compter.",
      keys: [
        ["in", "a in s : True si a apparaît dans s."],
        ["find()", "Index de la première occurrence, -1 si absente."],
        ["count()", "Nombre d'occurrences."],
      ],
      ex: [
        { t: "qcm", code: `print("abc".find("z"))`, q: "Prédis l'affichage.", o: ["`0`", "`-1`", "`None`", "Une erreur ValueError"], a: 1, why: "find renvoie -1 quand c'est absent ; c'est index qui lèverait une erreur." },
        { t: "qcm", code: `print("Mississippi".count("ss"))`, q: "Prédis l'affichage.", o: ["`1`", "`2`", "`4`", "`3`"], a: 1, why: "\"ss\" apparaît deux fois : Mi**ss**i**ss**ippi." },
        { t: "qcm", code: `print("Py" in "python")`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "`0`", "Une erreur TypeError"], a: 1, why: "La casse compte : \"Py\" n'est pas dans \"python\" (minuscules)." },
        { t: "py", q: "`email = \"zoe.martin@mail.com\"`. Crée `identifiant` (tout ce qui est avant le `@`) et `domaine` (tout ce qui est après), avec `find` et des tranches.", start: `email = "zoe.martin@mail.com"\n`, sol: `email = "zoe.martin@mail.com"\npos = email.find("@")\nidentifiant = email[:pos]\ndomaine = email[pos + 1:]\nprint(identifiant, domaine)`, tests: `assert identifiant == "zoe.martin", "identifiant doit valoir 'zoe.martin'"\nassert domaine == "mail.com", "domaine doit valoir 'mail.com'"`, need: ["find"], why: "pos est l'index du @ ; avant : [:pos], après : [pos + 1:]." },
      ],
    },
    {
      id: "j3-parcourir",
      title: "Parcourir et construire une chaîne",
      learn: [
        "`for c in s:` parcourt la chaîne **caractère par caractère**. Combiné à un accumulateur chaîne (`resultat = \"\"` puis `resultat += c`), on construit une nouvelle chaîne transformée.",
        "Tests de caractère utiles : `c.isdigit()` (chiffre), `c.isalpha()` (lettre), `c.isupper()`, `c.islower()`, `c.isspace()`. Ils marchent aussi sur une chaîne entière : `\"2026\".isdigit()` vaut `True`.",
        "Pour avoir aussi la position, on utilisera `enumerate` (jour 4).",
      ],
      code: `texte = "R2-D2 a 3 bras"
chiffres = ""
for c in texte:
    if c.isdigit():
        chiffres += c
print(chiffres)
print("2026".isdigit(), "20a6".isdigit())`,
      retiens: "for c in s parcourt les caractères ; on construit le résultat dans une nouvelle chaîne.",
      keys: [["isdigit() / isalpha()", "Testent si les caractères sont des chiffres / des lettres."]],
      ex: [
        { t: "qcm", code: `r = ""\nfor c in "abc":\n    r = c + r\nprint(r)`, q: "Prédis l'affichage.", o: ["`abc`", "`cba`", "`aabbcc`", "`c`"], a: 1, why: "Chaque caractère est ajouté devant : a, puis ba, puis cba." },
        { t: "qcm", code: `print("12.5".isdigit())`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "`12.5`", "Une erreur ValueError"], a: 1, why: "Le point n'est pas un chiffre : isdigit() est faux." },
        { t: "py", q: "Crée `sans_voyelles` : la chaîne `texte` dont on a retiré toutes les voyelles minuscules (`aeiouy`), avec une boucle.", start: `texte = "programmation python"\n`, sol: `texte = "programmation python"\nsans_voyelles = ""\nfor c in texte:\n    if c not in "aeiouy":\n        sans_voyelles += c\nprint(sans_voyelles)`, tests: `assert sans_voyelles == "prgrmmtn pthn", "résultat attendu : 'prgrmmtn pthn'"`, need: ["for"], why: "not in garde les caractères absents de la chaîne des voyelles." },
        { t: "py", q: "Compte dans `maj` le nombre de lettres majuscules de `texte`.", start: `texte = "Le Petit Prince De Saint-Exupéry"\n`, sol: `texte = "Le Petit Prince De Saint-Exupéry"\nmaj = 0\nfor c in texte:\n    if c.isupper():\n        maj += 1\nprint(maj)`, tests: `assert maj == 6, "il y a 6 majuscules"`, need: ["isupper"], why: "L, P, P, D, S, E : 6 majuscules." },
      ],
    },
    {
      id: "j3-speciaux",
      title: "Caractères spéciaux et chaînes multilignes",
      learn: [
        "Dans une chaîne, la **barre oblique inverse** `\\` introduit une **séquence d'échappement** : `\\n` = retour à la ligne, `\\t` = tabulation, `\\\"` = guillemet, `\\\\` = la barre elle-même. `len(\"a\\nb\")` vaut 3 : `\\n` est **un seul** caractère.",
        "Les **triples guillemets** `\"\"\"...\"\"\"` créent une chaîne sur plusieurs lignes, retours à la ligne compris. On s'en sert pour les longs textes et les docstrings (jour 6).",
        "Une chaîne **brute** `r\"...\"` désactive l'échappement : `r\"C:\\nouveau\"` garde le `\\n` tel quel. Utile pour les chemins Windows et les expressions régulières.",
      ],
      code: `print("ligne 1\\nligne 2")
print("nom\\tâge")
print("Il a dit \\"oui\\"")
print(len("a\\nb"))
texte = """Premier vers,
second vers."""
print(texte)
print(r"C:\\nouveau")`,
      retiens: "\\n est un seul caractère : le retour à la ligne. \"\"\"...\"\"\" pour plusieurs lignes.",
      keys: [
        ["\\n", "Séquence d'échappement : retour à la ligne."],
        ["\"\"\"...\"\"\"", "Chaîne sur plusieurs lignes."],
      ],
      ex: [
        { t: "qcm", code: `print(len("a\\tb"))`, q: "Prédis l'affichage.", o: ["`4`", "`3`", "`2`", "`5`"], a: 1, why: "\\t est un seul caractère (tabulation) : a, tabulation, b." },
        { t: "qcm", code: `print("un\\ndeux".split("\\n"))`, q: "Prédis l'affichage.", o: ["`['un', 'deux']`", "`['un\\\\ndeux']`", "`['un', '', 'deux']`", "`un deux`"], a: 0, why: "split(\"\\n\") coupe au retour à la ligne : c'est ainsi qu'on découpe un texte en lignes (ou avec splitlines())." },
        { t: "fill", q: "La séquence qui représente un retour à la ligne s'écrit `\\___`.", a: ["n"], why: "\\n (newline). \\t est la tabulation." },
        { t: "py", q: "Avec **un seul** `print` et des `\\n`, affiche ces trois lignes : `Nom : Lina`, `Âge : 19`, `Ville : Lyon`.", start: ``, sol: `print("Nom : Lina\\nÂge : 19\\nVille : Lyon")`, out: "Nom : Lina\nÂge : 19\nVille : Lyon", need: ["\\n"], why: "Chaque \\n passe à la ligne dans la même chaîne." },
      ],
    },
    {
      id: "j3-format",
      title: "Formatage avancé des f-strings",
      learn: [
        "Les f-strings alignent le texte dans une **largeur** donnée : `{x:<10}` à gauche, `{x:>10}` à droite, `{x:^10}` centré, sur 10 caractères. On peut choisir le caractère de remplissage : `{x:*^10}`.",
        "Pour les nombres : `{n:05}` complète à 5 chiffres avec des zéros, `{n:,}` sépare les milliers par des virgules, `{x:.1%}` affiche un pourcentage, `{x:8.2f}` = largeur 8 et 2 décimales.",
        "C'est ce qu'il faut pour afficher des tableaux propres en console.",
      ],
      code: `for nom, prix in [("Café", 1.5), ("Croissant", 1.2), ("Jus", 3)]:
    print(f"{nom:<10}{prix:>6.2f} €")
print(f"{'MENU':*^16}")
print(f"{42:05}", f"{1234567:,}", f"{0.256:.1%}")`,
      retiens: "{x:<10} gauche, {x:>10} droite, {x:^10} centre ; {n:05} zéros ; {x:.1%} pourcentage.",
      keys: [["Spécification de format", "Ce qui suit : dans {x:...} : alignement, largeur, décimales, type."]],
      ex: [
        { t: "qcm", code: `print(f"[{'ok':>5}]")`, q: "Prédis l'affichage.", o: ["`[ok   ]`", "`[   ok]`", "`[ ok  ]`", "`[ok]`"], a: 1, why: "> aligne à droite dans 5 caractères : 3 espaces puis ok." },
        { t: "qcm", code: `print(f"{7:03}")`, q: "Prédis l'affichage.", o: ["`7`", "`007`", "`700`", "`  7`"], a: 1, why: "03 : largeur 3, complétée par des zéros à gauche." },
        { t: "qcm", code: `print(f"{0.5:.0%}")`, q: "Prédis l'affichage.", o: ["`0.5%`", "`50%`", "`5%`", "`0%`"], a: 1, why: "% multiplie par 100 et ajoute le signe ; .0 : sans décimale." },
        { t: "py", q: "Affiche le ticket ci-dessous **exactement** : chaque nom aligné à gauche sur 8 caractères, chaque prix aligné à droite sur 6 avec 2 décimales. Lignes attendues : `Pain      1.10`, `Lait      0.95`, `Fromage   4.50`.", start: `articles = [("Pain", 1.1), ("Lait", 0.95), ("Fromage", 4.5)]\nfor nom, prix in articles:\n    print(nom, prix)`, sol: `articles = [("Pain", 1.1), ("Lait", 0.95), ("Fromage", 4.5)]\nfor nom, prix in articles:\n    print(f"{nom:<8}{prix:>6.2f}")`, out: "Pain      1.10\nLait      0.95\nFromage   4.50", need: [":<8", ":>6.2f"], why: "{nom:<8} réserve 8 caractères ; {prix:>6.2f} aligne à droite sur 6 avec 2 décimales." },
      ],
    },
    {
      id: "j3-synthese",
      title: "Synthèse : palindromes et mots",
      learn: [
        "Un **palindrome** se lit pareil dans les deux sens (`\"kayak\"`). Méthode : **normaliser** (minuscules, sans espaces), puis comparer la chaîne à son inverse `s[::-1]`.",
        "Pour analyser un texte : `lower()` pour ignorer la casse, `split()` pour obtenir les mots, `len()` pour les compter, une boucle pour trouver le plus long. Ce schéma « nettoyer, découper, parcourir » revient sans cesse.",
      ],
      code: `phrase = "Esope reste ici et se repose"
propre = phrase.lower().replace(" ", "")
print(propre == propre[::-1])

texte = "Le langage Python est simple et puissant"
mots = texte.split()
long = ""
for m in mots:
    if len(m) > len(long):
        long = m
print(len(mots), long)`,
      retiens: "Nettoyer (lower, replace, strip), découper (split), parcourir (for).",
      ex: [
        { t: "qcm", code: `s = "Radar"\nprint(s == s[::-1])`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "`radaR`", "Une erreur TypeError"], a: 1, why: "s[::-1] vaut \"radaR\" : la casse diffère. Il faut d'abord s.lower()." },
        { t: "py", q: "Crée le booléen `palindrome` pour `phrase` : vrai si la phrase, en minuscules et sans espaces, se lit pareil dans les deux sens.", start: `phrase = "La mariee ira mal"\n`, sol: `phrase = "La mariee ira mal"\npropre = phrase.lower().replace(" ", "")\npalindrome = propre == propre[::-1]\nprint(palindrome)`, tests: `assert palindrome is True, "cette phrase est un palindrome"`, need: ["[::-1]"], why: "\"lamarieeiramal\" se lit pareil à l'envers." },
        { t: "py", q: "Affiche le nombre de mots de `texte` puis la **longueur moyenne** des mots avec 2 décimales, au format `7 mots, 4.86 lettres en moyenne`.", start: `texte = "Le langage Python est simple et puissant"\n`, sol: `texte = "Le langage Python est simple et puissant"\nmots = texte.split()\ntotal = 0\nfor m in mots:\n    total += len(m)\nprint(f"{len(mots)} mots, {total / len(mots):.2f} lettres en moyenne")`, out: "7 mots, 4.86 lettres en moyenne", need: ["split"], why: "34 lettres pour 7 mots : 34 / 7 ≈ 4.86." },
      ],
    },
  ],
});
