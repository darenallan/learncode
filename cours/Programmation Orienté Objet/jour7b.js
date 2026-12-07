/* Jour 7 (2/2) · « Jour 7 - Tester avec pytestt).pptx », parties 03 à 06 et fin :
   les doublures (stub, fake), les mocks (assert_called_once_with, side_effect), tmp_path,
   capsys et monkeypatch, golden master, TDD et test de régression, couverture, le piège du
   Singleton, tester les patterns, le projet, le boss de fin. Entraînements 3 à 8 : leurs
   fichiers ne sont pas fournis ; les classes Combat et FinDePartie des exercices sont des
   versions simplifiées, écrites ici. Style simplifié, comme le jour 7 (1/2). */
(() => {
  const MOCK = `from unittest.mock import Mock\n`;
  const doitVoir = (appel, message) =>
    `try:\n    ${appel}\nexcept AssertionError:\n    pass\nelse:\n    raise AssertionError("${message}")`;
  const COMBAT = `class Personnage:
    def __init__(self, nom, pv, force, crit=0.0):
        self.nom, self.pv, self.force, self.crit = nom, pv, force, crit


class Combat:
    def __init__(self, ecran, rng):
        self.ecran = ecran          # où afficher
        self.rng = rng              # le dé (objet avec random())

    def coup(self, attaquant, cible):
        degats = attaquant.force
        if self.rng.random() < attaquant.crit:
            degats *= 2
            self.ecran.afficher("COUP CRITIQUE !")
        cible.pv = max(0, cible.pv - degats)
        return degats
`;
  const FIN = `class FinDePartie:
    def __init__(self, stockage, messagerie):
        self.stockage = stockage
        self.messagerie = messagerie

    def terminer(self, nom, score, record):
        try:
            self.stockage.ecrire(nom, score)
        except OSError:
            return False            # disque en panne : on n'annonce rien
        if score > record:
            self.messagerie.envoyer(f"Nouveau record : {nom} ({score})")
        return True
`;

  COURS.day("poo", {
    id: "j7b",
    label: "Jour 7 (2/2)",
    title: "Doublures, mocks et bons réflexes de test",
    summary: "Tester du code qui dépend de l'heure, du hasard ou d'Internet en lui donnant de faux objets (stub, fake, mock) ; les outils tmp_path, capsys et monkeypatch ; le golden master, le test d'abord (TDD), la couverture ; le piège du Singleton et comment tester les patterns de son projet.",
    bricks: [
      {
        id: "j7b-heure",
        title: "Le problème : un test qui dépend de l'heure",
        learn: [
          "Une appli dit « Bonjour » avant 18 h et « Bonsoir » après. Elle lit l'heure **toute seule** avec `datetime.now().hour`.",
          "Le test « le soir, on dit Bonsoir » est **vert à 20 h… et rouge à 10 h**. Le code est juste, mais le test change de couleur selon le moment : impossible de lui faire confiance.",
          "Le vrai problème : **le test ne peut pas choisir l'heure**. Même souci avec le hasard (un dé), un fichier, Internet.",
        ],
        code: `from datetime import datetime

def message_accueil():
    heure = datetime.now().hour     # l'heure réelle : le test ne la contrôle pas
    if heure < 18:
        return "Bonjour"
    return "Bonsoir"

print(message_accueil())   # dépend de l'heure où tu lances ce code`,
        retiens: "Un code qui va chercher lui-même l'heure ou le hasard donne des tests qui changent de couleur.",
        ex: [
          { t: "qcm", q: "Pourquoi `test_le_soir_on_dit_bonsoir()` est-il vert le soir et rouge le matin ?", o: ["Le code est faux", "La fonction lit l'heure réelle : le test ne peut pas la choisir", "pytest est fatigué le matin", "Il manque un assert"], a: 1, why: "Le résultat dépend d'une chose que le test ne contrôle pas." },
          { t: "qcm", q: "Lequel de ces outils pose le même problème que l'heure ?", o: ["Une addition", "Le hasard (random)", "Une liste", "Un if"], a: 1, why: "Un dé donne un résultat différent à chaque lancement." },
        ],
      },
      {
        id: "j7b-doublure",
        title: "La doublure : donner une fausse horloge",
        learn: [
          "**Au cinéma**, pour une cascade, on remplace l'acteur par une **doublure** : même costume, même place, mais tout est contrôlé.",
          "En test, on fait pareil : la fonction **reçoit son horloge** en paramètre. Dans le vrai programme, on lui donne la vraie `Horloge()`. Dans le test, une `FausseHorloge(20)` qui dit toujours 20 h.",
          "Les deux ont la même méthode `heure()` : la fonction ne voit pas la différence. Donner ses outils au code, au lieu qu'il les prenne lui-même, s'appelle **l'injection** (jour 3).",
        ],
        code: `from datetime import datetime

class Horloge:                          # la vraie
    def heure(self):
        return datetime.now().hour

class FausseHorloge:                    # la doublure
    def __init__(self, heure_choisie):
        self.heure_choisie = heure_choisie
    def heure(self):
        return self.heure_choisie       # toujours la même

def message_accueil(horloge):           # elle REÇOIT son horloge
    if horloge.heure() < 18:
        return "Bonjour"
    return "Bonsoir"

print(message_accueil(FausseHorloge(9)))    # Bonjour, quelle que soit l'heure
print(message_accueil(FausseHorloge(20)))   # Bonsoir`,
        retiens: "Le code reçoit son outil ; en test, on lui donne une doublure qui répond ce qu'on veut.",
        keys: [
          ["Doublure", "Faux objet qu'on donne au code à la place du vrai, pendant un test."],
          ["Stub", "Doublure qui renvoie toujours la réponse choisie (la fausse horloge)."],
        ],
        ex: [
          { t: "qcm", code: `class FausseHorloge:\n    def __init__(self, h):\n        self.h = h\n    def heure(self):\n        return self.h\n\ndef message_accueil(horloge):\n    if horloge.heure() < 18:\n        return "Bonjour"\n    return "Bonsoir"\n\nprint(message_accueil(FausseHorloge(18)))`, q: "Prédis l'affichage (pile 18 h).", o: ["`Bonjour`", "`Bonsoir`", "Une erreur", "Ça dépend de l'heure réelle"], a: 1, why: "18 < 18 est faux : Bonsoir. Ce test de limite ne passerait, sans doublure, qu'entre 18 h et 19 h !" },
          { t: "qcm", q: "Qu'est-ce que l'injection ?", o: ["Une faille de sécurité", "Donner ses outils au code (en paramètre) au lieu qu'il les prenne lui-même", "Un type de test pytest", "Copier une fonction"], a: 1, why: "C'est ce qui permet de remplacer l'outil par une doublure en test." },
          { t: "py", q: "Le dé est injecté dans `lancer_attaque(de)` : coup critique si `de.random() < 0.1`. Écris la doublure `FauxDe(valeur)` (sa méthode `random()` renvoie toujours la valeur choisie), puis `test_critique()` qui vérifie que `lancer_attaque(FauxDe(0.0))` vaut `\"critique\"`.", start: `def lancer_attaque(de):
    if de.random() < 0.1:
        return "critique"
    return "normal"


def test_critique():
    pass
`, sol: `def lancer_attaque(de):
    if de.random() < 0.1:
        return "critique"
    return "normal"


class FauxDe:
    def __init__(self, valeur):
        self.valeur = valeur

    def random(self):
        return self.valeur


def test_critique():
    assert lancer_attaque(FauxDe(0.0)) == "critique"`, tests: `assert FauxDe(0.42).random() == 0.42, "FauxDe renvoie la valeur choisie"\ntest_critique()\ndef lancer_attaque(de):\n    return "normal"\n${doitVoir("test_critique()", "Ton test reste vert alors que les critiques n'existent plus.")}`, need: ["class FauxDe"], why: "Le faux dé rend le hasard prévisible : le test donne le même résultat à chaque lancement." },
        ],
      },
      {
        id: "j7b-fake",
        title: "Même idée pour l'écran : le fake",
        learn: [
          "Le vrai écran a une méthode `afficher(texte)` qui fait `print`. Pour le tester, il faudrait lire la console.",
          "On fabrique un **faux écran** avec la même méthode `afficher`… mais qui **range le texte dans une liste** au lieu de l'afficher. Le test relit la liste.",
          "Ce faux écran s'appelle un **fake** : une version simple d'un vrai objet, qu'on relit ensuite. Dans les quêtes, il s'appelle `AffichageMemoire`.",
        ],
        code: `class FauxEcran:
    def __init__(self):
        self.textes = []
    def afficher(self, texte):
        self.textes.append(texte)       # on range au lieu d'afficher

def accueillir(ecran):
    ecran.afficher("Bonjour")

ecran = FauxEcran()
accueillir(ecran)
print(ecran.textes)                     # le test relit la liste`,
        retiens: "Un fake est une version simple d'un vrai objet, qui garde tout pour qu'on le relise.",
        keys: [["Fake", "Version simplifiée d'un vrai objet, écrite à la main, qu'on relit après le test (FauxEcran, AffichageMemoire)."]],
        ex: [
          { t: "qcm", q: "Boss de fin Q3 · AffichageMemoire, qui garde les messages dans une liste, est…", o: ["un mock", "un stub", "une fixture", "un fake"], a: 3, why: "Une version simplifiée d'un vrai objet, qu'on relit ensuite." },
          { t: "qcm", q: "Que fait la méthode `afficher` du faux écran ?", o: ["Elle fait print", "Elle range le texte dans une liste", "Elle lève une erreur", "Rien"], a: 1, why: "Même méthode que le vrai écran, mais le texte reste lisible par le test." },
        ],
      },
      {
        id: "j7b-combat",
        title: "Entraînement 3 · Le combat sans hasard",
        learn: [
          "Entraînement ★★☆ (`exercices/ex3_doublures_combat/`). Lance 5 fois : un test fourni passe… **parfois**. Il dépend du vrai hasard : c'est le test « Bonsoir » du matin !",
          "À faire : `FauxDe` (comme la fausse horloge, pour un dé) et `AffichageMemoire` (le faux écran). Puis tester : coup normal, critique, victoire, défaite, match nul. Et **supprimer le test fragile**. Résultat attendu : `7 passed`.",
          "Les fichiers de l'exercice ne sont pas fournis ici : l'exercice ci-dessous utilise un `Combat` simplifié. Il reçoit un écran et un dé ; un coup est **critique** (dégâts × 2, message « COUP CRITIQUE ! ») si le tirage est sous la chance de critique.",
        ],
        code: `ecran = AffichageMemoire()
gagnant = Combat(ecran, FauxDe(0.99)).executer(hero, slime)
assert gagnant is hero`,
        brut: true,
        retiens: "Faux dé + faux écran : le combat devient prévisible, et le test relit ce qui a été affiché.",
        ex: [
          { t: "py", q: "Écris `FauxDe(valeur)`, `AffichageMemoire` (méthode `afficher`, liste `messages`) et `test_coup_critique()` : Aria (force 10, critique 0.5) frappe un slime de 30 PV avec `FauxDe(0.0)`. Vérifie que le slime tombe à 10 PV et que l'écran a reçu `[\"COUP CRITIQUE !\"]`.", start: `${COMBAT}

def test_coup_critique():
    pass
`, sol: `${COMBAT}

class FauxDe:
    def __init__(self, valeur):
        self.valeur = valeur

    def random(self):
        return self.valeur


class AffichageMemoire:
    def __init__(self):
        self.messages = []

    def afficher(self, texte):
        self.messages.append(texte)


def test_coup_critique():
    aria = Personnage("Aria", 30, 10, crit=0.5)
    slime = Personnage("Slime", 30, 2)
    ecran = AffichageMemoire()

    Combat(ecran, FauxDe(0.0)).coup(aria, slime)

    assert slime.pv == 10
    assert ecran.messages == ["COUP CRITIQUE !"]`, tests: `test_coup_critique()\nCombatJuste = Combat\nclass Combat(CombatJuste):\n    def coup(self, attaquant, cible):\n        cible.pv = max(0, cible.pv - attaquant.force)\n        return attaquant.force\n${doitVoir("test_coup_critique()", "Ton test reste vert alors que les critiques ne doublent plus les dégâts.")}`, need: ["FauxDe(0.0)"], why: "30 − 10 × 2 = 10, calculé à la main. Le faux dé force le critique, le faux écran prouve le message." },
          { t: "qcm", q: "Avec `FauxDe(0.99)` et une chance de critique de 0.5, le coup est-il critique ?", o: ["Oui", "Non : 0.99 n'est pas sous 0.5", "Ça dépend", "Une erreur"], a: 1, why: "Critique seulement si le tirage est sous la chance de critique." },
        ],
      },
      {
        id: "j7b-mock",
        title: "Le mock : vérifier qu'un e-mail est parti",
        learn: [
          "Un club envoie un e-mail de bienvenue à chaque nouveau membre. `envoyer()` **ne renvoie rien** : il n'y a pas de résultat à comparer. Et on ne veut pas envoyer de vrais e-mails.",
          "**Pense à l'accusé de réception** : tu ne vois pas la lettre chez le destinataire, mais l'accusé te dit « envoyée, une fois, à telle adresse ».",
          "Un **mock** fait pareil : c'est un faux objet **créé par Python** (`Mock()`) qui **se souvient de chaque appel**. À la fin, le test lui demande : « as-tu été appelé, et avec quoi ? » → `assert_called_once_with(...)`. Pour « jamais appelé » : `assert_not_called()`.",
        ],
        code: `from unittest.mock import Mock

class Club:
    def __init__(self, messagerie):
        self.messagerie = messagerie
        self.membres = []
    def inscrire(self, email):
        self.membres.append(email)
        self.messagerie.envoyer(email, "Bienvenue !")

messagerie = Mock()                          # la fausse messagerie
club = Club(messagerie)
club.inscrire("lea@exemple.fr")
messagerie.envoyer.assert_called_once_with("lea@exemple.fr", "Bienvenue !")
print("l'e-mail est bien « parti », une fois")`,
        retiens: "Un mock se souvient des appels ; on vérifie avec assert_called_once_with ou assert_not_called.",
        keys: [["Mock", "Faux objet créé par Python (unittest.mock) qui se souvient des appels reçus, pour que le test les vérifie."]],
        ex: [
          { t: "qcm", code: `from unittest.mock import Mock\n\nm = Mock()\nm.envoyer("a@x.fr", "Salut")\nm.envoyer("b@x.fr", "Salut")\nprint(m.envoyer.call_count)`, q: "Prédis l'affichage.", o: ["`0`", "`1`", "`2`", "Une erreur"], a: 2, why: "Le mock compte chaque appel : deux envois." },
          { t: "qcm", q: "Pourquoi un mock ici, et pas une fausse horloge ?", o: ["Parce que envoyer() ne renvoie rien : on vérifie l'appel lui-même", "Parce que c'est plus rapide", "Parce que les mocks sont toujours meilleurs", "Parce qu'il n'y a pas d'injection"], a: 0, why: "Pas de résultat à relire → on vérifie que l'appel a eu lieu." },
          { t: "fill", q: "Pour vérifier qu'aucun e-mail n'est parti : `messagerie.envoyer.___()`.", a: ["assert_not_called"], why: "Le test échoue si envoyer a été appelée au moins une fois." },
        ],
      },
      {
        id: "j7b-panne",
        title: "Simuler une panne : side_effect",
        learn: [
          "`messagerie.envoyer.side_effect = ConnectionError()` : quand on appellera `envoyer`, le mock **lèvera cette erreur**. Une panne pour de faux.",
          "Avec le code du club, ce test échoue : l'erreur remonte et l'inscription plante. **Le test guide la correction** : on entoure l'envoi d'un `try / except ConnectionError`.",
          "On vérifie ensuite que Léa est **bien inscrite, même sans e-mail**.",
        ],
        retiens: "side_effect fait lever une erreur au mock : on teste comment le code gère la panne.",
        keys: [["side_effect", "Réglage d'un mock qui lui fait lever une erreur quand on l'appelle (simuler une panne)."]],
        ex: [
          { t: "qcm", q: "Boss de fin Q6 · `Mock().ecrire.side_effect = OSError()` sert à…", o: ["simuler une panne", "ignorer les erreurs", "compter les appels", "accélérer le test"], a: 0, why: "Le mock lève l'erreur au lieu de répondre : on teste la gestion de la panne." },
          { t: "py", q: "Le test `test_une_panne_n_empeche_pas_l_inscription()` est fourni et échoue. Corrige `Club.inscrire` pour qu'une `ConnectionError` pendant l'envoi n'empêche pas l'inscription.", start: `${MOCK}

class Club:
    def __init__(self, messagerie):
        self.messagerie = messagerie
        self.membres = []

    def inscrire(self, email):
        self.membres.append(email)
        self.messagerie.envoyer(email, "Bienvenue !")


def test_une_panne_n_empeche_pas_l_inscription():
    messagerie = Mock()
    messagerie.envoyer.side_effect = ConnectionError()
    club = Club(messagerie)
    club.inscrire("lea@exemple.fr")
    assert "lea@exemple.fr" in club.membres
`, sol: `${MOCK}

class Club:
    def __init__(self, messagerie):
        self.messagerie = messagerie
        self.membres = []

    def inscrire(self, email):
        self.membres.append(email)
        try:
            self.messagerie.envoyer(email, "Bienvenue !")
        except ConnectionError:
            pass


def test_une_panne_n_empeche_pas_l_inscription():
    messagerie = Mock()
    messagerie.envoyer.side_effect = ConnectionError()
    club = Club(messagerie)
    club.inscrire("lea@exemple.fr")
    assert "lea@exemple.fr" in club.membres`, tests: `test_une_panne_n_empeche_pas_l_inscription()\nm = Mock()\nClub(m).inscrire("tom@exemple.fr")\nm.envoyer.assert_called_once_with("tom@exemple.fr", "Bienvenue !")`, need: ["except ConnectionError"], why: "Le test a montré le bug (la panne fait planter) et a guidé la correction." },
        ],
      },
      {
        id: "j7b-trois-faux",
        title: "Récap : stub, fake ou mock ?",
        learn: [
          "**Stub** (la fausse horloge) : renvoie toujours la réponse choisie. On vérifie **le résultat du code** (« Bonjour »).",
          "**Fake** (le faux écran) : une version simple qui garde tout dans une liste. On vérifie **ce qu'il a gardé**.",
          "**Mock** (la fausse messagerie) : créé par Python, il se souvient des appels. On vérifie **les appels reçus**.",
          "**La question à se poser** : y a-t-il un résultat à relire ? Oui → stub ou fake (plus simple, et le test survit mieux si on réorganise le code). Non, seulement un appel à vérifier → mock.",
        ],
        retiens: "Un résultat à relire → stub ou fake. Seulement un appel à vérifier → mock.",
        ex: [
          { t: "qcm", q: "Quand le héros meurt, un message doit partir sur Discord ; la méthode ne renvoie rien. Quel outil ?", o: ["pytest.approx", "Un mock et assert_called_once_with", "Une fixture", "Un golden master"], a: 1, why: "Rien à relire : on vérifie que l'appel a eu lieu." },
          { t: "qcm", q: "Le combat utilise random, et ton test passe une fois sur deux. Que faire ?", o: ["Relancer jusqu'au vert", "Donner le dé au code, puis un faux dé (stub) dans le test", "Supprimer random du jeu", "Utiliser pytest.approx"], a: 1, why: "C'est l'injection + une doublure qui répond ce qu'on veut." },
          { t: "qcm", q: "Tu renommes `envoyer()` en `expedier()`. Quel test risque de casser alors que le programme marche ?", o: ["Un test avec un fake qui relit un résultat", "Un test avec un mock qui vérifie l'appel à envoyer", "Aucun", "Les tests de calcul"], a: 1, why: "Le mock vérifie la FAÇON d'appeler : c'est pour ça qu'on préfère un faux quand c'est possible." },
        ],
      },
      {
        id: "j7b-fin-de-partie",
        title: "Entraînement 4 · La fin de partie, avec des mocks",
        learn: [
          "Entraînement ★★☆ (`exercices/ex4_mocks_fin_de_partie/`). La classe reçoit trois objets : stockage, messagerie, affichage. Écris quatre fixtures (trois `Mock` et la fin de partie), puis teste : la sauvegarde, l'annonce d'un record, l'absence d'annonce, l'égalité. Résultat attendu : `8 passed`.",
          "Astuce : écris `Mock(spec=Messagerie)` au lieu de `Mock()`. Le mock refuse alors les méthodes qui n'existent pas : une faute de frappe (`envoie` au lieu de `envoyer`) fait échouer le test au lieu de passer en silence.",
          "Ici, l'exercice utilise une `FinDePartie` simplifiée (stockage et messagerie seulement) : elle sauvegarde le score, annonce un nouveau record, et renvoie `False` sans rien annoncer si le disque tombe en panne.",
        ],
        code: `stockage.ecrire.side_effect = OSError("plein")
assert fin.terminer("Aria", 900, 500) is False
messagerie.envoyer.assert_not_called()`,
        brut: true,
        retiens: "side_effect pour la panne, assert_not_called pour vérifier que rien n'est parti ; spec contre les fautes de frappe.",
        ex: [
          { t: "py", q: "Écris `test_panne_disque()` : avec deux `Mock`, fais lever `OSError` au stockage ; vérifie que `terminer(\"Aria\", 900, 500)` renvoie `False` et qu'aucun message n'est envoyé.", start: `${MOCK}
${FIN}

def test_panne_disque():
    pass
`, sol: `${MOCK}
${FIN}

def test_panne_disque():
    stockage, messagerie = Mock(), Mock()
    stockage.ecrire.side_effect = OSError("plein")
    fin = FinDePartie(stockage, messagerie)

    assert fin.terminer("Aria", 900, 500) is False
    messagerie.envoyer.assert_not_called()`, tests: `test_panne_disque()\nFinJuste = FinDePartie\nclass FinDePartie(FinJuste):\n    def terminer(self, nom, score, record):\n        try:\n            self.stockage.ecrire(nom, score)\n        except OSError:\n            pass\n        if score > record:\n            self.messagerie.envoyer("record")\n        return False\n${doitVoir("test_panne_disque()", "Ton test reste vert alors que le record est annoncé malgré la panne.")}`, need: ["side_effect", "assert_not_called"], why: "La panne est simulée, et on vérifie à la fois le résultat (False) et l'absence d'appel." },
          { t: "qcm", q: "À quoi sert `Mock(spec=Messagerie)` ?", o: ["À aller plus vite", "À refuser les méthodes que la vraie Messagerie n'a pas, pour détecter les fautes de frappe", "À envoyer de vrais e-mails", "À compter les appels"], a: 1, why: "Sans spec, mock.envoie(...) serait accepté sans broncher." },
        ],
      },
      {
        id: "j7b-outils",
        title: "Fichiers, console, clavier : tmp_path, capsys, monkeypatch",
        learn: [
          "Trois fixtures **toutes prêtes** dans pytest. On écrit juste leur nom en paramètre du test.",
          "**tmp_path** : un dossier temporaire neuf pour chaque test. Pratique pour tester une sauvegarde : rien ne traîne dans le projet.",
          "**capsys** : récupère tout ce que `print()` a affiché. Attention au `\\n` final, l'oubli le plus fréquent. **monkeypatch** : remplace une fonction (par exemple `input`) pendant le test, puis remet tout en place. À réserver au code qu'on ne peut pas modifier : sinon, on injecte (partie 3).",
        ],
        code: `def test_sauvegarde(tmp_path):
    chemin = tmp_path / "aria.json"
    sauvegarder(aria, chemin)
    assert charger(chemin) == aria

def test_fiche(capsys):
    afficher_fiche(aria)
    assert capsys.readouterr().out == "PV : 30\\n"

def test_nom(monkeypatch):
    monkeypatch.setattr("builtins.input", lambda invite: "Aria")
    assert demander_nom() == "Aria"`,
        brut: true,
        retiens: "tmp_path : un dossier jetable ; capsys : lire les print ; monkeypatch : remplacer une fonction le temps d'un test.",
        ex: [
          { t: "qcm", q: "Tu veux vérifier ce qu'une fonction affiche avec `print`. Quelle fixture ?", o: ["tmp_path", "capsys", "monkeypatch", "parametrize"], a: 1, why: "capsys.readouterr().out contient tout ce qui a été affiché." },
          { t: "qcm", q: "Pour remplacer `input` par une fonction qui répond « Aria », pourquoi la fonction de remplacement prend-elle un paramètre (`lambda invite: ...`) ?", o: ["Par erreur", "Parce que input reçoit le texte de la question ; le remplaçant doit l'accepter, même s'il l'ignore", "Pour la vitesse", "Parce que monkeypatch l'exige toujours"], a: 1, why: "C'est l'indice de l'entraînement 5." },
          { t: "qcm", q: "capsys récupère la sortie de `print(\"PV : 30\")`. Quelle chaîne exacte ?", o: ["`PV : 30`", "`PV : 30\\n`", "`'PV : 30'`", "Rien"], a: 1, why: "print ajoute un retour à la ligne : capsys le capture aussi." },
        ],
      },
      {
        id: "j7b-golden-master",
        title: "Golden master : figer un vieux code",
        learn: [
          "On te confie un vieux code **sans aucun test**, illisible, à nettoyer. Comment être sûr de ne rien casser ?",
          "**Le golden master** : on fait tourner le code sur plein de cas (avec le hasard **fixé** par `random.seed`), on **enregistre tout ce qu'il affiche**, puis le test vérifie que la sortie reste **identique** pendant qu'on nettoie.",
          "Il ne dit pas si le code est **juste** : seulement s'il a **changé**. Les bugs aussi sont figés. Tu l'as déjà vu au jour 3 (la quête du grand nettoyage).",
        ],
        retiens: "Golden master : on enregistre la sortie actuelle, puis on vérifie qu'elle ne change pas pendant le nettoyage.",
        ex: [
          { t: "qcm", q: "Boss de fin Q4 · Un golden master vérifie que…", o: ["le code est correct", "la sortie n'a pas changé", "la couverture est de 100 %", "le code est rapide"], a: 1, why: "Il enregistre la sortie actuelle, bugs compris, et vérifie qu'elle ne change pas." },
          { t: "qcm", q: "On te confie un vieux module de 400 lignes, sans tests, à nettoyer pour vendredi. Par quoi commencer ?", o: ["Tout réécrire", "Un golden master, puis un nettoyage à petits pas", "Supprimer le module", "Des mocks partout"], a: 1, why: "D'abord le filet, ensuite les petits pas." },
        ],
      },
      {
        id: "j7b-tdd",
        title: "TDD : écrire le test d'abord",
        learn: [
          "**TDD** (*Test-Driven Development*, « développement piloté par les tests ») : on écrit **le test avant le code**. Trois couleurs, en boucle.",
          "**Rouge** : un test, qui échoue (la fonction n'existe même pas encore : c'est un vrai rouge). **Vert** : le code **le plus simple** qui le fait passer. **Nettoyer** : on range le code, les tests restent verts. Puis on recommence avec le test suivant.",
          "Exemple : `rang_pour_xp` écrit « d'un coup » a deux bugs : 100 XP donne « bronze » (`>` au lieu de `>=`), et « or » n'est jamais atteint. Écrit test par test, ces bugs n'auraient jamais existé.",
        ],
        code: `def rang_pour_xp(xp):        # écrit d'un coup, sans tests
    if xp > 100:              # > ou >= ?
        return "argent"
    if xp > 500:              # jamais atteint !
        return "or"
    return "bronze"

print(rang_pour_xp(100), rang_pour_xp(900))`,
        retiens: "TDD : rouge (un test qui échoue), vert (le code minimal), nettoyer ; puis le test suivant.",
        keys: [["TDD", "Test-Driven Development : écrire un test qui échoue, puis le code minimal qui le fait passer, puis nettoyer."]],
        ex: [
          { t: "qcm", q: "Boss de fin Q7 · En TDD, juste après avoir écrit un nouveau test, on doit…", o: ["écrire tout le code", "nettoyer le code", "mesurer la couverture", "le voir échouer"], a: 3, why: "Un test jamais vu rouge ne prouve pas qu'il teste quelque chose." },
          { t: "qcm", code: `def rang_pour_xp(xp):\n    if xp > 100:\n        return "argent"\n    if xp > 500:\n        return "or"\n    return "bronze"\n\nprint(rang_pour_xp(900))`, q: "Prédis l'affichage.", o: ["`or`", "`argent`", "`bronze`", "Une erreur"], a: 1, why: "900 > 100 est vrai en premier : on renvoie « argent » avant d'atteindre le test du « or »." },
          { t: "py", q: "Les tests sont écrits (rouge). Écris `rang_pour_xp(xp)` pour les faire passer : moins de 100 → `\"bronze\"`, de 100 à 499 → `\"argent\"`, 500 et plus → `\"or\"`.", start: `def test_rangs():
    for xp, rang in [(0, "bronze"), (99, "bronze"), (100, "argent"),
                     (499, "argent"), (500, "or"), (900, "or")]:
        assert rang_pour_xp(xp) == rang
`, sol: `def rang_pour_xp(xp):
    if xp >= 500:
        return "or"
    if xp >= 100:
        return "argent"
    return "bronze"


def test_rangs():
    for xp, rang in [(0, "bronze"), (99, "bronze"), (100, "argent"),
                     (499, "argent"), (500, "or"), (900, "or")]:
        assert rang_pour_xp(xp) == rang`, tests: `test_rangs()`, why: "On commence par le seuil le plus haut, avec >= : les limites 100 et 500 tombent juste." },
        ],
      },
      {
        id: "j7b-regression",
        title: "Un bug ? D'abord un test qui échoue",
        learn: [
          "Bug n° 42 : « Mon héros mort a bu une potion et il est revenu à la vie ! »",
          "**1.** On écrit un test qui reproduit le bug, et on le voit **échouer** (rouge). **2.** On corrige. **3.** On relance **tous** les tests : vert. **4.** On **garde ce test pour toujours**.",
          "Pourquoi d'abord le test ? Pour **prouver qu'il détecte le bug**. Ce test reste ensuite comme **test de régression** : si quelqu'un remet le bug dans six mois, il le dira en une seconde.",
        ],
        retiens: "Jamais de correction de bug sans un test qui le reproduit d'abord (et qu'on a vu rouge).",
        keys: [["Test de régression", "Test qui reproduit un ancien bug et reste dans le projet pour empêcher qu'il revienne."]],
        ex: [
          { t: "qcm", q: "Un joueur signale que sa potion soigne un héros K.O. Que fais-tu en premier ?", o: ["Corriger tout de suite", "Écrire un test qui reproduit le bug et le voir échouer", "Supprimer les potions", "Ajouter un print"], a: 1, why: "Le test rouge prouve qu'il détecte le bug ; il deviendra vert après la correction." },
          { t: "py", q: "Bug n° 42. Écris d'abord `test_un_heros_ko_ne_peut_pas_boire()` (un héros à 0 PV boit une potion de 15 : il doit rester à 0), puis corrige `boire_potion`.", start: `class Hero:
    def __init__(self, pv):
        self.pv = pv


def boire_potion(hero, soin):
    hero.pv += soin


def test_un_heros_ko_ne_peut_pas_boire():
    pass
`, sol: `class Hero:
    def __init__(self, pv):
        self.pv = pv


def boire_potion(hero, soin):
    if hero.pv > 0:
        hero.pv += soin


def test_un_heros_ko_ne_peut_pas_boire():
    aria = Hero(0)
    boire_potion(aria, 15)
    assert aria.pv == 0`, tests: `test_un_heros_ko_ne_peut_pas_boire()\nh = Hero(10)\nboire_potion(h, 15)\nassert h.pv == 25, "un héros vivant doit toujours pouvoir boire"\ndef boire_potion(hero, soin):\n    hero.pv += soin\n${doitVoir("test_un_heros_ko_ne_peut_pas_boire()", "Ton test ne voit pas le bug : il reste vert avec l'ancien code.")}`, need: ["assert"], why: "Le test voit le bug sur l'ancien code, passe sur le nouveau, et reste pour toujours." },
        ],
      },
      {
        id: "j7b-couverture",
        title: "La couverture : les lignes jamais testées",
        learn: [
          "Tous les tests sont verts… mais quelles lignes du code **n'ont jamais été exécutées** ? `pytest-cov` répond : `python -m pytest --cov=inventaire --cov-report=term-missing`.",
          "Il affiche un pourcentage et les **numéros des lignes oubliées** (colonne *Missing*). Ce sont les endroits que tes tests ne protègent pas.",
          "**Attention** : une ligne **exécutée** n'est pas forcément **vérifiée**. Un test sans `assert` « couvre » du code sans rien tester. 100 % n'est pas un but en soi.",
        ],
        code: `Name            Stmts  Miss  Cover  Missing
inventaire.py      35     8    77%  38-42, 45-47
# lignes 38-42 et 45-47 : aucun test ne les exécute`,
        brut: true,
        retiens: "La couverture montre les lignes jamais exécutées ; exécuté ne veut pas dire vérifié.",
        keys: [["Couverture", "Part des lignes du code exécutées par les tests (pytest-cov) ; une ligne exécutée n'est pas forcément vérifiée."]],
        ex: [
          { t: "qcm", q: "Boss de fin Q8 · 100 % de couverture garantit que…", o: ["il n'y a aucun bug", "chaque ligne est exécutée par un test", "chaque cas limite est testé", "les tests sont rapides"], a: 1, why: "Exécutée, pas vérifiée : un test sans assert « couvre » sans rien tester." },
          { t: "qcm", q: "Que montre la colonne *Missing* ?", o: ["Les tests manquants", "Les numéros des lignes qu'aucun test n'exécute", "Les fichiers absents", "Les erreurs"], a: 1, why: "C'est la liste des lignes à protéger par un test." },
        ],
      },
      {
        id: "j7b-singleton",
        title: "Le piège : un test qui passe seul mais échoue avec les autres",
        learn: [
          "Le **Singleton** n'a qu'une seule instance pour tout le programme. Un test passe la difficulté en « difficile »… et **le test suivant la voit encore**.",
          "Résultat : un test **passe seul** mais **échoue avec les autres**. C'est presque toujours un **état partagé** (Singleton, variable globale, fichier).",
          "La solution : une fixture `autouse=True` (utilisée par **chaque** test sans qu'il la demande) qui **remet tout à zéro** avant et après chaque test.",
        ],
        code: `@pytest.fixture(autouse=True)
def configuration_neuve():
    Configuration.reinitialiser()    # avant le test
    yield
    Configuration.reinitialiser()    # après le test`,
        brut: true,
        retiens: "Un test qui passe seul et échoue avec les autres = un état partagé ; une fixture autouse remet à zéro.",
        ex: [
          { t: "qcm", q: "Boss de fin Q1 · Un test passe quand on le lance seul et échoue avec les autres. Cause la plus probable ?", o: ["Un bug de pytest", "Un assert mal écrit", "Un état partagé entre tests", "Un import manquant"], a: 2, why: "Singleton, variable globale, fichier : un test laisse une trace que le suivant subit." },
          { t: "py", q: "Ajoute au Singleton `Configuration` une méthode de classe `reinitialiser()` qui oublie l'instance : le prochain `Configuration()` repart en `\"normal\"`.", start: `class Configuration:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.difficulte = "normal"
        return cls._instance
`, sol: `class Configuration:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.difficulte = "normal"
        return cls._instance

    @classmethod
    def reinitialiser(cls):
        cls._instance = None`, tests: `Configuration().difficulte = "difficile"\nassert Configuration().difficulte == "difficile", "le Singleton garde son état"\nConfiguration.reinitialiser()\nassert Configuration().difficulte == "normal", "après reinitialiser : retour à normal"`, need: ["@classmethod"], why: "Oublier l'instance force le Singleton à en recréer une neuve : chaque test repart de zéro." },
        ],
      },
      {
        id: "j7b-patterns",
        title: "Tester les patterns de ton projet",
        learn: [
          "Bonne nouvelle : la plupart des patterns **reçoivent leurs objets** au lieu de les créer. Ils sont donc faciles à tester avec des faux.",
          "**Strategy** : chaque stratégie seule, et changer en cours de partie. **Observer** : un faux abonné qui range ce qu'il reçoit ; et aucun abonné. **Command** : faire, annuler, refaire ; et annuler avec un historique vide. **State** : chaque passage d'état, et l'état spécial.",
          "**Decorator** : chaque couche seule, puis empilées (l'ordre compte). **Composite** : un élément, un groupe, un groupe de groupes, et le groupe vide. **Factory** : le bon objet pour chaque clé, et une clé inconnue → erreur. **Pour le projet : au moins un test par pattern.**",
        ],
        retiens: "Pour chaque pattern : ce qu'il fait de visible, puis son cas limite (vide, inconnu, ordre, annuler à vide).",
        ex: [
          { t: "qcm", q: "Pour le pattern Command, quel cas limite ne faut-il pas oublier ?", o: ["Annuler avec un historique vide", "Le groupe vide", "Une clé inconnue", "L'ordre des couches"], a: 0, why: "pop() sur une liste vide plante : il faut vérifier que rien ne casse." },
          { t: "qcm", q: "Pour le Composite, quel cas limite tester ?", o: ["Le groupe vide", "Changer de stratégie", "Annuler deux fois", "Un float"], a: 0, why: "Un groupe sans membre : any() et sum() doivent donner un résultat sensé." },
          { t: "qcm", q: "Huit tests commencent par les mêmes six lignes qui construisent un donjon. Quel outil ?", o: ["Un mock", "Une fixture (dans conftest.py si plusieurs fichiers)", "pytest.approx", "Un golden master"], a: 1, why: "La préparation commune s'écrit une fois." },
        ],
      },
      {
        id: "j7b-projet",
        title: "Et dans ton projet ?",
        learn: [
          "**Quoi tester** : la logique du jeu (règles, calculs, changements d'état, tes patterns). **Pas l'affichage.**",
          "**Comment ranger** : un dossier `tests/`, un fichier `test_<module>.py` par module, un `conftest.py` pour les fixtures communes.",
          "**Ce que la grille regarde** (3 points) : des tests qui passent, qui vérifient de vrais comportements, avec des cas limites. Pas 50 tests de getters. Dans le README : la commande pour lancer les tests et le résultat de la couverture.",
        ],
        retiens: "Un dossier tests/, au moins un test par pattern, la commande de test dans le README.",
        ex: [
          { t: "qcm", q: "Que doit-on surtout tester dans le projet ?", o: ["L'affichage", "La logique du jeu et les patterns", "Les getters", "Les imports"], a: 1, why: "L'affichage change trop ; la logique porte les règles." },
          { t: "qcm", q: "Combien de points les tests valent-ils dans la grille du projet ?", o: ["1", "3", "6", "10"], a: 1, why: "3 points sur 20, pour des tests écrits par vous, qui vérifient de vrais comportements." },
        ],
      },
    ],
  });
})();
