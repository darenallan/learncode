/* Jour 5 (1/2) · « Jour 5 - Patterns structurels.pptx », introduction et parties 01 et 02 :
   la famille « structure » (envelopper), Adapter (le service de scores du partenaire),
   Decorator (les enchantements), les décorateurs @ de Python et la différence entre les deux,
   entraînements 1 à 3 (exercices/ex1 à ex3 : règles reprises des diapositives). */
COURS.day("poo", {
  id: "j5a",
  label: "Jour 5 (1/2)",
  title: "Adapter et Decorator",
  summary: "Les patterns de structure assemblent des objets existants, le plus souvent en les enveloppant. Adapter traduit une interface étrangère ; Decorator empile des comportements avec la même interface ; à ne pas confondre avec les décorateurs @ de Python.",
  bricks: [
    {
      id: "j5a-structure",
      title: "La famille « structure » : envelopper",
      learn: [
        "Hier (jour 4), on a appris à **créer** les objets. Aujourd'hui, on apprend à les **assembler**, sans réécrire leurs classes.",
        "**Le geste du jour : envelopper.** Comme une coque de téléphone : le téléphone ne change pas, la coque ajoute quelque chose autour. Le code croit parler à l'objet… il parle à l'enveloppe, qui passe le message (on dit qu'elle **délègue**).",
        "Le studio demande : un classement en ligne chez un partenaire (**Adapter**), des armes enchantées (**Decorator**), des hordes (**Composite**), un bestiaire lent et parfois secret (**Proxy**), un menu simple (**Facade**).",
        "**La boussole** : ces patterns se ressemblent beaucoup. Pour les distinguer, demande-toi : l'enveloppe offre-t-elle **la même interface**, **une autre**, ou **une plus simple** ? Et quelle est son **intention** ?",
      ],
      retiens: "Les patterns de structure enveloppent et délèguent ; c'est l'interface offerte (même, autre, plus simple) et l'intention qui les distinguent.",
      keys: [["Délégation", "Un objet transmet un appel à un autre objet qu'il contient (self._arme.degats) au lieu de faire le travail lui-même."]],
      ex: [
        { t: "qcm", q: "Quel est « le geste » commun à 4 des 5 patterns de structure du jour ?", o: ["Hériter", "Envelopper un objet dans un autre qui délègue", "Créer des objets", "Supprimer des classes"], a: 1, why: "Adapter, Decorator, Proxy et Facade enveloppent : le client parle à l'enveloppe." },
        { t: "qcm", q: "Adapter, Decorator et Proxy ont presque le même diagramme. Qu'est-ce qui les distingue ?", o: ["Le nombre de classes", "Leur intention (et l'interface offerte)", "Le langage utilisé", "Rien"], a: 1, why: "La boussole du jour : c'est l'intention qui nomme le pattern." },
        { t: "qcm", q: "« Le menu ne doit pas connaître les 12 classes du moteur du jeu. » Quel pattern le studio annonce-t-il ?", o: ["Adapter", "Composite", "Facade", "Proxy"], a: 2, why: "Une interface plus simple devant tout un sous-système : Facade." },
      ],
    },
    {
      id: "j5a-adapter",
      title: "Adapter : le partenaire ne parle pas notre langue",
      learn: [
        "**Pense à l'adaptateur de prise en voyage** : ton chargeur ne change pas, la prise du mur non plus ; le petit adaptateur fait le lien.",
        "Le partenaire fournit `api.submit({\"game\": ..., \"player\": ..., \"kpoints\": score / 1000})` et `api.leaderboard(3)`. Si tout le jeu l'appelle directement, **son format s'infiltre partout**, on ne peut pas modifier son code, et on ne peut rien tester sans son serveur.",
        "**Adapter** : notre jeu décide de **son interface idéale** (`TableauDesScores` : `enregistrer(nom, score)`, `meilleurs(n)`), et **un seul objet traduit** vers le partenaire : noms, formats, unités.",
        "L'adaptateur **a** l'API dans un attribut (composition) et traduit chaque appel. C'est le D du jour 3 : on dépend de **notre** interface, pas des détails du partenaire.",
      ],
      retiens: "Adapter : on définit l'interface que notre code attend, et un objet traduit vers la classe existante qu'on ne peut pas modifier.",
      keys: [["Adapter", "Objet qui réalise l'interface attendue par notre code en traduisant chaque appel vers un objet existant à l'interface incompatible."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q1 · Le jeu doit utiliser une bibliothèque de sons dont les méthodes ne correspondent pas à notre interface. Pattern ?", o: ["Facade", "Adapter", "Proxy", "Composite"], a: 1, why: "On traduit une interface existante (non modifiable) vers celle qu'attend notre code." },
        { t: "qcm", q: "Pourquoi ne pas simplement modifier `ArcadeCloudAPI` ?", o: ["Parce que c'est trop long", "Parce que c'est le code du partenaire : on ne peut pas le modifier", "Parce que Python l'interdit", "Parce qu'elle est abstraite"], a: 1, why: "C'est la situation type de l'Adapter : une classe utile, mais étrangère et intouchable." },
        { t: "qcm", q: "Quelle forme d'adaptateur garde-t-on en Python ?", o: ["L'adaptateur de classe, par héritage multiple", "L'adaptateur d'objet, par composition : il A l'objet adapté", "Aucun", "Un Singleton"], a: 1, why: "La composition est plus souple : l'adaptateur contient l'API et délègue." },
      ],
    },
    {
      id: "j5a-adapter-code",
      title: "Adapter en Python",
      learn: [
        "L'adaptateur **traduit tout** : le nom de la méthode (`enregistrer` → `submit`), le format (un dictionnaire), et même l'unité (points → « kpoints »).",
        "Changer de partenaire = écrire **un nouvel adaptateur** ; le jeu ne bouge pas. En test, on donne au jeu un `TableauEnMemoire` qui a la même interface : zéro réseau.",
        "Dans la vraie vie, il y en a partout : les pilotes de bases de données, les « clients » d'API web, `io.TextIOWrapper` qui transforme des octets en texte.",
      ],
      code: `class ArcadeCloudAPI:                  # code du partenaire (simulé ici)
    def __init__(self):
        self._lignes = []
    def submit(self, payload):
        self._lignes.append(payload)
    def leaderboard(self, limit):
        tries = sorted(self._lignes, key=lambda l: -l["kpoints"])
        return tries[:limit]

class AdaptateurArcadeCloud:           # notre adaptateur
    def __init__(self, api, jeu="pyquest"):
        self._api = api                # composition !
        self._jeu = jeu
    def enregistrer(self, nom, score):
        self._api.submit({"game": self._jeu, "player": nom,
                          "kpoints": score / 1000})
    def meilleurs(self, n=3):
        return [(l["player"], round(l["kpoints"] * 1000))
                for l in self._api.leaderboard(n)]

tableau = AdaptateurArcadeCloud(ArcadeCloudAPI())
tableau.enregistrer("Aria", 1250)
tableau.enregistrer("Borin", 900)
print(tableau.meilleurs(2))`,
      retiens: "L'adaptateur A l'objet étranger et traduit noms, formats et unités ; en test, on injecte un tableau en mémoire au même protocole.",
      ex: [
        { t: "qcm", code: `class API:\n    def submit(self, p):\n        self.dernier = p\n\nclass Adaptateur:\n    def __init__(self, api):\n        self._api = api\n    def enregistrer(self, nom, score):\n        self._api.submit({"player": nom, "kpoints": score / 1000})\n\napi = API()\nAdaptateur(api).enregistrer("Aria", 1500)\nprint(api.dernier["kpoints"])`, q: "Prédis l'affichage.", o: ["`1500`", "`1.5`", "`0.15`", "Une erreur"], a: 1, why: "L'adaptateur convertit les points en kpoints : 1500 / 1000 = 1.5." },
        { t: "qcm", q: "Le studio change de partenaire de classement. Que faut-il modifier ?", o: ["Tout le jeu", "Écrire un nouvel adaptateur ; le jeu ne bouge pas", "Le protocole TableauDesScores", "Les tests du menu"], a: 1, why: "Le jeu ne connaît que son protocole ; seul le traducteur change." },
        { t: "py", q: "Écris `TableauEnMemoire` (même protocole que l'adaptateur : `enregistrer(nom, score)` et `meilleurs(n=3)` qui renvoie les `n` meilleurs `(nom, score)` du plus grand au plus petit), pour tester le jeu sans réseau.", start: `class TableauEnMemoire:\n    pass\n`, sol: `class TableauEnMemoire:\n    def __init__(self):\n        self._scores = []\n\n    def enregistrer(self, nom, score):\n        self._scores.append((nom, score))\n\n    def meilleurs(self, n=3):\n        return sorted(self._scores, key=lambda s: s[1], reverse=True)[:n]`, tests: `t = TableauEnMemoire()\nfor nom, s in [("Aria", 1250), ("Borin", 900), ("Lyra", 2000), ("Tom", 50)]:\n    t.enregistrer(nom, s)\nassert t.meilleurs() == [("Lyra", 2000), ("Aria", 1250), ("Borin", 900)], "les 3 meilleurs, du plus grand au plus petit"\nassert t.meilleurs(1) == [("Lyra", 2000)], "meilleurs(1)"`, why: "Même protocole que l'adaptateur : le jeu peut recevoir l'un ou l'autre, et le test n'a besoin d'aucun serveur." },
      ],
    },
    {
      id: "j5a-manettes",
      title: "Entraînement 1 · Adapter : brancher toutes les manettes",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex1_adapter_manettes.py`). Le jeu attend un contrôleur avec `prochaine_action()` qui renvoie `\"haut\"`, `\"bas\"`, `\"gauche\"`, `\"droite\"` ou `\"attaque\"`. Mais `ManetteRetro.lire_code()` donne `8, 2, 4, 6, 5`, et `ClavierUSB.touche_pressee()` donne `z, s, q, d` ou espace.",
        "Écris `AdaptateurManette` et `AdaptateurClavier`, **sans modifier les appareils**. Un code inconnu donne `\"rien\"`. Astuce : un dictionnaire `{code: action}` et `.get(code, \"rien\")`, sans aucun if. `jouer(controleur, n)` renvoie `n` actions.",
        "Résultat attendu : `['haut', 'haut', 'attaque', 'rien']` et `['gauche', 'attaque']`. `jouer()` ne sait pas quel appareil il tient : les deux parlent la même langue.",
      ],
      code: `manette = AdaptateurManette(ManetteRetro([8, 8, 5, 0]))
print(jouer(manette, 4))      # ['haut', 'haut', 'attaque', 'rien']
clavier = AdaptateurClavier(ClavierUSB(["q", " "]))
print(jouer(clavier, 2))      # ['gauche', 'attaque']`,
      brut: true,
      retiens: "Deux appareils étrangers, deux adaptateurs, un seul protocole : jouer() ne voit que prochaine_action().",
      ex: [
        { t: "py", q: "Écris `AdaptateurManette`, `AdaptateurClavier` (chacun avec `prochaine_action()`, un dictionnaire de traduction et `.get(..., \"rien\")`) et `jouer(controleur, n)`. Les appareils sont fournis et ne doivent pas être modifiés.", start: `class ManetteRetro:\n    def __init__(self, codes):\n        self._codes = list(codes)\n\n    def lire_code(self):\n        return self._codes.pop(0)\n\n\nclass ClavierUSB:\n    def __init__(self, touches):\n        self._touches = list(touches)\n\n    def touche_pressee(self):\n        return self._touches.pop(0)\n\n`, sol: `class ManetteRetro:\n    def __init__(self, codes):\n        self._codes = list(codes)\n\n    def lire_code(self):\n        return self._codes.pop(0)\n\n\nclass ClavierUSB:\n    def __init__(self, touches):\n        self._touches = list(touches)\n\n    def touche_pressee(self):\n        return self._touches.pop(0)\n\n\nclass AdaptateurManette:\n    ACTIONS = {8: "haut", 2: "bas", 4: "gauche", 6: "droite", 5: "attaque"}\n\n    def __init__(self, manette):\n        self._manette = manette\n\n    def prochaine_action(self):\n        return self.ACTIONS.get(self._manette.lire_code(), "rien")\n\n\nclass AdaptateurClavier:\n    ACTIONS = {"z": "haut", "s": "bas", "q": "gauche", "d": "droite", " ": "attaque"}\n\n    def __init__(self, clavier):\n        self._clavier = clavier\n\n    def prochaine_action(self):\n        return self.ACTIONS.get(self._clavier.touche_pressee(), "rien")\n\n\ndef jouer(controleur, n):\n    return [controleur.prochaine_action() for _ in range(n)]`, tests: `assert jouer(AdaptateurManette(ManetteRetro([8, 8, 5, 0])), 4) == ["haut", "haut", "attaque", "rien"], "manette du support"\nassert jouer(AdaptateurClavier(ClavierUSB(["q", " "])), 2) == ["gauche", "attaque"], "clavier du support"\nassert jouer(AdaptateurClavier(ClavierUSB(["z", "x", "d"])), 3) == ["haut", "rien", "droite"], "touche inconnue : rien"`, ban: ["if ", "isinstance"], why: "Chaque adaptateur traduit son appareil vers le même protocole ; jouer() reste unique." },
        { t: "qcm", q: "Pourquoi `jouer()` fonctionne-t-il avec les deux adaptateurs sans aucun if ?", o: ["Parce qu'ils héritent de ManetteRetro", "Parce qu'ils réalisent le même protocole : prochaine_action()", "Parce que jouer teste leur type", "Parce que ce sont des Singletons"], a: 1, why: "C'est le point à faire émerger du corrigé : jouer() ne sait pas lequel il tient." },
      ],
    },
    {
      id: "j5a-explosion",
      title: "Decorator : le problème de l'explosion des sous-classes",
      learn: [
        "Épée de feu, de givre, affûtée… et toutes les combinaisons. Par héritage : `EpeeDeFeu`, `EpeeDeGivre`, `EpeeDeFeuEtDeGivre`… **3 enchantements = 7 sous-classes** (2³ − 1), **4 = 15**. Et pareil pour la hache, l'arc, le bâton.",
        "Pire : **tout est figé à la création**. Une `EpeeDeFeu` ne pourra jamais devenir « de feu et de givre » en cours de partie.",
        "**L'idée : des couches.** Une classe **par enchantement** (pas par combinaison), qu'on **empile** sur l'arme, quand on veut.",
      ],
      retiens: "Une sous-classe par combinaison explose (2ⁿ − 1) et fige tout à la création ; on veut une classe par option, empilable à l'exécution.",
      ex: [
        { t: "qcm", q: "Avec une sous-classe par combinaison, combien de classes d'épées enchantées pour 4 enchantements ?", o: ["4", "8", "15", "16"], a: 2, why: "2⁴ − 1 = 15 combinaisons non vides." },
        { t: "fill", q: "3 enchantements combinés par héritage donnent 2³ − 1 = ___ sous-classes par arme.", a: ["7", "sept"], why: "Toutes les combinaisons non vides de 3 options." },
        { t: "qcm", q: "Quel autre défaut de l'héritage le cours souligne-t-il ici ?", o: ["Il est lent", "Tout est figé à la création : on ne peut pas enchanter une arme en cours de partie", "Il interdit les attributs", "Il oblige à utiliser des Protocol"], a: 1, why: "Une EpeeDeFeu ne peut pas devenir « de feu et de givre » sans être recréée." },
      ],
    },
    {
      id: "j5a-decorator-idee",
      title: "Decorator : l'idée",
      learn: [
        "**Pense aux vêtements** : un t-shirt, puis un pull, puis un manteau. Tu restes toi-même ; chaque couche ajoute quelque chose, et on peut en enlever ou changer l'ordre.",
        "Un **décorateur** enveloppe l'objet et a **la même interface** que lui. Il **passe tout** à l'objet enveloppé (il délègue) et **ajoute sa touche** au passage.",
        "Le secret : le décorateur **EST une Arme** (même méthodes) **ET A une Arme** (dans `_arme`). C'est pour ça qu'on peut empiler : `Affute(Feu(epee))`. Chaque enchantement ne réécrit **que ce qu'il change**.",
      ],
      retiens: "Decorator : le décorateur EST et A l'objet ; il délègue tout et ajoute sa touche, et les couches s'empilent.",
      keys: [["Decorator", "Objet qui enveloppe un autre objet de même interface, lui délègue tout et ajoute un comportement ; les décorateurs s'empilent à l'exécution."]],
      ex: [
        { t: "qcm", q: "Quelles sont les deux relations qui permettent l'empilement des décorateurs ?", o: ["Il hérite de deux classes", "Il EST une Arme (même interface) et A une Arme (composition)", "Il est un Singleton et un Prototype", "Il A une liste d'armes"], a: 1, why: "Même interface pour être utilisé comme une arme, composition pour déléguer à la couche du dessous." },
        { t: "qcm", q: "Boss de fin Q2 · Des armes avec des enchantements cumulables, ajoutés en cours de partie. Pattern ?", o: ["Decorator", "Builder", "Adapter", "Singleton"], a: 0, why: "Chaque enchantement enveloppe l'arme en gardant la même interface : ils s'empilent." },
        { t: "qcm", q: "Que redéfinit `EnchantementDeFeu` ?", o: ["Toutes les méthodes de l'arme", "Seulement ce qu'il change (nom et dégâts) ; le reste est délégué par la base", "Rien", "Le constructeur de l'arme"], a: 1, why: "ArmeDecorateur délègue tout par défaut ; chaque enchantement n'écrit que sa touche." },
      ],
    },
    {
      id: "j5a-decorator-code",
      title: "Decorator en Python : les enchantements",
      learn: [
        "La classe de base `ArmeDecorateur` délègue tout. `EnchantementDeFeu` ne réécrit que `nom` (+ « de feu ») et `degats` (+4). Pour `epee.degats`, l'appel traverse les couches : affûtée → feu → arme (8), puis remonte : 8 + 4.",
        "Le gain : **3 enchantements = 3 classes**, et toutes les combinaisons sont gratuites.",
        "**L'ordre peut compter** : « doubler les dégâts » avant ou après le feu ne donne pas le même résultat. Et petit prix à payer : `isinstance(epee, Arme)` devient faux, car l'épée est enveloppée.",
      ],
      code: `from dataclasses import dataclass

@dataclass
class Arme:
    nom: str
    degats: int
    critique: float = 0.0

class ArmeDecorateur:
    def __init__(self, arme):
        self._arme = arme              # l'objet enveloppé
    @property
    def nom(self):
        return self._arme.nom          # délégation...
    @property
    def degats(self):
        return self._arme.degats       # ...par défaut
    @property
    def critique(self):
        return self._arme.critique

class EnchantementDeFeu(ArmeDecorateur):
    @property
    def nom(self):
        return self._arme.nom + " de feu"
    @property
    def degats(self):
        return self._arme.degats + 4   # sa seule touche

class EnchantementAffute(ArmeDecorateur):
    @property
    def nom(self):
        return self._arme.nom + " affûtée"
    @property
    def critique(self):
        return self._arme.critique + 0.15

epee = Arme("Épée", 8, critique=0.1)
epee = EnchantementAffute(EnchantementDeFeu(epee))
print(epee.nom, epee.degats, epee.critique)`,
      retiens: "Chaque enchantement ne redéfinit que sa touche ; l'ordre des couches peut compter ; on vérifie le protocole, pas la classe.",
      ex: [
        { t: "qcm", code: `class Arme:\n    def __init__(self, nom, degats):\n        self.nom, self.degats = nom, degats\n\nclass Deco:\n    def __init__(self, arme):\n        self._arme = arme\n    @property\n    def degats(self):\n        return self._arme.degats\n\nclass Feu(Deco):\n    @property\n    def degats(self):\n        return self._arme.degats + 4\n\nclass Double(Deco):\n    @property\n    def degats(self):\n        return self._arme.degats * 2\n\ne = Arme("Épée", 8)\nprint(Double(Feu(e)).degats, Feu(Double(e)).degats)`, q: "Prédis l'affichage : l'ordre des couches compte-t-il ?", o: ["`24 24`", "`24 20`", "`20 24`", "`16 12`"], a: 1, why: "Double(Feu(e)) : (8 + 4) × 2 = 24 ; Feu(Double(e)) : 8 × 2 + 4 = 20." },
        { t: "qcm", q: "Après `epee = EnchantementDeFeu(Arme(\"Épée\", 8))`, que vaut `isinstance(epee, Arme)` ?", o: ["True", "False", "Une erreur", "None"], a: 1, why: "L'enveloppe n'est pas une Arme au sens de la classe : c'est le prix à payer, on vérifie le protocole." },
        { t: "py", q: "Ajoute `EnchantementDeGivre` (+2 dégâts, nom + `\" de givre\"`) en ne redéfinissant que ce qu'il change. `ArmeDecorateur` et `EnchantementDeFeu` sont fournis.", start: `class Arme:\n    def __init__(self, nom, degats, critique=0.0):\n        self.nom, self.degats, self.critique = nom, degats, critique\n\n\nclass ArmeDecorateur:\n    def __init__(self, arme):\n        self._arme = arme\n\n    @property\n    def nom(self):\n        return self._arme.nom\n\n    @property\n    def degats(self):\n        return self._arme.degats\n\n    @property\n    def critique(self):\n        return self._arme.critique\n\n\nclass EnchantementDeFeu(ArmeDecorateur):\n    @property\n    def nom(self):\n        return self._arme.nom + " de feu"\n\n    @property\n    def degats(self):\n        return self._arme.degats + 4\n`, sol: `class Arme:\n    def __init__(self, nom, degats, critique=0.0):\n        self.nom, self.degats, self.critique = nom, degats, critique\n\n\nclass ArmeDecorateur:\n    def __init__(self, arme):\n        self._arme = arme\n\n    @property\n    def nom(self):\n        return self._arme.nom\n\n    @property\n    def degats(self):\n        return self._arme.degats\n\n    @property\n    def critique(self):\n        return self._arme.critique\n\n\nclass EnchantementDeFeu(ArmeDecorateur):\n    @property\n    def nom(self):\n        return self._arme.nom + " de feu"\n\n    @property\n    def degats(self):\n        return self._arme.degats + 4\n\n\nclass EnchantementDeGivre(ArmeDecorateur):\n    @property\n    def nom(self):\n        return self._arme.nom + " de givre"\n\n    @property\n    def degats(self):\n        return self._arme.degats + 2`, tests: `e = EnchantementDeGivre(EnchantementDeFeu(Arme("Hache", 10, 0.2)))\nassert e.nom == "Hache de feu de givre", "les noms s'empilent"\nassert e.degats == 16, "10 + 4 + 2"\nassert e.critique == 0.2, "le critique traverse les couches"\nassert "critique" not in vars(EnchantementDeGivre), "le givre ne redéfinit que ce qu'il change"`, need: ["class EnchantementDeGivre(ArmeDecorateur)"], why: "La base délègue le critique ; le givre ne touche qu'au nom et aux dégâts." },
      ],
    },
    {
      id: "j5a-decorateur-python",
      title: "Et les décorateurs @ de Python ?",
      learn: [
        "Python a aussi des **décorateurs** `@`, pour les **fonctions**. Même idée : envelopper pour ajouter un comportement, sans toucher au code.",
        "Un décorateur de fonction **reçoit une fonction et en renvoie une nouvelle**, l'`enveloppe`, qui fait quelque chose avant/après et appelle la vraie fonction au milieu. `@chronometre` au-dessus de `def generer_donjon` veut juste dire : `generer_donjon = chronometre(generer_donjon)`.",
        "`functools.wraps` : sans lui, la fonction décorée perd son nom et sa docstring. À mettre à chaque fois. Tu en utilises déjà : `@property`, `@dataclass`, `@abstractmethod`, `@functools.cache`.",
      ],
      code: `import functools, time

def chronometre(fonction):            # décorateur de fonction
    @functools.wraps(fonction)        # garde nom et docstring
    def enveloppe(*args, **kwargs):
        debut = time.perf_counter()
        resultat = fonction(*args, **kwargs)
        duree = time.perf_counter() - debut
        print(f"{fonction.__name__} : {duree * 1000:.1f} ms")
        return resultat
    return enveloppe

@chronometre     # generer_donjon = chronometre(generer_donjon)
def generer_donjon(taille):
    return [["#"] * taille for _ in range(taille)]

donjon = generer_donjon(200)
print(len(donjon), generer_donjon.__name__)`,
      retiens: "@deco sur un def équivaut à f = deco(f) ; l'enveloppe fait sa touche et appelle la fonction ; toujours functools.wraps.",
      keys: [["Décorateur de fonction (Python)", "Fonction qui reçoit une fonction et renvoie une enveloppe ; @nom au-dessus d'un def équivaut à f = nom(f)."]],
      ex: [
        { t: "qcm", code: `def deco(f):\n    def enveloppe(*args):\n        return f(*args) + 1\n    return enveloppe\n\n@deco\ndef niveau(x):\n    return x * 10\n\nprint(niveau(2), niveau.__name__)`, q: "Prédis l'affichage (sans functools.wraps).", o: ["`21 niveau`", "`21 enveloppe`", "`20 niveau`", "`30 enveloppe`"], a: 1, why: "niveau est remplacé par l'enveloppe : 2 × 10 + 1 = 21, et sans wraps son nom devient enveloppe." },
        { t: "fill", q: "Pour qu'une fonction décorée garde son `__name__` et sa docstring, on utilise `functools.___`.", a: ["wraps", "wraps()"], why: "@functools.wraps(fonction) copie les métadonnées sur l'enveloppe." },
        { t: "qcm", q: "`@chronometre` posé au-dessus de `def generer_donjon` équivaut à…", o: ["chronometre = generer_donjon(chronometre)", "generer_donjon = chronometre(generer_donjon)", "generer_donjon()", "import chronometre"], a: 1, why: "C'est la ligne à retenir : f = deco(f), exécutée une fois, au moment du def." },
      ],
    },
    {
      id: "j5a-match",
      title: "Pattern Decorator ou décorateur @ : le match",
      learn: [
        "**Le pattern Decorator** enveloppe un **objet** (une arme, une boisson), **pendant la partie**, autant de fois qu'on veut. On le reconnaît à des appels emboîtés `Affute(Feu(epee))` et un attribut `_arme`.",
        "**Le décorateur** `@` **de Python** enveloppe une **fonction**, **une seule fois**, au moment du `def`. On le reconnaît au `@nom` juste au-dessus d'un `def`.",
        "**Cousins, pas jumeaux.** Au contrôle, « Decorator » tout court désigne le pattern (les objets). `@property` n'est **pas** le pattern Decorator.",
      ],
      retiens: "Pattern Decorator : des objets enveloppés à l'exécution ; décorateur @ : une fonction enveloppée au moment du def. Cousins, pas jumeaux.",
      ex: [
        { t: "qcm", q: "`@property` est-il le pattern Decorator du Gang of Four ?", o: ["Oui, c'est le même", "Non : c'est un décorateur de Python, un cousin syntaxique", "Oui, mais seulement pour les attributs", "Non, c'est un Proxy"], a: 1, why: "Le sondage du prof : @property enveloppe une fonction au moment du def ; le pattern enveloppe des objets à l'exécution." },
        { t: "qcm", q: "Quand le pattern Decorator s'applique-t-il ?", o: ["Une seule fois, au chargement du module", "À l'exécution, autant de fois qu'on veut, dans l'ordre qu'on veut", "Seulement dans __init__", "Jamais en Python"], a: 1, why: "On peut enchanter une arme en pleine partie, puis encore une fois." },
        { t: "qcm", q: "Au contrôle, « Decorator » sans précision désigne…", o: ["Le @ de Python", "Le pattern GoF, qui enveloppe des objets", "functools.wraps", "Un Builder"], a: 1, why: "C'est la convention donnée par le prof." },
      ],
    },
    {
      id: "j5a-taverne",
      title: "Entraînement 2 · Decorator : les boissons de la taverne",
      learn: [
        "Entraînement ★☆☆ (`exercices/ex2_decorator_taverne.py`). Une classe abstraite `Boisson` : `description()` et `prix()`. Boissons de base : `The` (2.0, « Thé ») et `Hydromel` (4.5).",
        "Le décorateur `Supplement` enveloppe une `Boisson` **et EST une Boisson**. `Lait` (+0.5, « au lait »), `Miel` (+0.8, « au miel »), `Epices` (+1.0, « aux épices »). On peut empiler, même deux fois le même. Chaque supplément appelle `self._boisson.prix()` et ajoute le sien.",
        "Résultat attendu : `Thé au lait au miel 3.3` et `Hydromel aux épices aux épices 6.5`. Interdit de créer une classe `TheAuLait` !",
      ],
      code: `b = Miel(Lait(The()))
print(b.description(), b.prix())     # Thé au lait au miel 3.3
h = Epices(Epices(Hydromel()))
print(h.description(), h.prix())     # Hydromel aux épices aux épices 6.5`,
      brut: true,
      retiens: "Un supplément EST une boisson et A une boisson : il ajoute son prix et son texte à ceux de la couche du dessous.",
      ex: [
        { t: "py", q: "Écris `Boisson` (abstraite), `The`, `Hydromel`, le décorateur abstrait `Supplement(Boisson)` et `Lait`, `Miel`, `Epices`.", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass Boisson(ABC):\n    @abstractmethod\n    def description(self):\n        ...\n\n    @abstractmethod\n    def prix(self):\n        ...\n\n\nclass The(Boisson):\n    def description(self):\n        return "Thé"\n\n    def prix(self):\n        return 2.0\n\n\nclass Hydromel(Boisson):\n    def description(self):\n        return "Hydromel"\n\n    def prix(self):\n        return 4.5\n\n\nclass Supplement(Boisson):\n    TEXTE, SURCOUT = "", 0.0\n\n    def __init__(self, boisson):\n        self._boisson = boisson\n\n    def description(self):\n        return self._boisson.description() + " " + self.TEXTE\n\n    def prix(self):\n        return self._boisson.prix() + self.SURCOUT\n\n\nclass Lait(Supplement):\n    TEXTE, SURCOUT = "au lait", 0.5\n\n\nclass Miel(Supplement):\n    TEXTE, SURCOUT = "au miel", 0.8\n\n\nclass Epices(Supplement):\n    TEXTE, SURCOUT = "aux épices", 1.0`, tests: `b = Miel(Lait(The()))\nassert b.description() == "Thé au lait au miel" and round(b.prix(), 2) == 3.3, "thé au lait au miel : 3.3"\nh = Epices(Epices(Hydromel()))\nassert h.description() == "Hydromel aux épices aux épices" and round(h.prix(), 2) == 6.5, "deux fois les épices : 6.5"\nassert isinstance(Lait(The()), Boisson), "un supplément EST une boisson"`, need: ["class Supplement(Boisson)", "self._boisson"], why: "Une classe par supplément suffit : toutes les combinaisons s'obtiennent en empilant." },
        { t: "qcm", q: "Combien de classes faut-il écrire pour 3 suppléments, avec le Decorator ?", o: ["3 (plus la base Supplement)", "7", "8", "15"], a: 0, why: "Une classe par supplément ; les combinaisons sont gratuites." },
      ],
    },
    {
      id: "j5a-decorateurs-python",
      title: "Entraînement 3 · Les décorateurs @ de Python",
      learn: [
        "Entraînement ★★★ (`exercices/ex3_decorateurs_python.py`). `@compter_appels` ajoute un compteur `appels` à la fonction. `@journaliser(journal)` note « nom(args) -> résultat » : c'est un décorateur **avec paramètre**. `@memoiser` garde les résultats déjà calculés. Toujours avec `functools.wraps`.",
        "Astuce : un décorateur avec paramètre, c'est **3 étages** de fonctions : `journaliser(journal)` renvoie le décorateur, qui renvoie l'enveloppe.",
        "Résultat attendu : `['degats(10, 2) -> 20']` et `1000 xp_requise`. Formule fixée ici : `xp_requise(n)` vaut 0 pour n ≤ 1, sinon `xp_requise(n - 1) + 100 * (n - 1)`. Le prof : `@memoiser`, c'est déjà un **Proxy de cache**.",
      ],
      code: `@journaliser(JOURNAL)
def degats(base, multiplicateur):
    return base * multiplicateur

degats(10, 2)
print(JOURNAL)                                  # ['degats(10, 2) -> 20']
print(xp_requise(5), xp_requise.__name__)       # 1000 xp_requise`,
      brut: true,
      retiens: "Décorateur à paramètre = 3 étages : la fabrique de décorateur, le décorateur, l'enveloppe.",
      ex: [
        { t: "py", q: "Écris `compter_appels`, `journaliser(journal)` et `memoiser` (tous avec `functools.wraps`), puis décore `xp_requise` avec `@memoiser` et `@compter_appels`.", start: `import functools\n\n\n# TODO : compter_appels, journaliser(journal), memoiser\n\n\ndef xp_requise(niveau):\n    if niveau <= 1:\n        return 0\n    return xp_requise(niveau - 1) + 100 * (niveau - 1)\n`, sol: `import functools\n\n\ndef compter_appels(fonction):\n    @functools.wraps(fonction)\n    def enveloppe(*args, **kwargs):\n        enveloppe.appels += 1\n        return fonction(*args, **kwargs)\n    enveloppe.appels = 0\n    return enveloppe\n\n\ndef journaliser(journal):\n    def decorateur(fonction):\n        @functools.wraps(fonction)\n        def enveloppe(*args):\n            resultat = fonction(*args)\n            texte = ", ".join(repr(a) for a in args)\n            journal.append(f"{fonction.__name__}({texte}) -> {resultat!r}")\n            return resultat\n        return enveloppe\n    return decorateur\n\n\ndef memoiser(fonction):\n    cache = {}\n\n    @functools.wraps(fonction)\n    def enveloppe(*args):\n        if args not in cache:\n            cache[args] = fonction(*args)\n        return cache[args]\n    return enveloppe\n\n\n@memoiser\n@compter_appels\ndef xp_requise(niveau):\n    """XP totale pour atteindre un niveau."""\n    if niveau <= 1:\n        return 0\n    return xp_requise(niveau - 1) + 100 * (niveau - 1)`, tests: `JOURNAL = []\n@journaliser(JOURNAL)\ndef degats(base, multiplicateur):\n    return base * multiplicateur\ndegats(10, 2)\nassert JOURNAL == ["degats(10, 2) -> 20"], "le journal du support"\nassert degats.__name__ == "degats", "journaliser garde le nom (wraps)"\nassert xp_requise(5) == 1000 and xp_requise.__name__ == "xp_requise", "1000 xp_requise"\nxp_requise(5)\nassert xp_requise.__wrapped__.appels == 5, "grâce au cache, chaque niveau n'est calculé qu'une fois"\n@compter_appels\ndef f():\n    return 1\nf(); f()\nassert f.appels == 2, "compter_appels compte"`, need: ["functools.wraps"], why: "Trois décorateurs, une même mécanique : l'enveloppe fait sa touche autour de l'appel à la fonction." },
        { t: "qcm", q: "Selon le prof, `@memoiser` ressemble à quel pattern de structure ?", o: ["Adapter", "Proxy de cache", "Composite", "Facade"], a: 1, why: "Même interface que la fonction, mais il intercepte les appels pour éviter de recalculer : c'est un proxy de cache." },
        { t: "qcm", q: "Combien d'« étages » de fonctions imbriquées pour un décorateur à paramètre comme `journaliser(journal)` ?", o: ["1", "2", "3", "4"], a: 2, why: "journaliser(journal) renvoie le décorateur, qui renvoie l'enveloppe." },
      ],
    },
  ],
});
