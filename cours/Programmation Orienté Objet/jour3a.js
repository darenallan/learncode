/* Jour 3 (1/2) · « Jour 3 - Code propre, SOLID et refactoring.pptx », parties 01 et 02 :
   le vieux moteur legacy, le catalogue des code smells, les cinq principes SOLID avec leurs
   avant / après PyQuest, et les entraînements 1 à 5 (énoncés exercices/ex1 à ex5, non fournis :
   les règles absentes des diapositives sont fixées dans chaque exercice). */
COURS.day("poo", {
  id: "j3a",
  label: "Jour 3 (1/2)",
  title: "Code smells et principes SOLID",
  summary: "Reconnaître le code qui sent mauvais (classe dieu, if sur les types, nombres magiques, couplage fort…), puis les cinq principes SOLID : une seule raison de changer, ouvert/fermé, Liskov, petites interfaces, inversion des dépendances.",
  bricks: [
    {
      id: "j3a-legacy",
      title: "Le vieux moteur que personne n'ose toucher",
      learn: [
        "**Imagine une vieille maison** où tous les fils électriques passent dans le même mur. Elle tient debout… mais changer une prise risque de tout faire sauter.",
        "Le studio a retrouvé `moteur/legacy.py` : une classe `Partie` de **200 lignes**. Elle fait tout : des `if classe == \"guerrier\"… elif …`, des `print`, du `random`, et elle ouvre elle-même `sauvegarde.json`.",
        "Le studio veut 3 nouvelles classes de héros, 20 monstres, une sauvegarde en ligne, des succès… et zéro bug. Ce code **fonctionne** : le problème n'est pas un bug, c'est qu'**il résiste à chaque changement**.",
        "La journée donne les outils pour le nettoyer : repérer les « mauvaises odeurs », appliquer SOLID, donner ses outils au code, puis le ranger sous la protection des tests.",
      ],
      code: `class Partie:                       # 200 lignes, 9 méthodes
    def __init__(self, nom, classe):
        if classe == "guerrier":
            self.pv = 130
            self.attaque = 9 ...
        elif classe == "mage": ...
    def combattre(self, type_monstre):
        m = self.creer_monstre(type_monstre)
        print("=== Combat : " + self.nom ...)
        while self.pv > 0 and m["pv"] > 0:
            degats = self.attaque + (self.niveau - 1) * 2
            if random.random() < self.crit: ...
    def sauvegarder(self):
        f = open("sauvegarde.json", "w") ...`,
      brut: true,
      retiens: "Un code qui marche peut quand même être mal conçu : le signal, c'est qu'il résiste aux changements.",
      ex: [
        { t: "qcm", q: "Le moteur legacy fonctionne sans erreur. Pourquoi le studio veut-il le nettoyer ?", o: ["Il plante au démarrage", "Il est trop lent", "Chaque évolution demandée (monstres, sauvegarde en ligne…) oblige à le modifier à plusieurs endroits, sans tests", "Python 3.12 ne l'accepte plus"], a: 2, why: "Il n'y a pas de bug : c'est sa structure qui rend chaque changement risqué. C'est exactement ce que repèrent les code smells." },
        { t: "qcm", q: "Dans ce code, pourquoi est-il difficile de tester `combattre` ?", o: ["Parce qu'elle affiche avec print et tire au hasard avec random, sans qu'on puisse les remplacer", "Parce qu'elle est trop courte", "Parce qu'elle n'a pas de docstring", "Parce qu'elle utilise une boucle while"], a: 0, why: "print et random sont codés en dur : le test devrait lire la console et subir le hasard. L'injection de dépendances (lettre D) règle ce problème." },
        { t: "qcm", q: "Pour ajouter la liche au legacy, que faut-il faire ?", o: ["Ajouter une ligne de données quelque part", "Ajouter un elif dans creer_monstre, et peut-être ailleurs", "Rien, c'est automatique", "Créer un fichier liche.json"], a: 1, why: "Le legacy crée ses monstres avec des if/elif : chaque monstre rouvre la méthode. C'est une violation du principe ouvert/fermé." },
      ],
    },
    {
      id: "j3a-smells",
      title: "Le catalogue des code smells",
      learn: [
        "**Pense à une odeur bizarre dans la cuisine** : rien n'est encore cassé, mais ça annonce un problème. Un **code smell** (« mauvaise odeur ») est pareil : le code marche, mais sa forme le rendra pénible à faire évoluer.",
        "Les huit à connaître : **classe dieu** (une classe énorme qui fait tout) ; **méthode trop longue** ; **if/elif sur un type** (le même test partout) ; **duplication** (un bug, plusieurs corrections) ; **nombre magique** (`100` écrit sans nom : d'où vient-il ?).",
        "Et aussi : **couplage fort** (la classe fabrique elle-même ses outils : `open(...)`, `print`) ; **obsession des primitives** (`m[\"pv\"]`, `m[2]` au lieu de vrais objets) ; **noms obscurs** (`l`, `t`, `tmp`, `faire_truc()`).",
        "Chaque odeur a son remède : découper en méthodes ou en classes, remplacer un if par du polymorphisme, nommer une constante, donner l'outil au code.",
      ],
      retiens: "Un code smell est un symptôme de mauvaise conception : le code marche, mais il résistera au changement.",
      keys: [
        ["Code smell", "Symptôme dans le code qui signale un problème de conception (pas un bug) : classe dieu, duplication, nombres magiques…"],
        ["Nombre magique", "Valeur écrite en dur sans nom (if xp >= 100 * niveau) : on ne sait pas d'où elle vient ni où la changer."],
        ["Classe dieu", "Classe qui sait tout et fait tout : des centaines de lignes, des dizaines de méthodes et d'attributs."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q1 · Qu'est-ce qu'un code smell ?", o: ["Un bug qui fait planter le programme", "Un symptôme de mauvaise conception", "Une faille de sécurité", "Une erreur de syntaxe"], a: 1, why: "Le code fonctionne, mais sa structure le rendra difficile à faire évoluer." },
        { t: "qcm", q: "`if xp >= 100 * niveau:` : quel smell ?", o: ["Classe dieu", "Nombre magique", "Obsession des primitives", "Couplage fort"], a: 1, why: "100 n'a pas de nom : on ne sait pas d'où il vient, et le changer à un seul endroit crée des incohérences." },
        { t: "qcm", q: "`m[\"pv\"]` et `m[2]` partout au lieu d'un objet `Monstre` : quel smell ?", o: ["Noms obscurs", "Duplication", "Obsession des primitives", "Méthode trop longue"], a: 2, why: "Des dictionnaires et des tuples remplacent de vrais objets : ni nom, ni méthode, ni vérification." },
        { t: "qcm", q: "La classe `Partie` fait elle-même `open(\"sauvegarde.json\")` et `print(...)`. Quel smell ?", o: ["Couplage fort", "Nombre magique", "Duplication", "Aucun"], a: 0, why: "Elle crée ses dépendances elle-même : impossible de les remplacer (en test, ou par une sauvegarde en ligne)." },
        { t: "fill", q: "Une classe de 500 lignes et 30 méthodes qui sait tout et fait tout est une classe ___.", a: ["dieu", "classe dieu", "god class"], why: "La classe dieu concentre toutes les responsabilités : c'est l'inverse du S de SOLID." },
      ],
    },
    {
      id: "j3a-chasse",
      title: "Entraînement 1 · La chasse aux code smells",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex1_smells.py`). La fonction `rapport_guilde(l)` cache **7 odeurs** : noms obscurs (`l`, `t`, `r`, `m`, `p`), `m[1]` et `m[2]` au lieu d'objets, un if par classe de héros, des nombres magiques (`10`, `50`, `30`, `40`, `300`), `m[2] * 10` recopié trois fois, et une fonction qui calcule ET met en forme.",
        "Le remède : des noms qui parlent, des constantes nommées, une **table de données** à la place des if, une petite fonction par travail. Le support n'affiche que « Tous les tests passent ! » : l'exercice fixe une version vérifiable.",
      ],
      code: `def rapport_guilde(l):
    t = 0
    r = ""
    for m in l:
        if m[1] == "guerrier":
            p = m[2] * 10 + 50
        elif m[1] == "mage":
            p = m[2] * 10 + 30
        elif m[1] == "archer":
            p = m[2] * 10 + 40
        t = t + p
        r = r + m[0] + " : " + str(p) + " points\\n"
    if t > 300:
        r = r + "Rang : or"
    ...`,
      brut: true,
      retiens: "Noms qui parlent, constantes nommées, table de données à la place des if : trois remèdes qui suffisent souvent.",
      ex: [
        { t: "qcm", q: "Dans l'extrait, `m[2] * 10` apparaît trois fois. Quel smell ?", o: ["Duplication", "Classe dieu", "Couplage fort", "Obsession des primitives"], a: 0, why: "Le même calcul est copié à trois endroits : changer la règle oblige à trois corrections." },
        { t: "qcm", q: "Lequel de ces smells n'est PAS présent dans l'extrait ?", o: ["Noms obscurs", "Nombres magiques", "if/elif sur un type", "Classe dieu"], a: 3, why: "C'est une fonction de quelques lignes, pas une énorme classe. Les trois autres y sont bien." },
        { t: "py", q: "Réécris le calcul des points sans smell : une constante `POINTS_PAR_NIVEAU = 10`, un dictionnaire `BONUS_PAR_CLASSE` (guerrier 50, mage 30, archer 40) et une fonction `points(classe, niveau)`, **sans aucun if**. Puis `total_points(membres)` où chaque membre est un tuple `(nom, classe, niveau)`.", start: `def points(classe, niveau):\n    pass\n\n\ndef total_points(membres):\n    pass\n`, sol: `POINTS_PAR_NIVEAU = 10\nBONUS_PAR_CLASSE = {"guerrier": 50, "mage": 30, "archer": 40}\n\n\ndef points(classe, niveau):\n    return niveau * POINTS_PAR_NIVEAU + BONUS_PAR_CLASSE[classe]\n\n\ndef total_points(membres):\n    return sum(points(classe, niveau) for nom, classe, niveau in membres)`, tests: `assert points("guerrier", 3) == 80, "guerrier niveau 3 : 30 + 50"\nassert points("mage", 1) == 40 and points("archer", 2) == 60, "mage 10 + 30, archer 20 + 40"\nassert total_points([("Aria", "mage", 1), ("Borin", "guerrier", 3)]) == 120, "40 + 80"\nassert POINTS_PAR_NIVEAU == 10 and BONUS_PAR_CLASSE["archer"] == 40, "constantes nommées"`, need: ["POINTS_PAR_NIVEAU", "BONUS_PAR_CLASSE"], ban: ["if ", "elif"], why: "Les nombres ont un nom, la règle par classe est une donnée : ajouter un rôle = une ligne dans le dictionnaire." },
      ],
    },
    {
      id: "j3a-srp",
      title: "S · Une seule raison de changer",
      learn: [
        "**SOLID**, ce sont cinq conseils (de Robert C. Martin), un par lettre. Ce ne sont pas des lois : on s'en sert quand le code commence à résister.",
        "**S – Responsabilité unique** : une classe ne doit avoir **qu'une seule raison de changer**. Comme un cuisinier qui cuisine : il ne fait pas aussi la caisse et la livraison.",
        "La `Partie` legacy combat, vend, vérifie les succès, sauvegarde et affiche : **5 raisons de changer**. On la découpe : `Combat`, `Boutique`, `VerificateurDeSucces`, `StockageFichier`…",
        "Test rapide : **décris la classe en une phrase sans « et »**. Si tu dis « elle gère le combat ET la boutique », elle en fait trop. Mais pas d'excès inverse : on regroupe **ce qui change ensemble**, pas une classe par méthode.",
      ],
      code: `# avant : Partie fait tout (5 raisons de changer)
class Partie:
    def combattre(self, monstre): ...
    def acheter(self, objet): ...
    def verifier_succes(self): ...
    def sauvegarder(self): ...
    def afficher(self): ...

# après : une classe par responsabilité
class Combat:                 # règles de combat
    def executer(self, hero, monstre): ...
class Boutique:               # prix et achats
    def acheter(self, hero, objet): ...
class VerificateurDeSucces:   # succès
    def verifier(self, hero): ...
class StockageFichier:        # format de sauvegarde
    def ecrire(self, donnees): ...`,
      brut: true,
      retiens: "« Responsabilité » = « raison de changer » : une classe, une seule raison de changer.",
      keys: [
        ["SOLID", "Cinq principes de conception : Single responsibility, Open/closed, Liskov, Interface segregation, Dependency inversion."],
        ["Responsabilité unique (S)", "Une classe ne doit avoir qu'une seule raison de changer."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q2 · Une classe gère le combat, la boutique et la sauvegarde. Quel principe est violé ?", o: ["O", "L", "S", "I"], a: 2, why: "Single Responsibility : elle a au moins trois raisons de changer." },
        { t: "fill", q: "Dans SRP, une « responsabilité » est une raison de ___.", a: ["changer", "changement"], why: "Deux demandes de modification venant de deux personnes différentes = deux responsabilités." },
        { t: "qcm", q: "« La Partie gère le combat ET la boutique ET les succès. » Que révèle ce test de la phrase ?", o: ["Que la classe est bien nommée", "Que la classe a trop de responsabilités", "Qu'il faut une classe par méthode", "Qu'il faut un if de plus"], a: 1, why: "Si on ne peut pas décrire la classe sans « et », elle fait plusieurs métiers." },
        { t: "qcm", q: "Faut-il créer une classe par méthode pour respecter S ?", o: ["Oui, c'est la définition", "Non : on regroupe ce qui change ensemble", "Oui, sauf pour __init__", "Seulement en Python"], a: 1, why: "L'excès inverse disperse le code. Le critère est la raison de changer, pas le nombre de méthodes." },
      ],
    },
    {
      id: "j3a-taverne",
      title: "Entraînement 2 · S · La taverne trop occupée",
      learn: [
        "Entraînement ★★☆ (`exercices/ex2_srp_taverne.py`). Une fonction de taverne faisait tout : noter la commande, calculer les prix, la remise, et écrire la note. On sépare **trois métiers** : `Commande` (ce qui est commandé), `Tarif` (prix et remise), `NoteFormatee` (la mise en forme). `servir(commande, tarif, note)` les assemble.",
        "`Tarif` est `frozen` (figé) parce qu'un tarif est **une valeur** : pour changer la remise, on en crée un nouveau.",
        "Résultat attendu, avec 10 % de remise : `2 x ragoût : 16 po`, `1 x hydromel : 5 po`, `TOTAL : 18 po`. Règles fixées ici : ragoût 8 po, hydromel 5 po, remise arrondie en dessous (21 × 90 // 100 = 18).",
      ],
      code: `c = Commande()
c.ajouter("ragoût", 2)
c.ajouter("hydromel")
print(servir(c, Tarif(CARTE, remise_pourcent=10),
             NoteFormatee()))
# 2 x ragoût : 16 po
# 1 x hydromel : 5 po
# TOTAL : 18 po`,
      brut: true,
      retiens: "Trois raisons de changer (contenu, prix, présentation) = trois classes ; une fonction les assemble.",
      ex: [
        { t: "qcm", q: "Le patron veut afficher la note en HTML au lieu de texte. Quelle classe change ?", o: ["Commande", "Tarif", "NoteFormatee (ou une nouvelle classe de note)", "Toutes les trois"], a: 2, why: "La présentation est la seule responsabilité de la note : le calcul des prix ne bouge pas." },
        { t: "qcm", q: "Pourquoi `Tarif` est-il une dataclass `frozen=True` ?", o: ["Pour aller plus vite", "Parce qu'un tarif est une valeur : on en crée un nouveau pour changer la remise", "Parce que frozen est obligatoire pour une dataclass", "Pour pouvoir le modifier plus facilement"], a: 1, why: "Une valeur ne se modifie pas en place : Tarif(CARTE, remise_pourcent=20) crée un autre tarif." },
        { t: "py", q: "Écris `Commande` (`ajouter(plat, quantite=1)`, attribut `lignes` : liste de `(plat, quantite)`), `Tarif` (dataclass gelée : `carte`, `remise_pourcent=0`, méthodes `prix_ligne(plat, quantite)` et `total(commande)` = somme × (100 − remise) // 100), `NoteFormatee.formater(commande, tarif)` et `servir(commande, tarif, note)`.", start: `from dataclasses import dataclass\n\nCARTE = {"ragoût": 8, "hydromel": 5}\n\n`, sol: `from dataclasses import dataclass\n\nCARTE = {"ragoût": 8, "hydromel": 5}\n\n\nclass Commande:\n    def __init__(self):\n        self.lignes = []\n\n    def ajouter(self, plat, quantite=1):\n        self.lignes.append((plat, quantite))\n\n\n@dataclass(frozen=True)\nclass Tarif:\n    carte: dict\n    remise_pourcent: int = 0\n\n    def prix_ligne(self, plat, quantite):\n        return self.carte[plat] * quantite\n\n    def total(self, commande):\n        brut = sum(self.prix_ligne(p, q) for p, q in commande.lignes)\n        return brut * (100 - self.remise_pourcent) // 100\n\n\nclass NoteFormatee:\n    def formater(self, commande, tarif):\n        lignes = [f"{q} x {p} : {tarif.prix_ligne(p, q)} po" for p, q in commande.lignes]\n        lignes.append(f"TOTAL : {tarif.total(commande)} po")\n        return "\\n".join(lignes)\n\n\ndef servir(commande, tarif, note):\n    return note.formater(commande, tarif)`, tests: `c = Commande()\nc.ajouter("ragoût", 2)\nc.ajouter("hydromel")\nassert servir(c, Tarif(CARTE, remise_pourcent=10), NoteFormatee()) == "2 x ragoût : 16 po\\n1 x hydromel : 5 po\\nTOTAL : 18 po", "la note attendue du support"\nassert Tarif(CARTE).total(c) == 21, "sans remise : 21 po"\ntry:\n    Tarif(CARTE).remise_pourcent = 5\nexcept Exception:\n    pass\nelse:\n    raise AssertionError("Tarif doit être gelé (frozen=True)")`, need: ["frozen=True"], why: "Chaque classe a une seule raison de changer ; servir ne fait que les relier." },
      ],
    },
    {
      id: "j3a-ocp",
      title: "O · Ouvert à l'extension, fermé à la modification",
      learn: [
        "**Pense à une multiprise** : pour brancher un appareil de plus, tu ne refais pas l'installation électrique ; tu ajoutes une prise.",
        "**O – Ouvert/fermé** : on doit pouvoir **ajouter** sans **modifier** ce qui marche déjà. Avant, chaque nouveau monstre ajoutait un `elif` dans `creer_monstre`. Après : un dictionnaire `BESTIAIRE` ; ajouter la liche = **une ligne de données**.",
        "Deux façons d'être « ouvert » : **des données** (un dictionnaire, une liste) ou **une nouvelle classe** (le polymorphisme du jour 2). Le code déjà testé ne bouge pas : pas besoin de le retester.",
        "`replace(...)` (module `dataclasses`) renvoie une **copie** du modèle : chaque appel donne un monstre neuf, et le modèle reste intact.",
      ],
      code: `from dataclasses import dataclass, replace

@dataclass
class Monstre:
    nom: str
    pv: int
    degats: int
    xp: int
    butin: int

BESTIAIRE = {
    "slime":   Monstre("Slime", 20, 3, 10, 5),
    "gobelin": Monstre("Gobelin", 35, 6, 25, 12),
    "orc":     Monstre("Orc", 60, 10, 50, 30),
    "liche":   Monstre("Liche", 90, 15, 120, 60),   # une ligne de plus
}

def creer_monstre(type_monstre):
    return replace(BESTIAIRE[type_monstre])       # une copie neuve

m = creer_monstre("liche")
m.pv -= 40
print(m.pv, BESTIAIRE["liche"].pv)   # 50 90 : le modèle est intact`,
      retiens: "On étend par des données ou par une nouvelle classe : le code existant et testé ne bouge pas.",
      keys: [["Ouvert/fermé (O)", "Ouvert à l'extension, fermé à la modification : on ajoute du code sans modifier l'existant."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q3 · Pour ajouter un monstre, on doit ajouter un elif dans `creer_monstre`. Quel principe est violé ?", o: ["S", "O", "L", "D"], a: 1, why: "Open/Closed : on devrait pouvoir étendre (une ligne de données, une classe) sans modifier le code existant." },
        { t: "qcm", q: "Quelles sont les deux façons d'être « ouvert » vues en cours ?", o: ["Des données ou du polymorphisme", "Des if ou des elif", "Des variables globales ou des print", "L'héritage multiple ou les mixins"], a: 0, why: "Une ligne dans une table de données, ou une nouvelle classe fille : dans les deux cas, rien d'existant n'est modifié." },
        { t: "qcm", code: `from dataclasses import dataclass, replace\n\n@dataclass\nclass Monstre:\n    nom: str\n    pv: int\n\nBESTIAIRE = {"orc": Monstre("Orc", 60)}\n\ndef creer_monstre(t):\n    return replace(BESTIAIRE[t])\n\na = creer_monstre("orc")\na.pv = 0\nprint(creer_monstre("orc").pv)`, q: "Prédis l'affichage.", o: ["`0`", "`60`", "Une erreur KeyError", "`None`"], a: 1, why: "replace renvoie une copie : modifier a ne touche pas le modèle, le monstre suivant a bien 60 PV." },
        { t: "py", q: "Remplace la cascade de if par une table : écris `PRIX = {...}` (potion 10, élixir 25, antidote 8) et `prix(objet)` qui lève `ValueError(\"Objet inconnu : <objet>\")` pour un objet absent. Ajouter un objet ne doit plus toucher la fonction.", start: `def prix(objet):\n    if objet == "potion":\n        return 10\n    elif objet == "élixir":\n        return 25\n    elif objet == "antidote":\n        return 8\n`, sol: `PRIX = {"potion": 10, "élixir": 25, "antidote": 8}\n\n\ndef prix(objet):\n    if objet not in PRIX:\n        raise ValueError(f"Objet inconnu : {objet}")\n    return PRIX[objet]`, tests: `assert prix("potion") == 10 and prix("élixir") == 25 and prix("antidote") == 8, "les trois prix"\nPRIX["parchemin"] = 40\nassert prix("parchemin") == 40, "ajouter une ligne à PRIX suffit"\ntry:\n    prix("dragon")\nexcept ValueError as e:\n    assert str(e) == "Objet inconnu : dragon", "message exact"\nelse:\n    raise AssertionError("un objet inconnu doit lever ValueError")`, need: ["PRIX"], ban: ["elif"], why: "La règle est devenue une donnée : la fonction est fermée à la modification, la table ouverte à l'extension." },
      ],
    },
    {
      id: "j3a-remises",
      title: "Entraînement 3 · O · Les remises du marchand",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex3_ocp_remises.py`). Au lieu d'un `if type_client == ...`, chaque remise devient **une classe** avec la même méthode. `prix_final(prix, remise)` ne connaît que cette méthode : une nouvelle remise = une nouvelle classe.",
        "Résultats attendus : membre `90.0`, VIP `75.0`, légende `50.0`, et `prix_final(3, RemiseVip())` → `0`. Règles fixées ici : membre −10 %, VIP −25 po, légende −50 %, et un prix **jamais négatif** (`max(0, ...)`).",
        "Le prof : « Vous venez d'écrire votre premier pattern **Strategy** sans le savoir. » On le nommera au jour 6.",
      ],
      code: `print(prix_final(100, RemiseMembre()))    # 90.0
print(prix_final(100, RemiseVip()))       # 75.0
print(prix_final(100, RemiseLegende()))   # 50.0
print(prix_final(3, RemiseVip()))         # 0`,
      brut: true,
      retiens: "Une remise = une classe ; prix_final ne change jamais quand on en ajoute une.",
      ex: [
        { t: "qcm", q: "On ajoute `RemiseAnniversaire`. Que faut-il modifier dans `prix_final` ?", o: ["Ajouter un elif", "Rien : on écrit seulement la nouvelle classe", "Ajouter un isinstance", "Renommer la fonction"], a: 1, why: "C'est tout l'intérêt de l'OCP : l'extension se fait par une nouvelle classe." },
        { t: "qcm", q: "Selon le prof, quel pattern du jour 6 vient-on d'écrire sans le savoir ?", o: ["Observer", "Strategy", "Command", "Singleton"], a: 1, why: "Chaque remise est une « façon de calculer » interchangeable passée à prix_final : c'est une stratégie." },
        { t: "py", q: "Écris `RemiseMembre` (−10 %), `RemiseVip` (−25 po fixes), `RemiseLegende` (−50 %), chacune avec `reduction(prix)` qui renvoie un `float`, et `prix_final(prix, remise)` qui ne descend jamais sous 0, **sans aucun if**.", start: `def prix_final(prix, remise):\n    pass\n`, sol: `class RemiseMembre:\n    def reduction(self, prix):\n        return prix * 0.10\n\n\nclass RemiseVip:\n    def reduction(self, prix):\n        return 25.0\n\n\nclass RemiseLegende:\n    def reduction(self, prix):\n        return prix * 0.5\n\n\ndef prix_final(prix, remise):\n    return max(0, prix - remise.reduction(prix))`, tests: `assert prix_final(100, RemiseMembre()) == 90.0, "membre : 90.0"\nassert prix_final(100, RemiseVip()) == 75.0, "VIP : 75.0"\nassert prix_final(100, RemiseLegende()) == 50.0, "légende : 50.0"\nassert prix_final(3, RemiseVip()) == 0, "jamais sous 0"\nclass Gratuit:\n    def reduction(self, prix):\n        return prix\nassert prix_final(42, Gratuit()) == 0, "une nouvelle remise marche sans toucher prix_final"`, ban: ["if ", "isinstance"], why: "prix_final délègue à la remise : chaque nouvelle règle est une classe de plus." },
      ],
    },
    {
      id: "j3a-liskov",
      title: "L · Liskov : une fille ne doit pas surprendre",
      learn: [
        "**Imagine une prise de courant** : tu y branches n'importe quel chargeur et il charge. Si un chargeur faisait sauter les plombs, tu n'oserais plus rien brancher.",
        "**L – Liskov** : partout où le code attend une `Potion`, une **fille** de `Potion` doit marcher **sans surprise**. Une `PotionMaudite` qui lève `RuntimeError` fait planter `boire_tout`, écrit pour des potions qui soignent.",
        "Les signes du problème : une méthode redéfinie qui **lève** `NotImplementedError`, qui **ne fait rien**, ou qui **exige plus que la mère**. Le carré du jour 2 était déjà ce cas.",
        "La solution : **revoir la famille**. Une potion maudite n'est peut-être pas une `Potion`, mais un `Piege`.",
      ],
      code: `class Hero:
    def __init__(self, pv):
        self.pv = pv

class Potion:
    def utiliser(self, hero):
        hero.pv += 20                     # soigne

class PotionMaudite(Potion):
    def utiliser(self, hero):
        raise RuntimeError("Maudite !")   # SURPRISE

def boire_tout(hero, potions):
    for p in potions:                     # écrit pour des Potion
        p.utiliser(hero)

aria = Hero(50)
boire_tout(aria, [Potion(), PotionMaudite()])   # plantage`,
      codeErr: true,
      retiens: "Une fille doit pouvoir remplacer sa mère partout, sans surprise ; sinon, on revoit la hiérarchie.",
      keys: [["Substitution de Liskov (L)", "Une classe fille doit pouvoir remplacer sa mère partout, sans changer le résultat attendu."]],
      ex: [
        { t: "qcm", q: "Lequel de ces signes indique une violation de Liskov ?", o: ["La fille ajoute une nouvelle méthode", "La fille redéfinit une méthode pour lever NotImplementedError", "La fille appelle super().__init__", "La fille a un attribut de plus"], a: 1, why: "Le code écrit pour la mère s'attend à ce que la méthode fonctionne : la fille le surprend." },
        { t: "qcm", code: `class Potion:\n    def utiliser(self, pv):\n        return pv + 20\n\nclass PotionVide(Potion):\n    def utiliser(self, pv):\n        return pv\n\ntotal = 50\nfor p in [Potion(), PotionVide(), Potion()]:\n    total = p.utiliser(total)\nprint(total)`, q: "Prédis l'affichage (la potion vide ne fait rien).", o: ["`110`", "`90`", "`50`", "Une erreur"], a: 1, why: "50 + 20 + 0 + 20 = 90. Pas de plantage, mais une « potion » qui ne soigne pas trompe le code qui l'utilise : c'est aussi un signe de violation." },
        { t: "qcm", q: "Que propose le cours pour la `PotionMaudite` ?", o: ["Entourer chaque appel d'un try/except", "Revoir la hiérarchie : ce n'est pas une Potion, c'est un Piege", "Ajouter un if isinstance dans boire_tout", "Supprimer la classe Potion"], a: 1, why: "Si la fille ne peut pas tenir la promesse de la mère, elle n'est pas une sorte de cette mère." },
        { t: "fill", q: "Le principe L de SOLID porte le nom de Barbara ___.", a: ["Liskov"], why: "Barbara Liskov l'a énoncé en 1987." },
      ],
    },
    {
      id: "j3a-isp",
      title: "I · Plusieurs petites interfaces plutôt qu'une grosse",
      learn: [
        "**Imagine un contrat de travail** qui t'oblige à savoir piloter un avion, nager et jongler, alors que tu es boulanger. Tu signerais en mentant.",
        "**I – Petites interfaces** : aucune classe ne doit dépendre de méthodes qu'elle n'utilise pas. Avant, `Creature` imposait `voler`, `nager` et `lancer_sort` ; le `Gobelin` écrivait `voler` avec `raise NotImplementedError` : un **mensonge**.",
        "Après : de petits `Protocol` (`Volant`, `Nageur`…). Chaque créature n'écrit que ce qu'elle sait faire ; `survol` ne demande **que** `voler`. Une grosse interface force des mensonges… et casse souvent Liskov.",
        "La bibliothèque standard fait pareil : `collections.abc` sépare `Sized`, `Iterable`, `Container` au lieu d'une seule énorme interface.",
      ],
      code: `from typing import Protocol

class Volant(Protocol):
    def voler(self) -> str: ...

class Nageur(Protocol):
    def nager(self) -> str: ...

class Dragon:                 # vole et nage
    def voler(self):
        return "Le dragon s'envole"
    def nager(self):
        return "Le dragon plonge"

class Griffon:                # vole seulement
    def voler(self):
        return "Le griffon plane"

def survol(creatures: list[Volant]):
    return [c.voler() for c in creatures]

print(survol([Dragon(), Griffon()]))`,
      retiens: "De petites interfaces (Protocol) : chacun n'annonce que ce qu'il sait vraiment faire.",
      keys: [["Ségrégation des interfaces (I)", "Plusieurs petites interfaces valent mieux qu'une grosse : aucune classe ne dépend de méthodes qu'elle n'utilise pas."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q4 · Une sous-classe redéfinit `voler()` pour lever `NotImplementedError`. Quel(s) principe(s) ?", o: ["S et O", "L et I", "D seulement", "Aucun"], a: 1, why: "Elle ne peut pas remplacer sa mère (Liskov) parce que l'interface est trop grosse (ISP)." },
        { t: "qcm", q: "Quel exemple de la bibliothèque standard applique l'ISP ?", o: ["print et input", "collections.abc : Sized, Iterable, Container…", "le module random", "les f-strings"], a: 1, why: "Au lieu d'une énorme interface Collection, de petites interfaces qu'on combine." },
        { t: "py", q: "Écris deux Protocol vérifiables par `isinstance` : `Volant` (`voler()`) et `Nageur` (`nager()`). Puis `nageurs(creatures)` qui renvoie le résultat de `nager()` des seules créatures qui savent nager.", start: `from typing import Protocol, runtime_checkable\n\n\nclass Sirene:\n    def nager(self):\n        return "La sirène plonge"\n\n\nclass Griffon:\n    def voler(self):\n        return "Le griffon plane"\n\n\ndef nageurs(creatures):\n    pass\n`, sol: `from typing import Protocol, runtime_checkable\n\n\n@runtime_checkable\nclass Volant(Protocol):\n    def voler(self) -> str: ...\n\n\n@runtime_checkable\nclass Nageur(Protocol):\n    def nager(self) -> str: ...\n\n\nclass Sirene:\n    def nager(self):\n        return "La sirène plonge"\n\n\nclass Griffon:\n    def voler(self):\n        return "Le griffon plane"\n\n\ndef nageurs(creatures):\n    return [c.nager() for c in creatures if isinstance(c, Nageur)]`, tests: `assert nageurs([Griffon(), Sirene()]) == ["La sirène plonge"], "seule la sirène nage"\nassert isinstance(Griffon(), Volant) and not isinstance(Griffon(), Nageur), "le griffon vole mais ne nage pas"\nassert not hasattr(Griffon, "nager"), "le griffon n'a pas à écrire nager"`, need: ["@runtime_checkable", "Protocol"], why: "Chaque créature n'implémente que ses capacités ; la fonction ne demande que la petite interface dont elle a besoin." },
      ],
    },
    {
      id: "j3a-creatures",
      title: "Entraînement 4 · L et I · Les créatures",
      learn: [
        "Entraînement ★★☆ (`exercices/ex4_lsp_isp_creatures.py`). On remplace la grosse `Creature` par trois petits Protocol : `Volant` (`voler`), `Nageur` (`nager`), `Magicien` (`lancer_sort`). Le `Gobelin` ne sait rien faire de spécial : il n'écrit rien, et ne ment plus.",
        "`survol(bestiaire)` garde les créatures qui volent ; `capacites(creature)` donne la liste `vol`, `nage`, `magie`. Résultats attendus : `['Le griffon plane au-dessus du donjon', \"Le dragon s'envole\"]`, `['vol', 'nage', 'magie']` pour le dragon, `[]` pour le gobelin.",
      ],
      code: `bestiaire = [Gobelin(), Griffon(), Dragon(), Sirene()]
print(survol(bestiaire))
print(capacites(Dragon()))
print(capacites(Gobelin()))
# ['Le griffon plane au-dessus du donjon', "Le dragon s'envole"]
# ['vol', 'nage', 'magie']
# []`,
      brut: true,
      retiens: "Chaque créature n'implémente que ses vraies capacités ; on interroge le petit Protocol, jamais la classe.",
      ex: [
        { t: "py", q: "Écris les Protocol `Volant`, `Nageur`, `Magicien` (vérifiables par `isinstance`), les créatures `Gobelin` (rien), `Griffon` (vole : `\"Le griffon plane au-dessus du donjon\"`), `Dragon` (vole : `\"Le dragon s'envole\"`, nage, lance des sorts), `Sirene` (nage), puis `survol(creatures)` et `capacites(creature)`.", start: `from typing import Protocol, runtime_checkable\n\n`, sol: `from typing import Protocol, runtime_checkable\n\n\n@runtime_checkable\nclass Volant(Protocol):\n    def voler(self) -> str: ...\n\n\n@runtime_checkable\nclass Nageur(Protocol):\n    def nager(self) -> str: ...\n\n\n@runtime_checkable\nclass Magicien(Protocol):\n    def lancer_sort(self) -> str: ...\n\n\nclass Gobelin:\n    pass\n\n\nclass Griffon:\n    def voler(self):\n        return "Le griffon plane au-dessus du donjon"\n\n\nclass Dragon:\n    def voler(self):\n        return "Le dragon s'envole"\n\n    def nager(self):\n        return "Le dragon plonge"\n\n    def lancer_sort(self):\n        return "Le dragon crache un sort"\n\n\nclass Sirene:\n    def nager(self):\n        return "La sirène plonge"\n\n\ndef survol(creatures):\n    return [c.voler() for c in creatures if isinstance(c, Volant)]\n\n\ndef capacites(creature):\n    table = [(Volant, "vol"), (Nageur, "nage"), (Magicien, "magie")]\n    return [nom for proto, nom in table if isinstance(creature, proto)]`, tests: `bestiaire = [Gobelin(), Griffon(), Dragon(), Sirene()]\nassert survol(bestiaire) == ["Le griffon plane au-dessus du donjon", "Le dragon s'envole"], "survol du support"\nassert capacites(Dragon()) == ["vol", "nage", "magie"], "le dragon sait tout faire"\nassert capacites(Gobelin()) == [], "le gobelin ne sait rien faire"\nassert capacites(Sirene()) == ["nage"], "la sirène nage"\nassert not hasattr(Gobelin, "voler"), "pas de voler mensonger dans Gobelin"`, need: ["@runtime_checkable"], ban: ["NotImplementedError"], why: "Plus aucune méthode mensongère : chaque créature respecte exactement les contrats qu'elle annonce." },
        { t: "qcm", q: "Pourquoi le `Gobelin` n'a-t-il plus de méthode `voler` qui lève une erreur ?", o: ["Parce qu'il hérite de Volant", "Parce qu'aucune grosse interface ne l'oblige plus à la déclarer", "Parce que Python l'interdit", "Parce que survol le filtre avec un if sur le nom"], a: 1, why: "Avec de petites interfaces, une classe n'implémente que ce qu'elle sait faire : plus de mensonge, plus de violation de Liskov." },
      ],
    },
    {
      id: "j3a-dip",
      title: "D · Dépendre d'abstractions, pas de détails",
      learn: [
        "**Imagine une lampe avec une prise** plutôt qu'un fil soudé au mur : tu peux la brancher n'importe où, et la changer sans refaire l'électricité.",
        "**D – Inversion des dépendances** : les règles du jeu (la `Partie`) ne doivent pas être « soudées » aux détails techniques (fichier, console, réseau). Elles dépendent d'une **prise standard** : le Protocol `Stockage`.",
        "Avant : `Partie.sauvegarder` ouvrait elle-même `sauvegarde.json` et faisait `print`. Après : `Partie(stockage, affichage)` **reçoit** ses outils et appelle `self.stockage.ecrire(...)`.",
        "On peut alors brancher un `StockageFichier`, un `StockageEnLigne`, ou un `StockageMemoire` pour les tests, sans toucher aux règles du jeu.",
      ],
      code: `from typing import Protocol

class Stockage(Protocol):
    def ecrire(self, donnees: dict): ...

class StockageMemoire:                 # un détail parmi d'autres
    def __init__(self):
        self.ecrits = []
    def ecrire(self, donnees):
        self.ecrits.append(donnees)

class AffichageMemoire:
    def __init__(self):
        self.messages = []
    def afficher(self, message):
        self.messages.append(message)

class Partie:
    def __init__(self, stockage: Stockage, affichage):
        self.stockage = stockage       # on lui DONNE ses outils
        self.affichage = affichage
    def donnees(self):
        return {"hero": "Aria", "niveau": 3}
    def sauvegarder(self):
        self.stockage.ecrire(self.donnees())
        self.affichage.afficher("Sauvegardée")

memoire, ecran = StockageMemoire(), AffichageMemoire()
Partie(memoire, ecran).sauvegarder()
print(memoire.ecrits, ecran.messages)`,
      retiens: "Le haut niveau et les détails dépendent tous d'une abstraction ; les dépendances sont fournies de l'extérieur.",
      keys: [["Inversion des dépendances (D)", "Dépendre d'abstractions et non de classes concrètes ; les dépendances sont fournies de l'extérieur."]],
      ex: [
        { t: "qcm", q: "Dans l'« après », de quoi dépend la `Partie` ?", o: ["De StockageFichier", "Du module json", "De l'abstraction Stockage seulement", "De print"], a: 2, why: "Elle ne connaît que le contrat ecrire(donnees) ; n'importe quel stockage qui le respecte convient." },
        { t: "qcm", code: `class StockageMemoire:\n    def __init__(self):\n        self.ecrits = []\n    def ecrire(self, d):\n        self.ecrits.append(d)\n\nclass Partie:\n    def __init__(self, stockage):\n        self.stockage = stockage\n    def sauvegarder(self):\n        self.stockage.ecrire({"pv": 10})\n\ns = StockageMemoire()\np = Partie(s)\np.sauvegarder()\np.sauvegarder()\nprint(len(s.ecrits))`, q: "Prédis l'affichage.", o: ["`0`", "`1`", "`2`", "Une erreur : aucun fichier"], a: 2, why: "La partie écrit dans le stockage qu'on lui a donné : deux sauvegardes, deux entrées, aucun fichier touché." },
        { t: "fill", q: "Selon le D de SOLID, on dépend d'___, pas de classes concrètes.", a: ["abstractions", "une abstraction", "abstraction", "interfaces"], why: "Une abstraction (Protocol, ABC) laisse choisir le détail concret au moment de l'assemblage." },
        { t: "py", q: "Rends `Rapport` indépendant de la console : il reçoit un `affichage` (objet avec `afficher(message)`) au lieu d'appeler `print`. Écris aussi `AffichageMemoire` qui garde les messages dans `self.messages`.", start: `class Rapport:\n    def publier(self, titre):\n        print("=== " + titre + " ===")\n`, sol: `class AffichageMemoire:\n    def __init__(self):\n        self.messages = []\n\n    def afficher(self, message):\n        self.messages.append(message)\n\n\nclass Rapport:\n    def __init__(self, affichage):\n        self.affichage = affichage\n\n    def publier(self, titre):\n        self.affichage.afficher("=== " + titre + " ===")`, tests: `ecran = AffichageMemoire()\nRapport(ecran).publier("Bilan")\nassert ecran.messages == ["=== Bilan ==="], "le message va dans l'affichage reçu"\nassert __out__ == "", "plus aucun print dans Rapport"`, ban: ["print("], why: "Rapport dépend d'une abstraction (afficher) ; en test, on lui donne un affichage en mémoire." },
      ],
    },
    {
      id: "j3a-corbeau",
      title: "Entraînement 5 · D · Le corbeau messager",
      learn: [
        "Entraînement ★★☆ (`exercices/ex5_dip_corbeau.py`). La `Messagerie` envoyait de vrais corbeaux : impossible de tester la règle « on réessaie si ça rate ». On lui **donne** un messager : un vrai corbeau en jeu, un `FauxMessager(echecs=1)` en test, qui rate la 1re fois et note chaque envoi.",
        "Résultat attendu : `prevenir_guilde(\"Dragon en vue !\")` renvoie `True`, et le faux messager a reçu **2** envois. Règles fixées ici : `envoyer` renvoie `True` ou `False`, et on essaie **au plus 3 fois**.",
        "Le prof : « Sans ça, il faudrait faire échouer un vrai corbeau pour tester… »",
      ],
      code: `faux = FauxMessager(echecs=1)
messagerie = Messagerie(faux)
print(messagerie.prevenir_guilde("Dragon en vue !"))   # True
print(len(faux.envois))                                # 2`,
      brut: true,
      retiens: "Injecter le messager permet de simuler les échecs : la logique se teste sans vrai corbeau.",
      ex: [
        { t: "py", q: "Écris `FauxMessager(echecs=0)` (`envois` : liste des messages reçus ; `envoyer(message)` note le message puis renvoie `False` pour les `echecs` premiers envois, `True` ensuite) et `Messagerie(messager, essais_max=3)` avec `prevenir_guilde(message)` : réessaie jusqu'au succès, au plus `essais_max` fois, et renvoie `True` ou `False`.", start: `class FauxMessager:\n    pass\n\n\nclass Messagerie:\n    pass\n`, sol: `class FauxMessager:\n    def __init__(self, echecs=0):\n        self.echecs = echecs\n        self.envois = []\n\n    def envoyer(self, message):\n        self.envois.append(message)\n        return len(self.envois) > self.echecs\n\n\nclass Messagerie:\n    def __init__(self, messager, essais_max=3):\n        self.messager = messager\n        self.essais_max = essais_max\n\n    def prevenir_guilde(self, message):\n        for _ in range(self.essais_max):\n            if self.messager.envoyer(message):\n                return True\n        return False`, tests: `faux = FauxMessager(echecs=1)\nassert Messagerie(faux).prevenir_guilde("Dragon en vue !") is True, "réussit au 2e essai"\nassert len(faux.envois) == 2, "deux envois : un échec, une réussite"\nfaux = FauxMessager(echecs=5)\nassert Messagerie(faux).prevenir_guilde("Alerte") is False, "abandon après 3 essais"\nassert len(faux.envois) == 3, "pas plus de 3 essais"\nfaux = FauxMessager()\nassert Messagerie(faux).prevenir_guilde("Calme") and len(faux.envois) == 1, "un seul envoi si tout va bien"`, why: "La messagerie ne sait pas qui elle utilise : en test, un faux messager pilote les échecs." },
        { t: "qcm", q: "Pourquoi l'injection rend-elle ce test possible ?", o: ["Elle rend le code plus rapide", "On remplace le vrai messager par un faux qui simule les échecs à volonté", "Elle supprime la boucle de tentatives", "Elle évite d'écrire des classes"], a: 1, why: "La dépendance étant reçue de l'extérieur, le test fournit un objet qu'il contrôle complètement." },
      ],
    },
    {
      id: "j3a-du-smell-au-principe",
      title: "Du smell au principe",
      learn: [
        "Chaque odeur pointe vers un conseil. **Classe dieu** → S (découper). **if/elif sur un type** → O (polymorphisme ou table de données). **Méthode qui lève NotImplementedError** → L (revoir la famille).",
        "**Grosse interface** → I (petits Protocol). **open(), print(), random dans les règles du jeu** → D (donner les outils au code). **Code recopié** → DRY (une fonction ou une constante).",
        "Ce sont des guides, pas des lois : on les applique **quand le code commence à résister aux changements**.",
      ],
      retiens: "Chaque smell pointe vers un principe : dieu → S, if sur les types → O, NotImplementedError → L, grosse interface → I, open/print/random → D, copie → DRY.",
      ex: [
        { t: "qcm", q: "Une fonction de combat appelle directement `random.random()` et `print`. Quel principe appliquer ?", o: ["S", "O", "I", "D : injecter des abstractions"], a: 3, why: "Les détails techniques (hasard, console) doivent être fournis de l'extérieur pour être remplaçables." },
        { t: "qcm", q: "Le même `if classe == \"guerrier\"` revient dans `__init__`, `combattre` et `acheter`. Quel principe et quel remède ?", o: ["O : polymorphisme ou table de données", "L : revoir la hiérarchie", "D : injecter un print", "I : découper en Protocol"], a: 0, why: "Un if sur un type est le signe d'un code fermé à l'extension : une classe ou une ligne de données par cas." },
        { t: "qcm", q: "Une interface `Creature` force tout le monde à écrire `voler`, `nager`, `lancer_sort`. Remède ?", o: ["Extraire une constante", "Découper en petits Protocol (I)", "Ajouter un Singleton", "Fusionner les classes"], a: 1, why: "Plusieurs petites interfaces, chacun n'implémente que ce qu'il sait faire." },
        { t: "qcm", q: "Les principes SOLID sont…", o: ["des lois absolues à appliquer partout dès la première ligne", "des guides à appliquer quand le code commence à résister aux changements", "des règles de syntaxe Python", "des patterns du Gang of Four"], a: 1, why: "C'est la remarque du prof : des guides, pas des lois. Les appliquer trop tôt complique le code (KISS, YAGNI)." },
      ],
    },
  ],
});
