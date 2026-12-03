/* Jour 4 (1/2) · « Jour 4 - Patterns de création.pptx », parties 01 et 02 :
   message du studio, ce qu'est un design pattern (fiche d'identité, Gang of Four, 3 familles),
   le diagramme de séquence UML, la création éparpillée, la fabrique simple et son registre,
   Factory Method, entraînements 1 et 2 (exercices/ex1, ex2 : règles complétées ici). */
COURS.day("poo", {
  id: "j4a",
  label: "Jour 4 (1/2)",
  title: "Design patterns et fabriques",
  summary: "Ce qu'est un design pattern (nom, problème, solution, conséquences), les 23 patterns du Gang of Four en 3 familles, le diagramme de séquence, puis centraliser la création : fabrique simple, registre par décorateur et Factory Method.",
  bricks: [
    {
      id: "j4a-studio",
      title: "Message du studio : cinq demandes, cinq patterns",
      learn: [
        "« Les joueurs s'ennuient : on veut des **monstres adaptés au niveau** du héros et à la difficulté, des **biomes différents**, une **création de héros en quelques clics** et des **variantes d'élite** de chaque monstre. »",
        "Chaque demande correspond à un pattern du jour : des monstres selon le niveau → **fabriques** ; des biomes cohérents (jamais de salamandre au milieu des chênes) → **Abstract Factory** ; un créateur de héros à 5 options dont certaines facultatives → **Builder** ; une difficulté identique partout dans le jeu → **Singleton** ; les variantes d'élite → **Prototype**.",
        "Fil rouge : jours 1-2, écrire des classes ; jour 3, juger une conception (SOLID) ; jour 4, des **solutions toutes prêtes, nommées**, que les développeurs se transmettent depuis 30 ans.",
      ],
      retiens: "Chaque besoin du studio a son pattern de création : fabriques, Abstract Factory, Builder, Singleton, Prototype.",
      ex: [
        { t: "qcm", q: "« La difficulté choisie au menu doit être la même partout dans le jeu. » Quel pattern le studio associe-t-il à cette demande ?", o: ["Builder", "Prototype", "Singleton", "Abstract Factory"], a: 2, why: "Une seule configuration pour tout le programme : c'est l'intention du Singleton (on verra aussi ses limites)." },
        { t: "qcm", q: "« En forêt : des loups et des potions de sève, jamais de salamandre. » Quel pattern ?", o: ["Abstract Factory", "Builder", "Singleton", "Fabrique simple"], a: 0, why: "Il faut créer des familles d'objets cohérents : c'est l'Abstract Factory." },
        { t: "qcm", q: "« Les variantes d'élite de chaque monstre » correspondent à…", o: ["Builder", "Prototype", "Singleton", "Factory Method"], a: 1, why: "On part d'un modèle existant qu'on clone, puis on ne modifie que ce qui change." },
      ],
    },
    {
      id: "j4a-pattern",
      title: "Qu'est-ce qu'un design pattern ?",
      learn: [
        "Depuis 30 ans, tous les développeurs butent sur les mêmes problèmes : « mon code dépend de classes concrètes », « cet objet a trop d'options », « il me faut une seule instance ». Plutôt que de réinventer la réponse, on a **donné un nom aux meilleures solutions**.",
        "Un pattern, c'est : **une solution qui a fait ses preuves** (pièges et bénéfices connus) ; **un plan, pas du code à copier** (comme un plan d'architecte : on l'adapte à son terrain, on ne « l'importe » pas comme une bibliothèque) ; **un mot du métier** (« mets une Factory ici » remplace dix minutes d'explication).",
        "Le premier bénéfice des patterns : **parler le même langage**.",
      ],
      retiens: "Un pattern est une solution nommée et éprouvée à un problème récurrent : un plan à adapter, pas une bibliothèque à importer.",
      keys: [["Design pattern", "Solution nommée et documentée à un problème de conception récurrent ; un plan à adapter, pas du code à copier."]],
      ex: [
        { t: "qcm", q: "Un design pattern, c'est…", o: ["Une bibliothèque qu'on installe avec pip", "Du code à copier-coller tel quel", "Une solution nommée et éprouvée à un problème récurrent, à adapter", "Une règle de syntaxe Python"], a: 2, why: "Comme un plan d'architecte : il décrit la forme de la solution, et on l'adapte à son propre terrain." },
        { t: "qcm", q: "Quel est, selon le cours, le premier bénéfice des patterns ?", o: ["Un code plus rapide", "Parler le même langage entre développeurs", "Moins de classes", "Ne plus écrire de tests"], a: 1, why: "« Mets une Factory ici » remplace dix minutes d'explication." },
        { t: "qcm", q: "Peut-on « importer » le pattern Factory Method comme un module ?", o: ["Oui, avec from patterns import FactoryMethod", "Non : c'est une forme de solution qu'on écrit soi-même en l'adaptant", "Oui, depuis Python 3.12", "Seulement en Java"], a: 1, why: "Un pattern décrit une organisation de classes et de responsabilités ; ce n'est pas du code fourni." },
      ],
    },
    {
      id: "j4a-fiche",
      title: "La fiche d'identité d'un pattern",
      learn: [
        "L'idée vient de l'architecte **Christopher Alexander** (1977) : « Chaque patron décrit un problème qui se présente encore et encore, puis le cœur de la solution… ». En **1994**, le livre *Design Patterns* d'Erich Gamma, Richard Helm, Ralph Johnson et John Vlissides, le **« Gang of Four » (GoF)**, l'adapte au logiciel : **23 patterns, classés en 3 familles**.",
        "Un pattern = **4 éléments**, toujours : **1. un nom** (« Factory Method ») ; **2. un problème** (la situation où il s'applique, et donc celles où il ne s'applique pas) ; **3. une solution** (un schéma de classes et de responsabilités, à adapter) ; **4. des conséquences** (ce qu'on gagne et ce que ça coûte : classes et indirection en plus).",
        "Au contrôle comme dans le rapport de projet : **nommer le pattern ne suffit pas**, il faut le problème ET les conséquences.",
      ],
      retiens: "Un pattern = nom + problème + solution + conséquences. 23 patterns GoF (1994), 3 familles.",
      keys: [["Gang of Four (GoF)", "Gamma, Helm, Johnson et Vlissides, auteurs du livre Design Patterns (1994) : 23 patterns en 3 familles."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q1 · Combien de patterns dans le livre du Gang of Four, et en combien de familles ?", o: ["10 et 2", "23 et 3", "30 et 5", "12 et 4"], a: 1, why: "23 patterns, 3 familles : création, structure, comportement." },
        { t: "qcm", q: "Dans votre rapport de projet, que faut-il écrire pour chaque pattern ?", o: ["Son nom seulement", "Le problème rencontré, pourquoi ce pattern, et ce qu'il a coûté", "Le code du livre GoF", "Le nombre de lignes ajoutées"], a: 1, why: "Nommer ne suffit pas : un pattern non justifié ne rapporte aucun point." },
        { t: "fill", q: "Les quatre auteurs du livre Design Patterns (1994) sont surnommés le « Gang of ___ ».", a: ["Four", "4"], why: "Gamma, Helm, Johnson et Vlissides : le GoF." },
        { t: "qcm", q: "Lequel n'est PAS un des quatre éléments d'un pattern ?", o: ["Un nom", "Un problème", "Une bibliothèque à installer", "Des conséquences"], a: 2, why: "Les quatre éléments : nom, problème, solution, conséquences." },
      ],
    },
    {
      id: "j4a-familles",
      title: "Les trois familles du Gang of Four",
      learn: [
        "**Création** (jour 4) : « **Qui fabrique les objets, et comment ?** » Le reste du code ne crée plus les objets lui-même : il demande à une fabrique, un builder, un registre… Factory Method, Abstract Factory, Builder, Prototype, Singleton.",
        "**Structure** (jour 5) : « **Comment brancher des classes entre elles ?** » Assembler ou envelopper des objets existants, sans les réécrire. Adapter, Decorator, Facade, Composite, Proxy, Bridge…",
        "**Comportement** (jour 6) : « **Qui fait quoi, et qui prévient qui ?** » Répartir les responsabilités et organiser la communication entre objets. Strategy, Observer, Command, State, Template Method… On voit 17 des 23 patterns pendant le module.",
      ],
      retiens: "Création : qui fabrique ? Structure : comment assembler ? Comportement : qui fait quoi, qui prévient qui ?",
      ex: [
        { t: "qcm", q: "À quelle famille appartient Decorator ?", o: ["Création", "Structure", "Comportement", "Aucune"], a: 1, why: "Decorator enveloppe un objet existant pour l'enrichir : il assemble des objets." },
        { t: "qcm", q: "« Qui fait quoi, et qui prévient qui ? » est la question de quelle famille ?", o: ["Création", "Structure", "Comportement", "Singleton"], a: 2, why: "Strategy, Observer, Command, State… répartissent le travail et organisent la communication." },
        { t: "qcm", q: "Lequel de ces patterns est un pattern de création ?", o: ["Adapter", "Observer", "Builder", "Facade"], a: 2, why: "Builder construit un objet pas à pas : il répond à « qui fabrique, et comment ? »." },
        { t: "fill", q: "Les trois familles du GoF : création, structure et ___.", a: ["comportement"], why: "Jour 4 création, jour 5 structure, jour 6 comportement." },
      ],
    },
    {
      id: "j4a-outil",
      title: "Un outil, pas un objectif",
      learn: [
        "Utilisez un pattern quand vous reconnaissez **le problème qu'il résout**, et que ce problème est **réel aujourd'hui**, pas « peut-être un jour ». Un pattern posé « au cas où », c'est du **YAGNI**.",
        "**Le marteau doré** : « Quand on a un marteau, tout ressemble à un clou. » Après ce module, vous verrez des patterns partout : résistez. **Chaque pattern a un coût** : des classes et de l'indirection en plus. Pour 3 types de monstres qui ne changeront jamais, un simple dictionnaire suffit (KISS).",
        "**Python a déjà beaucoup de choses** : fonctions de première classe, décorateurs, modules. Une Strategy peut être une simple fonction, un Singleton un module, un Iterator un générateur. On apprend quand même le raisonnement : il vaut pour tous les langages (les patterns GoF ont été écrits pour C++ et Smalltalk).",
      ],
      retiens: "Un pattern se mérite : il doit résoudre un problème réel aujourd'hui ; sinon, la solution la plus simple gagne.",
      keys: [["Marteau doré", "Travers qui consiste à appliquer partout l'outil qu'on vient d'apprendre (« tout ressemble à un clou »)."]],
      ex: [
        { t: "qcm", q: "Un binôme ajoute une Abstract Factory « au cas où on aurait d'autres biomes un jour ». Qu'en dit le cours ?", o: ["Excellente anticipation", "C'est du YAGNI : un pattern se pose quand le problème est réel aujourd'hui", "C'est obligatoire dans le projet", "C'est une violation de Liskov"], a: 1, why: "Un pattern a un coût ; s'il ne résout pas un problème présent, il ne fait que compliquer." },
        { t: "qcm", q: "En Python, quelle forme peut prendre une Strategy très simple ?", o: ["Un module entier", "Une simple fonction passée en paramètre", "Un Singleton", "Une variable globale"], a: 1, why: "Les fonctions sont des objets de première classe : sorted(..., key=...) en est l'exemple." },
        { t: "fill", q: "Le travers « quand on a un marteau, tout ressemble à un clou » s'appelle le marteau ___.", a: ["doré", "dore"], why: "Après avoir appris les patterns, on est tenté d'en mettre partout." },
      ],
    },
    {
      id: "j4a-sequence",
      title: "UML : le diagramme de séquence",
      learn: [
        "Le **diagramme de classes** montre la **structure** (qui connaît qui) ; le **diagramme de séquence** raconte **UN scénario** : qui appelle qui, dans quel ordre.",
        "**Le temps descend** : on lit de haut en bas, comme un script de théâtre. **Une colonne = un objet** ; sa « ligne de vie » en pointillés descend sous lui tant qu'il existe. **Flèche pleine = appel**, **flèche pointillée = valeur de retour**. Une flèche qui revient sur sa propre colonne : l'objet appelle une de SES méthodes. `«create»` marque la création d'un objet.",
        "En Mermaid (pour la quête et le projet), on écrit `sequenceDiagram`. Exemple ci-dessous : le joueur entre dans la salle du trône, qui appelle sa propre méthode `creer_monstre()`, qui demande le roi gobelin aux fabriques.",
      ],
      code: `sequenceDiagram
    participant J as Joueur
    participant S as salle: SalleDuTrone
    participant F as fabriques
    participant R as roi: Boss
    J->>S: entrer(hero)
    S->>S: creer_monstre()
    S->>F: creer_monstre("roi gobelin", 2)
    F->>R: «create»
    F-->>S: roi
    S-->>J: (texte, roi)`,
      brut: true,
      retiens: "Séquence : le temps descend, une colonne par objet ; flèche pleine = appel, pointillée = retour.",
      keys: [["Diagramme de séquence", "Diagramme UML qui raconte un scénario : les objets en colonnes, le temps qui descend, les appels (flèches pleines) et les retours (pointillées)."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q8 · Dans un diagramme de séquence, une flèche pointillée représente…", o: ["un héritage", "un appel asynchrone", "un retour", "une création"], a: 2, why: "Flèche pleine : l'appel ; flèche pointillée : le retour de la valeur." },
        { t: "qcm", q: "Quelle est la différence entre diagramme de classes et diagramme de séquence ?", o: ["Aucune", "Classes = la structure (qui connaît qui) ; séquence = un scénario (qui appelle qui, dans quel ordre)", "Séquence = l'héritage ; classes = les appels", "Le diagramme de séquence ne sert qu'aux bases de données"], a: 1, why: "L'un montre l'architecture fixe, l'autre déroule une histoire dans le temps." },
        { t: "qcm", q: "Une flèche part de la colonne `salle` et revient sur `salle`. Que signifie-t-elle ?", o: ["La salle se détruit", "La salle appelle une de ses propres méthodes", "Une erreur", "La salle hérite d'elle-même"], a: 1, why: "C'est self.creer_monstre() : un appel de l'objet à lui-même." },
        { t: "fill", q: "Dans un diagramme de séquence, le temps se lit de haut en ___.", a: ["bas"], why: "Comme un script de théâtre : la première ligne arrive en premier." },
      ],
    },
    {
      id: "j4a-eparpillee",
      title: "Le problème : la création éparpillée",
      learn: [
        "`Monstre(\"Gobelin\", 35, 6, 25)` est écrit dans `combat.py`, dans `boutique.py`… et `Monstre(\"Gobelin\", 40, 6, 25)` dans `quetes.py`, avec une coquille. **Les recettes sont recopiées** : le gobelin a 35 PV ici, 40 là-bas, et personne ne sait quelle version est la bonne.",
        "**Un changement = une chasse au trésor** : « +50 % de PV en difficile » oblige à retrouver et modifier CHAQUE ligne (le contraire d'ouvert/fermé). **Couplage fort** : le code du combat connaît tous les détails de fabrication d'un monstre, ce n'est pas son travail (SRP).",
        "L'idée de toute la journée : **une seule porte d'entrée pour créer chaque type d'objet**. Les 5 patterns du jour sont 5 variations de cette idée ; ils répondent aux smells du jour 3 (nombres magiques, duplication, OCP).",
      ],
      retiens: "Création recopiée partout = incohérences et chasse au trésor ; la réponse : une seule porte d'entrée pour créer.",
      ex: [
        { t: "qcm", q: "Le gobelin a 35 PV dans `combat.py` et 40 dans `quetes.py`. Quel smell du jour 3 cela illustre-t-il ?", o: ["Duplication (et nombres magiques)", "Classe dieu", "Liskov", "Noms obscurs"], a: 0, why: "La recette du gobelin est recopiée avec ses chiffres : une coquille suffit à créer deux vérités." },
        { t: "qcm", q: "Quelle est « l'idée de toute la journée » ?", o: ["Supprimer les classes", "Une seule porte d'entrée pour créer chaque type d'objet", "Mettre tous les monstres dans une variable globale", "Créer les objets dans les tests"], a: 1, why: "Fabrique simple, Factory Method, Abstract Factory, Builder, Prototype : cinq variations de cette idée." },
        { t: "qcm", q: "Pourquoi `combat.py` ne devrait-il pas écrire `Monstre(\"Gobelin\", 35, 6, 25)` ?", o: ["Parce que c'est trop long", "Parce que connaître la recette d'un monstre n'est pas son travail (SRP) et crée un couplage fort", "Parce que Monstre est abstraite", "Parce que les nombres sont interdits en Python"], a: 1, why: "Le combat doit utiliser un monstre, pas savoir comment on le fabrique." },
      ],
    },
    {
      id: "j4a-fabrique-simple",
      title: "Premier réflexe : la fabrique simple",
      learn: [
        "Une **fabrique simple** : une **fonction unique** par laquelle passe TOUTE création de monstre. Le reste du jeu ne connaît plus ni les classes, ni les chiffres : `monstre = creer_monstre(\"gobelin\", niveau=3)`, c'est tout.",
        "**Toutes les recettes au même endroit** : 35 PV ou 40 ? La réponse est ici, et nulle part ailleurs. **Un seul point de passage**, donc un seul endroit où appliquer plus tard la difficulté, pour TOUS les monstres d'un coup.",
        "**La limite** : chaque nouveau monstre ajoute un `if` dans la fonction. « Simple Factory » n'est pas un des 23 patterns GoF, mais c'est le point de départ de tous les autres.",
      ],
      code: `from dataclasses import dataclass

@dataclass
class Monstre:
    nom: str
    pv: int
    degats: int
    xp: int

def creer_monstre(type_monstre, niveau=1):
    """La seule porte d'entrée pour obtenir un monstre."""
    if type_monstre == "slime":
        return Monstre("Slime", 15 + 5 * niveau, 2 + niveau, 10 * niveau)
    if type_monstre == "gobelin":
        return Monstre("Gobelin", 25 + 8 * niveau, 4 + niveau, 20 * niveau)
    raise ValueError(f"Monstre inconnu : {type_monstre}")

print(creer_monstre("gobelin", niveau=3))`,
      retiens: "Fabrique simple : une fonction unique pour créer ; toutes les recettes au même endroit. Limite : un if par nouveau type.",
      keys: [["Fabrique simple", "Fonction unique par laquelle passe toute création d'un type d'objet (Simple Factory, hors des 23 GoF)."]],
      ex: [
        { t: "qcm", code: `from dataclasses import dataclass\n\n@dataclass\nclass Monstre:\n    nom: str\n    pv: int\n\ndef creer_monstre(t, niveau=1):\n    if t == "slime":\n        return Monstre("Slime", 15 + 5 * niveau)\n    if t == "gobelin":\n        return Monstre("Gobelin", 25 + 8 * niveau)\n    raise ValueError(f"Monstre inconnu : {t}")\n\nprint(creer_monstre("gobelin", 3).pv)`, q: "Prédis l'affichage.", o: ["`33`", "`49`", "`35`", "`25`"], a: 1, why: "25 + 8 × 3 = 49." },
        { t: "qcm", code: `def creer_monstre(t, niveau=1):\n    if t == "slime":\n        return "Slime"\n    raise ValueError(f"Monstre inconnu : {t}")\n\nprint(creer_monstre("dragon"))`, q: "Prédis le résultat.", o: ["`None`", "`Slime`", "Une erreur ValueError", "Une erreur KeyError"], a: 2, why: "Aucune recette ne correspond : la fabrique lève ValueError: Monstre inconnu : dragon." },
        { t: "qcm", q: "Quelle est la limite de la fabrique simple écrite avec des if ?", o: ["Elle ne peut créer qu'un seul monstre", "Chaque nouveau monstre ajoute un if : il faut rouvrir la fonction", "Elle oblige à utiliser l'héritage", "Elle est plus lente"], a: 1, why: "Elle centralise, mais elle n'est pas encore fermée à la modification : le registre règle ce point." },
        { t: "qcm", q: "Le studio veut +50 % de PV en difficile pour tous les monstres. Avec une fabrique simple, où le faire ?", o: ["Dans chaque fichier qui crée un monstre", "À un seul endroit : dans la fabrique", "Dans la classe Hero", "C'est impossible"], a: 1, why: "Un seul point de passage = un seul endroit où appliquer la règle." },
      ],
    },
    {
      id: "j4a-registre",
      title: "La fabrique simple, version pro : le registre",
      learn: [
        "Le **registre** remplace les if : `_RECETTES` associe un nom (`\"slime\"`) à la **fonction** qui sait construire ce monstre. `creer_monstre` cherche la recette dans le dictionnaire et l'appelle.",
        "`@enregistrer(\"slime\")` ajoute la recette au dictionnaire **dès le chargement du module**. Détail : `@enregistrer(\"slime\")` appelle `enregistrer(\"slime\")`, qui renvoie `decorer`, appliqué à `_slime`. C'est exactement le mécanisme de `@app.get(\"/\")` en FastAPI.",
        "**Ouvert/fermé, pour de vrai** : ajouter un monstre = écrire UNE fonction décorée ; on ne touche plus jamais à `creer_monstre`. C'est l'idiome Python le plus répandu, et l'étape 2 de la quête.",
      ],
      code: `_RECETTES = {}

def enregistrer(type_monstre):            # décorateur à paramètre
    def decorer(fonction):
        _RECETTES[type_monstre] = fonction
        return fonction
    return decorer

@enregistrer("slime")
def _slime(niveau):
    return ("Slime", 15 + 5 * niveau)

@enregistrer("gobelin")
def _gobelin(niveau):
    return ("Gobelin", 25 + 8 * niveau)

def creer_monstre(type_monstre, niveau=1):
    if type_monstre not in _RECETTES:
        raise ValueError(f"Monstre inconnu : {type_monstre}")
    return _RECETTES[type_monstre](niveau)

print(sorted(_RECETTES), creer_monstre("slime", 2))`,
      retiens: "Le registre associe un nom à une recette ; @enregistrer remplit le registre au chargement : un nouveau monstre = une fonction décorée.",
      keys: [["Registre (de fabrique)", "Dictionnaire qui associe un nom à la fonction ou la classe qui sait créer l'objet ; remplace la cascade de if."]],
      ex: [
        { t: "qcm", code: `_R = {}\n\ndef enregistrer(nom):\n    def decorer(f):\n        _R[nom] = f\n        return f\n    return decorer\n\n@enregistrer("orc")\ndef _orc(n):\n    return 60 + 10 * n\n\nprint(len(_R), _R["orc"](2))`, q: "Prédis l'affichage (aucune fonction n'est appelée explicitement avant le print).", o: ["`0 80`", "`1 80`", "`1 70`", "Une erreur KeyError"], a: 1, why: "Le décorateur s'exécute dès la définition de _orc : le registre contient déjà la recette ; 60 + 10 × 2 = 80." },
        { t: "qcm", q: "Que fait concrètement `@enregistrer(\"slime\")` posé sur `def _slime` ?", o: ["Il appelle _slime immédiatement", "Il appelle enregistrer(\"slime\"), qui renvoie decorer, appliqué à _slime : la recette entre dans le registre", "Il crée une classe Slime", "Il supprime _slime"], a: 1, why: "Trois étages : enregistrer(nom) → decorer(fonction) → la fonction est rangée puis renvoyée." },
        { t: "py", q: "Écris le registre : `_RECETTES = {}`, le décorateur `enregistrer(nom)`, les recettes `\"slime\"` (PV `15 + 5 * niveau`) et `\"gobelin\"` (PV `25 + 8 * niveau`) qui renvoient leurs PV, et `creer_monstre(nom, niveau=1)` qui lève `ValueError(\"Monstre inconnu : <nom>\")`. Puis ajoute `\"squelette\"` (PV `20 + 6 * niveau`) **sans modifier** `creer_monstre`.", start: `_RECETTES = {}\n\n`, sol: `_RECETTES = {}\n\n\ndef enregistrer(nom):\n    def decorer(fonction):\n        _RECETTES[nom] = fonction\n        return fonction\n    return decorer\n\n\n@enregistrer("slime")\ndef _slime(niveau):\n    return 15 + 5 * niveau\n\n\n@enregistrer("gobelin")\ndef _gobelin(niveau):\n    return 25 + 8 * niveau\n\n\n@enregistrer("squelette")\ndef _squelette(niveau):\n    return 20 + 6 * niveau\n\n\ndef creer_monstre(nom, niveau=1):\n    if nom not in _RECETTES:\n        raise ValueError(f"Monstre inconnu : {nom}")\n    return _RECETTES[nom](niveau)`, tests: `assert creer_monstre("slime") == 20 and creer_monstre("gobelin", 3) == 49, "slime 20, gobelin niveau 3 : 49"\nassert creer_monstre("squelette", 2) == 32, "squelette niveau 2 : 32"\nassert set(_RECETTES) == {"slime", "gobelin", "squelette"}, "trois recettes enregistrées"\ntry:\n    creer_monstre("dragon")\nexcept ValueError as e:\n    assert str(e) == "Monstre inconnu : dragon"\nelse:\n    raise AssertionError("un nom inconnu doit lever ValueError")`, need: ["@enregistrer(\"squelette\")"], ban: ["elif"], why: "Chaque recette s'inscrit elle-même : creer_monstre reste identique quel que soit le nombre de monstres." },
      ],
    },
    {
      id: "j4a-factory-method",
      title: "Factory Method",
      learn: [
        "**Le problème** : toutes les salles du donjon fonctionnent pareil (on entre, un texte s'affiche, un monstre apparaît), sauf UN détail : **quel monstre apparaît**. **L'idée** : la classe mère écrit **l'algorithme complet** (`entrer`) mais laisse un trou, une **méthode de création** (`creer_monstre`, abstraite) ; chaque sous-classe remplit le trou en choisissant quoi créer.",
        "Analogie : une **franchise de restaurants** : le déroulé (accueil, commande, service) est imposé partout, mais chaque pays choisit la recette de son burger local. `entrer()` appelle `self.creer_monstre()` sans savoir ce qu'il recevra. Ajouter la Crypte : une sous-classe de plus, zéro ligne modifiée ailleurs.",
        "Différence avec la fabrique simple : on utilise **l'héritage** ; c'est du polymorphisme appliqué à la création, et un cas particulier de **Template Method** (jour 6). La méthode fabrique peut déléguer au registre. On la croise partout : `setUp()` des tests, `get_queryset()` dans Django…",
      ],
      code: `from abc import ABC, abstractmethod

def creer_monstre(espece, niveau):          # la fabrique simple
    return f"{espece} (niveau {niveau})"

class Salle(ABC):
    def __init__(self, niveau=1):
        self.niveau = niveau
    @abstractmethod
    def creer_monstre(self):                 # ← la méthode fabrique
        ...
    def entrer(self, nom_hero):              # ← l'algorithme commun
        monstre = self.creer_monstre()
        return f"{nom_hero} entre dans {self.nom}", monstre

class SalleOrdinaire(Salle):
    nom = "une salle humide"
    def creer_monstre(self):
        espece = "slime" if self.niveau < 3 else "gobelin"
        return creer_monstre(espece, self.niveau)

class SalleDuTrone(Salle):
    nom = "la salle du trône"
    def creer_monstre(self):
        return creer_monstre("roi gobelin", self.niveau)

print(SalleOrdinaire(4).entrer("Aria"))
print(SalleDuTrone(2).entrer("Aria"))`,
      retiens: "Factory Method : la mère écrit l'algorithme et appelle une méthode de création abstraite ; chaque sous-classe choisit quoi créer.",
      keys: [["Factory Method", "La classe mère écrit l'algorithme et appelle une méthode de création ; chaque sous-classe la redéfinit pour choisir l'objet créé."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q2 · Dans Factory Method, qui décide de la classe concrète à créer ?", o: ["Le client", "Une sous-classe", "Un Singleton", "Le constructeur de la mère"], a: 1, why: "La mère définit la méthode fabrique ; chaque sous-classe la redéfinit." },
        { t: "qcm", code: `class Salle:\n    nom = "?"\n    def entrer(self):\n        return f"{self.nom} : {self.creer_monstre()}"\n\nclass Crypte(Salle):\n    nom = "la crypte"\n    def creer_monstre(self):\n        return "squelette"\n\nprint(Crypte().entrer())`, q: "Prédis l'affichage.", o: ["`? : squelette`", "`la crypte : squelette`", "Une erreur AttributeError", "`la crypte : None`"], a: 1, why: "entrer vient de la mère, mais self est une Crypte : self.nom et self.creer_monstre() sont ceux de la fille." },
        { t: "qcm", q: "Avec quel pattern du jour 6 Factory Method a-t-elle un lien de parenté ?", o: ["Observer", "Template Method", "Command", "Iterator"], a: 1, why: "La mère fixe l'algorithme, les filles remplissent une étape : ici, l'étape est la création." },
        { t: "py", q: "Complète : `Salle` (abstraite) a `entrer(hero)` qui renvoie `\"<hero> affronte <monstre>\"` en appelant la méthode fabrique abstraite `creer_monstre()`. Écris `Crypte` (crée `\"squelette\"`) et `Marais` (crée `\"crapaud géant\"`) sans réécrire `entrer`.", start: `from abc import ABC, abstractmethod\n\n\nclass Salle(ABC):\n    def entrer(self, hero):\n        pass\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Salle(ABC):\n    @abstractmethod\n    def creer_monstre(self):\n        ...\n\n    def entrer(self, hero):\n        return f"{hero} affronte {self.creer_monstre()}"\n\n\nclass Crypte(Salle):\n    def creer_monstre(self):\n        return "squelette"\n\n\nclass Marais(Salle):\n    def creer_monstre(self):\n        return "crapaud géant"`, tests: `assert Crypte().entrer("Aria") == "Aria affronte squelette", "la crypte crée un squelette"\nassert Marais().entrer("Borin") == "Borin affronte crapaud géant", "le marais crée un crapaud géant"\nassert "entrer" not in vars(Crypte) and "entrer" not in vars(Marais), "entrer est écrit une seule fois, dans Salle"\ntry:\n    Salle()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Salle doit être abstraite (creer_monstre abstraite)")`, need: ["@abstractmethod", "self.creer_monstre()"], why: "L'algorithme vit dans la mère ; chaque salle ne fournit que sa méthode de création." },
      ],
    },
    {
      id: "j4a-projectiles",
      title: "Entraînement 1 · La fabrique de projectiles",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex1_fabrique_projectiles.py`). Une fabrique simple à registre, mais cette fois les recettes sont des **classes** enregistrées par un **décorateur de classe** : « un décorateur de classe fonctionne comme un décorateur de fonction : il reçoit la classe et la renvoie. »",
        "Résultat attendu : `creer_projectile(\"arc\")` → `Flèche(10 dégâts, vitesse 30)`, `\"canon\"` → `Boulet(40 dégâts, vitesse 10)`, `\"catapulte\"` → `Bombe(60 dégâts, vitesse 5)`, et `\"lance-pierre\"` → `ValueError: Arme inconnue : lance-pierre`.",
      ],
      code: `print(creer_projectile("arc"))
print(creer_projectile("canon"))
print(creer_projectile("catapulte"))
creer_projectile("lance-pierre")
# Flèche(10 dégâts, vitesse 30)
# Boulet(40 dégâts, vitesse 10)
# Bombe(60 dégâts, vitesse 5)
# ValueError: Arme inconnue : lance-pierre`,
      brut: true,
      retiens: "Un décorateur de classe reçoit la classe, l'enregistre et la renvoie : le registre se remplit tout seul.",
      ex: [
        { t: "py", q: "Écris le registre `_PROJECTILES`, le décorateur de classe `enregistrer(arme)`, trois classes enregistrées (`Fleche` pour `\"arc\"`, `Boulet` pour `\"canon\"`, `Bombe` pour `\"catapulte\"`) avec un `__str__` au format du support, et `creer_projectile(arme)`.", start: `_PROJECTILES = {}\n\n`, sol: `_PROJECTILES = {}\n\n\ndef enregistrer(arme):\n    def decorer(classe):\n        _PROJECTILES[arme] = classe\n        return classe\n    return decorer\n\n\nclass Projectile:\n    NOM, DEGATS, VITESSE = "?", 0, 0\n\n    def __str__(self):\n        return f"{self.NOM}({self.DEGATS} dégâts, vitesse {self.VITESSE})"\n\n\n@enregistrer("arc")\nclass Fleche(Projectile):\n    NOM, DEGATS, VITESSE = "Flèche", 10, 30\n\n\n@enregistrer("canon")\nclass Boulet(Projectile):\n    NOM, DEGATS, VITESSE = "Boulet", 40, 10\n\n\n@enregistrer("catapulte")\nclass Bombe(Projectile):\n    NOM, DEGATS, VITESSE = "Bombe", 60, 5\n\n\ndef creer_projectile(arme):\n    if arme not in _PROJECTILES:\n        raise ValueError(f"Arme inconnue : {arme}")\n    return _PROJECTILES[arme]()`, tests: `assert str(creer_projectile("arc")) == "Flèche(10 dégâts, vitesse 30)", "arc"\nassert str(creer_projectile("canon")) == "Boulet(40 dégâts, vitesse 10)", "canon"\nassert str(creer_projectile("catapulte")) == "Bombe(60 dégâts, vitesse 5)", "catapulte"\ntry:\n    creer_projectile("lance-pierre")\nexcept ValueError as e:\n    assert str(e) == "Arme inconnue : lance-pierre", "message exact"\nelse:\n    raise AssertionError("une arme inconnue doit lever ValueError")\nassert isinstance(creer_projectile("arc"), Fleche), "la fabrique renvoie une instance"`, need: ["@enregistrer(\"arc\")"], ban: ["elif"], why: "Chaque classe s'inscrit elle-même : ajouter une arbalète = une classe décorée, rien d'autre." },
        { t: "qcm", q: "Que doit renvoyer un décorateur de classe comme `decorer(classe)` ?", o: ["None", "La classe elle-même (sinon le nom ne désigne plus la classe)", "Une instance de la classe", "Le registre"], a: 1, why: "@enregistrer(\"arc\") class Fleche équivaut à Fleche = enregistrer(\"arc\")(Fleche) : sans return, Fleche vaudrait None." },
      ],
    },
    {
      id: "j4a-niveaux",
      title: "Entraînement 2 · Factory Method : les niveaux",
      learn: [
        "Entraînement ★★☆ (`exercices/ex2_factory_method_niveaux.py`). Tous les niveaux se génèrent de la même façon ; seul l'**obstacle** change : buisson `b` en prairie, douve `~` au château, glace `v`. Résultats attendus : `NiveauPrairie().generer(9)` → `__b__b__b`, `NiveauChateau().generer(7)` → `__~__~_`, `NiveauGlace().generer(6)` → `__v__v`.",
        "Règle déduite des sorties : une case sur trois est un obstacle (positions 2, 5, 8…), les autres sont du sol `_`. `generer(longueur)` est écrit **une seule fois** dans la mère `Niveau` ; la méthode fabrique `creer_obstacle()` est abstraite.",
      ],
      code: `print(NiveauPrairie().generer(9))   # __b__b__b
print(NiveauChateau().generer(7))   # __~__~_
print(NiveauGlace().generer(6))     # __v__v`,
      brut: true,
      retiens: "L'algorithme de génération est commun ; chaque niveau ne fournit que son obstacle (la méthode fabrique).",
      ex: [
        { t: "py", q: "Écris `Niveau` (abstraite) avec `generer(longueur)` (une case sur trois, aux positions 2, 5, 8…, vaut `creer_obstacle()`, les autres `\"_\"`) et la méthode fabrique abstraite `creer_obstacle()`, puis `NiveauPrairie` (`\"b\"`), `NiveauChateau` (`\"~\"`), `NiveauGlace` (`\"v\"`).", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Niveau(ABC):\n    def generer(self, longueur):\n        cases = []\n        for i in range(longueur):\n            cases.append(self.creer_obstacle() if i % 3 == 2 else "_")\n        return "".join(cases)\n\n    @abstractmethod\n    def creer_obstacle(self):\n        ...\n\n\nclass NiveauPrairie(Niveau):\n    def creer_obstacle(self):\n        return "b"\n\n\nclass NiveauChateau(Niveau):\n    def creer_obstacle(self):\n        return "~"\n\n\nclass NiveauGlace(Niveau):\n    def creer_obstacle(self):\n        return "v"`, tests: `assert NiveauPrairie().generer(9) == "__b__b__b", "prairie"\nassert NiveauChateau().generer(7) == "__~__~_", "château"\nassert NiveauGlace().generer(6) == "__v__v", "glace"\nassert "generer" not in vars(NiveauGlace), "generer est écrit une seule fois, dans Niveau"`, need: ["@abstractmethod", "self.creer_obstacle()"], why: "Ajouter un niveau de lave = une sous-classe avec son creer_obstacle, sans toucher à generer." },
        { t: "qcm", code: `class Niveau:\n    def generer(self, n):\n        return "".join(self.creer_obstacle() if i % 3 == 2 else "_" for i in range(n))\n\nclass NiveauLave(Niveau):\n    def creer_obstacle(self):\n        return "^"\n\nprint(NiveauLave().generer(5))`, q: "Prédis l'affichage.", o: ["`__^__`", "`^^^^^`", "`_^_^_`", "`__^_^`"], a: 0, why: "Seule la position 2 (sur 0 à 4) est un obstacle : __^__." },
      ],
    },
  ],
});
