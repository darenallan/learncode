/* Jour 6 (1/2) · « Jour 6 - Patterns comportementauxx.pptx », révision du jour 5 et parties 01 à 03 :
   les trois familles, Strategy (styles de combat), State (sommeil, poison), Strategy ou State,
   Observer (la chaîne et ses abonnés), avec les fiches et les entraînements 1 à 3
   (exercices/ex1 à ex3 : règles reprises des diapositives, compléments précisés). */
COURS.day("poo", {
  id: "j6a",
  label: "Jour 6 (1/2)",
  title: "Strategy, State et Observer",
  summary: "Les patterns comportementaux répartissent le travail entre objets. Strategy rend une façon de faire interchangeable ; State laisse l'état décider du comportement et du suivant ; Observer prévient tous les abonnés sans les connaître.",
  bricks: [
    {
      id: "j6a-familles",
      title: "Trois familles, trois questions",
      learn: [
        "Jour 4 · **Création** : qui fabrique les objets ? (Factory, Builder, Prototype, Singleton…). Jour 5 · **Structure** : comment assembler les objets ? (Adapter, Decorator, Composite, Facade…). Aujourd'hui · **Comportement** : **qui fait quoi, et qui prévient qui ?** (Strategy, State, Observer, Command…).",
        "Un pattern comportemental **répartit le travail** entre plusieurs objets : chacun garde **une seule responsabilité** (SRP, jour 3), et le pattern organise la façon dont ils collaborent.",
        "**4 à maîtriser** (savoir les coder) : Strategy, State, Observer, Command. **3 à reconnaître** (les identifier dans un extrait et justifier en une phrase) : Template Method, Iterator, Chain of Responsibility. Chaque pattern suit la même recette : le problème, l'idée, le code en deux étapes, la fiche, puis un entraînement.",
      ],
      retiens: "Comportement = qui fait quoi, qui prévient qui. À maîtriser : Strategy, State, Observer, Command ; à reconnaître : Template Method, Iterator, Chain.",
      ex: [
        { t: "qcm", q: "Révision du jour 5 · « Le jeu doit appeler l'API de scores d'un partenaire, dont les méthodes ne ressemblent pas aux nôtres. »", o: ["Facade", "Adapter", "Decorator", "Composite"], a: 1, why: "On traduit une interface étrangère : Adapter." },
        { t: "qcm", q: "Révision · « Le biome volcan crée toujours ensemble salamandre, parchemin de lave et décor. »", o: ["Builder", "Abstract Factory", "Composite", "Facade"], a: 1, why: "Une famille d'objets cohérents : Abstract Factory." },
        { t: "qcm", q: "Lequel de ces patterns est seulement « à reconnaître » (pas à coder au contrôle) ?", o: ["Strategy", "Observer", "Chain of Responsibility", "Command"], a: 2, why: "Template Method, Iterator et Chain sont à reconnaître ; les quatre autres à maîtriser." },
        { t: "fill", q: "La question de la famille comportement : « qui fait quoi, et qui ___ qui ? »", a: ["prévient", "previent"], why: "Observer en est l'exemple type : prévenir des abonnés." },
      ],
    },
    {
      id: "j6a-strategy-probleme",
      title: "Strategy : un if par style",
      learn: [
        "Aria peut se battre à l'épée, à l'arc ou à la magie, et **changer de style en plein combat**. Première idée : un attribut texte `self.style = \"épée\"` et des `if self.style == \"épée\": … elif \"arc\": … elif \"magie\": …` dans `attaquer()`.",
        "Ce qui coince : **1.** un nouveau style (lance, poings…) oblige à **rouvrir `Heros`** et rallonger le if ; **2.** `Heros` fait **deux métiers** : être un héros et connaître toutes les techniques de combat ; **3.** une faute de frappe (`\"epee\"` sans accent) et le programme plante, **loin de l'erreur**.",
        "Ce code fonctionne : le problème n'est pas un bug, c'est ce qui arrivera quand le jeu grandira. C'est le **principe ouvert/fermé** du jour 3 : ajouter un style ne devrait pas obliger à modifier `Heros`.",
      ],
      code: `class Heros:
    def __init__(self, nom, style):
        self.nom = nom
        self.style = style        # "épée", "arc" ou "magie"
    def attaquer(self):
        if self.style == "épée":
            degats = 8
        elif self.style == "arc":
            degats = 5 * 2        # deux flèches
        elif self.style == "magie":
            degats = 12
        print(f"{self.nom} inflige {degats} dégâts")

Heros("Aria", "epee").attaquer()   # faute de frappe…`,
      codeErr: true,
      retiens: "Un if par « façon de faire » : chaque nouveau style rouvre la classe, et une chaîne mal tapée plante loin de l'erreur.",
      ex: [
        { t: "qcm", q: "Dans l'exemple, `Heros(\"Aria\", \"epee\").attaquer()` lève une erreur. Laquelle, et pourquoi ?", o: ["TypeError : mauvais nombre d'arguments", "UnboundLocalError : aucune branche ne correspond, degats n'est jamais défini", "KeyError : style inconnu", "Aucune erreur"], a: 1, why: "« epee » sans accent ne correspond à aucun if : degats n'existe pas au moment du print. Le plantage arrive loin de la faute de frappe." },
        { t: "qcm", q: "Quel principe du jour 3 ce code viole-t-il quand on ajoute un style ?", o: ["Liskov", "Ouvert/fermé", "Déméter", "Ségrégation des interfaces"], a: 1, why: "Ajouter la lance oblige à modifier Heros au lieu de l'étendre." },
      ],
    },
    {
      id: "j6a-strategy-code",
      title: "Strategy : une classe par style, le héros délègue",
      learn: [
        "Analogie : **le GPS**. Même destination, mais vous choisissez le mode (voiture, vélo, à pied) ; chaque mode calcule le trajet à sa façon. Le GPS ne contient aucun « si vélo… » : il demande juste « calcule-moi le trajet » au mode choisi.",
        "**1. Une classe par style** (`Epee`, `Arc`, `Magie`), toutes avec la **même méthode `degats()`** : c'est le contrat commun. Pas besoin d'héritage en Python (duck typing) ; une classe mère abstraite `Style` est possible mais facultative. Ajouter la lance = une 4e classe, rien d'autre ne bouge.",
        "**2. Le héros délègue** : il **reçoit un objet-style**, `attaquer()` appelle `self.style.degats()` (plus aucun if), et **changer de style = changer un attribut** : `aria.style = Magie()`. Point clé : **c'est le code extérieur qui choisit la stratégie** (la grande différence avec State).",
      ],
      code: `class Epee:                  # (1) une classe par style
    def degats(self):        # (2) la même méthode partout
        return 8

class Arc:
    def degats(self):
        return 5 * 2         # deux flèches

class Magie:
    def degats(self):
        return 12

class Heros:
    def __init__(self, nom, style):
        self.nom = nom
        self.style = style                  # il reçoit un objet-style
    def attaquer(self):
        degats = self.style.degats()        # il délègue
        print(f"{self.nom} inflige {degats} dégâts")

aria = Heros("Aria", Epee())
aria.attaquer()
aria.style = Magie()                        # changement à la volée
aria.attaquer()`,
      retiens: "Strategy : chaque façon de faire devient un petit objet ; le héros en garde un, lui délègue, et le code extérieur peut le remplacer.",
      keys: [["Strategy", "Rendre un algorithme interchangeable : on le met dans un objet à part, et l'objet principal lui délègue (self.style.degats())."]],
      ex: [
        { t: "qcm", code: `class Epee:\n    def degats(self):\n        return 8\n\nclass Arc:\n    def degats(self):\n        return 5 * 2\n\nclass Heros:\n    def __init__(self, style):\n        self.style = style\n    def attaquer(self):\n        return self.style.degats()\n\naria = Heros(Epee())\ntotal = aria.attaquer()\naria.style = Arc()\ntotal += aria.attaquer()\nprint(total)`, q: "Prédis l'affichage.", o: ["`16`", "`18`", "`20`", "`8`"], a: 1, why: "8 à l'épée, puis 10 à l'arc après le changement de style : 18." },
        { t: "qcm", q: "Dans Strategy, qui choisit (et change) la stratégie ?", o: ["La stratégie elle-même", "Le code extérieur qui utilise l'objet", "Un Singleton", "Python automatiquement"], a: 1, why: "aria.style = Magie() est écrit par le code qui utilise le héros." },
        { t: "py", q: "Écris les styles `Epee` (8), `Arc` (`5 * 2`), `Magie` (12) et `Lance` (9), chacun avec `degats()`, et `Heros(nom, style)` dont `attaquer()` renvoie `\"<nom> inflige <degats> dégâts\"` sans aucun if.", start: `class Heros:\n    def __init__(self, nom, style):\n        self.nom = nom\n        self.style = style\n\n    def attaquer(self):\n        if self.style == "épée":\n            degats = 8\n        elif self.style == "arc":\n            degats = 10\n        else:\n            degats = 12\n        return f"{self.nom} inflige {degats} dégâts"\n`, sol: `class Epee:\n    def degats(self):\n        return 8\n\n\nclass Arc:\n    def degats(self):\n        return 5 * 2\n\n\nclass Magie:\n    def degats(self):\n        return 12\n\n\nclass Lance:\n    def degats(self):\n        return 9\n\n\nclass Heros:\n    def __init__(self, nom, style):\n        self.nom = nom\n        self.style = style\n\n    def attaquer(self):\n        return f"{self.nom} inflige {self.style.degats()} dégâts"`, tests: `aria = Heros("Aria", Epee())\nassert aria.attaquer() == "Aria inflige 8 dégâts", "épée : 8"\naria.style = Magie()\nassert aria.attaquer() == "Aria inflige 12 dégâts", "changement de style à la volée"\nassert Heros("Lyra", Arc()).attaquer() == "Lyra inflige 10 dégâts", "arc : 10"\nassert Heros("Borin", Lance()).attaquer() == "Borin inflige 9 dégâts", "lance : 9"`, ban: ["if ", "elif"], why: "Ajouter la lance n'a demandé qu'une classe : Heros est fermé à la modification." },
      ],
    },
    {
      id: "j6a-strategy-fiche",
      title: "Fiche · Strategy",
      learn: [
        "**En une phrase** : rendre un algorithme interchangeable ; on le met dans un objet à part, et l'objet principal lui délègue. **Quand ?** Une même action peut se faire de plusieurs façons, et on veut choisir (ou changer) la façon. **Le reconnaître** : un attribut qui contient « une façon de faire » et une méthode qui l'appelle : `self.style.degats()`.",
        "**Attention** : deux cas qui ne bougeront jamais ? Un simple if suffit ; le pattern se mérite (YAGNI). **Déjà dans Python** : `sorted(heros, key=lambda h: h.pv)` : `key` est une stratégie ! Une simple fonction peut jouer ce rôle.",
        "**Les rôles** : **Contexte** (`Heros`, utilise une stratégie) ; **Stratégie** (le contrat : `degats()`) ; **Concrètes** (`Epee`, `Arc`, `Magie`). En UML : `Heros` → «interface» `Style` (+ `degats()`) ← `Epee · Arc · Magie`.",
      ],
      retiens: "Strategy : contexte + contrat + stratégies concrètes ; en Python, une simple fonction (key=) peut être une stratégie.",
      keys: [["Contexte (Strategy)", "L'objet qui utilise une stratégie et lui délègue le travail (Heros, Poste)."]],
      ex: [
        { t: "qcm", q: "Révision Q8 · `sorted(heros, key=lambda h: h.niveau)` : `key` est…", o: ["un Observer", "une Strategy", "un Iterator", "une Command"], a: 1, why: "Le critère de tri est une « façon de faire » passée en paramètre." },
        { t: "qcm", q: "Dans Strategy, quel est le rôle de `Heros` ?", o: ["Stratégie concrète", "Contexte : il utilise une stratégie et lui délègue", "Contrat", "Invocateur"], a: 1, why: "Le contexte garde une stratégie et l'appelle ; les concrètes (Epee…) font le calcul." },
        { t: "qcm", q: "Un jeu a deux niveaux de difficulté qui ne changeront jamais. Faut-il un Strategy ?", o: ["Oui, toujours", "Non : un simple if suffit, le pattern se mérite (YAGNI)", "Oui, avec un Singleton", "Non, il faut un State"], a: 1, why: "C'est la ligne « Attention » de la fiche." },
      ],
    },
    {
      id: "j6a-poste",
      title: "Entraînement 1 · Strategy : la poste du royaume",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex1_strategy_poste.py`). Trois modes de livraison : **Pigeon** (2 + 0,5 par kg, **refuse au-delà de 1 kg**), **Cheval** (5 + 0,1 par km), **Dragon** (50, accepte tout). Indice : `Poste` = `Heros`, un mode de livraison = un style ; chaque mode a `accepte(colis)` et `prix(colis)`.",
        "`Poste(strategie)` : `envoyer(colis)` affiche le prix (`\"Lettre : 2.10 pièces\"`) ; `changer_mode(strategie)` change de mode. `le_moins_cher(colis, modes)` : le **nom** du mode le moins cher qui **ACCEPTE** le colis. Bonus : une simple fonction doit aussi pouvoir servir de stratégie.",
        "Résultat attendu pour `Colis(\"Lettre\", 0.2, 30)` : `Lettre : 2.10 pièces` au pigeon, `Lettre : 8.00 pièces` à cheval. Le message d'un refus n'est pas dans le support ; on fixe `\"<nom> : refusé par <mode>\"`.",
      ],
      code: `lettre = Colis("Lettre", 0.2, 30)
poste = Poste(Pigeon())
print(poste.envoyer(lettre))     # Lettre : 2.10 pièces
poste.changer_mode(Cheval())
print(poste.envoyer(lettre))     # Lettre : 8.00 pièces`,
      brut: true,
      retiens: "La poste ne connaît que accepte() et prix() : changer de mode = changer d'objet.",
      ex: [
        { t: "py", q: "Écris `Pigeon`, `Cheval`, `Dragon` (attribut `nom`, méthodes `accepte(colis)` et `prix(colis)`), `Poste(strategie)` avec `envoyer(colis)` et `changer_mode(strategie)`, et `le_moins_cher(colis, modes)`.", start: `class Colis:\n    def __init__(self, nom, poids, distance):\n        self.nom, self.poids, self.distance = nom, poids, distance\n\n`, sol: `class Colis:\n    def __init__(self, nom, poids, distance):\n        self.nom, self.poids, self.distance = nom, poids, distance\n\n\nclass Pigeon:\n    nom = "Pigeon"\n\n    def accepte(self, colis):\n        return colis.poids <= 1\n\n    def prix(self, colis):\n        return 2 + 0.5 * colis.poids\n\n\nclass Cheval:\n    nom = "Cheval"\n\n    def accepte(self, colis):\n        return True\n\n    def prix(self, colis):\n        return 5 + 0.1 * colis.distance\n\n\nclass Dragon:\n    nom = "Dragon"\n\n    def accepte(self, colis):\n        return True\n\n    def prix(self, colis):\n        return 50\n\n\nclass Poste:\n    def __init__(self, strategie):\n        self.strategie = strategie\n\n    def changer_mode(self, strategie):\n        self.strategie = strategie\n\n    def envoyer(self, colis):\n        if not self.strategie.accepte(colis):\n            return f"{colis.nom} : refusé par {self.strategie.nom}"\n        return f"{colis.nom} : {self.strategie.prix(colis):.2f} pièces"\n\n\ndef le_moins_cher(colis, modes):\n    possibles = [m for m in modes if m.accepte(colis)]\n    return min(possibles, key=lambda m: m.prix(colis)).nom`, tests: `lettre = Colis("Lettre", 0.2, 30)\nposte = Poste(Pigeon())\nassert poste.envoyer(lettre) == "Lettre : 2.10 pièces", "pigeon : 2.10"\nposte.changer_mode(Cheval())\nassert poste.envoyer(lettre) == "Lettre : 8.00 pièces", "cheval : 8.00"\nenclume = Colis("Enclume", 5, 100)\nassert Poste(Pigeon()).envoyer(enclume) == "Enclume : refusé par Pigeon", "le pigeon refuse plus de 1 kg"\nmodes = [Pigeon(), Cheval(), Dragon()]\nassert le_moins_cher(lettre, modes) == "Pigeon", "lettre : le pigeon"\nassert le_moins_cher(enclume, modes) == "Cheval", "enclume : 15 à cheval contre 50 en dragon"`, need: ["self.strategie.prix(colis)"], why: "La poste délègue prix et acceptation ; le_moins_cher compare des stratégies interchangeables." },
        { t: "qcm", q: "Bonus · Pour qu'une simple fonction serve de stratégie de prix, que doit faire la poste ?", o: ["Hériter de la fonction", "Appeler strategie(colis) : en Python, une fonction est un objet qu'on peut passer et appeler", "Utiliser un Singleton", "C'est impossible"], a: 1, why: "C'est la note du corrigé : la poste appelle alors strategie(colis)." },
      ],
    },
    {
      id: "j6a-state-probleme",
      title: "State : des if sur l'état",
      learn: [
        "Un sort peut **endormir** Aria (elle passe son tour, puis se réveille) ou l'**empoisonner** (−3 PV par tour). Ce qu'elle fait dépend de son **état du moment**. Version naïve : `self.etat = \"normal\"` et `if self.etat == \"normal\": … elif \"empoisonné\": … elif \"endormi\": … self.etat = \"normal\"`.",
        "Ce qui coince : **1.** le même if revient dans `attaquer()`, `afficher()`, `se_soigner()`… **un nouvel état (« gelé ») = modifier toutes ces méthodes** ; **2.** les **règles de passage** (« endormi → normal ») sont cachées au milieu des if ; **3.** les **données d'un état** (tours de poison restants…) s'entassent dans `Heros`.",
        "Dans le code, State ressemble beaucoup à Strategy. Gardez la question en tête : **quelle est la différence ?**",
      ],
      code: `class Heros:
    def __init__(self, nom):
        self.nom = nom
        self.pv = 30
        self.etat = "normal"
    def debut_de_tour(self):
        if self.etat == "normal":
            print(f"{self.nom} est en forme")
        elif self.etat == "empoisonné":
            self.pv -= 3
            print(f"{self.nom} perd 3 PV")
        elif self.etat == "endormi":
            print(f"{self.nom} dort… et se réveille")
            self.etat = "normal"

aria = Heros("Aria")
aria.etat = "endormi"
aria.debut_de_tour()
aria.debut_de_tour()`,
      retiens: "Des if sur l'état répétés dans chaque méthode, des transitions cachées, des données d'état entassées : le signal du pattern State.",
      ex: [
        { t: "qcm", q: "On ajoute l'état « gelé ». Combien de méthodes faut-il modifier dans la version naïve ?", o: ["Une seule", "Toutes celles qui testent self.etat", "Aucune", "Seulement __init__"], a: 1, why: "C'est la réponse du prof : chaque méthode qui teste l'état doit être rouverte." },
        { t: "qcm", q: "Dans la version naïve, où se trouve la règle « endormi → normal » ?", o: ["Dans une classe dédiée", "Cachée au milieu d'un if de debut_de_tour", "Dans un fichier de configuration", "Nulle part"], a: 1, why: "Les règles de passage sont noyées dans les branches : difficile de les voir et de les tester." },
      ],
    },
    {
      id: "j6a-state-code",
      title: "State : une classe par état, l'état choisit la suite",
      learn: [
        "Analogie : **le téléphone**. Verrouillé, le bouton affiche l'écran de code ; déverrouillé, il ouvre l'appli : même bouton, effet différent. Et personne ne lui dit de se verrouiller : au bout de 30 s, **il change d'état tout seul**.",
        "**1. Une classe par état** (`Normal`, `Empoisonne`, `Endormi`), toutes avec la même méthode `debut_de_tour(heros)` ; l'état **reçoit le héros** pour agir sur lui (retirer des PV, changer son état). **La transition est dans l'état** : `Endormi` fait `heros.etat = Normal()` ; les états se connaissent entre eux.",
        "**2. Le héros délègue à son état** : il démarre en `Normal()`, et `debut_de_tour()` fait `self.etat.debut_de_tour(self)` (plus un seul if ; il se passe lui-même). Personne n'a remis l'état à Normal à la main : c'est `Endormi` qui l'a fait.",
      ],
      code: `class Normal:
    def debut_de_tour(self, heros):        # même méthode partout
        print(f"{heros.nom} est en forme")

class Empoisonne:
    def debut_de_tour(self, heros):        # reçoit le héros
        heros.pv -= 3
        print(f"{heros.nom} perd 3 PV")

class Endormi:
    def debut_de_tour(self, heros):
        print(f"{heros.nom} dort… et se réveille")
        heros.etat = Normal()              # l'état choisit la suite

class Heros:
    def __init__(self, nom):
        self.nom = nom
        self.pv = 30
        self.etat = Normal()               # on démarre « normal »
    def debut_de_tour(self):
        self.etat.debut_de_tour(self)      # délègue à l'état

aria = Heros("Aria")
aria.etat = Endormi()                      # un sort de sommeil !
aria.debut_de_tour()
aria.debut_de_tour()                       # déjà réveillée`,
      retiens: "State : une classe par état ; l'objet délègue à son état courant, et ce sont les états qui décident de passer au suivant.",
      keys: [["State", "Une classe par état ; l'objet délègue à son état courant, et les états eux-mêmes remplacent l'état (heros.etat = Normal())."]],
      ex: [
        { t: "qcm", code: `class Normal:\n    def tour(self, h):\n        return "en forme"\n\nclass Endormi:\n    def tour(self, h):\n        h.etat = Normal()\n        return "dort"\n\nclass Heros:\n    def __init__(self):\n        self.etat = Endormi()\n    def tour(self):\n        return self.etat.tour(self)\n\na = Heros()\nprint(a.tour(), a.tour(), a.tour())`, q: "Prédis l'affichage.", o: ["`dort dort dort`", "`dort en forme en forme`", "`en forme en forme en forme`", "`dort en forme dort`"], a: 1, why: "Au 1er tour, Endormi répond puis remplace l'état par Normal ; ensuite, c'est Normal qui répond." },
        { t: "qcm", q: "Pourquoi l'état reçoit-il le héros en paramètre (`debut_de_tour(self, heros)`) ?", o: ["Pour l'afficher", "Pour agir sur lui : retirer des PV, changer son état", "Parce que Python l'exige", "Pour le copier"], a: 1, why: "L'état doit pouvoir modifier le contexte, y compris remplacer heros.etat." },
        { t: "py", q: "Ajoute l'état `Empoisonne(tours)` : à chaque `debut_de_tour(heros)`, le héros perd 3 PV ; quand les tours sont épuisés, l'état remet `heros.etat = Normal()` lui-même. `Heros` délègue sans aucun if.", start: `class Normal:\n    def debut_de_tour(self, heros):\n        pass\n\n\nclass Heros:\n    def __init__(self, nom):\n        self.nom = nom\n        self.pv = 30\n        self.etat = Normal()\n\n    def debut_de_tour(self):\n        self.etat.debut_de_tour(self)\n`, sol: `class Normal:\n    def debut_de_tour(self, heros):\n        pass\n\n\nclass Empoisonne:\n    def __init__(self, tours):\n        self.tours = tours\n\n    def debut_de_tour(self, heros):\n        heros.pv -= 3\n        self.tours -= 1\n        if self.tours == 0:\n            heros.etat = Normal()\n\n\nclass Heros:\n    def __init__(self, nom):\n        self.nom = nom\n        self.pv = 30\n        self.etat = Normal()\n\n    def debut_de_tour(self):\n        self.etat.debut_de_tour(self)`, tests: `aria = Heros("Aria")\naria.etat = Empoisonne(2)\naria.debut_de_tour()\nassert aria.pv == 27 and isinstance(aria.etat, Empoisonne), "1er tour : -3, toujours empoisonnée"\naria.debut_de_tour()\nassert aria.pv == 24 and isinstance(aria.etat, Normal), "2e tour : -3, puis guérie par l'état lui-même"\naria.debut_de_tour()\nassert aria.pv == 24, "en état normal, plus de perte"`, need: ["heros.etat = Normal()"], why: "Les tours restants vivent dans l'état, et c'est lui qui décide de la transition." },
      ],
    },
    {
      id: "j6a-strategy-ou-state",
      title: "Strategy ou State ? Presque le même code",
      learn: [
        "**Strategy** : `aria.style = Magie()` ; **qui décide du changement ?** le **code extérieur** qui utilise l'objet. Les classes se connaissent ? **Non** : `Epee` ignore `Magie`. Exemples : critère de tri (`key=`), mode de paiement, IA d'un monstre.",
        "**State** : `heros.etat = Normal()` écrit **dans** `Endormi` ; **qui décide ?** **l'objet lui-même**, via son état. Les classes se connaissent ? **Oui** : `Endormi` connaît `Normal`. Exemples : feu tricolore, commande en ligne (payée → expédiée → livrée).",
        "**Même schéma UML, deux intentions.** La question à se poser, au contrôle aussi : **« qui décide du changement ? »** Le code extérieur → Strategy. L'objet lui-même → State. Pour s'entraîner : « un personnage à pied, à cheval ou à la nage, avec des règles de passage » → State ; « le joueur choisit le niveau de difficulté de l'IA » → Strategy.",
      ],
      retiens: "Même UML ; la question décisive : qui décide du changement ? Le code extérieur → Strategy ; l'objet lui-même (ses états) → State.",
      ex: [
        { t: "qcm", q: "Révision Q1 · Strategy et State ont le même diagramme UML. Qu'est-ce qui les distingue ?", o: ["Le nombre de classes", "Qui décide du changement", "State utilise l'héritage", "Rien"], a: 1, why: "Strategy : le code extérieur choisit. State : l'état lui-même passe au suivant." },
        { t: "qcm", q: "« Le niveau de difficulté change la façon dont l'IA choisit sa cible, et le joueur peut en changer en pleine partie. »", o: ["State", "Strategy", "Observer", "Command"], a: 1, why: "C'est le joueur (le code extérieur) qui choisit la façon de faire." },
        { t: "qcm", q: "« Un personnage se comporte différemment à pied, à cheval ou à la nage, et c'est lui qui passe de l'un à l'autre selon le terrain. »", o: ["Strategy", "State", "Template Method", "Chain of Responsibility"], a: 1, why: "L'objet change de comportement selon un état qui change tout seul, avec des règles de passage." },
        { t: "qcm", q: "Dans State, les classes d'état se connaissent-elles ?", o: ["Non, jamais", "Oui : Endormi connaît Normal pour faire la transition", "Seulement via un Singleton", "Seulement en UML"], a: 1, why: "C'est un signe distinctif : la transition est écrite dans l'état." },
      ],
    },
    {
      id: "j6a-state-fiche",
      title: "Fiche · State",
      learn: [
        "**En une phrase** : un objet change de comportement quand son état change ; une classe par état, et l'objet délègue à son état courant. **Quand ?** Un objet traverse des **états nommables** (normal, endormi…) avec des **règles de passage**, et ses méthodes se remplissent de `if self.etat == …`. **Le reconnaître** : un attribut `etat` qui contient un objet, et des états qui se remplacent eux-mêmes : `heros.etat = Normal()`.",
        "**Attention** : créer un nouvel objet état à chaque transition, ou partager un même objet entre héros ? **S'il a des données (tours restants), jamais de partage.** **Déjà dans Python** : pas de version toute faite, mais c'est partout : connexion réseau, lecteur audio (lecture / pause / arrêt), statut de commande.",
        "**Les rôles** : **Contexte** (`Heros`, délègue à son état) ; **État** (le contrat : `debut_de_tour()`) ; **Concrets** (`Normal`, `Endormi`, `Empoisonne`). Comparez avec la fiche Strategy : **c'est le même UML !** La différence est dans « Comment le reconnaître ? » : les états se remplacent eux-mêmes.",
      ],
      retiens: "State : attribut etat qui contient un objet, états qui se remplacent eux-mêmes ; un état qui a des données ne se partage jamais.",
      ex: [
        { t: "qcm", code: `class Empoisonne:\n    def __init__(self):\n        self.tours = 2\n    def tour(self, h):\n        h.pv -= 3\n        self.tours -= 1\n\nclass Heros:\n    def __init__(self, etat):\n        self.pv, self.etat = 30, etat\n\npoison = Empoisonne()\na, b = Heros(poison), Heros(poison)\na.etat.tour(a)\nb.etat.tour(b)\nprint(poison.tours)`, q: "Prédis l'affichage : les deux héros partagent le même objet état.", o: ["`2`", "`1`", "`0`", "`-1`"], a: 2, why: "Un seul compteur pour deux héros : chacun consomme un tour de l'autre. D'où la règle : un état qui a des données ne se partage jamais." },
        { t: "qcm", q: "Comment reconnaît-on State dans un extrait de code ?", o: ["Une méthode __iter__ avec yield", "Un attribut etat qui contient un objet, et des états qui se remplacent eux-mêmes (heros.etat = Normal())", "Une liste d'abonnés", "Un attribut suivant"], a: 1, why: "C'est la ligne « Comment le reconnaître ? » de la fiche." },
        { t: "qcm", q: "Lequel de ces exemples est un cas typique de State ?", o: ["Un critère de tri", "Un lecteur audio : lecture, pause, arrêt", "Une liste d'abonnés à une chaîne", "Un registre de recettes"], a: 1, why: "Des états nommables, des transitions, un comportement qui dépend de l'état courant." },
      ],
    },
    {
      id: "j6a-feu",
      title: "Entraînement 2 · State : le feu tricolore",
      learn: [
        "Entraînement ★★☆ (`exercices/ex2_state_feu.py`), le cas d'école de State : un cycle fixe, plus un état spécial (la panne) qui casse le cycle. Une classe par couleur : `Vert`, `Orange`, `Rouge`, chacune avec `couleur`, `suivant(feu)` et `peut_passer()`. **Vert → Orange → Rouge → Vert** ; on ne passe qu'au vert.",
        "`Clignotant` (panne) : on peut passer (prudemment), et `suivant()` ne change rien. `Feu` : `suivant`, `peut_passer`, `panne`, `reparer`, `couleur` ; **AUCUN if sur l'état**. Indice : `Feu` = `Heros`, une couleur = un état ; `Vert.suivant(feu)` fait `feu.etat = Orange()`.",
        "Résultat attendu : `vert True`, puis `orange clignotant` (la couleur d'un feu en panne : un orange qui clignote). Le support ne dit pas où revient le feu réparé ; on fixe : **au rouge**.",
      ],
      code: `feu = Feu()            # démarre au rouge
feu.suivant()
print(feu.couleur, feu.peut_passer())    # vert True
feu.panne()
feu.suivant()
print(feu.couleur)                       # orange clignotant`,
      brut: true,
      retiens: "Chaque couleur connaît la suivante ; la panne est un état comme un autre, qui ignore suivant().",
      ex: [
        { t: "py", q: "Écris `Vert`, `Orange`, `Rouge`, `Clignotant` (attribut `couleur`, méthodes `suivant(feu)` et `peut_passer()`) et `Feu` (démarre au rouge ; `suivant()`, `peut_passer()`, `panne()`, `reparer()` qui revient au rouge, propriété `couleur`), sans aucun if.", start: `class Feu:\n    def __init__(self):\n        self.etat = "rouge"\n`, sol: `class Vert:\n    couleur = "vert"\n\n    def suivant(self, feu):\n        feu.etat = Orange()\n\n    def peut_passer(self):\n        return True\n\n\nclass Orange:\n    couleur = "orange"\n\n    def suivant(self, feu):\n        feu.etat = Rouge()\n\n    def peut_passer(self):\n        return False\n\n\nclass Rouge:\n    couleur = "rouge"\n\n    def suivant(self, feu):\n        feu.etat = Vert()\n\n    def peut_passer(self):\n        return False\n\n\nclass Clignotant:\n    couleur = "orange clignotant"\n\n    def suivant(self, feu):\n        pass\n\n    def peut_passer(self):\n        return True\n\n\nclass Feu:\n    def __init__(self):\n        self.etat = Rouge()\n\n    @property\n    def couleur(self):\n        return self.etat.couleur\n\n    def suivant(self):\n        self.etat.suivant(self)\n\n    def peut_passer(self):\n        return self.etat.peut_passer()\n\n    def panne(self):\n        self.etat = Clignotant()\n\n    def reparer(self):\n        self.etat = Rouge()`, tests: `feu = Feu()\nassert feu.couleur == "rouge" and not feu.peut_passer(), "démarre au rouge"\nfeu.suivant()\nassert (feu.couleur, feu.peut_passer()) == ("vert", True), "vert True"\nfeu.suivant()\nassert feu.couleur == "orange" and not feu.peut_passer(), "puis orange"\nfeu.panne()\nfeu.suivant()\nassert feu.couleur == "orange clignotant" and feu.peut_passer(), "en panne, suivant ne change rien"\nfeu.reparer()\nassert feu.couleur == "rouge", "réparé : retour au rouge"`, ban: ["if ", "elif"], why: "Chaque état porte sa couleur, sa règle de passage et sa transition : Feu ne contient aucun test." },
        { t: "qcm", q: "Dans ce feu, qui décide que le vert est suivi de l'orange ?", o: ["La classe Feu, avec un if", "L'état Vert lui-même, dans suivant(feu)", "Le code qui utilise le feu", "Un Singleton"], a: 1, why: "C'est la signature de State : la transition vit dans l'état." },
      ],
    },
    {
      id: "j6a-observer-probleme",
      title: "Observer : la chaîne qui sait tout",
      learn: [
        "Une chaîne vidéo veut prévenir ses abonnés à chaque nouvelle vidéo : un e-mail pour Léa, une notification pour Tom… et demain, d'autres abonnés. Version naïve : `publier()` appelle elle-même `envoyer_email(\"lea@mail.fr\", titre)` et `notifier_telephone(\"Tom\", titre)`.",
        "Ce qui coince : **1.** `Chaine` **connaît chaque abonné** et chaque façon de le prévenir : elle dépend de tout ; **2.** un abonné de plus ou de moins = **rouvrir `publier()`** ; **3.** **impossible de tester** `publier()` sans envoyer de vrais e-mails.",
        "Lien avec le jour 3 : responsabilité unique et principe ouvert/fermé. Observer est partout : interfaces graphiques, frameworks web, notifications… et succès dans les jeux vidéo.",
      ],
      code: `class Chaine:
    def __init__(self, nom):
        self.nom = nom
    def publier(self, titre):
        print(f"{self.nom} publie : {titre}")
        envoyer_email("lea@mail.fr", titre)
        notifier_telephone("Tom", titre)
        # un nouvel abonné ? on rouvre publier()…
        # Tom se désabonne ? on rouvre publier()…`,
      brut: true,
      retiens: "Un sujet qui appelle lui-même chaque intéressé dépend de tout, se rouvre à chaque changement et ne se teste pas.",
      ex: [
        { t: "qcm", q: "Tom se désabonne. Dans la version naïve, que faut-il faire ?", o: ["Rien", "Rouvrir publier() et modifier son code", "Créer une nouvelle chaîne", "Redémarrer le programme"], a: 1, why: "La liste des abonnés est écrite en dur dans publier : chaque changement la rouvre." },
        { t: "qcm", q: "Pourquoi `publier()` est-il impossible à tester dans cette version ?", o: ["Parce qu'il n'a pas de paramètre", "Parce qu'il envoie de vrais e-mails et notifications", "Parce qu'il utilise print", "Parce que la chaîne est abstraite"], a: 1, why: "Les détails (e-mail, téléphone) sont appelés directement : pas moyen de les remplacer en test." },
      ],
    },
    {
      id: "j6a-observer-code",
      title: "Observer : le sujet et ses abonnés",
      learn: [
        "Analogie : vous vous abonnez à une chaîne ; à chaque nouvelle vidéo, tous les abonnés sont prévenus. La chaîne ne vous connaît pas personnellement : **elle a juste une liste d'abonnés**, et on peut s'y inscrire ou s'en retirer. Vocabulaire : **le sujet** (la chaîne) et **les observateurs** (les abonnés).",
        "**1. Le sujet et sa liste** : `self.abonnes = []`, `abonner(abonne)` et `desabonner(abonne)` (on entre et on sort pendant que le programme tourne), et `publier(titre)` qui appelle `abonne.notifier(self.nom, titre)` sur chacun. Le seul contrat : avoir une méthode `notifier(chaine, titre)`.",
        "**2. Les abonnés** : un abonné n'a besoin que de `notifier()` ; ce qu'il en fait le regarde. Un autre genre d'abonné (un compteur de vidéos, un journal) ? **Une classe avec `notifier()`, et c'est tout** : `Chaine` ne change pas d'une ligne. C'est du polymorphisme (jour 2).",
      ],
      code: `class Chaine:
    def __init__(self, nom):
        self.nom = nom
        self.abonnes = []                      # (1) la liste
    def abonner(self, abonne):
        self.abonnes.append(abonne)            # (2) entrer
    def desabonner(self, abonne):
        self.abonnes.remove(abonne)            #     sortir
    def publier(self, titre):
        print(f"{self.nom} publie : {titre}")
        for abonne in self.abonnes:            # (3) prévenir
            abonne.notifier(self.nom, titre)   #     tout le monde

class Abonne:
    def __init__(self, prenom):
        self.prenom = prenom
    def notifier(self, chaine, titre):          # le contrat
        print(f"  {self.prenom} reçoit : {titre}")

cuisine = Chaine("Cuisine facile")
lea, tom = Abonne("Léa"), Abonne("Tom")
cuisine.abonner(lea)
cuisine.abonner(tom)
cuisine.publier("Crêpes en 5 minutes")
cuisine.desabonner(tom)                         # départ
cuisine.publier("Pâte à pizza")`,
      retiens: "Observer : le sujet garde une liste d'abonnés et appelle notifier() sur chacun, sans savoir qui ils sont.",
      keys: [
        ["Observer", "Un sujet garde une liste d'abonnés (observateurs) et les prévient tous quand un événement arrive, sans connaître leurs classes."],
        ["Sujet", "Dans Observer, l'objet observé qui tient la liste des abonnés et les notifie (la Chaine)."],
      ],
      ex: [
        { t: "qcm", code: `class Chaine:\n    def __init__(self):\n        self.abonnes = []\n    def publier(self, t):\n        for a in self.abonnes:\n            a.notifier(t)\n\nclass Compteur:\n    def __init__(self):\n        self.n = 0\n    def notifier(self, t):\n        self.n += 1\n\nc, k = Chaine(), Compteur()\nc.abonnes.append(k)\nc.publier("A")\nc.publier("B")\nc.abonnes.remove(k)\nc.publier("C")\nprint(k.n)`, q: "Prédis l'affichage.", o: ["`1`", "`2`", "`3`", "`0`"], a: 1, why: "Le compteur reçoit A et B, puis il est retiré avant C : 2." },
        { t: "qcm", q: "Révision Q2 · Dans Observer, que connaît le sujet de ses observateurs ?", o: ["Leurs classes concrètes", "Rien du tout", "Leur interface (ou une fonction)", "Leur nombre maximum"], a: 2, why: "Le sujet appelle une méthode commune (ou une fonction) : il ne sait rien d'autre." },
        { t: "py", q: "Ajoute un nouvel abonné `Compteur` (attribut `videos`, incrémenté à chaque `notifier(chaine, titre)`) **sans modifier** `Chaine`.", start: `class Chaine:\n    def __init__(self, nom):\n        self.nom = nom\n        self.abonnes = []\n\n    def abonner(self, abonne):\n        self.abonnes.append(abonne)\n\n    def publier(self, titre):\n        for abonne in self.abonnes:\n            abonne.notifier(self.nom, titre)\n\n`, sol: `class Chaine:\n    def __init__(self, nom):\n        self.nom = nom\n        self.abonnes = []\n\n    def abonner(self, abonne):\n        self.abonnes.append(abonne)\n\n    def publier(self, titre):\n        for abonne in self.abonnes:\n            abonne.notifier(self.nom, titre)\n\n\nclass Compteur:\n    def __init__(self):\n        self.videos = 0\n\n    def notifier(self, chaine, titre):\n        self.videos += 1`, tests: `c = Chaine("Cuisine facile")\nk = Compteur()\nc.abonner(k)\nfor t in ["Crêpes", "Pizza", "Gaufres"]:\n    c.publier(t)\nassert k.videos == 3, "trois vidéos publiées, trois notifications"`, need: ["def notifier(self, chaine, titre)"], why: "Erreur fréquente : modifier Chaine pour chaque type d'abonné. Il suffit d'une classe avec notifier()." },
      ],
    },
    {
      id: "j6a-observer-fiche",
      title: "Fiche · Observer",
      learn: [
        "**En une phrase** : quand un objet change, il prévient automatiquement tous ses abonnés, sans savoir qui ils sont. **Quand ?** Un événement (nouvelle vidéo, message, clic, victoire…) doit déclencher **plusieurs réactions**, et **la liste des intéressés change**. **Le reconnaître** : une liste d'abonnés, `abonner()` / `desabonner()`, et une boucle qui appelle la même méthode sur chacun : `for a in self.abonnes: a.notifier(…)`.",
        "**Attention** : un abonné qui se désabonne **pendant la boucle** fait sauter le suivant ; **parcourez une copie** : `for a in list(self.abonnes)`. **Déjà dans Python** : un abonné peut aussi être une **simple fonction** (callback) : `command=` en Tkinter, `addEventListener` en JavaScript, signaux Django.",
        "**Les rôles** : **Sujet** (`Chaine`, tient la liste et prévient) ; **Observateur** (le contrat : `notifier(chaine, titre)`) ; **Concrets** (`Abonne`, `Compteur`…).",
      ],
      code: `class Sujet:
    def __init__(self):
        self.abonnes = []
    def publier(self, nouvelle):
        for a in self.abonnes:                # BUG : on modifie la liste
            a.notifier(nouvelle, self)        # pendant qu'on la parcourt

class Passant:
    def __init__(self, nom):
        self.nom, self.recues = nom, []
    def notifier(self, nouvelle, sujet):
        self.recues.append(nouvelle)
        sujet.abonnes.remove(self)            # part après la 1re nouvelle

s = Sujet()
a, b = Passant("A"), Passant("B")
s.abonnes += [a, b]
s.publier("Dragon !")
print(a.recues, b.recues)                     # B a été sauté !`,
      retiens: "Un désabonnement pendant la boucle fait sauter le suivant : parcourez une copie, for a in list(self.abonnes).",
      ex: [
        { t: "qcm", q: "Dans l'exemple de la leçon, pourquoi B ne reçoit-il pas la nouvelle ?", o: ["Parce qu'il n'est pas abonné", "Parce que A s'est retiré pendant la boucle : la liste a glissé et B a été sauté", "Parce que notifier lève une erreur", "Parce que la nouvelle est vide"], a: 1, why: "Retirer un élément pendant qu'on parcourt la liste décale les suivants : la boucle saute B." },
        { t: "fill", q: "Pour qu'un désabonnement pendant l'annonce ne casse pas la boucle, on parcourt une copie : `for a in ___(self.abonnes)`.", a: ["list"], why: "list(...) crée une copie : la boucle ne voit pas les retraits faits pendant l'annonce." },
        { t: "qcm", q: "En Python, sous quelle autre forme un abonné peut-il exister ?", o: ["Une simple fonction (callback)", "Un Singleton", "Un module", "Une exception"], a: 0, why: "Le sujet appelle alors directement la fonction : c'est le cas du bus d'événements de la quête." },
      ],
    },
    {
      id: "j6a-crieur",
      title: "Entraînement 3 · Observer : le crieur public",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex3_observer_crieur.py`). `Crieur` : `abonner`, `desabonner`, `annoncer(nouvelle)` qui appelle `notifier(nouvelle)` sur chaque abonné. `Aventurier(nom, interets)` ne retient que les nouvelles contenant un de ses mots-clés. `Garde` retient tout, préfixé par `« [Garde] »`.",
        "`Messager` **se désabonne PENDANT l'annonce** : votre boucle ne doit pas casser ! Indice : `Crieur` = la `Chaine` du cours, chaque aventurier = un abonné avec `notifier(nouvelle)`. Et parcourez une copie de la liste.",
        "Résultat attendu : après `\"Un dragon survole la ville !\"` et `\"Le marché ouvre à midi\"`, Aria (intérêt `dragon`) a reçu `['Un dragon survole la ville !']`. Le support ne dit pas comment le messager connaît le crieur ; on fixe : `Messager(crieur)` reçoit le crieur à sa création, garde la première nouvelle dans `recues`, puis se désabonne.",
      ],
      code: `crieur = Crieur()
aria = Aventurier("Aria", ["dragon"])
crieur.abonner(aria)
crieur.annoncer("Un dragon survole la ville !")
crieur.annoncer("Le marché ouvre à midi")
print(aria.recues)        # ['Un dragon survole la ville !']`,
      brut: true,
      retiens: "Chaque abonné filtre à sa façon ; le crieur parcourt une copie pour survivre aux désabonnements en pleine annonce.",
      ex: [
        { t: "py", q: "Écris `Crieur`, `Aventurier(nom, interets)`, `Garde` et `Messager(crieur)` (chacun avec `recues` et `notifier(nouvelle)`), comme décrit dans la leçon. Le désabonnement du messager ne doit faire sauter personne.", start: `class Crieur:\n    def __init__(self):\n        self.abonnes = []\n\n    def abonner(self, abonne):\n        self.abonnes.append(abonne)\n\n    def desabonner(self, abonne):\n        self.abonnes.remove(abonne)\n\n    def annoncer(self, nouvelle):\n        for abonne in self.abonnes:\n            abonne.notifier(nouvelle)\n`, sol: `class Crieur:\n    def __init__(self):\n        self.abonnes = []\n\n    def abonner(self, abonne):\n        self.abonnes.append(abonne)\n\n    def desabonner(self, abonne):\n        self.abonnes.remove(abonne)\n\n    def annoncer(self, nouvelle):\n        for abonne in list(self.abonnes):\n            abonne.notifier(nouvelle)\n\n\nclass Aventurier:\n    def __init__(self, nom, interets):\n        self.nom = nom\n        self.interets = interets\n        self.recues = []\n\n    def notifier(self, nouvelle):\n        if any(mot in nouvelle for mot in self.interets):\n            self.recues.append(nouvelle)\n\n\nclass Garde:\n    def __init__(self):\n        self.recues = []\n\n    def notifier(self, nouvelle):\n        self.recues.append("[Garde] " + nouvelle)\n\n\nclass Messager:\n    def __init__(self, crieur):\n        self.crieur = crieur\n        self.recues = []\n\n    def notifier(self, nouvelle):\n        self.recues.append(nouvelle)\n        self.crieur.desabonner(self)`, tests: `crieur = Crieur()\naria = Aventurier("Aria", ["dragon"])\nmessager = Messager(crieur)\ngarde = Garde()\nfor a in (messager, aria, garde):\n    crieur.abonner(a)\ncrieur.annoncer("Un dragon survole la ville !")\ncrieur.annoncer("Le marché ouvre à midi")\nassert aria.recues == ["Un dragon survole la ville !"], "Aria ne garde que ce qui parle de dragon"\nassert garde.recues == ["[Garde] Un dragon survole la ville !", "[Garde] Le marché ouvre à midi"], "le garde retient tout, préfixé"\nassert messager.recues == ["Un dragon survole la ville !"], "le messager part après la 1re nouvelle"\nassert messager not in crieur.abonnes, "le messager s'est désabonné"`, need: ["list(self.abonnes)"], why: "Sans copie, le départ du messager ferait sauter Aria à la première annonce." },
        { t: "qcm", q: "Dans le test, le messager est abonné avant Aria. Que se passerait-il sans la copie `list(...)` ?", o: ["Rien de spécial", "Aria serait sautée lors de la première annonce", "Le garde recevrait la nouvelle deux fois", "Une erreur de syntaxe"], a: 1, why: "Le retrait du messager décale la liste pendant la boucle : l'abonné suivant, Aria, est sauté." },
      ],
    },
  ],
});
