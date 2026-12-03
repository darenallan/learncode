/* Jour 3 (2/2) · « Jour 3 - Code propre, SOLID et refactoring.pptx », parties 03 à 05 + quête :
   DRY, KISS, YAGNI, loi de Déméter, injection de dépendances, faux objets et mocks,
   refactoring à petits pas, golden master, outils pytest, Quête 3 (le grand nettoyage). */
COURS.day("poo", {
  id: "j3b",
  label: "Jour 3 (2/2)",
  title: "Simplicité, injection et refactoring",
  summary: "DRY, KISS, YAGNI et la loi de Déméter ; injecter ses dépendances (par le constructeur) pour tester avec des faux et des mocks ; refactoriser à petits pas sous la protection d'un golden master et de pytest ; la quête du grand nettoyage.",
  bricks: [
    {
      id: "j3b-dry-kiss-yagni",
      title: "DRY, KISS, YAGNI",
      learn: [
        "**DRY – Don't Repeat Yourself** : chaque connaissance a **une seule représentation** dans le code ; la formule des dégâts existe à UN endroit. Attention : deux codes identiques **par hasard** ne sont pas forcément une duplication (ils peuvent évoluer différemment).",
        "**KISS – Keep It Simple, Stupid** : la solution la plus simple qui fonctionne. Un dictionnaire suffit ? Pas besoin d'une hiérarchie de 6 classes et de 3 patterns. **YAGNI – You Aren't Gonna Need It** : n'écrivez pas aujourd'hui le code d'une fonctionnalité « au cas où » ; on l'ajoutera quand on en aura vraiment besoin… si ça arrive.",
        "KISS et YAGNI sont le **contrepoids des design patterns** : un pattern a un coût (plus de classes, plus d'indirection). Question fréquente au contrôle : « Ce pattern est-il justifié ici ? »",
      ],
      retiens: "DRY : une connaissance, un endroit. KISS : le plus simple qui marche. YAGNI : pas de code « au cas où ».",
      keys: [
        ["DRY", "Don't Repeat Yourself : chaque connaissance n'a qu'une seule représentation dans le code."],
        ["KISS", "Keep It Simple, Stupid : choisir la solution la plus simple qui fonctionne."],
        ["YAGNI", "You Aren't Gonna Need It : ne pas écrire de code pour une fonctionnalité dont on n'a pas encore besoin."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q8 · « N'écrivez pas aujourd'hui du code dont vous aurez peut-être besoin un jour. »", o: ["DRY", "KISS", "YAGNI", "Déméter"], a: 2, why: "You Aren't Gonna Need It. KISS est proche : la solution la plus simple qui marche." },
        { t: "qcm", q: "Pour 3 types de potions qui ne changeront jamais, un collègue propose 6 classes et 2 patterns. Quel principe lui opposer ?", o: ["DRY", "KISS", "Liskov", "Ouvert/fermé"], a: 1, why: "Un dictionnaire suffit : la solution la plus simple qui fonctionne gagne." },
        { t: "qcm", q: "Deux fonctions contiennent par hasard la même ligne `return x * 2`, l'une pour des dégâts, l'autre pour un prix. Est-ce forcément une violation de DRY ?", o: ["Oui, toujours", "Non : ce sont deux connaissances différentes qui peuvent évoluer séparément", "Oui, il faut une classe commune", "Non, DRY ne concerne que les classes"], a: 1, why: "DRY porte sur les connaissances, pas sur les caractères : les fusionner lierait deux règles indépendantes." },
        { t: "fill", q: "Le principe qui dit « chaque connaissance a une seule représentation dans le code » s'appelle ___.", a: ["DRY", "Don't Repeat Yourself"], why: "La formule des dégâts écrite à un seul endroit : un bug, une seule correction." },
      ],
    },
    {
      id: "j3b-demeter",
      title: "La loi de Déméter : ne parlez qu'à vos voisins",
      learn: [
        "**Loi de Déméter** : « Ne parlez qu'à vos amis proches. » Évitez les chaînes `a.b.c.d()` qui traversent plusieurs objets : `partie.hero.inventaire.objets[0].nom` dépend de la structure interne de trois objets. Si l'inventaire change de structure, cette fonction casse aussi.",
        "La correction : **Tell, don't ask** (« demandez à l'objet de faire, au lieu de fouiller dedans »). `Inventaire.contient(nom)`, puis `Hero.possede(nom)` qui délègue : `peut_ouvrir(partie)` écrit simplement `partie.hero.possede(\"clé\")`.",
        "Ce n'est pas une règle de comptage de points : `chaine.strip().lower()` est très bien (on reste sur le même genre d'objet). Le problème, c'est de **traverser plusieurs objets différents**.",
      ],
      code: `class Objet:
    def __init__(self, nom):
        self.nom = nom

class Inventaire:
    def __init__(self, objets):
        self._objets = objets
    def contient(self, nom):
        return any(o.nom == nom for o in self._objets)

class Hero:
    def __init__(self, inventaire):
        self.inventaire = inventaire
    def possede(self, nom):                 # on demande au bon objet
        return self.inventaire.contient(nom)

class Partie:
    def __init__(self, hero):
        self.hero = hero

def peut_ouvrir(partie):
    return partie.hero.possede("clé")

partie = Partie(Hero(Inventaire([Objet("corde"), Objet("clé")])))
print(peut_ouvrir(partie))`,
      retiens: "Chaque point qui traverse un autre objet est une dépendance de plus : demandez à l'objet de faire (tell, don't ask).",
      keys: [["Loi de Déméter", "Un objet ne parle qu'à ses voisins directs : on évite les chaînes a.b.c.d() qui traversent plusieurs objets."]],
      ex: [
        { t: "qcm", q: "Laquelle de ces lignes viole la loi de Déméter ?", o: ["`nom.strip().lower()`", "`hero.possede(\"clé\")`", "`partie.hero.inventaire.objets[0].nom == \"clé\"`", "`len(liste)`"], a: 2, why: "Elle traverse partie, hero, inventaire et objets : elle dépend de la structure interne de chacun." },
        { t: "qcm", q: "`texte.strip().lower()` enchaîne deux points. Est-ce un problème selon le cours ?", o: ["Oui, toute chaîne de points est interdite", "Non : on reste sur des chaînes de caractères, on ne fouille pas dans d'autres objets", "Oui, il faut une variable intermédiaire", "Non, car strip est une méthode privée"], a: 1, why: "Ce n'est pas une règle de comptage de points ; le problème est de traverser plusieurs objets différents." },
        { t: "fill", q: "La devise associée à Déméter : « Tell, don't ___ ».", a: ["ask"], why: "Demandez à l'objet de faire le travail au lieu d'aller chercher ses données internes." },
        { t: "py", q: "Supprime la chaîne de `peut_payer(partie, prix)` : ajoute `Bourse.suffit(prix)`, puis `Hero.peut_payer(prix)` qui délègue à sa bourse, et réécris `peut_payer(partie, prix)` en une seule demande au héros.", start: `class Bourse:\n    def __init__(self, pieces):\n        self.pieces = pieces\n\n\nclass Hero:\n    def __init__(self, bourse):\n        self.bourse = bourse\n\n\nclass Partie:\n    def __init__(self, hero):\n        self.hero = hero\n\n\ndef peut_payer(partie, prix):\n    return partie.hero.bourse.pieces >= prix\n`, sol: `class Bourse:\n    def __init__(self, pieces):\n        self.pieces = pieces\n\n    def suffit(self, prix):\n        return self.pieces >= prix\n\n\nclass Hero:\n    def __init__(self, bourse):\n        self.bourse = bourse\n\n    def peut_payer(self, prix):\n        return self.bourse.suffit(prix)\n\n\nclass Partie:\n    def __init__(self, hero):\n        self.hero = hero\n\n\ndef peut_payer(partie, prix):\n    return partie.hero.peut_payer(prix)`, tests: `p = Partie(Hero(Bourse(30)))\nassert peut_payer(p, 30) is True and peut_payer(p, 31) is False, "30 pièces : 30 oui, 31 non"\nassert Bourse(5).suffit(5) and not Bourse(5).suffit(6), "Bourse.suffit"\nassert Hero(Bourse(8)).peut_payer(8), "Hero.peut_payer délègue à la bourse"\nclass Espion:\n    def __init__(self):\n        self.demandes = []\n    def peut_payer(self, prix):\n        self.demandes.append(prix)\n        return True\nassert peut_payer(Partie(Espion()), 3) is True, "peut_payer ne doit plus fouiller dans la bourse : une seule demande au héros"`, need: ["def suffit", "def peut_payer(self"], why: "Chaque objet ne parle qu'à son voisin : changer la Bourse ne casse plus peut_payer." },
      ],
    },
    {
      id: "j3b-injection",
      title: "L'injection de dépendances",
      learn: [
        "**Injecter une dépendance** : donner à un objet ce dont il a besoin, au lieu qu'il le fabrique lui-même. C'est la technique concrète qui applique le **D** de SOLID. Pas besoin de framework : **un simple paramètre suffit** (FastAPI l'automatise avec `Depends`).",
        "Trois façons : **1. par le constructeur** (la plus courante : les dépendances sont visibles dans la signature, l'objet est complet dès sa création) ; **2. par paramètre de méthode** (`def combat(hero, monstre, rng=random)`) ; **3. par attribut modifiable** (`combat_obj.rng = random.Random(42)`, à éviter). Une valeur par défaut (`rng=random`) garde l'appel simple en production.",
        "La **racine de composition** : un seul endroit (`main`, la `Partie`) assemble les vrais objets ; le reste du code les reçoit. C'était déjà le `FauxDe` passé à `attaquer()` au jour 1.",
      ],
      code: `import random

class AffichageMemoire:
    def __init__(self):
        self.messages = []
    def afficher(self, message):
        self.messages.append(message)

class FauxDe:                         # un hasard qu'on contrôle
    def __init__(self, valeur):
        self.valeur = valeur
    def random(self):
        return self.valeur

class Combat:
    def __init__(self, affichage, rng=random):   # 1. par le constructeur
        self.affichage = affichage
        self.rng = rng
    def executer(self, crit):
        if self.rng.random() < crit:
            self.affichage.afficher("COUP CRITIQUE !")
        else:
            self.affichage.afficher("Coup normal")

ecran = AffichageMemoire()
Combat(ecran, rng=FauxDe(0.0)).executer(crit=0.1)   # en test
print(ecran.messages)`,
      retiens: "On injecte par le constructeur (valeur par défaut pour la production) ; un seul endroit assemble les vrais objets.",
      keys: [
        ["Injection de dépendances", "Fournir à un objet ses dépendances de l'extérieur (souvent par le constructeur) au lieu qu'il les crée lui-même."],
        ["Racine de composition", "Le seul endroit du programme (main, la Partie) qui assemble les vrais objets ; le reste du code les reçoit."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q5 · Qu'apporte l'injection de dépendances ?", o: ["Un code plus rapide", "Moins de classes", "Des dépendances remplaçables, donc un code testable", "Un héritage plus simple"], a: 2, why: "On passe les dépendances de l'extérieur : en test, on donne des faux (affichage en mémoire, faux dé…)." },
        { t: "qcm", q: "Quelle façon d'injecter le cours déconseille-t-il ?", o: ["Par le constructeur", "Par paramètre de méthode", "Par attribut modifiable après coup", "Avec une valeur par défaut"], a: 2, why: "Modifier un attribut après création laisse l'objet incomplet un moment, et la dépendance n'apparaît pas dans la signature." },
        { t: "qcm", code: `class FauxDe:\n    def __init__(self, v):\n        self.v = v\n    def random(self):\n        return self.v\n\nclass Combat:\n    def __init__(self, rng):\n        self.rng = rng\n    def critique(self, chance):\n        return self.rng.random() < chance\n\nprint(Combat(FauxDe(0.5)).critique(0.3), Combat(FauxDe(0.1)).critique(0.3))`, q: "Prédis l'affichage.", o: ["`True True`", "`False True`", "`True False`", "`False False`"], a: 1, why: "0.5 < 0.3 est faux, 0.1 < 0.3 est vrai. Le faux dé rend le hasard prévisible : le test devient déterministe." },
        { t: "py", q: "Rends `Tresor` testable : son constructeur reçoit `rng` (par défaut le module `random`). `ouvrir()` renvoie `\"pièce d'or\"` si `rng.random() < 0.7`, sinon `\"gemme\"`. Écris aussi `FauxDe(valeur)`.", start: `import random\n\n\nclass Tresor:\n    def ouvrir(self):\n        if random.random() < 0.7:\n            return "pièce d'or"\n        return "gemme"\n`, sol: `import random\n\n\nclass FauxDe:\n    def __init__(self, valeur):\n        self.valeur = valeur\n\n    def random(self):\n        return self.valeur\n\n\nclass Tresor:\n    def __init__(self, rng=random):\n        self.rng = rng\n\n    def ouvrir(self):\n        if self.rng.random() < 0.7:\n            return "pièce d'or"\n        return "gemme"`, tests: `assert Tresor(FauxDe(0.2)).ouvrir() == "pièce d'or", "0.2 < 0.7 : pièce d'or"\nassert Tresor(FauxDe(0.9)).ouvrir() == "gemme", "0.9 : gemme"\nassert Tresor().ouvrir() in ("pièce d'or", "gemme"), "sans argument : le vrai hasard"`, need: ["self.rng"], why: "Le hasard est injecté : la production garde random, le test choisit le résultat." },
      ],
    },
    {
      id: "j3b-faux-mocks",
      title: "Tester grâce à l'injection : faux objets et mocks",
      learn: [
        "Un **faux** (*fake*) : une vraie petite implémentation simplifiée, **écrite à la main** (`AffichageMemoire`, `StockageMemoire`). Un **mock** : un objet qui **accepte tous les appels et les enregistre**, pour vérifier **comment** il a été utilisé (`unittest.mock.Mock`, bibliothèque standard).",
        "**Préférez les faux** : les tests vérifient le **résultat** plutôt que la façon de l'obtenir, et cassent moins au refactoring.",
        "`monkeypatch` (pytest) remplace une fonction le temps d'un test, mais c'est un aveu que le code n'est pas injectable : à réserver au code legacy, comme dans le filet de sécurité de la quête.",
      ],
      code: `from unittest.mock import Mock

class Partie:
    def __init__(self, nom, stockage):
        self.nom = nom
        self.stockage = stockage
    def sauvegarder(self):
        self.stockage.ecrire({"nom": self.nom})

stockage = Mock()                     # un mock généré
partie = Partie("Aria", stockage)
partie.sauvegarder()
stockage.ecrire.assert_called_once()  # vérifie COMMENT il a été utilisé
print(stockage.ecrire.call_args)`,
      retiens: "Faux = petite implémentation écrite à la main (on vérifie le résultat) ; mock = enregistreur d'appels (on vérifie l'usage). Préférez les faux.",
      keys: [
        ["Faux (fake)", "Implémentation simplifiée écrite à la main pour les tests (AffichageMemoire, StockageMemoire)."],
        ["Mock", "Objet qui accepte tous les appels et les enregistre, pour vérifier comment il a été utilisé (unittest.mock)."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi le cours conseille-t-il de préférer les faux aux mocks ?", o: ["Les faux sont plus rapides à écrire", "Les tests vérifient le résultat plutôt que la façon de l'obtenir, et cassent moins au refactoring", "Les mocks n'existent pas en Python", "Les faux n'ont pas besoin d'injection"], a: 1, why: "Un test basé sur les appels exacts casse dès qu'on change la manière de faire, même si le résultat reste bon." },
        { t: "qcm", code: `from unittest.mock import Mock\n\nm = Mock()\nm.ecrire("a")\nm.ecrire("b")\nm.lire()\nprint(m.ecrire.call_count)`, q: "Prédis l'affichage.", o: ["`1`", "`2`", "`3`", "Une erreur : Mock n'a pas de méthode ecrire"], a: 1, why: "Un Mock accepte n'importe quelle méthode et compte ses appels : ecrire a été appelée deux fois." },
        { t: "qcm", q: "Que signale l'usage de `monkeypatch` pour remplacer `random.random` dans un test ?", o: ["Un code bien injecté", "Un code qui n'est pas injectable : à réserver au legacy", "Une erreur de pytest", "Un test plus fiable que les autres"], a: 1, why: "Si le hasard était injecté, on passerait simplement un faux dé au constructeur." },
        { t: "py", q: "Écris le faux `StockageMemoire` : `ecrire(donnees)` garde une **copie** du dictionnaire dans `self.sauvegardes`, et `lire()` renvoie la dernière sauvegarde (ou `None` s'il n'y en a pas).", start: `class StockageMemoire:\n    pass\n`, sol: `class StockageMemoire:\n    def __init__(self):\n        self.sauvegardes = []\n\n    def ecrire(self, donnees):\n        self.sauvegardes.append(dict(donnees))\n\n    def lire(self):\n        if not self.sauvegardes:\n            return None\n        return self.sauvegardes[-1]`, tests: `s = StockageMemoire()\nassert s.lire() is None, "rien sauvegardé : None"\nd = {"pv": 10}\ns.ecrire(d)\nd["pv"] = 0\nassert s.lire() == {"pv": 10}, "on garde une copie : modifier l'original ne change pas la sauvegarde"\ns.ecrire({"pv": 7})\nassert s.lire() == {"pv": 7} and len(s.sauvegardes) == 2, "lire renvoie la dernière"`, why: "Un faux est une vraie petite implémentation : le test vérifie ce qui a été sauvegardé, pas la façon de l'appeler." },
      ],
    },
    {
      id: "j3b-refactoring",
      title: "Refactoriser : changer la structure, pas le comportement",
      learn: [
        "Définition de Martin Fowler : « Le **refactoring** est une modification de la **structure interne** d'un logiciel pour le rendre plus facile à comprendre et moins coûteux à modifier, **sans changer son comportement observable**. »",
        "**Sans tests, ce n'est pas du refactoring** : c'est de la réécriture risquée. Les bugs trouvés en route se corrigent **à part**, avec leur propre test, après le refactoring.",
        "Le nouveau code est-il plus court ? **Non, souvent plus long !** Mais chaque modification future touche un seul endroit, et tout est testable.",
      ],
      retiens: "Refactoriser = changer la structure sans changer le comportement, et toujours sous la protection des tests.",
      keys: [["Refactoring", "Modifier la structure interne du code pour le rendre plus clair et moins coûteux à faire évoluer, sans changer son comportement observable."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q6 · Le refactoring, c'est…", o: ["Réécrire le programme de zéro", "Ajouter des fonctionnalités", "Changer la structure sans changer le comportement", "Corriger tous les bugs"], a: 2, why: "Définition de Fowler. Les bugs se corrigent à part, avec leur propre test." },
        { t: "fill", q: "Refactoriser, c'est changer la structure du code sans changer son ___ observable.", a: ["comportement"], why: "Un utilisateur ne doit voir aucune différence : seule l'organisation interne change." },
        { t: "qcm", q: "Après le refactoring de la quête, le code est plus long qu'avant. Est-ce un échec ?", o: ["Oui, un refactoring doit raccourcir le code", "Non : chaque évolution future touche un seul endroit, et tout est testable", "Oui, il faut tout annuler", "Non, car la longueur ne compte jamais"], a: 1, why: "Le but n'est pas la brièveté mais la facilité de modification." },
      ],
    },
    {
      id: "j3b-petits-pas",
      title: "La méthode : un filet, puis de tout petits pas",
      learn: [
        "**1. Poser le filet** : écrire des tests qui **figent le comportement actuel** (même les bugs !) avant de toucher au code. **2. Un petit pas** : une seule transformation (renommer, extraire une méthode, extraire une classe, remplacer un if…).",
        "**3. Relancer les tests** : tout est vert ? On continue. Rouge ? On **annule ce dernier pas** (`git restore`) et on recommence plus petit. **4. Commiter** : un commit par pas réussi, pour pouvoir toujours revenir à une version qui marche.",
        "Dans la quête, on lance `python -m pytest` après chaque petit pas, de préférence en binôme (un au clavier, un qui relit).",
      ],
      retiens: "Filet de tests, un seul petit pas, tests relancés (rouge = on annule), un commit par pas réussi.",
      ex: [
        { t: "qcm", q: "Après un petit pas, les tests passent au rouge. Que faire ?", o: ["Corriger les tests pour qu'ils passent", "Continuer et corriger plus tard", "Annuler ce dernier pas (git restore) et recommencer plus petit", "Supprimer les tests rouges"], a: 2, why: "Le pas était trop grand ou faux : on revient à la dernière version verte." },
        { t: "qcm", q: "Quel est le bon ordre ?", o: ["Petit pas → tests → filet → commit", "Filet → petit pas → relancer les tests → commiter", "Commit → filet → petit pas → tests", "Réécrire tout → tester à la fin"], a: 1, why: "On pose d'abord le filet, puis on avance pas à pas, en vérifiant et en commitant chaque pas réussi." },
        { t: "qcm", q: "Pourquoi un commit par pas réussi ?", o: ["Pour avoir beaucoup de commits", "Pour toujours pouvoir revenir à une version qui marche", "Parce que git l'impose", "Pour accélérer les tests"], a: 1, why: "Chaque commit est un point de retour sûr." },
      ],
    },
    {
      id: "j3b-golden-master",
      title: "Le golden master",
      learn: [
        "Sur un code **sans tests**, on pose le filet avec un **golden master** (aussi appelé *approval testing* ou *characterization test*) : on rejoue un scénario complet avec `random.seed` fixé, on enregistre **toute la sortie** dans un fichier, et le test vérifie que la sortie **reste identique**.",
        "Il ne dit **pas si le comportement est bon**, seulement **s'il a changé**. Les bugs aussi sont figés : on les corrige **APRÈS** le refactoring, avec un test dédié.",
        "Défi de la quête : un héros mort peut boire une potion et revivre ! On écrit d'abord un test qui échoue, puis on corrige… et le golden master casse : il faut le mettre à jour. C'est la différence entre un **test de caractérisation** (il fige ce que le code FAIT) et un **test de spécification** (il dit ce que le code DOIT faire).",
      ],
      code: `import random, io, contextlib

def jouer_partie():                     # le code legacy, sans tests
    for tour in range(1, 4):
        print(f"Tour {tour} : {random.randint(1, 20)} dégâts")

def sortie_de(scenario):
    random.seed(2026)                   # même hasard à chaque fois
    tampon = io.StringIO()
    with contextlib.redirect_stdout(tampon):
        scenario()
    return tampon.getvalue()

reference = sortie_de(jouer_partie)     # enregistrée une fois
print(sortie_de(jouer_partie) == reference)   # le test : rien n'a changé ?`,
      retiens: "Le golden master compare la sortie à une référence enregistrée : il détecte les changements, pas les erreurs.",
      keys: [["Golden master", "Test qui rejoue un scénario (hasard fixé), enregistre toute la sortie, et vérifie qu'elle ne change pas pendant le refactoring."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q7 · Que vérifie un test « golden master » ?", o: ["Que le code est correct", "Que la sortie n'a pas changé", "La couverture de code", "La performance"], a: 1, why: "Il compare la sortie à une référence enregistrée : il détecte les changements, pas les erreurs." },
        { t: "qcm", q: "Pourquoi fixer `random.seed(2026)` dans le golden master ?", o: ["Pour accélérer le jeu", "Pour que le scénario produise exactement la même sortie à chaque exécution", "Pour supprimer le hasard du jeu", "Parce que 2026 est l'année en cours"], a: 1, why: "Sans graine fixée, la sortie changerait à chaque fois et la comparaison serait impossible. Le nouveau code doit aussi tirer les nombres dans le même ordre." },
        { t: "qcm", q: "Pendant le refactoring, on découvre un bug figé par le golden master. Quand le corriger ?", o: ["Tout de suite, en même temps que le refactoring", "Après le refactoring, avec un test dédié", "Jamais : le golden master l'interdit", "Avant de poser le filet"], a: 1, why: "Mélanger correction et refactoring rend le filet inutile : on ne saurait plus pourquoi la sortie change." },
        { t: "fill", q: "Un test qui fige ce que le code FAIT (même ses bugs) est un test de ___.", a: ["caractérisation", "caracterisation"], why: "Par opposition au test de spécification, qui dit ce que le code DOIT faire." },
      ],
    },
    {
      id: "j3b-pytest",
      title: "pytest : les outils du filet de sécurité",
      learn: [
        "`@pytest.fixture` prépare un **contexte réutilisable** ; avec `autouse=True`, elle s'applique à **tous les tests**. `@pytest.mark.parametrize` : **un test, plusieurs jeux de données**.",
        "Fixtures intégrées : `monkeypatch` (remplacer une fonction le temps d'un test), `tmp_path` (un dossier jetable), `capsys` (capturer la console : idéal pour tester du legacy qui fait des `print`).",
        "**Couverture** : `pytest --cov=moteur` (extension pytest-cov) montre les lignes jamais exécutées. Défi bonus de la quête : `python -m pytest --cov=moteur --cov-report=term-missing`, viser 95 %.",
      ],
      code: `import pytest

@pytest.fixture
def jamais_critique(monkeypatch):
    monkeypatch.setattr(random, "random", lambda: 0.99)

@pytest.fixture(autouse=True)
def dossier_temporaire(monkeypatch, tmp_path):
    monkeypatch.chdir(tmp_path)        # fichiers jetables

@pytest.mark.parametrize("classe, pv", [
    ("guerrier", 130), ("mage", 80), ("archer", 100)])
def test_pv_de_depart(classe, pv):
    assert Partie("Aria", classe).pv == pv

def test_victoire(jamais_critique, capsys):
    p = Partie("Aria", "mage")
    assert p.combattre("slime") is True
    assert "Premier sang" in capsys.readouterr().out`,
      brut: true,
      retiens: "fixture (contexte réutilisable, autouse pour tous), parametrize (plusieurs jeux de données), monkeypatch, tmp_path, capsys.",
      keys: [
        ["Fixture (pytest)", "Fonction décorée par @pytest.fixture qui prépare un contexte réutilisable ; autouse=True l'applique à tous les tests."],
        ["parametrize", "@pytest.mark.parametrize : exécuter un même test avec plusieurs jeux de données."],
      ],
      ex: [
        { t: "qcm", q: "Quel outil pytest permet de vérifier ce qu'un code legacy affiche avec `print` ?", o: ["tmp_path", "capsys", "parametrize", "autouse"], a: 1, why: "capsys capture la sortie console ; capsys.readouterr().out contient le texte affiché." },
        { t: "qcm", q: "Dans l'exemple, combien de fois pytest exécute-t-il `test_pv_de_depart` ?", o: ["1", "2", "3", "130"], a: 2, why: "parametrize fournit trois jeux de données (guerrier, mage, archer) : trois exécutions du même test." },
        { t: "fill", q: "Pour qu'une fixture s'applique à tous les tests sans être demandée, on écrit `@pytest.fixture(___=True)`.", a: ["autouse"], why: "C'est ce que fait dossier_temporaire : chaque test travaille dans un dossier jetable." },
        { t: "qcm", q: "À quoi sert `tmp_path` ?", o: ["À mesurer la couverture", "À fournir un dossier jetable pour que les tests n'écrivent pas de vrais fichiers", "À remplacer random", "À capturer la console"], a: 1, why: "Les fichiers de sauvegarde écrits pendant les tests atterrissent dans un dossier temporaire." },
      ],
    },
    {
      id: "j3b-quete",
      title: "Quête 3 · Le grand nettoyage",
      learn: [
        "Le moteur historique doit accueillir 20 monstres et une sauvegarde en ligne. **Règle d'or : la partie rejouée doit produire EXACTEMENT la même sortie.** **1.** Le filet : golden master vert sur le legacy, puis `test_2_comportements.py` (+20 XP). **2. S** : extraire `Hero`, `Combat`, `Boutique`, `VerificateurDeSucces` (+25). **3. O** : remplacer les if/elif par des données `CLASSES`, `BESTIAIRE`, `CATALOGUE`, `REGLES` (+20).",
        "**4. D** : Protocol `Affichage` et `Stockage` ; `Partie(…, affichage=None, stockage=None, rng=random)` (+20). **5.** Bascule : `moteur/__init__.py` exporte la nouvelle `Partie` (+10). **6.** Tests unitaires avec `AffichageMemoire`, `StockageMemoire` et un faux dé (+15). Vigilance : messages identiques au caractère près, mêmes tirages aléatoires dans le même ordre (`random.seed(2026)`).",
        "Architecture cible : `Partie` devient une **coordinatrice** (on l'appelle parfois une façade, pattern du jour 5) qui compose `Hero`, `Combat`, `Boutique`, `VerificateurDeSucces` et ne dépend que des abstractions `Affichage` et `Stockage`. Avant / après : ajouter un monstre = une ligne au `BESTIAIRE` ; une classe de héros = une `ClasseDeHero` ; un succès = une règle dans `REGLES` ; la sauvegarde en ligne = un `StockageEnLigne`.",
      ],
      code: `Partie  (coordinatrice)
  - hero: Hero            + combattre(type): bool
  - combat: Combat        + acheter(objet): bool
  - boutique: Boutique    + sauvegarder() / charger()
Combat     - rng                    + executer(h, m): bool
Boutique   - catalogue: dict        + acheter(h, objet)
Hero       + classe: ClasseDeHero   + subir(d) · recompenser(m)
VerificateurDeSucces  - regles: list[Succes]  + verifier(hero)
«protocol» Affichage  + afficher(message)
«protocol» Stockage   + ecrire(d) · lire()
Données : CLASSES · BESTIAIRE · CATALOGUE · REGLES`,
      brut: true,
      retiens: "Après le nettoyage, chaque évolution touche un seul endroit : une ligne de données, une classe, ou un nouveau stockage.",
      ex: [
        { t: "qcm", q: "Défi bonus · Ajouter la liche et le succès « Tueur de dragon » après le refactoring : combien de fichiers modifier pour chacun ?", o: ["Un chacun", "Trois chacun", "Tous les fichiers du moteur", "Aucun"], a: 0, why: "Une ligne dans le BESTIAIRE pour la liche, une règle dans REGLES pour le succès." },
        { t: "qcm", q: "Pourquoi le nouveau `Combat` doit-il tirer les nombres aléatoires dans le même ordre que le legacy ?", o: ["Pour être plus rapide", "Sinon la sortie change et le golden master (random.seed(2026)) échoue", "Parce que random l'exige", "Pour éviter les coups critiques"], a: 1, why: "Le golden master compare la sortie caractère par caractère, à graine fixée." },
        { t: "qcm", q: "Défi bonus · `StockageParEmplacement` (3 emplacements de sauvegarde) sans modifier `Partie`. Quel principe le permet ?", o: ["Liskov seulement", "L'inversion des dépendances : Partie ne connaît que le Protocol Stockage", "Le Singleton", "Aucun : il faut modifier Partie"], a: 1, why: "Partie reçoit n'importe quel objet qui respecte ecrire / lire : un nouveau stockage s'injecte sans la toucher." },
        { t: "py", q: "Étape 4 · Écris `Partie(nom, stockage=None)` : sans stockage fourni, elle crée un `StockageMemoire` ; `sauvegarder()` écrit `{\"nom\": ..., \"pv\": ...}` dans le stockage ; `charger()` relit le stockage et remet `pv`. Les PV de départ valent 100.", start: `class StockageMemoire:\n    def __init__(self):\n        self.donnees = None\n\n    def ecrire(self, donnees):\n        self.donnees = dict(donnees)\n\n    def lire(self):\n        return self.donnees\n\n`, sol: `class StockageMemoire:\n    def __init__(self):\n        self.donnees = None\n\n    def ecrire(self, donnees):\n        self.donnees = dict(donnees)\n\n    def lire(self):\n        return self.donnees\n\n\nclass Partie:\n    def __init__(self, nom, stockage=None):\n        self.nom = nom\n        self.pv = 100\n        self.stockage = stockage or StockageMemoire()\n\n    def sauvegarder(self):\n        self.stockage.ecrire({"nom": self.nom, "pv": self.pv})\n\n    def charger(self):\n        self.pv = self.stockage.lire()["pv"]`, tests: `s = StockageMemoire()\np = Partie("Aria", s)\np.pv = 42\np.sauvegarder()\np.pv = 1\np.charger()\nassert p.pv == 42, "charger remet les PV sauvegardés"\nassert s.lire() == {"nom": "Aria", "pv": 42}, "format de la sauvegarde"\nq = Partie("Borin")\nq.sauvegarder()\nassert q.stockage.lire()["pv"] == 100, "sans stockage fourni : un StockageMemoire par défaut"`, ban: ["open("], why: "La Partie dépend d'une abstraction reçue en paramètre : on peut la tester, et brancher demain un StockageEnLigne." },
      ],
    },
  ],
});
