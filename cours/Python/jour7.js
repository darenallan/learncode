/* Jour 7 · Exceptions, modules et fichiers : try/except/else/finally, raise, import,
   bibliothèque standard, __name__, lire et écrire des fichiers, CSV, any/all et générateurs.
   Cours écrit sans support (voir cours.js). */
COURS.day("python", {
  id: "j7",
  label: "Jour 7",
  title: "Exceptions, modules et fichiers",
  summary: "Rattraper les erreurs avec try/except, lever ses propres erreurs, importer des modules de la bibliothèque standard, lire et écrire des fichiers, traiter un CSV, et écrire des expressions génératrices.",
  bricks: [
    {
      id: "j7-try",
      title: "Rattraper une erreur : try / except",
      learn: [
        "Une erreur à l'exécution est une **exception**. Sans traitement, elle arrête le programme. Avec `try:` … `except TypeErreur:`, on **rattrape** l'erreur : si une exception de ce type se produit dans le bloc `try`, Python saute au bloc `except` au lieu de planter.",
        "On attrape une erreur **précise** (`except ValueError:`), jamais toutes les erreurs à l'aveugle avec un `except:` nu, qui cacherait aussi tes vrais bugs.",
        "`except ValueError as e:` donne accès à l'objet exception : `print(e)` affiche son message.",
      ],
      code: `for texte in ["42", "douze", "7"]:
    try:
        n = int(texte)
        print("Nombre :", n)
    except ValueError as e:
        print("Pas un nombre :", e)`,
      retiens: "try: le code risqué ; except TypeErreur: ce qu'on fait si cette erreur arrive.",
      keys: [
        ["Exception", "Erreur levée pendant l'exécution (ValueError, KeyError…)."],
        ["try / except", "Exécute un bloc et rattrape un type d'exception précis."],
      ],
      ex: [
        { t: "qcm", code: `try:\n    print(int("abc"))\nexcept ValueError:\n    print("erreur")`, q: "Prédis l'affichage.", o: ["`abc`", "`erreur`", "Une erreur ValueError", "Rien"], a: 1, why: "int(\"abc\") lève ValueError, qui est rattrapée par le except." },
        { t: "qcm", code: `try:\n    x = 1 / 0\nexcept ValueError:\n    print("erreur")`, q: "Prédis ce qui se passe.", o: ["`erreur`", "Une erreur ZeroDivisionError non rattrapée", "Rien", "`inf`"], a: 1, why: "Le except n'attrape que ValueError : ZeroDivisionError passe et arrête le programme." },
        { t: "qcm", q: "Pourquoi éviter `except:` sans type d'erreur ?", o: ["C'est une SyntaxError", "Il rattrape tout, y compris les vrais bugs (fautes de frappe…), qui deviennent invisibles", "Il est plus lent", "Il ne rattrape rien"], a: 1, why: "Un NameError dû à une faute de frappe serait silencieusement ignoré." },
        { t: "py", q: "Écris `lire_entier(texte)` qui renvoie l'entier correspondant à `texte`, ou `None` si la conversion échoue (avec `try/except`).", start: `def lire_entier(texte):\n    return int(texte)\n`, sol: `def lire_entier(texte):\n    try:\n        return int(texte)\n    except ValueError:\n        return None`, tests: `assert lire_entier("12") == 12, "lire_entier('12') doit renvoyer 12"\nassert lire_entier("douze") is None, "lire_entier('douze') doit renvoyer None"\nassert lire_entier(" 7 ") == 7, "lire_entier(' 7 ') doit renvoyer 7 (int accepte les espaces)"`, need: ["try", "except ValueError"], why: "La conversion risquée va dans le try ; le cas d'échec dans le except." },
      ],
    },
    {
      id: "j7-else-finally",
      title: "Plusieurs except, else et finally",
      learn: [
        "Un `try` peut avoir **plusieurs `except`**, un par type d'erreur, ou un seul pour plusieurs types : `except (ValueError, ZeroDivisionError):`.",
        "`else:` s'exécute **seulement si aucune exception** n'a eu lieu dans le `try`. On y met la suite « normale », pour garder le `try` le plus court possible.",
        "`finally:` s'exécute **dans tous les cas**, erreur ou pas : c'est là qu'on libère une ressource (fermer un fichier, une connexion).",
      ],
      code: `def diviser(a, b):
    try:
        r = a / b
    except ZeroDivisionError:
        print("division par zéro")
        return None
    except TypeError:
        print("il faut des nombres")
        return None
    else:
        print("ok")
        return r
    finally:
        print("fin du calcul")

print(diviser(10, 2))
print(diviser(1, 0))`,
      retiens: "else = s'il n'y a pas eu d'erreur ; finally = toujours.",
      keys: [
        ["else (try)", "Bloc exécuté si le try n'a levé aucune exception."],
        ["finally", "Bloc exécuté dans tous les cas, erreur ou non."],
      ],
      ex: [
        { t: "qcm", code: `try:\n    x = 5\nexcept ValueError:\n    print("A", end=" ")\nelse:\n    print("B", end=" ")\nfinally:\n    print("C")`, q: "Prédis l'affichage.", o: ["`B C`", "`A C`", "`C`", "`A B C`"], a: 0, why: "Pas d'erreur : le else s'exécute, puis le finally." },
        { t: "qcm", code: `try:\n    int("x")\nexcept ValueError:\n    print("A", end=" ")\nelse:\n    print("B", end=" ")\nfinally:\n    print("C")`, q: "Prédis l'affichage.", o: ["`B C`", "`A C`", "`A B C`", "`C`"], a: 1, why: "Erreur : le except s'exécute, pas le else ; le finally s'exécute toujours." },
        { t: "py", q: "Écris `acces(liste, i)` qui renvoie `liste[i]`, `\"index invalide\"` si l'index n'existe pas, et `\"index non entier\"` si `i` n'est pas un entier.", start: `def acces(liste, i):\n    return liste[i]\n`, sol: `def acces(liste, i):\n    try:\n        return liste[i]\n    except IndexError:\n        return "index invalide"\n    except TypeError:\n        return "index non entier"`, tests: `assert acces([1, 2, 3], 1) == 2, "acces([1, 2, 3], 1) doit renvoyer 2"\nassert acces([1, 2, 3], 9) == "index invalide", "un index trop grand doit renvoyer 'index invalide'"\nassert acces([1, 2, 3], "a") == "index non entier", "un index texte doit renvoyer 'index non entier'"`, need: ["IndexError", "TypeError"], why: "Deux except, chacun pour son type d'erreur." },
      ],
    },
    {
      id: "j7-raise",
      title: "Lever ses propres erreurs : raise",
      learn: [
        "`raise ValueError(\"message\")` **lève** une exception volontairement. On s'en sert quand une fonction reçoit une donnée **inacceptable** : mieux vaut s'arrêter tôt avec un message clair que renvoyer un résultat faux.",
        "Choisis le type le plus parlant : `ValueError` (mauvaise valeur), `TypeError` (mauvais type), `KeyError`… Le message dit **ce qui ne va pas** et ce qui était attendu.",
        "`assert condition, \"message\"` lève une `AssertionError` si la condition est fausse. C'est un outil de **vérification pendant le développement** (et de tests : c'est ce que fait ce cours pour noter ton code), pas de validation des saisies.",
      ],
      code: `def retirer(solde, montant):
    if montant <= 0:
        raise ValueError("le montant doit être positif")
    if montant > solde:
        raise ValueError(f"solde insuffisant : {solde} < {montant}")
    return solde - montant

print(retirer(100, 30))
try:
    retirer(100, 500)
except ValueError as e:
    print("Refusé :", e)`,
      retiens: "raise TypeErreur(\"message\") : refuser une donnée invalide avec un message clair.",
      keys: [
        ["raise", "Lève une exception volontairement."],
        ["assert", "Vérifie une condition et lève AssertionError si elle est fausse."],
      ],
      ex: [
        { t: "qcm", code: `def f(x):\n    if x < 0:\n        raise ValueError("négatif")\n    return x\n\nprint(f(-1))`, q: "Prédis ce qui se passe.", o: ["`-1`", "`négatif`", "Une erreur ValueError", "`None`"], a: 2, why: "raise arrête la fonction en levant l'exception ; rien ne la rattrape ici." },
        { t: "qcm", code: `assert 2 + 2 == 5, "calcul faux"`, q: "Prédis ce qui se passe.", o: ["Rien", "Une erreur AssertionError", "Une erreur ValueError", "`False`"], a: 1, why: "La condition est fausse : AssertionError avec le message « calcul faux »." },
        { t: "fill", q: "Pour lever volontairement une exception, on utilise le mot-clé ___.", a: ["raise"], why: "raise ValueError(\"…\")." },
        { t: "py", q: "Écris `age_valide(age)` qui renvoie `age` s'il est entre 0 et 130 inclus, et lève sinon une `ValueError` avec un message.", start: `def age_valide(age):\n    return age\n`, sol: `def age_valide(age):\n    if not 0 <= age <= 130:\n        raise ValueError(f"âge impossible : {age}")\n    return age`, tests: `assert age_valide(19) == 19, "age_valide(19) doit renvoyer 19"\nassert age_valide(0) == 0, "0 est un âge valide"\nfor mauvais in (-1, 200):\n    try:\n        age_valide(mauvais)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f"age_valide({mauvais}) doit lever ValueError")`, need: ["raise ValueError"], why: "La fonction refuse les valeurs absurdes au lieu de les laisser passer." },
      ],
    },
    {
      id: "j7-import",
      title: "Importer des modules",
      learn: [
        "Un **module** est un fichier Python qui contient des fonctions et des valeurs réutilisables. `import math` charge le module ; on utilise ensuite `math.sqrt(16)`, `math.pi`.",
        "`from math import sqrt, pi` importe seulement certains noms, utilisables sans préfixe. `import math as m` donne un alias. Évite `from module import *`, qui mélange tous les noms et rend le code obscur.",
        "La **bibliothèque standard** est très riche : `math` (calcul), `random` (hasard), `datetime` (dates), `os` et `pathlib` (fichiers), `json`, `csv`, `collections`, `statistics`… Les bibliothèques externes s'installent avec `pip`.",
      ],
      code: `import math
print(math.sqrt(16), math.floor(3.7), math.ceil(3.2))
print(round(math.pi, 4))

from statistics import mean, median
print(mean([12, 15, 9]), median([12, 15, 9]))

import random
random.seed(1)          # même tirage à chaque exécution
print(random.randint(1, 6), random.choice(["pile", "face"]))`,
      retiens: "import module puis module.nom ; from module import nom pour l'utiliser directement.",
      keys: [
        ["Module", "Fichier Python dont on importe les fonctions et les valeurs."],
        ["import", "Charge un module : import math, from math import sqrt."],
        ["Bibliothèque standard", "Modules fournis avec Python (math, random, datetime, json…)."],
      ],
      ex: [
        { t: "qcm", code: `import math\nprint(math.sqrt(25))`, q: "Prédis l'affichage.", o: ["`5`", "`5.0`", "`625`", "Une erreur NameError"], a: 1, why: "sqrt renvoie toujours un float." },
        { t: "qcm", code: `from math import sqrt\nprint(math.sqrt(9))`, q: "Prédis ce qui se passe.", o: ["`3.0`", "`3`", "Une erreur NameError", "Une erreur ImportError"], a: 2, why: "from math import sqrt importe seulement le nom sqrt : le nom math n'existe pas." },
        { t: "qcm", code: `import math\nprint(math.floor(-2.5), math.ceil(-2.5))`, q: "Prédis l'affichage.", o: ["`-3 -2`", "`-2 -3`", "`-2 -2`", "`-3 -3`"], a: 0, why: "floor arrondit vers le bas (-3), ceil vers le haut (-2)." },
        { t: "py", q: "Écris `hypotenuse(a, b)` qui renvoie la longueur de l'hypoténuse d'un triangle rectangle (racine de a² + b²) avec `math.sqrt`.", start: `import math\n\ndef hypotenuse(a, b):\n    pass\n`, sol: `import math\n\ndef hypotenuse(a, b):\n    return math.sqrt(a ** 2 + b ** 2)`, tests: `assert hypotenuse(3, 4) == 5, "hypotenuse(3, 4) doit renvoyer 5"\nassert abs(hypotenuse(1, 1) - 1.4142135) < 1e-6, "hypotenuse(1, 1) doit renvoyer environ 1.414"`, need: ["math.sqrt"], why: "Pythagore : c = √(a² + b²)." },
      ],
    },
    {
      id: "j7-main",
      title: "Organiser un programme : main",
      learn: [
        "Quand un programme grandit, on le découpe en **fonctions** et on regroupe le code principal dans une fonction `main()`. Le programme se lit alors du haut vers le bas : les outils d'abord, l'enchaînement à la fin.",
        "Chaque fichier a une variable `__name__`. Elle vaut `\"__main__\"` quand le fichier est **exécuté directement**, et le nom du module quand il est **importé**. D'où l'idiome `if __name__ == \"__main__\": main()` : le programme se lance s'il est exécuté, mais pas s'il est importé par un autre fichier.",
        "Ainsi, un même fichier sert à la fois de **programme** et de **module** réutilisable.",
      ],
      code: `def lire_notes():
    return [12, 15, 9, 18]

def moyenne(notes):
    return sum(notes) / len(notes)

def main():
    notes = lire_notes()
    print(f"Moyenne : {moyenne(notes):.2f}")

print("__name__ vaut", __name__)
if __name__ == "__main__":
    main()`,
      retiens: "if __name__ == \"__main__\": main() — exécuté directement, pas à l'import.",
      keys: [["__name__", "Vaut \"__main__\" quand le fichier est exécuté directement."]],
      ex: [
        { t: "qcm", q: "Que vaut `__name__` quand on lance directement `python notes.py` ?", o: ["`\"notes\"`", "`\"__main__\"`", "`\"notes.py\"`", "`None`"], a: 1, why: "Le fichier exécuté directement s'appelle toujours \"__main__\"." },
        { t: "qcm", q: "Un autre fichier fait `import notes`. Le `main()` de notes.py, protégé par `if __name__ == \"__main__\":`, s'exécute-t-il ?", o: ["Oui, toujours", "Non : à l'import, __name__ vaut \"notes\"", "Oui, mais deux fois", "Seulement si on le demande avec from"], a: 1, why: "C'est tout l'intérêt de l'idiome : importer ne lance pas le programme." },
        { t: "py", q: "Organise ce programme : crée `celsius_vers_kelvin(c)` (renvoie c + 273.15) et `main()` qui affiche `20 °C = 293.15 K`, puis lance `main()` avec l'idiome `if __name__ == \"__main__\":`.", start: `c = 20\nprint(f"{c} °C = {c + 273.15} K")`, sol: `def celsius_vers_kelvin(c):\n    return c + 273.15\n\ndef main():\n    c = 20\n    print(f"{c} °C = {celsius_vers_kelvin(c)} K")\n\nif __name__ == "__main__":\n    main()`, out: "20 °C = 293.15 K", tests: `assert celsius_vers_kelvin(0) == 273.15, "celsius_vers_kelvin(0) doit renvoyer 273.15"`, need: ["def main", "__name__"], why: "La logique est dans des fonctions testables ; le lancement est protégé par l'idiome." },
      ],
    },
    {
      id: "j7-fichiers",
      title: "Lire et écrire un fichier",
      learn: [
        "`open(chemin, mode)` ouvre un fichier : `\"r\"` lecture (par défaut), `\"w\"` écriture (**écrase** le fichier), `\"a\"` ajout à la fin. Précise toujours `encoding=\"utf-8\"` pour les accents.",
        "On l'utilise avec `with` : `with open(...) as f:` **ferme automatiquement** le fichier à la sortie du bloc, même en cas d'erreur. `f.write(texte)` écrit (sans ajouter de retour à la ligne) ; `f.read()` lit tout le contenu d'un coup.",
        "Lire un fichier absent lève `FileNotFoundError`. Ici, les fichiers sont créés dans un système de fichiers virtuel, dans ton navigateur.",
      ],
      code: `with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Ana;14\\n")
    f.write("Léo;11\\n")

with open("notes.txt", "a", encoding="utf-8") as f:
    f.write("Zoé;17\\n")

with open("notes.txt", encoding="utf-8") as f:
    contenu = f.read()
print(contenu)
print(len(contenu.splitlines()), "lignes")`,
      retiens: "with open(chemin, mode, encoding=\"utf-8\") as f: le fichier se ferme tout seul. \"w\" écrase, \"a\" ajoute.",
      keys: [
        ["open()", "Ouvre un fichier : mode \"r\" lecture, \"w\" écriture, \"a\" ajout."],
        ["with", "Gère une ressource : ferme le fichier automatiquement en fin de bloc."],
        ["FileNotFoundError", "Erreur levée quand on ouvre en lecture un fichier absent."],
      ],
      ex: [
        { t: "qcm", q: "Que fait le mode `\"w\"` si le fichier existe déjà ?", o: ["Il ajoute à la fin", "Il efface le contenu et réécrit", "Il lève une erreur", "Il ouvre en lecture"], a: 1, why: "\"w\" écrase. Pour ajouter, c'est \"a\"." },
        { t: "qcm", code: `with open("t.txt", "w") as f:\n    f.write("a")\n    f.write("b")\nwith open("t.txt") as f:\n    print(f.read())`, q: "Prédis l'affichage.", o: ["`ab`", "`a` puis `b` sur deux lignes", "`b`", "Une erreur"], a: 0, why: "write n'ajoute pas de retour à la ligne : il faut écrire \\n soi-même." },
        { t: "qcm", q: "Pourquoi utiliser `with open(...) as f:` plutôt que `f = open(...)` ?", o: ["C'est plus rapide", "Le fichier est fermé automatiquement, même en cas d'erreur", "Sinon on ne peut pas lire", "Pour ouvrir plusieurs fichiers"], a: 1, why: "with garantit la fermeture : pas de fichier laissé ouvert ou mal écrit." },
        { t: "py", q: "Écris `sauvegarder(chemin, lignes)` qui écrit chaque chaîne de la liste `lignes` dans le fichier, **une par ligne**, puis `charger(chemin)` qui renvoie la liste des lignes (sans les `\\n`).", start: `def sauvegarder(chemin, lignes):\n    pass\n\ndef charger(chemin):\n    pass\n`, sol: `def sauvegarder(chemin, lignes):\n    with open(chemin, "w", encoding="utf-8") as f:\n        for ligne in lignes:\n            f.write(ligne + "\\n")\n\ndef charger(chemin):\n    with open(chemin, encoding="utf-8") as f:\n        return f.read().splitlines()`, tests: `sauvegarder("courses.txt", ["pain", "lait", "œufs"])\nassert charger("courses.txt") == ["pain", "lait", "œufs"], "charger doit renvoyer ['pain', 'lait', 'œufs']"\nsauvegarder("courses.txt", ["kiwi"])\nassert charger("courses.txt") == ["kiwi"], "sauvegarder doit écraser l'ancien contenu (mode 'w')"`, need: ["with open"], why: "Écriture : une ligne + \\n à chaque fois ; lecture : read().splitlines() enlève les \\n." },
      ],
    },
    {
      id: "j7-csv",
      title: "Traiter un fichier ligne par ligne (CSV)",
      learn: [
        "`for ligne in f:` parcourt un fichier **ligne par ligne**, sans tout charger en mémoire. Chaque ligne se termine par `\\n` : on la nettoie avec `ligne.strip()`.",
        "Un **CSV** est un tableau en texte : une ligne par enregistrement, des champs séparés par `,` ou `;`. Schéma : `strip()`, puis `split(\";\")`, puis convertir les champs numériques.",
        "Pour les vrais CSV (guillemets, virgules dans les champs), le module `csv` fait ce travail proprement : `csv.reader(f, delimiter=\";\")` ou `csv.DictReader(f)`.",
      ],
      code: `with open("ventes.csv", "w", encoding="utf-8") as f:
    f.write("produit;quantite;prix\\n")
    f.write("stylo;10;1.5\\n")
    f.write("cahier;4;2.75\\n")

total = 0
with open("ventes.csv", encoding="utf-8") as f:
    next(f)                      # saute l'en-tête
    for ligne in f:
        produit, qte, prix = ligne.strip().split(";")
        total += int(qte) * float(prix)
print(f"Chiffre d'affaires : {total:.2f} €")`,
      retiens: "for ligne in f, puis strip(), split(sep), conversions. next(f) saute l'en-tête.",
      keys: [["CSV", "Fichier texte tabulaire : une ligne par enregistrement, champs séparés par , ou ;."]],
      ex: [
        { t: "qcm", q: "Pourquoi appeler `strip()` sur chaque ligne lue ?", o: ["Pour mettre en minuscules", "Pour retirer le \\n de fin (et les espaces)", "Pour découper les champs", "Ce n'est pas utile"], a: 1, why: "Sans strip, le dernier champ contiendrait \\n, et sa conversion pourrait échouer ou fausser les comparaisons." },
        { t: "qcm", code: `ligne = "Ana;14\\n"\nnom, note = ligne.strip().split(";")\nprint(note + 1)`, q: "Prédis ce qui se passe.", o: ["`15`", "Une erreur TypeError", "`141`", "`14`"], a: 1, why: "note est la chaîne \"14\" : il faut int(note) avant de calculer." },
        { t: "py", q: "Le fichier `eleves.csv` (créé par le code de départ) a un en-tête puis des lignes `nom;note`. Écris `moyenne_fichier(chemin)` qui renvoie la moyenne des notes.", start: `with open("eleves.csv", "w", encoding="utf-8") as f:\n    f.write("nom;note\\nAna;14\\nLéo;11\\nZoé;17\\nTom;10\\n")\n\ndef moyenne_fichier(chemin):\n    pass\n`, sol: `with open("eleves.csv", "w", encoding="utf-8") as f:\n    f.write("nom;note\\nAna;14\\nLéo;11\\nZoé;17\\nTom;10\\n")\n\ndef moyenne_fichier(chemin):\n    notes = []\n    with open(chemin, encoding="utf-8") as f:\n        next(f)\n        for ligne in f:\n            nom, note = ligne.strip().split(";")\n            notes.append(float(note))\n    return sum(notes) / len(notes)`, tests: `assert moyenne_fichier("eleves.csv") == 13, "la moyenne doit valoir 13"\nwith open("autre.csv", "w", encoding="utf-8") as f:\n    f.write("nom;note\\nX;20\\nY;10\\n")\nassert moyenne_fichier("autre.csv") == 15, "la fonction doit lire le fichier passé en paramètre"`, need: ["open(", "split"], why: "On saute l'en-tête, on découpe chaque ligne, on convertit la note." },
      ],
    },
    {
      id: "j7-generateurs",
      title: "any, all et expressions génératrices",
      learn: [
        "Une **expression génératrice** ressemble à une compréhension, mais **entre parenthèses** : `(x ** 2 for x in l)`. Elle ne construit pas de liste : elle produit les valeurs **une par une**, à la demande. Idéal à l'intérieur de `sum`, `min`, `max` : `sum(x ** 2 for x in l)`.",
        "`any(...)` vaut `True` si **au moins un** élément est vrai ; `all(...)` si **tous** le sont. Avec un générateur : `any(n < 0 for n in l)`, `all(note >= 10 for note in notes)`. Ils s'arrêtent dès que la réponse est connue.",
        "Une fonction qui utilise `yield` au lieu de `return` est un **générateur** : elle produit une suite de valeurs, reprise là où elle s'était arrêtée.",
      ],
      code: `notes = [12, 15, 9, 18]
print(sum(n * 2 for n in notes))
print(any(n < 10 for n in notes), all(n >= 10 for n in notes))

def compte_a_rebours(n):
    while n > 0:
        yield n
        n -= 1

print(list(compte_a_rebours(4)))`,
      retiens: "any = au moins un, all = tous ; (expr for x in seq) produit les valeurs sans liste.",
      keys: [
        ["any() / all()", "Vrai si au moins un / tous les éléments sont vrais."],
        ["Expression génératrice", "(expr for x in seq) : produit les valeurs à la demande."],
        ["yield", "Produit une valeur dans une fonction génératrice, puis reprend au même endroit."],
      ],
      ex: [
        { t: "qcm", code: `print(all([]), any([]))`, q: "Prédis l'affichage.", o: ["`True False`", "`False False`", "`True True`", "`False True`"], a: 0, why: "all([]) est vrai (aucun contre-exemple), any([]) est faux (aucun élément vrai)." },
        { t: "qcm", code: `print(any(c.isdigit() for c in "abc3"))`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "`3`", "`[False, False, False, True]`"], a: 0, why: "Au moins un caractère (3) est un chiffre." },
        { t: "py", q: "Écris `mot_de_passe_ok(mdp)` : vrai si `mdp` a **au moins 8 caractères**, **au moins un chiffre** et **au moins une majuscule** (utilise `any`).", start: `def mot_de_passe_ok(mdp):\n    pass\n`, sol: `def mot_de_passe_ok(mdp):\n    return len(mdp) >= 8 and any(c.isdigit() for c in mdp) and any(c.isupper() for c in mdp)`, tests: `assert mot_de_passe_ok("Python2026") is True, "'Python2026' est valide"\nassert mot_de_passe_ok("python2026") is False, "il manque une majuscule"\nassert mot_de_passe_ok("PythonCours") is False, "il manque un chiffre"\nassert mot_de_passe_ok("Py2") is False, "trop court"`, need: ["any("], why: "Trois conditions reliées par and ; any parcourt les caractères." },
      ],
    },
    {
      id: "j7-synthese",
      title: "Synthèse : un carnet de notes robuste",
      learn: [
        "Un vrai programme combine tout : des **fonctions** courtes, une **validation** des données avec `raise`, une **gestion des erreurs** avec `try/except` là où elles peuvent arriver (saisie, fichier), et un `main()` qui enchaîne.",
        "Le principe : **valider aux frontières** (ce qui vient de l'utilisateur ou d'un fichier) et faire confiance aux données une fois validées, à l'intérieur.",
      ],
      code: `def lire_note(texte):
    note = float(texte)                 # peut lever ValueError
    if not 0 <= note <= 20:
        raise ValueError(f"note hors barème : {note}")
    return note

saisies = ["12", "abc", "25", "17.5"]
valides = []
for s in saisies:
    try:
        valides.append(lire_note(s))
    except ValueError as e:
        print("Ignorée :", s, "→", e)
print(valides, sum(valides) / len(valides))`,
      retiens: "Valider aux frontières (raise), rattraper là où l'erreur est attendue (try/except).",
      ex: [
        { t: "qcm", q: "Dans l'exemple, pourquoi `lire_note` lève une erreur plutôt que de renvoyer `None` pour 25 ?", o: ["C'est plus rapide", "Pour que l'appelant ne puisse pas ignorer le problème par mégarde, et ait un message clair", "Parce que None est interdit", "Pour arrêter le programme"], a: 1, why: "Un None silencieux finirait dans un calcul et produirait une autre erreur plus loin, plus difficile à comprendre." },
        { t: "py", q: "Écris `notes_valides(saisies)` qui renvoie la liste des notes (en `float`) **valides** de `saisies` : convertibles et entre 0 et 20. Les autres sont ignorées.", start: `def notes_valides(saisies):\n    pass\n`, sol: `def notes_valides(saisies):\n    resultat = []\n    for s in saisies:\n        try:\n            note = float(s)\n        except ValueError:\n            continue\n        if 0 <= note <= 20:\n            resultat.append(note)\n    return resultat`, tests: `assert notes_valides(["12", "abc", "25", "17.5"]) == [12.0, 17.5], "attendu : [12.0, 17.5]"\nassert notes_valides([]) == [], "une liste vide donne une liste vide"\nassert notes_valides(["0", "20", "-1", "20.5"]) == [0.0, 20.0], "0 et 20 sont valides, -1 et 20.5 non"`, need: ["try", "except"], why: "try/except pour la conversion, if pour le barème, continue pour passer à la suite." },
      ],
    },
  ],
});
