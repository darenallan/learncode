/* Jour 7 (1/2) · « Jour 7 - Tester avec pytestt).pptx », introduction et parties 01 et 02 :
   ce qu'est un test, lancer pytest, assert, écrire et lire un test, pytest.raises,
   pytest.approx, entraînement 1 (la bourse), puis les fixtures, conftest.py, yield,
   parametrize, quels cas tester, entraînement 2 (l'inventaire).
   Style simplifié : une image concrète d'abord, des phrases courtes, chaque mot expliqué.
   pytest n'existe pas dans le navigateur : les exercices fournissent un « mini-pytest »
   (pytest.raises et pytest.approx), et vérifient vos tests sur un code juste ET sur un code bogué. */
(() => {
  const MINI = `# --- mini-pytest pour le navigateur (ne pas modifier) ---
import math, re


class _Raises:
    def __init__(self, erreur, match=None):
        self.erreur, self.match = erreur, match

    def __enter__(self):
        return self

    def __exit__(self, type_, valeur, trace):
        if type_ is None:
            raise AssertionError(f"DID NOT RAISE {self.erreur.__name__}")
        if not issubclass(type_, self.erreur):
            return False
        if self.match and not re.search(self.match, str(valeur)):
            raise AssertionError("le message de l'erreur ne correspond pas")
        return True


class _Approx:
    def __init__(self, valeur):
        self.valeur = valeur

    def __eq__(self, autre):
        return math.isclose(autre, self.valeur, rel_tol=1e-6, abs_tol=1e-12)


class pytest:
    raises = _Raises
    approx = _Approx
# --- fin du mini-pytest ---
`;
  const HEROS = `class Heros:
    def __init__(self, nom):
        self.nom = nom
        self.pv = 30

    def subir(self, degats):
        self.pv = max(0, self.pv - degats)

    def soigner(self, points):
        if points <= 0:
            raise ValueError("Le soin doit être positif")
        self.pv += points
`;
  const BOURSE = `class Bourse:
    def __init__(self, or_=0):
        self.or_ = or_

    def ajouter(self, montant):
        if montant <= 0:
            raise ValueError("Montant positif attendu")
        self.or_ += montant

    def retirer(self, montant):
        if montant > self.or_:
            raise ValueError("Pas assez d'or")
        self.or_ -= montant
`;
  // Vérifie qu'un test de l'élève passe sur le code juste, puis échoue sur un code bogué.
  const doitVoir = (appel, bug, message) =>
    `try:\n    ${appel}\nexcept AssertionError:\n    pass\nelse:\n    raise AssertionError("${message}")`;

  COURS.day("poo", {
    id: "j7a",
    label: "Jour 7 (1/2)",
    title: "Premiers tests et fixtures",
    summary: "Écrire de petits programmes qui vérifient le code à votre place : une fonction test_… qui prépare, agit et vérifie avec assert ; tester une erreur et un nombre à virgule ; puis écrire la préparation une seule fois avec les fixtures et tester plusieurs valeurs avec parametrize.",
    bricks: [
      {
        id: "j7a-test",
        title: "Un test, c'est quoi ?",
        learn: [
          "**Imagine un pilote d'avion.** Avant de décoller, il ne se dit pas « ça a l'air d'aller ». Il suit une liste : « réservoir plein ? oui ». Chaque ligne a sa réponse attendue.",
          "Un **test**, c'est une ligne de cette liste, écrite en Python. C'est une petite fonction qui **utilise ton code**, puis **vérifie** qu'il donne le bon résultat.",
          "Un test se fait toujours en **3 temps** : **préparer** (créer Aria avec 30 PV), **agir** (Aria subit 12 dégâts), **vérifier** (il doit lui rester 18 PV).",
          "**pytest** est l'outil qui trouve tous tes tests et les lance d'un coup. Test juste : vert. Test faux : rouge, avec la ligne qui pose problème.",
        ],
        retiens: "Un test = préparer, agir, vérifier. pytest les lance tous d'un coup.",
        keys: [
          ["Test", "Petite fonction qui utilise le code puis vérifie qu'il donne le résultat attendu."],
          ["pytest", "Outil qui trouve tous les tests d'un projet et les lance en une seule commande."],
        ],
        ex: [
          { t: "qcm", q: "Dans quel ordre se fait un test ?", o: ["Vérifier, agir, préparer", "Préparer, agir, vérifier", "Agir, préparer, vérifier", "Seulement vérifier"], a: 1, why: "On crée d'abord ce qu'il faut, on lance le code, puis on compare au résultat attendu." },
          { t: "qcm", q: "Aria a 30 PV et subit 12 dégâts. Comment trouver le résultat attendu du test ?", o: ["En recopiant le calcul du code", "En le calculant à la main : 30 − 12 = 18", "En lançant le jeu et en lisant la console", "On n'en a pas besoin"], a: 1, why: "Si on recopie le calcul du code, on recopie aussi ses erreurs. Le résultat attendu se calcule à la main." },
          { t: "qcm", q: "Pourquoi écrire des tests plutôt que vérifier à la main ?", o: ["Parce que c'est obligatoire en Python", "Un test vérifie en quelques millisecondes, à chaque modification, sans que tu relises tout", "Parce qu'un test prouve qu'il n'y a aucun bug", "Pour rendre le jeu plus rapide"], a: 1, why: "Attention : un test ne prouve pas l'absence de bug. Il prouve que les cas testés marchent." },
          { t: "qcm", q: "Échauffement · « Au campement, le bouton Annuler défait la dernière action du joueur. » Quel pattern d'hier ?", o: ["Observer", "Command", "State", "Iterator"], a: 1, why: "Chaque action devient un objet qu'on peut annuler." },
        ],
      },
      {
        id: "j7a-lancer",
        title: "Installer et lancer pytest",
        learn: [
          "**On installe une seule fois** : `pip install pytest pytest-cov`. Puis, dans le dossier du projet : `python -m pytest`.",
          "pytest **cherche tout seul** : les fichiers dont le nom commence par `test_`, et dedans les fonctions qui commencent par `test_`. Pas besoin de les appeler toi-même.",
          "Il affiche **un caractère par test** : `.` le test passe, `F` il échoue (*fail*), `s` il est sauté (*skipped*). Dans les exercices, chaque `s` est un test que tu dois écrire.",
          "Options utiles : `-v` (le nom de chaque test), `-x` (s'arrêter au 1er échec), `-s` (voir les `print`).",
        ],
        code: `$ pip install pytest pytest-cov     # une seule fois
$ python -m pytest
..F.s
1 failed, 3 passed, 1 skipped
$ python -m pytest -v      # le nom de chaque test
$ python -m pytest -x      # stop au 1er échec
$ python -m pytest -s      # voir les print()`,
        brut: true,
        retiens: "pytest trouve seul les fichiers et fonctions test_… ; « . » passe, « F » échoue, « s » sauté.",
        ex: [
          { t: "qcm", q: "pytest affiche `..F.s`. Combien de tests ont échoué ?", o: ["0", "1", "2", "5"], a: 1, why: "Un seul F. Les points passent, le s est sauté." },
          { t: "qcm", q: "Laquelle de ces fonctions pytest va-t-il lancer tout seul ?", o: ["`verifier_pv()`", "`test_subir_retire_des_pv()`", "`pv_test()`", "`Test()`"], a: 1, why: "Il faut que le nom commence par test_." },
          { t: "fill", q: "Pour voir les `print()` pendant les tests, on lance `python -m pytest ___`.", a: ["-s"], why: "Sans -s, pytest cache ce que les print affichent." },
        ],
      },
      {
        id: "j7a-assert",
        title: "Le mot-clé assert",
        learn: [
          "`assert` veut dire **« je vérifie que c'est vrai »**. Il fait partie de Python lui-même, pas de pytest.",
          "Si la condition est **vraie** : rien ne se passe, le programme continue. Si elle est **fausse** : Python s'arrête avec une erreur `AssertionError`.",
          "Un test pytest, c'est simplement des `assert` rangés dans une fonction `test_…`.",
        ],
        code: `assert 30 - 12 == 18      # vrai : rien ne se passe
print("ligne 1 : OK")
assert 30 - 12 == 20      # faux : AssertionError
print("on n'arrive jamais ici")`,
        codeErr: true,
        retiens: "assert condition : rien si c'est vrai, AssertionError si c'est faux.",
        keys: [["assert", "Mot-clé Python qui vérifie qu'une condition est vraie ; sinon il lève une AssertionError."]],
        ex: [
          { t: "qcm", code: `assert 2 + 2 == 4\nprint("ok")`, q: "Prédis l'affichage.", o: ["`ok`", "Rien", "Une erreur AssertionError", "`True`"], a: 0, why: "La condition est vraie : assert ne fait rien, et le print s'exécute." },
          { t: "qcm", code: `assert 1 + 1 == 3\nprint("ok")`, q: "Prédis le résultat.", o: ["`ok`", "`False`", "Une erreur AssertionError", "Une erreur SyntaxError"], a: 2, why: "La condition est fausse : Python s'arrête avant le print." },
          { t: "fill", q: "Quand un `assert` est faux, Python lève une erreur ___.", a: ["AssertionError"], why: "C'est cette erreur que pytest transforme en « F »." },
        ],
      },
      {
        id: "j7a-ecrire",
        title: "Écrire un test",
        learn: [
          "On range les 3 temps dans une fonction dont le nom **commence par** `test_` et **dit ce qu'on vérifie** : `test_subir_retire_des_pv`. Un nom comme `test_1` ne t'aide pas quand il devient rouge.",
          "En anglais, les 3 temps s'appellent **Arrange, Act, Assert**. On laisse une ligne vide entre eux pour bien les voir.",
          "**Un test = un comportement.** Deux choses à vérifier ? Deux tests. Et le résultat attendu se calcule **à la main** (30 − 12 = 18).",
        ],
        code: `${HEROS}
def test_subir_retire_des_pv():
    aria = Heros("Aria")          # préparer

    aria.subir(12)                # agir

    assert aria.pv == 18          # vérifier

def test_les_pv_ne_passent_pas_sous_zero():
    aria = Heros("Aria")
    aria.subir(50)
    assert aria.pv == 0

test_subir_retire_des_pv()        # pytest ferait ces appels pour toi
test_les_pv_ne_passent_pas_sous_zero()
print("2 tests passent")`,
        retiens: "Un test par comportement, un nom qui dit ce qu'on vérifie, un résultat attendu calculé à la main.",
        ex: [
          { t: "qcm", q: "Quel est le meilleur nom pour un test ?", o: ["`test_1`", "`test_heros`", "`test_un_heros_ko_ne_peut_pas_boire`", "`verif`"], a: 2, why: "Quand il échoue, son nom dit tout de suite ce qui ne marche plus." },
          { t: "py", q: "Écris le test `test_subir_retire_des_pv()` : Aria commence avec 30 PV, subit 12 dégâts, il doit lui rester 18 PV. Ton test sera lancé sur le vrai `Heros`, puis sur un `Heros` bogué : il doit voir le bug.", start: `${HEROS}

def test_subir_retire_des_pv():
    pass
`, sol: `${HEROS}

def test_subir_retire_des_pv():
    aria = Heros("Aria")

    aria.subir(12)

    assert aria.pv == 18`, tests: `test_subir_retire_des_pv()\nclass Heros(Heros):\n    def subir(self, degats):\n        self.pv = self.pv - degats + 1\n${doitVoir("test_subir_retire_des_pv()", "", "Ton test reste vert avec un code faux : il ne vérifie pas les PV.")}`, need: ["assert"], why: "Un bon test passe sur le bon code ET échoue sur un code faux." },
          { t: "py", q: "Écris `test_les_pv_ne_passent_pas_sous_zero()` : après 50 dégâts, Aria doit avoir 0 PV (pas −20).", start: `${HEROS}

def test_les_pv_ne_passent_pas_sous_zero():
    pass
`, sol: `${HEROS}

def test_les_pv_ne_passent_pas_sous_zero():
    aria = Heros("Aria")

    aria.subir(50)

    assert aria.pv == 0`, tests: `test_les_pv_ne_passent_pas_sous_zero()\nclass Heros(Heros):\n    def subir(self, degats):\n        self.pv = self.pv - degats\n${doitVoir("test_les_pv_ne_passent_pas_sous_zero()", "", "Ton test reste vert alors que les PV descendent sous zéro.")}`, need: ["assert"], why: "C'est un cas limite : le code oublie facilement le max(0, …)." },
        ],
      },
      {
        id: "j7a-echec",
        title: "Lire un échec",
        learn: [
          "Quand un test échoue, pytest montre **deux lignes importantes**. La ligne `>` : l'`assert` qui a échoué. La ligne `E` : **les deux valeurs**, ce que le code a donné et ce que le test attendait.",
          "Ensuite, pose-toi une question : **qui se trompe, le code ou le test ?** Un test peut lui aussi être faux.",
          "Dans l'exemple, le code donne 18 et le test attend 20. Or 30 − 12 = 18 : **c'est le test qui est faux**.",
        ],
        code: `>       assert aria.pv == 20
E       assert 18 == 20
test_heros.py:4: AssertionError
1 failed in 0.02s`,
        brut: true,
        retiens: "Lis la ligne E (les deux valeurs) avant de toucher au code : le test peut aussi se tromper.",
        ex: [
          { t: "qcm", q: "pytest affiche `E  assert 18 == 20`. Que vaut 18 ?", o: ["Ce que le test attendait", "Ce que le code a calculé", "Le numéro de ligne", "Le nombre de tests"], a: 1, why: "À gauche : la valeur obtenue (aria.pv). À droite : la valeur attendue écrite dans le test." },
          { t: "qcm", q: "Aria a 30 PV, subit 12 dégâts, et le test attend 20. Qui a tort ?", o: ["Le code", "Le test : 30 − 12 = 18", "pytest", "Python"], a: 1, why: "Avant de corriger le code, vérifie le calcul du test." },
          { t: "qcm", q: "Quelle ligne de l'affichage montre l'`assert` qui a échoué ?", o: ["La ligne qui commence par >", "La ligne qui commence par E", "La dernière ligne", "La première ligne"], a: 0, why: "> pointe l'assert ; E donne les deux valeurs." },
        ],
      },
      {
        id: "j7a-raises",
        title: "Tester une erreur : pytest.raises",
        learn: [
          "Parfois, le bon comportement, c'est de **refuser** : soigner de −5 PV doit lever une `ValueError`.",
          "On l'annonce avec `with pytest.raises(ValueError):`. Si l'erreur arrive, le test **passe**. Si rien n'arrive, le test **échoue**.",
          "On vérifie aussi que **rien n'a changé** : Aria a toujours 30 PV. Pour vérifier le message : `pytest.raises(ValueError, match=\"positif\")`.",
        ],
        code: `${MINI}
${HEROS}
def test_soigner_un_montant_negatif_est_refuse():
    aria = Heros("Aria")
    with pytest.raises(ValueError):       # « ce qui suit doit lever ValueError »
        aria.soigner(-5)
    assert aria.pv == 30                  # rien n'a changé

test_soigner_un_montant_negatif_est_refuse()
print("le test passe")`,
        retiens: "with pytest.raises(Erreur): le test passe si l'erreur arrive, échoue sinon.",
        keys: [["pytest.raises", "Bloc with qui vérifie qu'un code lève bien une erreur donnée ; le test échoue si rien n'est levé."]],
        ex: [
          { t: "qcm", q: "Boss de fin Q2 · Pour vérifier qu'une fonction lève ValueError, on utilise…", o: ["pytest.raises", "assert ValueError", "try / except dans le test", "pytest.approx"], a: 0, why: "with pytest.raises(ValueError) : le test échoue si rien n'est levé." },
          { t: "qcm", q: "Dans `with pytest.raises(ValueError):`, le code ne lève aucune erreur. Le test…", o: ["passe", "échoue", "est sauté", "plante pytest"], a: 1, why: "On attendait une erreur : son absence est un échec." },
          { t: "py", q: "Écris `test_soigner_zero_est_refuse()` : soigner Aria de 0 point doit lever `ValueError`, et ses PV doivent rester à 30. Le mini-pytest est fourni.", start: `${MINI}
${HEROS}

def test_soigner_zero_est_refuse():
    pass
`, sol: `${MINI}
${HEROS}

def test_soigner_zero_est_refuse():
    aria = Heros("Aria")
    with pytest.raises(ValueError):
        aria.soigner(0)
    assert aria.pv == 30`, tests: `test_soigner_zero_est_refuse()\nclass Heros(Heros):\n    def soigner(self, points):\n        self.pv += points\n${doitVoir("test_soigner_zero_est_refuse()", "", "Ton test reste vert alors que le soin de 0 n'est plus refusé.")}`, need: ["pytest.raises(ValueError)"], why: "Refuser une valeur invalide est un comportement comme un autre : il mérite son test." },
        ],
      },
      {
        id: "j7a-approx",
        title: "Les nombres à virgule : pytest.approx",
        learn: [
          "**Surprise** : pour l'ordinateur, `0.1 * 3` vaut `0.30000000000000004`. Il range les nombres à virgule de façon un tout petit peu approchée.",
          "Donc `assert 0.1 * 3 == 0.3` **échoue**. Ce n'est pas un bug de Python : tous les ordinateurs font pareil.",
          "La solution : `pytest.approx(0.3)` accepte une toute petite différence. **La règle** : un nombre à virgule (*float*) ne se compare jamais avec `==` seul. Les entiers, eux, n'ont pas ce problème.",
        ],
        code: `print(0.1 * 3)
print(0.1 * 3 == 0.3)`,
        retiens: "Un float se compare avec pytest.approx, jamais avec == seul.",
        keys: [["pytest.approx", "Compare des nombres à virgule en acceptant une toute petite différence."]],
        ex: [
          { t: "qcm", code: `print(0.1 * 3 == 0.3)`, q: "Prédis l'affichage.", o: ["`True`", "`False`", "`0.3`", "Une erreur"], a: 1, why: "0.1 * 3 vaut 0.30000000000000004 : ce n'est pas exactement 0.3." },
          { t: "qcm", q: "Faut-il `pytest.approx` pour comparer `7 * 3 == 21` ?", o: ["Oui, toujours", "Non : ce sont des entiers, == marche très bien", "Oui, sinon c'est faux", "Non, il faut round()"], a: 1, why: "Le problème ne concerne que les nombres à virgule." },
          { t: "py", q: "Écris `test_conversion_en_gemmes()` : `en_gemmes(3)` doit valoir 0.3 (1 or = 0.1 gemme). Utilise `pytest.approx` (fourni par le mini-pytest).", start: `${MINI}

def en_gemmes(or_):
    return or_ * 0.1


def test_conversion_en_gemmes():
    assert en_gemmes(3) == 0.3
`, sol: `${MINI}

def en_gemmes(or_):
    return or_ * 0.1


def test_conversion_en_gemmes():
    assert en_gemmes(3) == pytest.approx(0.3)`, tests: `test_conversion_en_gemmes()\ndef en_gemmes(or_):\n    return or_ * 0.2\n${doitVoir("test_conversion_en_gemmes()", "", "Ton test reste vert avec un taux de conversion faux.")}`, need: ["pytest.approx"], why: "Le départ échoue à cause de 0.30000000000000004 ; approx accepte cette minuscule différence." },
        ],
      },
      {
        id: "j7a-fiche",
        title: "Fiche · Premiers tests",
        learn: [
          "**En une phrase** : un test est une fonction `test_…` qui prépare, agit, puis vérifie avec `assert`.",
          "**Quoi tester ?** Pour chaque règle : un cas normal, les cas limites, les erreurs.",
          "**Le piège** : un test que tu n'as **jamais vu échouer** ne prouve rien. Astuce : casse exprès le code (change un `-` en `+`) et relance. Si le test reste vert, il ne vérifie rien.",
          "**Les trois mots** : `assert` (vérifie que c'est vrai), `pytest.raises` (vérifie qu'une erreur arrive), `pytest.approx` (compare des nombres à virgule).",
        ],
        retiens: "Un test jamais vu rouge ne prouve rien : casse le code exprès pour vérifier qu'il échoue.",
        ex: [
          { t: "qcm", q: "Tu changes un `-` en `+` dans le code, et ton test reste vert. Que conclure ?", o: ["Le code est parfait", "Le test ne vérifie rien d'utile", "pytest est cassé", "Il faut supprimer le code"], a: 1, why: "Un bon test doit devenir rouge quand le code devient faux." },
          { t: "qcm", q: "Quels cas tester pour une règle ?", o: ["Seulement le cas normal", "Un cas normal, les cas limites et les erreurs", "Toutes les valeurs possibles", "Aucun, le code suffit"], a: 1, why: "Les bugs se cachent surtout aux limites et dans les erreurs." },
        ],
      },
      {
        id: "j7a-bourse",
        title: "Entraînement 1 · La bourse du héros",
        learn: [
          "Entraînement ★☆☆ (`exercices/ex1_bourse/`). Le code à tester, `bourse.py`, **ne se modifie pas**. Chaque `pytest.skip(...)` est un test à écrire.",
          "La `Bourse` ressemble au `Heros` : un attribut `or_` et des méthodes qui le changent ou **refusent** avec `ValueError`.",
          "Un test fourni passe… mais ne vérifie rien. À toi de le prouver (casse `retirer()`), puis de le réparer. Résultat attendu : `11 passed`.",
        ],
        code: `def test_ajouter_augmente_le_solde():
    bourse = Bourse(10)
    bourse.ajouter(5)
    assert bourse.or_ == 15`,
        brut: true,
        retiens: "Même forme que pour le héros : préparer une bourse, appeler la méthode, vérifier l'or (ou l'erreur).",
        ex: [
          { t: "py", q: "Écris deux tests pour la `Bourse` : `test_retirer_diminue_le_solde()` (10 or, on retire 4, il en reste 6) et `test_retirer_trop_est_refuse()` (10 or, retirer 50 lève `ValueError` et l'or reste à 10).", start: `${MINI}
${BOURSE}

def test_retirer_diminue_le_solde():
    pass


def test_retirer_trop_est_refuse():
    pass
`, sol: `${MINI}
${BOURSE}

def test_retirer_diminue_le_solde():
    bourse = Bourse(10)
    bourse.retirer(4)
    assert bourse.or_ == 6


def test_retirer_trop_est_refuse():
    bourse = Bourse(10)
    with pytest.raises(ValueError):
        bourse.retirer(50)
    assert bourse.or_ == 10`, tests: `test_retirer_diminue_le_solde()\ntest_retirer_trop_est_refuse()\nBourseJuste = Bourse\nclass Bourse(BourseJuste):\n    def retirer(self, montant):\n        self.or_ += montant\n${doitVoir("test_retirer_diminue_le_solde()", "", "test_retirer_diminue_le_solde reste vert alors que retirer ajoute de l'or.")}\nclass Bourse(BourseJuste):\n    def retirer(self, montant):\n        self.or_ -= montant\n${doitVoir("test_retirer_trop_est_refuse()", "", "test_retirer_trop_est_refuse reste vert alors que la bourse ne refuse plus rien.")}`, need: ["pytest.raises(ValueError)"], why: "Chaque test a son code bogué qui le rend rouge : la preuve qu'il vérifie vraiment." },
          { t: "qcm", q: "Dans l'exercice, comment prouver qu'un test « vérifie quelque chose » ?", o: ["En le relançant dix fois", "En cassant exprès le code testé : le test doit devenir rouge", "En ajoutant un print", "En le renommant"], a: 1, why: "C'est la méthode de la fiche : un test jamais vu rouge ne prouve rien." },
        ],
      },
      {
        id: "j7a-fixtures-idee",
        title: "Fixtures : préparer une seule fois",
        learn: [
          "**Imagine un cuisinier.** Avant le service, il prépare sa **mise en place** : légumes coupés, sauces prêtes. Chaque assiette part de là. Et chaque client reçoit **une assiette neuve**.",
          "Dans les tests, c'est pareil. Dix tests commencent par les mêmes 3 lignes (un panier avec un livre et un stylo). Si `Panier` change, il faut modifier dix tests.",
          "Une **fixture** est une fonction qui fait cette préparation **une seule fois**. Chaque test la demande **par son nom** et reçoit **un exemplaire neuf**. C'est le DRY du jour 3, appliqué aux tests.",
        ],
        retiens: "Une fixture = la mise en place : écrite une fois, un exemplaire neuf pour chaque test.",
        keys: [["Fixture", "Fonction marquée @pytest.fixture qui prépare une situation ; chaque test la demande par son nom et en reçoit un exemplaire neuf."]],
        ex: [
          { t: "qcm", q: "Dix tests recopient les mêmes 3 lignes de préparation. Quel est le problème ?", o: ["Les tests sont trop rapides", "Si la classe change, il faut corriger dix tests ; et ce qu'on vérifie est noyé dans la préparation", "pytest refuse les tests longs", "Aucun"], a: 1, why: "C'est de la duplication : la fixture l'écrit une fois." },
          { t: "qcm", q: "Dans l'analogie du cuisinier, que représente « une assiette neuve pour chaque client » ?", o: ["Chaque test reçoit son propre exemplaire de la préparation", "Les tests partagent le même panier", "On lance un seul test", "On supprime la fixture"], a: 0, why: "Un test ne voit jamais les « restes » d'un autre test." },
        ],
      },
      {
        id: "j7a-fixture-code",
        title: "Écrire une fixture",
        learn: [
          "On écrit `@pytest.fixture` au-dessus d'une fonction qui **prépare et renvoie** l'objet (`return panier`).",
          "Le test écrit **le nom de la fixture en paramètre** : `def test_le_total(panier_rempli):`. pytest appelle la fixture et lui passe le panier. **Tu n'appelles jamais la fixture toi-même.**",
          "Chaque test reçoit **un panier neuf** : si un test retire le stylo, le test suivant le retrouve. Attention à l'orthographe : `panier_remlpi` donne l'erreur « fixture not found ».",
        ],
        code: `import pytest

@pytest.fixture
def panier_rempli():
    panier = Panier()
    panier.ajouter("Livre", 12)
    panier.ajouter("Stylo", 3)
    return panier

def test_retirer_le_stylo(panier_rempli):   # pytest donne le panier
    panier_rempli.retirer("Stylo")
    assert panier_rempli.total() == 12

def test_le_total(panier_rempli):           # un panier NEUF : 15 €
    assert panier_rempli.total() == 15`,
        brut: true,
        retiens: "Le test demande la fixture en écrivant son nom en paramètre ; pytest l'appelle et donne un exemplaire neuf.",
        ex: [
          { t: "qcm", q: "Comment un test demande-t-il la fixture `panier_rempli` ?", o: ["En l'important", "En l'appelant : panier_rempli()", "En écrivant panier_rempli comme paramètre du test", "Avec un global"], a: 2, why: "pytest fait le lien grâce au nom exact du paramètre." },
          { t: "qcm", q: "`test_retirer_le_stylo` retire le stylo. Que vaut le total dans `test_le_total`, lancé après ?", o: ["12", "15", "3", "Une erreur"], a: 1, why: "Chaque test reçoit un panier neuf : le stylo est revenu." },
          { t: "qcm", q: "pytest affiche « fixture 'panier_remlpi' not found ». Cause ?", o: ["pytest n'est pas installé", "Une faute de frappe dans le nom du paramètre", "Le panier est vide", "Il manque un assert"], a: 1, why: "Le nom du paramètre doit être exactement celui de la fixture." },
        ],
      },
      {
        id: "j7a-conftest",
        title: "Partager et nettoyer : conftest.py et yield",
        learn: [
          "**conftest.py** : un fichier spécial que pytest **lit tout seul**. Une fixture rangée dedans est disponible pour **tous les tests du dossier**. On ne l'importe pas : on la demande par son nom, comme avant.",
          "**yield** : pour **nettoyer après** le test (fermer un fichier, remettre à zéro). Tout ce qui est avant `yield` prépare ; le test s'exécute ; puis le code après `yield` nettoie, **même si le test a échoué**.",
          "Pas d'inquiétude : dans la plupart des cas, une simple fixture avec `return`, dans le fichier de test, suffit.",
        ],
        code: `# conftest.py
import pytest

@pytest.fixture
def fichier():
    f = open("test.txt", "w")
    yield f          # le test s'exécute ici
    f.close()        # puis on nettoie, même si le test a échoué`,
        brut: true,
        retiens: "conftest.py partage les fixtures sans import ; après yield, on nettoie, même si le test échoue.",
        keys: [["conftest.py", "Fichier lu automatiquement par pytest ; ses fixtures sont disponibles pour tous les tests du dossier."]],
        ex: [
          { t: "qcm", q: "Boss de fin Q5 · Dans une fixture, le code placé après yield s'exécute…", o: ["jamais", "avant le test", "après le test, même s'il échoue", "seulement si le test passe"], a: 2, why: "C'est le nettoyage : vider, fermer, remettre à zéro." },
          { t: "qcm", q: "Une fixture est dans `conftest.py`. Comment un test l'utilise-t-il ?", o: ["from conftest import la_fixture", "En écrivant son nom en paramètre, sans import", "Il ne peut pas", "Avec pytest.fixture()"], a: 1, why: "pytest lit conftest.py tout seul." },
        ],
      },
      {
        id: "j7a-parametrize",
        title: "Un test, plusieurs valeurs : parametrize",
        learn: [
          "Règle du site : **livraison gratuite à partir de 50 €, sinon 5 €**. On veut tester 49, 50 et 80. Sans outil, il faudrait trois fonctions presque identiques.",
          "Avec `@pytest.mark.parametrize`, on donne **le nom des colonnes**, puis **une ligne par cas**. pytest lance le test **une fois par ligne** : ici, 3 tests.",
          "Si un cas échoue, pytest dit lequel. Un nouveau cas ? **Une ligne de plus.** On peut nommer chaque cas avec `ids=[\"juste-en-dessous\", …]`.",
        ],
        code: `@pytest.mark.parametrize("total, frais", [
    (49, 5),     # juste en dessous : 5 €
    (50, 0),     # pile la limite : gratuit
    (80, 0),     # un cas normal : gratuit
])
def test_frais_de_port(total, frais):
    assert frais_de_port(total) == frais

# python -m pytest -v
# test_frais_de_port[49-5]   PASSED
# test_frais_de_port[50-0]   PASSED
# test_frais_de_port[80-0]   PASSED`,
        brut: true,
        retiens: "parametrize : les noms des colonnes, puis une ligne par cas ; pytest lance un test par ligne.",
        keys: [["parametrize", "@pytest.mark.parametrize : lancer le même test une fois par ligne de valeurs."]],
        ex: [
          { t: "qcm", q: "Un `parametrize` contient 4 lignes de valeurs. Combien de tests pytest lance-t-il ?", o: ["1", "2", "4", "8"], a: 2, why: "Une exécution par ligne." },
          { t: "fill", q: "Pour lancer un même test avec plusieurs valeurs, on écrit `@pytest.mark.___`.", a: ["parametrize"], why: "Attention à l'orthographe anglaise : parametrize." },
        ],
      },
      {
        id: "j7a-quels-cas",
        title: "Quels cas tester ?",
        learn: [
          "**Les limites** : « gratuit à partir de 50 € » ? Teste **49 et 50**. Si quelqu'un écrit `>` au lieu de `>=`, seul le test à 50 pile le verra.",
          "**Un cas normal** : 80 € suffit. Tester 80, 81 et 82 n'apporte rien de plus.",
          "**Le vide** (un panier à 0 €) : le cas que le code oublie le plus souvent. **Les erreurs** : un prix négatif est-il bien refusé ?",
          "**La méthode** : pour chaque règle « à partir de X », teste juste en dessous de X, pile sur X, et un cas normal.",
        ],
        retiens: "Juste en dessous de la limite, pile sur la limite, un cas normal, le vide, les erreurs.",
        ex: [
          { t: "qcm", code: `def frais_de_port(total):\n    if total > 50:      # bug : il fallait >=\n        return 0\n    return 5\n\nprint(frais_de_port(49), frais_de_port(50), frais_de_port(80))`, q: "Prédis l'affichage : quel cas révèle le bug ?", o: ["`5 0 0`", "`5 5 0`", "`0 0 0`", "`5 5 5`"], a: 1, why: "À 50 pile, le client paie 5 € : seul ce test-là voit le bug." },
          { t: "py", q: "La règle des rangs : moins de 100 XP → `\"bronze\"`, à partir de 100 → `\"argent\"`. Complète la liste `CAS` avec **trois** couples `(xp, rang)` : juste en dessous, pile sur la limite, un cas normal au-dessus. Le test parcourt ta liste ; il doit voir le bug `>` au lieu de `>=`.", start: `def rang(xp):\n    if xp >= 100:\n        return "argent"\n    return "bronze"\n\n\nCAS = [\n    (50, "bronze"),\n]\n\n\ndef test_rangs():\n    for xp, attendu in CAS:\n        assert rang(xp) == attendu\n`, sol: `def rang(xp):\n    if xp >= 100:\n        return "argent"\n    return "bronze"\n\n\nCAS = [\n    (99, "bronze"),\n    (100, "argent"),\n    (150, "argent"),\n]\n\n\ndef test_rangs():\n    for xp, attendu in CAS:\n        assert rang(xp) == attendu`, tests: `assert len(CAS) >= 3, "il faut au moins trois cas"\ntest_rangs()\ndef rang(xp):\n    if xp > 100:\n        return "argent"\n    return "bronze"\n${doitVoir("test_rangs()", "", "Tes cas ne voient pas le bug > au lieu de >= : teste pile sur 100.")}`, need: ["100"], why: "Le cas « pile sur la limite » est celui qui attrape les > et >= mélangés." },
        ],
      },
      {
        id: "j7a-inventaire",
        title: "Entraînement 2 · L'inventaire limité",
        learn: [
          "Entraînement ★★☆ (`exercices/ex2_inventaire/`). Au premier lancement : des erreurs « fixture not found ». **C'est normal** : les fixtures sont à écrire.",
          "Dans `conftest.py` : les fixtures `inventaire_vide` et `sac_charge` (avec `yield` et un nettoyage). Dans `test_inventaire.py` : les tests, dont un **parametrize aux limites** avec `ids=`.",
          "Astuce : lance avec `-s` pour voir le message de nettoyage s'afficher **après** chaque test. Prouve aussi que chaque test reçoit un inventaire neuf. Résultat attendu : `14 passed`.",
        ],
        code: `@pytest.fixture
def inventaire_vide():
    return Inventaire(capacite=10.0)`,
        brut: true,
        retiens: "Fixtures dans conftest.py, nettoyage après yield, parametrize aux limites : la boîte à outils de base.",
        ex: [
          { t: "qcm", q: "Un test retire un objet du sac ; le test suivant le retrouve. Que prouve-t-on ?", o: ["Que le retrait ne marche pas", "Que chaque test reçoit un inventaire neuf", "Que la fixture est cassée", "Rien"], a: 1, why: "C'est la preuve de l'isolation entre tests." },
          { t: "qcm", q: "Pourquoi lancer avec `-s` dans cet exercice ?", o: ["Pour sauter des tests", "Pour voir les print, dont le message de nettoyage après yield", "Pour aller plus vite", "Pour la couverture"], a: 1, why: "On voit ainsi que le nettoyage passe bien après chaque test." },
        ],
      },
    ],
  });
})();
