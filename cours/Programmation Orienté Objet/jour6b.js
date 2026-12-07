/* Jour 6 (2/2) · « Jour 6 - Patterns comportementauxx.pptx », parties 04 et 05 et suite :
   Command (annuler / refaire), Template Method, Iterator, Chain of Responsibility, avec leurs
   fiches et les entraînements 4 à 6 (exercices/ex4 à ex6), la grille « Reconnaître les 7 »,
   la carte des 18 patterns, la Quête 6 et le point d'étape du projet. */
COURS.day("poo", {
  id: "j6b",
  label: "Jour 6 (2/2)",
  title: "Command, Template Method, Iterator, Chain",
  summary: "Transformer une action en objet pour l'annuler (Command), fixer un déroulé dont les filles remplissent les étapes (Template Method), parcourir sans montrer l'intérieur (Iterator), traiter ou passer au suivant (Chain of Responsibility) ; reconnaître les 18 patterns du module.",
  bricks: [
    {
      id: "j6b-command-probleme",
      title: "Command : « Ctrl+Z ! »",
      learn: [
        "Au campement, Aria change d'arme : hache, puis arc. Le joueur veut **annuler**, comme Ctrl+Z. Revenir à quoi ? `aria.arme = \"arc\"` a **écrasé** l'ancienne valeur, et personne n'a noté l'ordre des actions.",
        "**Pense au carnet d'un déménageur** : à chaque meuble déplacé, il note « canapé : fenêtre → mur ». Pour annuler, il lit la dernière ligne et fait l'inverse.",
        "**Command** : chaque action devient **un objet qui sait se faire** (`executer`) **et se défaire** (`annuler`). On **empile** ces objets : annuler = reprendre le dernier de la pile.",
        "Une **pile**, c'est comme une pile d'assiettes : la dernière posée est la première reprise. En Python : `append()` pour poser, `pop()` pour reprendre.",
      ],
      retiens: "Command : chaque action devient un objet executer() / annuler() ; on les empile, et annuler = dépiler la dernière.",
      keys: [
        ["Command", "Transformer une action en objet avec executer() et annuler(), pour la stocker, l'annuler ou la rejouer."],
        ["Pile", "Structure où le dernier élément ajouté est le premier retiré (append / pop) : l'historique des commandes."],
      ],
      ex: [
        { t: "qcm", q: "Pourquoi `aria.arme = \"arc\"` empêche-t-il d'annuler ?", o: ["Parce que arc n'existe pas", "Parce qu'une affectation écrase l'ancienne valeur sans laisser de trace", "Parce que Python interdit d'annuler", "Parce qu'il faut un Singleton"], a: 1, why: "Pour annuler, il faut l'ancienne valeur ET la liste des actions faites." },
        { t: "qcm", q: "« Le joueur peut rejouer une partie enregistrée, pas à pas, en avant et en arrière. » Quel pattern ?", o: ["Observer", "Command", "Strategy", "Iterator"], a: 1, why: "Chaque action est un objet qu'on garde : on peut la rejouer ou l'annuler." },
        { t: "fill", q: "Dans une pile, le dernier élément ajouté est le ___ retiré.", a: ["premier"], why: "La dernière action est la première annulée." },
      ],
    },
    {
      id: "j6b-command-code",
      title: "Command : l'action devient un objet, l'historique l'empile",
      learn: [
        "**1. L'action devient un objet** : `EquiperArme(heros, arme)`. **Avant d'agir, elle note ce qu'elle va écraser** (`self.ancienne = self.heros.arme`) ; pour se défaire, elle remet cette valeur. Son nom est un **verbe** : c'est le signe d'une commande.",
        "**2. L'historique** : `executer(commande)` lance la commande puis la **pose sur la pile**. `annuler()` vérifie que la pile n'est pas vide (sinon `pop()` plante), puis reprend **la plus récente** et l'annule.",
        "Et pour **refaire** ? Une **2e pile** pour les commandes annulées, **vidée à chaque nouvelle action**, comme dans VS Code. C'est l'entraînement.",
      ],
      code: `class Heros:
    def __init__(self, nom):
        self.nom, self.arme = nom, "épée"

class EquiperArme:
    def __init__(self, heros, arme):
        self.heros = heros
        self.arme = arme
    def executer(self):
        self.ancienne = self.heros.arme   # (1) noter l'ancienne
        self.heros.arme = self.arme
    def annuler(self):
        self.heros.arme = self.ancienne   # (2) la remettre

class Historique:
    def __init__(self):
        self.pile = []
    def executer(self, commande):
        commande.executer()
        self.pile.append(commande)         # on garde la trace
    def annuler(self):
        if self.pile:                      # pile vide ? rien.
            derniere = self.pile.pop()     # la plus récente
            derniere.annuler()

aria = Heros("Aria")                       # arme : "épée"
h = Historique()
h.executer(EquiperArme(aria, "hache"))
h.executer(EquiperArme(aria, "arc"))
h.annuler()
print(aria.arme)`,
      retiens: "La commande retient l'état avant d'agir ; l'historique exécute puis empile, et annule la plus récente (si la pile n'est pas vide).",
      ex: [
        { t: "qcm", code: `class Heros:\n    def __init__(self):\n        self.arme = "épée"\n\nclass Equiper:\n    def __init__(self, h, a):\n        self.h, self.a = h, a\n    def executer(self):\n        self.ancienne = self.h.arme\n        self.h.arme = self.a\n    def annuler(self):\n        self.h.arme = self.ancienne\n\naria, pile = Heros(), []\nfor a in ["hache", "arc", "bâton"]:\n    c = Equiper(aria, a)\n    c.executer()\n    pile.append(c)\npile.pop().annuler()\npile.pop().annuler()\nprint(aria.arme)`, q: "Prédis l'affichage après deux annulations.", o: ["`épée`", "`hache`", "`arc`", "`bâton`"], a: 1, why: "On annule bâton (retour à arc), puis arc (retour à hache)." },
        { t: "qcm", q: "Révision Q3 · Pour pouvoir annuler une commande, elle doit…", o: ["hériter de list", "mémoriser de quoi se défaire", "être un Singleton", "être immuable"], a: 1, why: "EquiperArme retient l'ancienne arme avant de la remplacer." },
        { t: "py", q: "Écris la commande `Soigner(heros, points)` (`executer` retient les PV d'avant puis soigne ; `annuler` les remet) et l'`Historique` avec `executer(commande)` et `annuler()` (sans effet si la pile est vide).", start: `class Heros:\n    def __init__(self, pv):\n        self.pv = pv\n\n`, sol: `class Heros:\n    def __init__(self, pv):\n        self.pv = pv\n\n\nclass Soigner:\n    def __init__(self, heros, points):\n        self.heros = heros\n        self.points = points\n\n    def executer(self):\n        self.pv_avant = self.heros.pv\n        self.heros.pv += self.points\n\n    def annuler(self):\n        self.heros.pv = self.pv_avant\n\n\nclass Historique:\n    def __init__(self):\n        self.pile = []\n\n    def executer(self, commande):\n        commande.executer()\n        self.pile.append(commande)\n\n    def annuler(self):\n        if self.pile:\n            self.pile.pop().annuler()`, tests: `h, a = Historique(), Heros(20)\nh.executer(Soigner(a, 10))\nh.executer(Soigner(a, 5))\nassert a.pv == 35, "20 + 10 + 5"\nh.annuler()\nassert a.pv == 30, "on annule le dernier soin"\nh.annuler()\nh.annuler()\nassert a.pv == 20 and h.pile == [], "pile vide : annuler ne fait rien"`, need: ["self.pile.pop()"], why: "Chaque soin retient l'état d'avant ; la pile rend la dernière action la première annulée." },
      ],
    },
    {
      id: "j6b-command-fiche",
      title: "Fiche · Command",
      learn: [
        "**En une phrase** : une action devient un objet avec `executer()` et `annuler()` ; on peut la garder, l'annuler, la rejouer. **Quand ?** Annuler / refaire, rejouer une partie, mettre des actions en file d'attente. **Le reconnaître** : des classes avec des noms de verbes, `executer()` / `annuler()`, et une pile.",
        "**Attention** : certaines actions ne se défont pas par un calcul (tout mettre en majuscules : on ne sait plus quelles lettres étaient minuscules). La commande doit alors **sauvegarder tout l'état avant d'agir**.",
        "**Le vocabulaire du QCM** : la **commande** (`EquiperArme`, sait faire et défaire), le **récepteur** (`Heros`, qui subit l'action), l'**invocateur** (`Historique`, qui lance et garde la trace).",
      ],
      retiens: "Command : commande (fait/défait), récepteur (subit), invocateur (exécute et garde la trace) ; une action irréversible sauvegarde l'état complet.",
      keys: [
        ["Récepteur (Command)", "L'objet qui subit l'action d'une commande (Heros, Editeur)."],
        ["Invocateur (Command)", "L'objet qui exécute les commandes et garde leur trace (Historique)."],
      ],
      ex: [
        { t: "qcm", q: "Dans le pattern Command, quel est le rôle de `Historique` ?", o: ["Commande", "Récepteur", "Invocateur", "Observateur"], a: 2, why: "L'invocateur exécute les commandes et garde la trace ; Heros est le récepteur." },
        { t: "qcm", q: "Pourquoi la commande `Majuscules` doit-elle sauvegarder tout le texte avant d'agir ?", o: ["Pour aller plus vite", "Parce qu'on ne peut pas retrouver les minuscules par calcul : la transformation est irréversible", "Parce que Python l'exige", "Pour la refaire"], a: 1, why: "« BONJOUR » ne dit pas si c'était « Bonjour » ou « bonjour » : seule une sauvegarde permet d'annuler." },
        { t: "qcm", q: "Pour gérer « refaire », que faut-il ajouter ?", o: ["Un Singleton", "Une 2e pile des commandes annulées, vidée à chaque nouvelle action", "Un if dans chaque commande", "Une copie profonde du héros"], a: 1, why: "Annuler fait passer une commande dans la pile « annulées » ; refaire l'en retire ; une nouvelle action vide cette pile." },
        { t: "fill", q: "Dans Command, l'objet qui subit l'action (le Heros) s'appelle le ___.", a: ["récepteur", "recepteur"], why: "Commande, récepteur, invocateur : le vocabulaire à connaître pour le QCM." },
      ],
    },
    {
      id: "j6b-editeur",
      title: "Entraînement 4 · Command : l'éditeur de parchemins",
      learn: [
        "Entraînement ★★☆ (`exercices/ex4_command_editeur.py`). `Editeur` a un `texte` : c'est le récepteur. Trois commandes : `Ecrire(e, texte)`, `Effacer(e, n)`, `Majuscules(e)`. Chacune garde de quoi s'annuler : `Effacer` **garde ce qu'il a effacé**, `Majuscules` **garde tout le texte d'avant**.",
        "`Historique` : `executer`, `annuler`, `refaire`. Annuler sur une pile vide ne fait rien. Refaire = une 2e pile « annulées », vidée à chaque nouvelle commande.",
        "Résultat attendu : après « Bonjour », « monde », effacer 6 caractères, puis annuler, le texte vaut `Bonjour monde`.",
      ],
      code: `e, h = Editeur(), Historique()
h.executer(Ecrire(e, "Bonjour"))
h.executer(Ecrire(e, " monde"))
h.executer(Effacer(e, 6))
h.annuler()
print(e.texte)          # Bonjour monde`,
      brut: true,
      retiens: "Chaque commande retient de quoi se défaire ; deux piles donnent annuler et refaire ; une transformation irréversible sauvegarde tout.",
      ex: [
        { t: "py", q: "Écris `Editeur`, `Ecrire`, `Effacer`, `Majuscules` et `Historique` (`executer`, `annuler`, `refaire`), comme dans la leçon.", start: `class Editeur:\n    def __init__(self):\n        self.texte = ""\n\n`, sol: `class Editeur:\n    def __init__(self):\n        self.texte = ""\n\n\nclass Ecrire:\n    def __init__(self, editeur, texte):\n        self.editeur, self.texte = editeur, texte\n\n    def executer(self):\n        self.editeur.texte += self.texte\n\n    def annuler(self):\n        self.editeur.texte = self.editeur.texte[: len(self.editeur.texte) - len(self.texte)]\n\n\nclass Effacer:\n    def __init__(self, editeur, n):\n        self.editeur, self.n = editeur, n\n\n    def executer(self):\n        t = self.editeur.texte\n        self.efface = t[len(t) - self.n:]\n        self.editeur.texte = t[: len(t) - self.n]\n\n    def annuler(self):\n        self.editeur.texte += self.efface\n\n\nclass Majuscules:\n    def __init__(self, editeur):\n        self.editeur = editeur\n\n    def executer(self):\n        self.avant = self.editeur.texte\n        self.editeur.texte = self.avant.upper()\n\n    def annuler(self):\n        self.editeur.texte = self.avant\n\n\nclass Historique:\n    def __init__(self):\n        self.faites = []\n        self.annulees = []\n\n    def executer(self, commande):\n        commande.executer()\n        self.faites.append(commande)\n        self.annulees.clear()\n\n    def annuler(self):\n        if self.faites:\n            commande = self.faites.pop()\n            commande.annuler()\n            self.annulees.append(commande)\n\n    def refaire(self):\n        if self.annulees:\n            commande = self.annulees.pop()\n            commande.executer()\n            self.faites.append(commande)`, tests: `e, h = Editeur(), Historique()\nh.executer(Ecrire(e, "Bonjour"))\nh.executer(Ecrire(e, " monde"))\nh.executer(Effacer(e, 6))\nassert e.texte == "Bonjour", "Effacer(6) retire « monde » et son espace"\nh.annuler()\nassert e.texte == "Bonjour monde", "le résultat du support"\nh.refaire()\nassert e.texte == "Bonjour", "refaire rejoue l'effacement"\nh.annuler()\nh.executer(Majuscules(e))\nassert e.texte == "BONJOUR MONDE", "majuscules"\nh.refaire()\nassert e.texte == "BONJOUR MONDE", "une nouvelle commande vide la pile des annulées"\nh.annuler()\nassert e.texte == "Bonjour monde", "Majuscules a sauvegardé le texte entier"\nfor _ in range(5):\n    h.annuler()\nassert e.texte == "", "tout annulé ; pile vide : rien ne plante"`, need: ["self.annulees.clear()"], why: "Effacer garde ce qu'il a retiré, Majuscules garde tout le texte ; les deux piles gèrent annuler et refaire." },
        { t: "qcm", q: "Après `annuler()`, on exécute une nouvelle commande. Que devient la pile « annulées » ?", o: ["Elle est conservée", "Elle est vidée : on ne peut plus refaire l'ancienne branche", "Elle est inversée", "Elle reçoit la nouvelle commande"], a: 1, why: "Comme dans VS Code : une nouvelle action efface la possibilité de refaire." },
      ],
    },
    {
      id: "j6b-template",
      title: "Template Method : même déroulé",
      learn: [
        "**Pense à une recette de gâteau** : les étapes sont toujours les mêmes (préparer, garnir, cuire), seule la garniture change.",
        "Avant : `QueteChasse.jouer()` et `QueteLivraison.jouer()` recopient le même déroulé (« Quête acceptée », …, « Récompense : 10 or ») ; seule la ligne du milieu change.",
        "**Template Method** : la classe mère écrit **le déroulé une seule fois** (la « méthode modèle » `jouer`), et appelle `self.accomplir()` à l'étape qui change. Les filles **ne remplissent que ce trou**.",
        "C'est le seul pattern du jour qui repose sur **l'héritage** (les autres utilisent la composition). La Factory Method du jour 4 en était un cas particulier.",
      ],
      code: `class Quete:
    def jouer(self):              # le déroulé, UNE fois
        print("Quête acceptée")
        self.accomplir()          # ← l'étape qui change
        print("Récompense : 10 or")

class QueteChasse(Quete):
    def accomplir(self):
        print("Vous chassez le loup")

class QueteLivraison(Quete):
    def accomplir(self):
        print("Vous livrez la lettre")

QueteChasse().jouer()
QueteLivraison().jouer()`,
      retiens: "Template Method : la mère fixe l'ordre des étapes (méthode modèle), les filles remplissent les étapes qui varient (héritage).",
      keys: [["Template Method", "La classe mère écrit le déroulé (méthode modèle) et appelle des étapes redéfinies par les classes filles."]],
      ex: [
        { t: "qcm", q: "Révision Q7 · Quel pattern comportemental repose sur l'héritage plutôt que la composition ?", o: ["Strategy", "Observer", "Template Method", "Command"], a: 2, why: "La mère fixe le déroulé ; les filles redéfinissent des étapes." },
        { t: "qcm", code: `class Quete:\n    def jouer(self):\n        return ["acceptée", self.accomplir(), "10 or"]\n\nclass QueteEscorte(Quete):\n    def accomplir(self):\n        return "escorte"\n\nprint(QueteEscorte().jouer())`, q: "Prédis l'affichage.", o: ["`['acceptée', 'escorte', '10 or']`", "`['escorte']`", "`['acceptée', None, '10 or']`", "Une erreur : jouer n'existe pas dans QueteEscorte"], a: 0, why: "jouer est hérité de la mère ; self.accomplir() appelle la version de la fille." },
        { t: "qcm", q: "« Toutes les quêtes suivent le même schéma (accepter, accomplir, rendre), mais leur objectif diffère. »", o: ["Strategy", "Template Method", "State", "Chain of Responsibility"], a: 1, why: "Même déroulé, une étape qui varie : Template Method." },
      ],
    },
    {
      id: "j6b-template-fiche",
      title: "Fiche · Template Method",
      learn: [
        "**En une phrase** : la mère fixe l'ordre des étapes ; les filles remplissent celles qui varient. **Quand ?** Plusieurs classes suivent les mêmes étapes dans le même ordre, et ne diffèrent que sur une ou deux. **Le reconnaître** : une méthode de la mère qui appelle des `self.etape()` écrites dans les filles.",
        "Deux sortes d'étapes : **obligatoire** (abstraite, `@abstractmethod`, chaque fille doit l'écrire) et **crochet** (*hook*), qui a un comportement par défaut et qu'on ne réécrit que si besoin. Exemple : `recompenser()` donne 10 or par défaut, et une quête d'entraînement le réécrit pour ne rien donner.",
        "Tu en utilises déjà : dans `unittest.TestCase`, tu écris `setUp()` et `test_…()`, et le framework fixe l'ordre.",
      ],
      retiens: "Étape abstraite = obligatoire ; crochet = comportement par défaut, redéfini seulement si besoin.",
      keys: [["Crochet (hook)", "Dans Template Method, étape qui a un comportement par défaut dans la mère et que les filles peuvent redéfinir si besoin."]],
      ex: [
        { t: "qcm", q: "Révision Q4 · Dans Template Method, un « crochet » (hook) est…", o: ["une méthode abstraite", "une étape par défaut, redéfinissable", "la méthode modèle", "un décorateur"], a: 1, why: "Un crochet a un comportement par défaut ; on le redéfinit seulement si besoin." },
        { t: "py", q: "Écris `Quete` (abstraite) avec la méthode modèle `jouer()` qui renvoie `[\"Quête acceptée\", accomplir(), recompenser()]`, l'étape abstraite `accomplir()` et le crochet `recompenser()` (`\"Récompense : 10 or\"` par défaut). Puis `QueteChasse` (`\"Vous chassez le loup\"`) et `QueteEntrainement` (`\"Vous frappez un mannequin\"`, et sa récompense `\"Aucune récompense\"`).", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Quete(ABC):\n    def jouer(self):\n        return ["Quête acceptée", self.accomplir(), self.recompenser()]\n\n    @abstractmethod\n    def accomplir(self):\n        ...\n\n    def recompenser(self):\n        return "Récompense : 10 or"\n\n\nclass QueteChasse(Quete):\n    def accomplir(self):\n        return "Vous chassez le loup"\n\n\nclass QueteEntrainement(Quete):\n    def accomplir(self):\n        return "Vous frappez un mannequin"\n\n    def recompenser(self):\n        return "Aucune récompense"`, tests: `assert QueteChasse().jouer() == ["Quête acceptée", "Vous chassez le loup", "Récompense : 10 or"], "le crochet par défaut"\nassert QueteEntrainement().jouer() == ["Quête acceptée", "Vous frappez un mannequin", "Aucune récompense"], "le crochet redéfini"\nassert "jouer" not in vars(QueteChasse) and "recompenser" not in vars(QueteChasse), "la chasse ne redéfinit que l'étape obligatoire"\ntry:\n    Quete()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("accomplir doit être abstraite")`, need: ["@abstractmethod"], why: "accomplir est obligatoire ; recompenser est un crochet que seule la quête d'entraînement redéfinit." },
        { t: "qcm", q: "Dans `unittest.TestCase`, qui fixe l'ordre d'appel de `setUp()` puis `test_…()` ?", o: ["Vous", "Le framework : c'est une Template Method", "Un Observer", "Le système d'exploitation"], a: 1, why: "Vous remplissez les étapes, le framework impose le déroulé." },
      ],
    },
    {
      id: "j6b-iterator",
      title: "Iterator : parcourir sans fouiller",
      learn: [
        "**Pense à un distributeur de bonbons** : tu tournes la manivelle et tu reçois un bonbon à la fois, sans ouvrir la machine.",
        "Avant : `for i in range(len(sac.objets)): print(sac.objets[i])`. On fouille dans le sac ; si demain `objets` devient un dictionnaire, toutes ces boucles cassent.",
        "**Iterator** : l'objet dit lui-même **comment le parcourir**, avec `__iter__`. On écrit simplement `for objet in sac:`. Le mot `yield` veut dire : « voici le suivant ; je reprendrai ici au prochain tour ».",
        "Bonus gratuit : avec `__iter__`, `list(sac)`, `\"potion\" in sac` et `sum(...)` marchent aussi.",
      ],
      code: `class Sac:
    def __init__(self):
        self._objets = ["potion", "corde"]
    def __iter__(self):         # « comment me parcourir »
        for objet in self._objets:
            yield objet         # donne un objet, puis attend

sac = Sac()
for objet in sac:               # simple et propre
    print(objet)
print(list(sac), "corde" in sac)`,
      retiens: "Iterator : __iter__ (souvent avec yield) fournit la façon de parcourir ; la boucle ne voit plus la structure interne.",
      keys: [
        ["Iterator", "Parcourir une collection sans exposer comment elle est rangée ; en Python : __iter__, souvent avec yield."],
        ["yield", "Donne un élément à la boucle puis met la fonction en pause ; elle reprend au même endroit au tour suivant."],
      ],
      ex: [
        { t: "qcm", q: "Révision Q5 · Qu'est-ce qui rend un objet utilisable dans une boucle `for` ?", o: ["__len__", "__getattr__", "__iter__", "__call__"], a: 2, why: "for appelle iter(obj) → obj.__iter__(), puis next() jusqu'à StopIteration." },
        { t: "qcm", code: `class Equipe:\n    def __init__(self):\n        self._membres = ["Aria", "Borin", "Lyra"]\n    def __iter__(self):\n        for m in reversed(self._membres):\n            yield m\n\nprint(list(Equipe()), "Borin" in Equipe())`, q: "Prédis l'affichage.", o: ["`['Aria', 'Borin', 'Lyra'] True`", "`['Lyra', 'Borin', 'Aria'] True`", "`['Lyra', 'Borin', 'Aria'] False`", "Une erreur : Equipe n'est pas une liste"], a: 1, why: "__iter__ parcourt à l'envers ; in utilise aussi __iter__ et trouve Borin." },
        { t: "py", q: "Rends `Donjon` parcourable : `for salle in donjon` donne les salles **non explorées** seulement, sans exposer la liste interne. Utilise `yield`.", start: `class Donjon:\n    def __init__(self, salles, explorees):\n        self._salles = salles\n        self._explorees = set(explorees)\n`, sol: `class Donjon:\n    def __init__(self, salles, explorees):\n        self._salles = salles\n        self._explorees = set(explorees)\n\n    def __iter__(self):\n        for salle in self._salles:\n            if salle not in self._explorees:\n                yield salle`, tests: `d = Donjon(["entrée", "crypte", "trône", "puits"], ["entrée", "trône"])\nassert list(d) == ["crypte", "puits"], "seulement les salles non explorées"\nassert "crypte" in d and "entrée" not in d, "in fonctionne grâce à __iter__"\nassert [s.upper() for s in d] == ["CRYPTE", "PUITS"], "le parcours se répète"`, need: ["yield"], why: "Le donjon décide comment on le parcourt ; la boucle n'a plus à connaître ses listes." },
      ],
    },
    {
      id: "j6b-iterator-fiche",
      title: "Fiche · Iterator",
      learn: [
        "**En une phrase** : parcourir une collection sans montrer comment elle est rangée. **Quand ?** On veut boucler sur un objet (sac, carte, donjon), ou produire ses éléments **au fur et à mesure**. **Le reconnaître** : `__iter__`, souvent avec `yield`.",
        "**Attention** : un générateur peut être **infini**. `list()` dessus ne s'arrête jamais. On en prend quelques-uns avec `itertools.islice`.",
        "Le pattern est **intégré à Python** : `for`, `list()`, `sum()`, `zip()` marchent sur tout objet qui a `__iter__`. En vrai, `yield` fabrique pour toi l'objet qui donne les éléments un par un (avec `__next__`) ; l'entraînement 5 le fait une fois à la main, pour voir comment ça marche.",
      ],
      code: `from itertools import islice

def numeros_de_quete():
    n = 1
    while True:                 # infini… mais paresseux
        yield f"Q{n:03d}"
        n += 1

print(list(islice(numeros_de_quete(), 3)))   # surtout pas list(numeros_de_quete())`,
      retiens: "Un générateur peut être infini : on en prend quelques éléments avec itertools.islice, jamais list() directement.",
      ex: [
        { t: "qcm", code: `from itertools import islice\n\ndef pairs():\n    n = 0\n    while True:\n        yield n\n        n += 2\n\nprint(list(islice(pairs(), 4)))`, q: "Prédis l'affichage.", o: ["`[0, 2, 4, 6]`", "`[2, 4, 6, 8]`", "`[0, 1, 2, 3]`", "Le programme ne s'arrête jamais"], a: 0, why: "islice prend les 4 premiers éléments du générateur infini : 0, 2, 4, 6." },
        { t: "qcm", q: "Que se passe-t-il avec `list(pairs())` sur ce générateur infini ?", o: ["Une liste vide", "Une erreur immédiate", "Le programme ne finit jamais (et remplit la mémoire)", "Les 10 premiers éléments"], a: 2, why: "list() consomme tout : avec un générateur infini, ça ne se termine pas." },
        { t: "fill", q: "Pour prendre les premiers éléments d'un générateur infini, on utilise `itertools.___`.", a: ["islice", "islice()"], why: "islice(generateur, n) s'arrête après n éléments." },
      ],
    },
    {
      id: "j6b-iterateurs",
      title: "Entraînement 5 · Iterator : générateurs",
      learn: [
        "Entraînement ★★☆ (`exercices/ex5_iterateurs.py`). `compte_a_rebours(n)` : n, n−1, … 1, puis « Partez ! ». `paliers_xp()` : un générateur **infini** 100, 250, 450, 700… (les écarts grandissent de 50). `Carte(lignes)` : `for x, y, case in carte`, en **sautant les murs** `#`.",
        "`Ronde(gardes, tours)` : un itérateur **écrit à la main** avec `__next__` et `StopIteration`. Commence par les fonctions avec `yield`, garde `Ronde` pour la fin. Règle fixée ici : la ronde donne les gardes dans l'ordre, `tours` fois de suite.",
        "Résultat attendu : `[3, 2, 1, 'Partez !']`, `[100, 250, 450, 700]`, `['.', '$', '@']`.",
      ],
      code: `print(list(compte_a_rebours(3)))           # [3, 2, 1, 'Partez !']
print(list(islice(paliers_xp(), 4)))        # [100, 250, 450, 700]
carte = Carte(["#.", "$@"])
print([case for x, y, case in carte])       # ['.', '$', '@']`,
      brut: true,
      retiens: "yield pour les cas courants ; __iter__ + __next__ + StopIteration pour voir la machinerie une fois.",
      ex: [
        { t: "py", q: "Écris `compte_a_rebours(n)`, `paliers_xp()` (infini) et `Carte(lignes)` (parcourable : `(x, y, case)`, sans les murs `#`), avec `yield`.", start: `from itertools import islice\n\n`, sol: `from itertools import islice\n\n\ndef compte_a_rebours(n):\n    for i in range(n, 0, -1):\n        yield i\n    yield "Partez !"\n\n\ndef paliers_xp():\n    palier, pas = 100, 150\n    while True:\n        yield palier\n        palier += pas\n        pas += 50\n\n\nclass Carte:\n    def __init__(self, lignes):\n        self._lignes = lignes\n\n    def __iter__(self):\n        for y, ligne in enumerate(self._lignes):\n            for x, case in enumerate(ligne):\n                if case != "#":\n                    yield x, y, case`, tests: `assert list(compte_a_rebours(3)) == [3, 2, 1, "Partez !"], "compte à rebours"\nassert list(islice(paliers_xp(), 5)) == [100, 250, 450, 700, 1000], "paliers d'XP"\nassert [c for x, y, c in Carte(["#.", "$@"])] == [".", "$", "@"], "les murs sont sautés"\nassert list(Carte(["#.", "$@"])) == [(1, 0, "."), (0, 1, "$"), (1, 1, "@")], "coordonnées (x, y)"`, need: ["yield", "while True"], why: "Les générateurs produisent à la demande ; même infini, paliers_xp ne calcule que ce qu'on lui demande." },
        { t: "py", q: "Écris l'itérateur à la main `Ronde(gardes, tours)` : `__iter__` renvoie `self`, `__next__` donne les gardes dans l'ordre, `tours` fois, puis lève `StopIteration`. Sans `yield`.", start: `class Ronde:\n    def __init__(self, gardes, tours):\n        self.gardes = gardes\n        self.tours = tours\n`, sol: `class Ronde:\n    def __init__(self, gardes, tours):\n        self.gardes = gardes\n        self.tours = tours\n        self._i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self._i >= len(self.gardes) * self.tours:\n            raise StopIteration\n        garde = self.gardes[self._i % len(self.gardes)]\n        self._i += 1\n        return garde`, tests: `assert list(Ronde(["Ana", "Bo"], 2)) == ["Ana", "Bo", "Ana", "Bo"], "deux tours de ronde"\nr = Ronde(["Cyr"], 1)\nassert next(r) == "Cyr", "next donne le premier garde"\ntry:\n    next(r)\nexcept StopIteration:\n    pass\nelse:\n    raise AssertionError("après la ronde : StopIteration")`, need: ["__next__", "StopIteration"], ban: ["yield"], why: "C'est ce que yield fait pour nous : retenir où on en est et lever StopIteration à la fin." },
      ],
    },
    {
      id: "j6b-chain",
      title: "Chain of Responsibility : traiter ou passer",
      learn: [
        "**Pense au service client** : le standardiste répond s'il peut, sinon il passe au technicien, qui passe au chef si besoin.",
        "Avant : `recevoir(coup)` contenait tout : « si coup ≤ 3, le bouclier ; sinon si ≤ 6, l'armure ; sinon Aria encaisse ». Aria perd son bouclier ? Il faut réécrire la fonction.",
        "**Chain of Responsibility** : des **maillons reliés par** `suivant`. Chacun **traite la demande s'il peut, sinon la passe** au suivant. Sans bouclier ? On commence la chaîne à l'armure. Une cape magique ? Un maillon de plus. Aucune ligne à modifier.",
        "Suis `recevoir(5)` : bouclier (5 > 3) → passe → armure (5 ≤ 6) → bloque. Avec 9, la demande va jusqu'au bout : « Aria encaisse ».",
      ],
      code: `class Protection:
    def __init__(self, nom, maxi, suivant=None):
        self.nom = nom
        self.maxi = maxi
        self.suivant = suivant
    def recevoir(self, coup):
        if coup <= self.maxi:
            return f"{self.nom} bloque"
        if self.suivant:                  # sinon : au suivant !
            return self.suivant.recevoir(coup)
        return "Aïe ! Aria encaisse"

armure = Protection("L'armure", 6)
defense = Protection("Le bouclier", 3, armure)
print(defense.recevoir(5))
print(defense.recevoir(2))
print(defense.recevoir(9))`,
      retiens: "Chain : chaque maillon traite s'il peut, sinon passe au suivant ; on recompose la chaîne sans modifier les maillons.",
      keys: [["Chain of Responsibility", "Faire passer une demande le long d'une chaîne de maillons (attribut suivant) : chacun la traite s'il le peut, sinon la transmet."]],
      ex: [
        { t: "qcm", code: `class P:\n    def __init__(self, nom, maxi, suivant=None):\n        self.nom, self.maxi, self.suivant = nom, maxi, suivant\n    def recevoir(self, coup):\n        if coup <= self.maxi:\n            return self.nom\n        if self.suivant:\n            return self.suivant.recevoir(coup)\n        return "encaisse"\n\ncape = P("cape", 10)\nchaine = P("bouclier", 3, P("armure", 6, cape))\nprint(chaine.recevoir(8))`, q: "Prédis l'affichage (on a ajouté une cape en bout de chaîne).", o: ["`bouclier`", "`armure`", "`cape`", "`encaisse`"], a: 2, why: "8 > 3, 8 > 6 : la demande passe jusqu'à la cape (8 ≤ 10), qui bloque." },
        { t: "qcm", q: "« Une attaque passe par le bouclier, puis l'armure, puis l'esquive : le premier qui peut l'arrêter l'arrête. »", o: ["Composite", "Chain of Responsibility", "Decorator", "Observer"], a: 1, why: "Le premier maillon capable de traiter la demande la traite." },
        { t: "qcm", q: "Aria perd son bouclier. Comment adapter la défense ?", o: ["Réécrire recevoir", "Recomposer la chaîne : defense = armure", "Ajouter un if", "Supprimer la classe Protection"], a: 1, why: "On change l'assemblage, pas le code des maillons." },
      ],
    },
    {
      id: "j6b-chain-fiche",
      title: "Fiche · Chain of Responsibility",
      learn: [
        "**En une phrase** : une demande passe de maillon en maillon ; chacun la traite s'il peut, sinon la transmet. **Quand ?** Plusieurs objets peuvent traiter une demande, on ne sait pas d'avance lequel, et l'ordre doit pouvoir changer. **Le reconnaître** : un attribut `suivant` et `return self.suivant.traiter(…)`.",
        "**Attention** : prévois **le bout de la chaîne**. Si personne ne traite, il faut une réponse claire, pas un `None` silencieux.",
        "Tu en croiseras : les **middlewares** des frameworks web (chacun reçoit la requête, la traite ou la passe), la remontée des exceptions, les événements du navigateur. Le client n'appelle que **le premier** maillon.",
      ],
      retiens: "Chain : un attribut suivant, return self.suivant.traiter(…), et toujours une réponse claire en bout de chaîne.",
      ex: [
        { t: "qcm", q: "Révision Q6 · Les middlewares d'un framework web sont un exemple de…", o: ["Chain of Responsibility", "Prototype", "Facade", "Iterator"], a: 0, why: "Chaque middleware traite la requête ou la passe au suivant." },
        { t: "qcm", q: "Quel piège la fiche signale-t-elle ?", o: ["Une chaîne trop courte", "Oublier le bout de la chaîne : si personne ne traite, renvoyer None en silence", "Utiliser l'héritage", "Avoir plus de trois maillons"], a: 1, why: "Il faut une réponse claire quand aucun maillon ne peut traiter." },
        { t: "qcm", q: "Quel objet le client appelle-t-il dans une Chain of Responsibility ?", o: ["Tous les maillons", "Le dernier maillon", "Seulement le premier maillon", "Aucun"], a: 2, why: "Le client ne connaît que le premier : la chaîne fait le reste." },
      ],
    },
    {
      id: "j6b-doleances",
      title: "Entraînement 6 · Chain : les doléances du royaume",
      learn: [
        "Entraînement ★★☆ (`exercices/ex6_chaine_requetes.py`). `Responsable(suivant=None)` : `traiter(requete)` traite ou transmet. `Garde` (gravité ≤ 2), `Capitaine` (≤ 5), `Roi` (≤ 8) **ne donnent que leur limite** : toute la logique est dans la mère. Au-delà : « Personne ne peut traiter : … ».",
        "Bonus : un `Espion` qui note tout ce qui passe et transmet toujours.",
        "Résultat attendu : `Capitaine traite : Vol au marché` (gravité 4) et `Personne ne peut traiter : Fin du monde` (gravité 10).",
      ],
      code: `chaine = Garde(Capitaine(Roi()))
print(chaine.traiter(Requete("Vol au marché", 4)))   # Capitaine traite : Vol au marché
print(chaine.traiter(Requete("Fin du monde", 10)))   # Personne ne peut traiter : Fin du monde`,
      brut: true,
      retiens: "Toute la logique dans la mère, une limite par fille : la chaîne se compose à l'assemblage.",
      ex: [
        { t: "py", q: "Écris `Responsable(suivant=None)` avec `traiter(requete)`, puis `Garde` (2), `Capitaine` (5), `Roi` (8) qui ne définissent que leur `limite`, et le bonus `Espion(suivant)` qui note chaque sujet dans `self.notes` et transmet toujours.", start: `class Requete:\n    def __init__(self, sujet, gravite):\n        self.sujet, self.gravite = sujet, gravite\n\n`, sol: `class Requete:\n    def __init__(self, sujet, gravite):\n        self.sujet, self.gravite = sujet, gravite\n\n\nclass Responsable:\n    limite = 0\n\n    def __init__(self, suivant=None):\n        self.suivant = suivant\n\n    def traiter(self, requete):\n        if requete.gravite <= self.limite:\n            return f"{type(self).__name__} traite : {requete.sujet}"\n        if self.suivant is not None:\n            return self.suivant.traiter(requete)\n        return f"Personne ne peut traiter : {requete.sujet}"\n\n\nclass Garde(Responsable):\n    limite = 2\n\n\nclass Capitaine(Responsable):\n    limite = 5\n\n\nclass Roi(Responsable):\n    limite = 8\n\n\nclass Espion(Responsable):\n    def __init__(self, suivant=None):\n        super().__init__(suivant)\n        self.notes = []\n\n    def traiter(self, requete):\n        self.notes.append(requete.sujet)\n        return self.suivant.traiter(requete)`, tests: `chaine = Garde(Capitaine(Roi()))\nassert chaine.traiter(Requete("Vol au marché", 4)) == "Capitaine traite : Vol au marché", "gravité 4 : le capitaine"\nassert chaine.traiter(Requete("Fin du monde", 10)) == "Personne ne peut traiter : Fin du monde", "bout de chaîne"\nassert chaine.traiter(Requete("Chat perdu", 1)) == "Garde traite : Chat perdu", "gravité 1 : le garde"\nassert chaine.traiter(Requete("Dragon", 8)) == "Roi traite : Dragon", "gravité 8 : le roi"\nassert "traiter" not in vars(Garde) and "traiter" not in vars(Roi), "les filles ne définissent que leur limite"\nespion = Espion(Garde(Roi()))\nespion.traiter(Requete("Complot", 7))\nassert espion.notes == ["Complot"] and espion.traiter(Requete("Rumeur", 1)) == "Garde traite : Rumeur", "l'espion note et transmet"`, need: ["self.suivant.traiter(requete)"], why: "La mère porte tout le mécanisme ; chaque maillon n'est qu'une limite." },
        { t: "qcm", q: "Pourquoi le message affiche-t-il « Capitaine » sans que la classe `Capitaine` écrive de méthode ?", o: ["Parce que le nom est passé en paramètre", "Parce que traiter, écrit dans la mère, utilise le nom de la classe de self (type(self).__name__)", "Parce que Python devine", "Parce que Capitaine est un Singleton"], a: 1, why: "self est un Capitaine même si le code vient de Responsable : le polymorphisme fait le reste." },
      ],
    },
    {
      id: "j6b-reconnaitre",
      title: "Reconnaître les 7 dans du code",
      learn: [
        "Au contrôle (partie B), on te montre un extrait de code : cherche **l'indice**, puis justifie en une phrase.",
        "**Strategy** : `self.style.degats()` et `aria.style = Magie()` (une façon de faire qu'on change de l'extérieur). **State** : `self.etat.debut_de_tour(self)` et `heros.etat = Normal()` écrit dans un état. **Observer** : une liste d'abonnés et `for a in self.abonnes: a.notifier(…)`. **Command** : `executer()` / `annuler()` et `self.pile.pop()`.",
        "**Template Method** : la mère, dans `jouer()`, appelle `self.accomplir()`. **Iterator** : `def __iter__(self): … yield`. **Chain** : `return self.suivant.recevoir(coup)`. Pour Strategy et State, la question qui tranche : « qui décide du changement ? »",
      ],
      retiens: "Chaque pattern a ses indices dans le code : style.degats(), etat = Normal(), boucle sur abonnes, pile.pop(), self.accomplir(), yield, self.suivant.",
      ex: [
        { t: "qcm", q: "Extrait : `ecouter(f)` fait `self.ecouteurs.append(f)`, et `victoire(nom)` fait `for f in list(self.ecouteurs): f(nom)`. Quel pattern reconnais-tu ?", o: ["Command", "Observer", "Chain of Responsibility", "Iterator"], a: 1, why: "Une liste d'abonnés (ici des fonctions), et une boucle qui les prévient tous : Observer." },
        { t: "qcm", q: "« Quand le héros monte de niveau, l'interface, les sons et les statistiques doivent tous réagir. »", o: ["Command", "Observer", "State", "Template Method"], a: 1, why: "Un événement, plusieurs réactions dont la liste peut changer." },
        { t: "qcm", q: "Indice dans le code : `return self.suivant.valider(demande)`. Pattern ?", o: ["Composite", "Chain of Responsibility", "Decorator", "Strategy"], a: 1, why: "Un attribut suivant et une transmission de la demande : la chaîne." },
        { t: "qcm", q: "Indice dans le code : `self.etat = Publiee()` écrit dans la classe `Brouillon`. Pattern ?", o: ["Strategy", "State", "Prototype", "Factory Method"], a: 1, why: "C'est l'état lui-même qui choisit le suivant : State." },
      ],
    },
    {
      id: "j6b-carte-18",
      title: "Les 18 patterns du module, sur une seule carte",
      learn: [
        "**Création** (qui fabrique ?) : fabrique simple (créer selon un nom), Factory Method (la sous-classe choisit), Abstract Factory (une famille assortie), Builder (pas à pas), Prototype (cloner un modèle), Singleton (un seul objet, avec méfiance).",
        "**Structure** (comment assembler ?) : Adapter (traduire), Decorator (empiler des options), Composite (un groupe = un élément), Proxy (contrôler l'accès), Facade (simplifier), Bridge (deux choses qui varient).",
        "**Comportement** (qui fait quoi ?) : Strategy (une façon de faire interchangeable), State (l'état décide), Observer (prévenir des abonnés), Command (une action annulable), Template Method (déroulé fixe, étapes libres), Iterator (parcourir), Chain (traiter ou passer). Moins de 6 au quiz ? Relis les 7 fiches.",
      ],
      retiens: "18 patterns, 3 familles : 6 de création, 6 de structure, 7 de comportement (dont Iterator et Chain).",
      ex: [
        { t: "qcm", q: "À quelle famille appartient Bridge ?", o: ["Création", "Structure", "Comportement", "Aucune"], a: 1, why: "Bridge relie deux hiérarchies par composition : c'est un assemblage." },
        { t: "qcm", q: "« Action = objet annulable » résume…", o: ["Strategy", "Command", "Prototype", "Proxy"], a: 1, why: "C'est la ligne de Command sur la carte des 18." },
        { t: "qcm", q: "« Groupe = élément » résume…", o: ["Composite", "Facade", "Iterator", "Abstract Factory"], a: 0, why: "Le groupe a la même interface que l'élément seul." },
        { t: "qcm", q: "Lequel est un pattern de création ?", o: ["Template Method", "Prototype", "Proxy", "Observer"], a: 1, why: "Prototype crée un objet en clonant un modèle." },
      ],
    },
    {
      id: "j6b-quete",
      title: "Quête 6 et point d'étape du projet",
      learn: [
        "**Quête 6 · Un moteur qui réagit** : **1.** State (`Empoisonne`, `Etourdi`) ; **2.** Strategy (les IA des monstres : `Prudente`, `Venimeuse`, `Ecrasante`, `Imprevisible`) ; **3.** Observer (`BusEvenements`, `Journal`, `ChasseurDeSucces`) ; **4.** Command (`Enchanter`, `BoirePotion`, l'`Historique`) ; **5.** Template Method (`Rencontre.jouer()` : `Duel`, `Embuscade`, `Entrainement`) ; **6.** Iterator (`Donjon`, un générateur de salles).",
        "La seule vraie nouveauté : le **bus d'événements**, un Observer où l'on s'abonne à **un nom d'événement** : `bus.abonner(\"victoire\", f)`, puis `bus.publier(…)`. Défi parfait : ajouter des statistiques **sans modifier une ligne du moteur**.",
        "**Point d'étape du projet** (10 min par binôme) : une démo jouable, le diagramme à jour, tes 4 patterns (où, et surtout **pourquoi**), et `python -m pytest` en direct. **Rendu : vendredi 11 décembre** (code, tests, README avec Mermaid, rapport). Retard : −2 points par jour.",
      ],
      retiens: "Le bus d'événements est un Observer par nom d'événement ; ajouter une réaction ne modifie aucune ligne du moteur.",
      ex: [
        { t: "py", q: "Écris le `BusEvenements` de la quête : `abonner(evenement, fonction)` range la fonction sous ce nom, `publier(evenement, donnee)` appelle toutes les fonctions abonnées à cet événement (en parcourant une copie). Un événement sans abonné ne fait rien.", start: `class BusEvenements:\n    pass\n`, sol: `class BusEvenements:\n    def __init__(self):\n        self._abonnes = {}\n\n    def abonner(self, evenement, fonction):\n        self._abonnes.setdefault(evenement, []).append(fonction)\n\n    def publier(self, evenement, donnee):\n        for fonction in list(self._abonnes.get(evenement, [])):\n            fonction(donnee)`, tests: `bus = BusEvenements()\nvus, succes = [], []\nbus.abonner("victoire", vus.append)\nbus.abonner("victoire", lambda nom: succes.append("Premier sang : " + nom))\nbus.abonner("defaite", lambda nom: vus.append("perdu"))\nbus.publier("victoire", "Aria")\nassert vus == ["Aria"] and succes == ["Premier sang : Aria"], "les deux abonnés à victoire réagissent"\nbus.publier("tresor", "or")\nassert vus == ["Aria"], "un événement sans abonné ne fait rien"`, need: ["list("], why: "Le moteur publie des événements ; journal, succès et statistiques s'y abonnent sans qu'on modifie le moteur." },
        { t: "qcm", q: "Défi « Statistiques » : un nouvel observateur (dégâts totaux, nombre de tours, meilleur coup). Combien de lignes du moteur modifier ?", o: ["Zéro", "Une par statistique", "Tout le combat", "Celles de Rencontre"], a: 0, why: "C'est la meilleure démonstration d'Observer : on s'abonne au bus, sans toucher au moteur." },
        { t: "qcm", q: "Défi « MacroCommande » : une commande qui contient des commandes et s'annule d'un seul coup. Quels patterns combine-t-elle ?", o: ["Singleton et Builder", "Composite et Command", "Adapter et Facade", "State et Strategy"], a: 1, why: "Un groupe de commandes qui a la même interface qu'une commande : Composite + Command." },
        { t: "qcm", q: "Au point d'étape du projet, qu'est-ce qui compte le plus pour les patterns ?", o: ["Leur nombre", "Savoir dire où ils sont et surtout POURQUOI, chacun justifié en une phrase", "Qu'ils viennent tous du jour 6", "Qu'ils soient copiés du cours"], a: 1, why: "Les patterns doivent être justifiés, pas récités." },
      ],
    },
  ],
});
