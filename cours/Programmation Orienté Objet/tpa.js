/* TP guidé (1/2) · « TP guidé - La Guilde des Aventuriers.pdf », pages 1 à 20 :
   le principe du TP, partie 1 (fabrique simple, Factory Method, Abstract Factory, Builder,
   Prototype, Singleton) et partie 2 (Adapter, Decorator, Composite, Proxy, Facade).
   Chaque brique reprend le code du TP, son « Testez » (résultat attendu au caractère près)
   et son « À vous » comme exercice noté. */
(() => {
  // Le code de base du TP (creation.py), répété dans les exemples pour qu'ils s'exécutent seuls.
  const AVENTURIER = `from dataclasses import dataclass


@dataclass
class Aventurier:
    nom: str
    role: str
    pv: int
    force: int
    rang: str = "bronze"
    bourse: int = 0

    def puissance(self):
        return self.force

    def cout_journalier(self):
        return 2 + self.force // 4


def creer_guerrier(nom, niveau):
    return Aventurier(nom, "guerrier", 30 + 5 * niveau, 8 + niveau)


def creer_mage(nom, niveau):
    return Aventurier(nom, "mage", 20 + 3 * niveau, 5 + 2 * niveau)


def creer_voleur(nom, niveau):
    return Aventurier(nom, "voleur", 24 + 4 * niveau, 6 + niveau)


RECETTES = {
    "guerrier": creer_guerrier,
    "mage": creer_mage,
    "voleur": creer_voleur,
}


def creer_aventurier(nom, role, niveau=1):
    if role not in RECETTES:
        raise ValueError(f"Rôle inconnu : {role}")
    recette = RECETTES[role]
    return recette(nom, niveau)
`;
  const TRESORERIE = `class Tresorerie:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.solde = 100
        return cls._instance

    def encaisser(self, montant):
        self.solde += montant

    def payer(self, montant):
        if montant > self.solde:
            raise ValueError("Caisse insuffisante")
        self.solde -= montant
`;
  const BUILDER = `from dataclasses import dataclass


@dataclass(frozen=True)
class Contrat:
    client: str
    mission: str
    prime: int
    clauses: tuple


class ContratBuilder:
    def __init__(self):
        self._client = None
        self._mission = None
        self._prime = 10
        self._clauses = []

    def pour(self, client):
        self._client = client
        return self

    def mission(self, texte):
        self._mission = texte
        return self

    def prime(self, montant):
        self._prime = montant
        return self

    def clause(self, texte):
        self._clauses.append(texte)
        return self

    def signer(self):
        if self._client is None or self._mission is None:
            raise ValueError("Client et mission obligatoires")
        return Contrat(self._client, self._mission, self._prime, tuple(self._clauses))
`;
  const MISSION = `class Mission:
    def __init__(self, titre, prime):
        self._titre = titre
        self._prime = prime

    def titre(self):
        return self._titre

    def prime(self):
        return self._prime


class OptionDeMission:
    """Une option A une mission et offre les MÊMES méthodes qu'elle."""

    def __init__(self, mission):
        self._mission = mission

    def titre(self):
        return self._mission.titre()

    def prime(self):
        return self._mission.prime()


class Urgente(OptionDeMission):
    def titre(self):
        return "URGENT - " + self._mission.titre()

    def prime(self):
        return self._mission.prime() * 1.5


class Discrete(OptionDeMission):
    def titre(self):
        return self._mission.titre() + " (discrétion exigée)"

    def prime(self):
        return self._mission.prime() + 30
`;
  const REPUTATION = `class ReputationEnMemoire:
    def __init__(self, scores):
        self._scores = scores

    def score(self, nom):
        return self._scores.get(nom, 0)

    def est_fiable(self, nom):
        return self.score(nom) >= 60
`;

  COURS.day("poo", {
    id: "tpa",
    label: "TP guidé (1/2)",
    title: "La Guilde des Aventuriers : créer et assembler",
    summary: "Le TP guidé code les patterns des jours 4 et 5 dans le logiciel d'une guilde : recrutement (fabrique simple), quêtes (Factory Method), équipement par région (Abstract Factory), contrats (Builder), bestiaire (Prototype), trésorerie (Singleton), puis réputation (Adapter), missions à options (Decorator), escouades (Composite), archives (Proxy) et guichet (Facade).",
    bricks: [
      {
        id: "tpa-principe",
        title: "Le principe du TP",
        learn: [
          "Vous construisez, morceau par morceau, le logiciel d'une **guilde d'aventuriers** : recrutement, équipement, contrats, missions, trésorerie, cérémonies. Chaque pattern arrive **exactement là où il devient la solution naturelle** d'un problème. Pour chacun, la même recette : **1. le problème** (ce qui coince sans le pattern), **2. les étapes** (du code à taper, expliqué ligne à ligne), **3. Testez** (un essai et le résultat attendu, **au caractère près**), **4. À vous** (une petite extension à écrire seul).",
          "Les règles du jeu : **tapez le code, ne le copiez-collez pas** ; faites les patterns **dans l'ordre** (chaque partie réutilise les précédentes) ; **ne passez pas à la suite** tant que le test n'affiche pas exactement le résultat attendu. Les « À vous » ne donnent pas de code : c'est là que vous vérifiez que vous savez faire seul.",
          "Quatre fichiers dans `guilde/` : `creation.py` (partie 1 : fabriques, builder, prototype, singleton), `structure.py` (partie 2 : adapter, decorator, composite, proxy, facade), `comportement.py` (partie 3 : strategy, observer, command, state, template, iterator, chain), `main.py` (le boss final : les 18 patterns ensemble), plus `essai.py`, votre brouillon de test, remplacé à chaque « Testez ».",
        ],
        retiens: "Problème → étapes → Testez (au caractère près) → À vous : on ne passe à la suite que quand le test est exact.",
        ex: [
          { t: "qcm", q: "Dans le TP, que faire tant que l'essai n'affiche pas exactement le résultat attendu ?", o: ["Passer quand même à la suite", "Ne pas passer à la suite : corriger jusqu'à obtenir le résultat au caractère près", "Copier le corrigé", "Supprimer le test"], a: 1, why: "C'est une des règles du jeu : chaque partie réutilise les précédentes." },
          { t: "qcm", q: "Dans quel fichier du TP vont les patterns de structure ?", o: ["creation.py", "structure.py", "comportement.py", "main.py"], a: 1, why: "Partie 2 : adapter, decorator, composite, proxy, facade dans structure.py." },
          { t: "qcm", q: "Pourquoi le TP demande-t-il de taper le code plutôt que de le copier-coller ?", o: ["Pour aller plus vite", "C'est en l'écrivant qu'on le comprend", "Parce que le PDF est protégé", "Pour éviter les accents"], a: 1, why: "C'est la première règle du jeu : lire les explications et taper chaque ligne." },
        ],
      },
      {
        id: "tpa-fabrique",
        title: "1 · Fabrique simple : le bureau de recrutement",
        learn: [
          "**Le problème** : la guilde recrute des guerriers, des mages et des voleurs. Si chaque fichier écrit `Aventurier(\"Borin\", \"guerrier\", 35, 9)` dans son coin, les chiffres finiront par diverger. Il faut **une seule porte d'entrée** pour recruter.",
          "**Les étapes** : la donnée `Aventurier` (`@dataclass` écrit `__init__` et `__repr__` ; les champs avec une valeur par défaut viennent toujours après les autres) ; **une fonction par rôle** (les chiffres d'un rôle ne sont écrits qu'à un seul endroit) ; le **registre** `RECETTES` qui associe un rôle à une **fonction** (sans parenthèses : on ne l'appelle pas encore) et la porte d'entrée `creer_aventurier`.",
          "Aucune cascade de `if role == ...` : ajouter un rôle = **une fonction + une ligne dans `RECETTES`**.",
        ],
        code: `${AVENTURIER}

borin = creer_aventurier("Borin", "guerrier", niveau=2)
print(borin.nom, borin.pv, borin.force)
try:
    creer_aventurier("X", "barde")
except ValueError as erreur:
    print("Erreur :", erreur)`,
        retiens: "Tout le jeu recrute par creer_aventurier(...) : une seule porte d'entrée pour créer.",
        ex: [
          { t: "qcm", code: `${AVENTURIER}\nborin = creer_aventurier("Borin", "guerrier", niveau=2)\nprint(borin.nom, borin.pv, borin.force)`, q: "Testez · prédis la première ligne affichée.", o: ["`Borin 35 9`", "`Borin 40 10`", "`Borin 40 9`", "`Borin 30 8`"], a: 1, why: "Niveau 2 : PV 30 + 5 × 2 = 40, force 8 + 2 = 10." },
          { t: "qcm", q: "Pourquoi écrit-on `\"guerrier\": creer_guerrier` sans parenthèses dans `RECETTES` ?", o: ["C'est une faute de frappe", "On range la fonction elle-même ; on ne l'appelle qu'au moment de recruter", "Pour gagner de la place", "Parce que creer_guerrier n'a pas de paramètre"], a: 1, why: "Avec des parenthèses, on rangerait le résultat d'un appel (et il manquerait les arguments)." },
          { t: "py", q: "À vous · Ajoute le rôle `\"pretre\"` (PV `22 + 4 * niveau`, force `4 + niveau`) **sans modifier** `creer_aventurier`. `creer_aventurier(\"Ysolde\", \"pretre\").pv` doit valoir `26`.", start: AVENTURIER, sol: `${AVENTURIER}

def creer_pretre(nom, niveau):
    return Aventurier(nom, "pretre", 22 + 4 * niveau, 4 + niveau)


RECETTES["pretre"] = creer_pretre`, tests: `assert creer_aventurier("Ysolde", "pretre").pv == 26, "26 PV au niveau 1"\nassert creer_aventurier("Ysolde", "pretre", 3).force == 7, "force 4 + 3 au niveau 3"\nassert creer_aventurier("Ysolde", "pretre").role == "pretre", "rôle pretre"`, need: ["RECETTES[\"pretre\"]"], why: "Une fonction et une ligne dans le registre : la porte d'entrée ne bouge pas." },
        ],
      },
      {
        id: "tpa-factory-method",
        title: "2 · Factory Method : les quêtes du tableau",
        learn: [
          "**Le problème** : toutes les quêtes se publient de la même façon (un type, un titre, une récompense). **Seule la récompense change** selon le type de quête. On veut écrire la publication une seule fois.",
          "**Les étapes** : la classe mère `Quete(ABC)` écrit `publier()` **une seule fois** ; elle appelle `self.creer_recompense()`, **la méthode fabrique**, abstraite : chaque sous-classe doit l'écrire, et `Quete(...)` seule est impossible. Les filles (`QueteDeChasse`, `QueteDEscorte`) ne réécrivent pas `publier()` : elles ne fournissent que ce qui change (et leur `TYPE`).",
        ],
        code: `from abc import ABC, abstractmethod

class Quete(ABC):
    TYPE = "?"
    def __init__(self, titre, difficulte):
        self.titre = titre
        self.difficulte = difficulte
    def publier(self):                          # commun à toutes les quêtes
        recompense = self.creer_recompense()    # (1) la méthode fabrique
        return f"[{self.TYPE}] {self.titre} - récompense : {recompense}"
    @abstractmethod
    def creer_recompense(self):                 # (2) le « trou » à remplir
        ...

class QueteDeChasse(Quete):
    TYPE = "CHASSE"
    def creer_recompense(self):
        return f"{30 * self.difficulte} po + trophée"

class QueteDEscorte(Quete):
    TYPE = "ESCORTE"
    def creer_recompense(self):
        return f"{20 * self.difficulte} po + lettre de recommandation"

print(QueteDeChasse("Le sanglier géant", 3).publier())
print(QueteDEscorte("Marchand vers le Nord", 2).publier())`,
        retiens: "La mère écrit l'algorithme (publier), la sous-classe choisit quoi créer (creer_recompense).",
        ex: [
          { t: "qcm", code: `class Quete:\n    TYPE = "?"\n    def __init__(self, titre, difficulte):\n        self.titre, self.difficulte = titre, difficulte\n    def publier(self):\n        return f"[{self.TYPE}] {self.titre} - récompense : {self.creer_recompense()}"\n\nclass QueteDEscorte(Quete):\n    TYPE = "ESCORTE"\n    def creer_recompense(self):\n        return f"{20 * self.difficulte} po + lettre de recommandation"\n\nprint(QueteDEscorte("Marchand vers le Nord", 2).publier())`, q: "Testez · prédis l'affichage.", o: ["`[?] Marchand vers le Nord - récompense : 40 po + lettre de recommandation`", "`[ESCORTE] Marchand vers le Nord - récompense : 40 po + lettre de recommandation`", "`[ESCORTE] Marchand vers le Nord - récompense : 20 po + lettre de recommandation`", "Une erreur : publier n'existe pas dans QueteDEscorte"], a: 1, why: "self.TYPE est celui de la fille (ESCORTE) ; 20 × 2 = 40 po." },
          { t: "qcm", q: "Que se passe-t-il avec `Quete(\"Titre\", 1)` ?", o: ["Une quête de type « ? »", "TypeError : on ne peut pas instancier une classe avec une méthode abstraite", "Une récompense vide", "None"], a: 1, why: "creer_recompense est abstraite : chaque sous-classe doit l'écrire." },
          { t: "py", q: "À vous · Ajoute `QueteDExploration` (type `\"EXPLORATION\"`, récompense `25 * difficulte` po + « carte inédite ») sans toucher à `Quete`.", start: `from abc import ABC, abstractmethod


class Quete(ABC):
    TYPE = "?"

    def __init__(self, titre, difficulte):
        self.titre = titre
        self.difficulte = difficulte

    def publier(self):
        recompense = self.creer_recompense()
        return f"[{self.TYPE}] {self.titre} - récompense : {recompense}"

    @abstractmethod
    def creer_recompense(self):
        ...
`, sol: `from abc import ABC, abstractmethod


class Quete(ABC):
    TYPE = "?"

    def __init__(self, titre, difficulte):
        self.titre = titre
        self.difficulte = difficulte

    def publier(self):
        recompense = self.creer_recompense()
        return f"[{self.TYPE}] {self.titre} - récompense : {recompense}"

    @abstractmethod
    def creer_recompense(self):
        ...


class QueteDExploration(Quete):
    TYPE = "EXPLORATION"

    def creer_recompense(self):
        return f"{25 * self.difficulte} po + carte inédite"`, tests: `assert QueteDExploration("Les grottes", 2).publier() == "[EXPLORATION] Les grottes - récompense : 50 po + carte inédite", "résultat attendu du TP"\nassert "publier" not in vars(QueteDExploration), "publier n'est pas réécrite"`, need: ["class QueteDExploration(Quete)"], why: "La fille ne fournit que son type et sa récompense ; la publication reste dans la mère." },
        ],
      },
      {
        id: "tpa-abstract-factory",
        title: "3 · Abstract Factory : l'équipement par région",
        learn: [
          "**Le problème** : une expédition part vers le **Nord** (hache, manteau de fourrure) ou le **Désert** (cimeterre, turban). Un aventurier avec une hache *et* un turban, c'est un bug : les objets doivent rester **cohérents par famille**.",
          "**Les étapes** : le contrat `FabriqueDEquipement` (une fabrique sait créer **toute une famille** : une arme et une tenue) ; une fabrique par région (`FabriqueDuNord`, `FabriqueDuDesert`) qui ne produit que des objets de **sa** région ; le client `equiper(aventurier, fabrique)` ne connaît que le contrat : **aucun if sur la région**.",
        ],
        code: `from abc import ABC, abstractmethod

class FabriqueDEquipement(ABC):
    @abstractmethod
    def creer_arme(self): ...
    @abstractmethod
    def creer_tenue(self): ...

class FabriqueDuNord(FabriqueDEquipement):
    def creer_arme(self):
        return "hache de guerre"
    def creer_tenue(self):
        return "manteau de fourrure"

class FabriqueDuDesert(FabriqueDEquipement):
    def creer_arme(self):
        return "cimeterre"
    def creer_tenue(self):
        return "turban de lin"

class Aventurier:
    def __init__(self, nom):
        self.nom = nom

def equiper(aventurier, fabrique):
    arme = fabrique.creer_arme()
    tenue = fabrique.creer_tenue()
    return f"{aventurier.nom} reçoit {arme} et {tenue}"

borin = Aventurier("Borin")
print(equiper(borin, FabriqueDuNord()))
print(equiper(borin, FabriqueDuDesert()))`,
        retiens: "Une fabrique = une famille d'objets cohérents. Facile d'ajouter une famille, difficile d'ajouter un produit.",
        ex: [
          { t: "qcm", q: "On veut ajouter un **bouclier** à l'équipement de chaque région. Que faut-il modifier ?", o: ["Seulement equiper", "Le contrat FabriqueDEquipement et toutes les fabriques", "Rien", "Seulement FabriqueDuNord"], a: 1, why: "C'est le point faible d'Abstract Factory : un nouveau produit touche toutes les familles." },
          { t: "py", q: "À vous · Ajoute `FabriqueDesMarais` (« fléau d'armes », « cape cirée ») sans modifier `equiper`.", start: `from abc import ABC, abstractmethod


class FabriqueDEquipement(ABC):
    @abstractmethod
    def creer_arme(self):
        ...

    @abstractmethod
    def creer_tenue(self):
        ...


class Aventurier:
    def __init__(self, nom):
        self.nom = nom


def equiper(aventurier, fabrique):
    arme = fabrique.creer_arme()
    tenue = fabrique.creer_tenue()
    return f"{aventurier.nom} reçoit {arme} et {tenue}"
`, sol: `from abc import ABC, abstractmethod


class FabriqueDEquipement(ABC):
    @abstractmethod
    def creer_arme(self):
        ...

    @abstractmethod
    def creer_tenue(self):
        ...


class Aventurier:
    def __init__(self, nom):
        self.nom = nom


def equiper(aventurier, fabrique):
    arme = fabrique.creer_arme()
    tenue = fabrique.creer_tenue()
    return f"{aventurier.nom} reçoit {arme} et {tenue}"


class FabriqueDesMarais(FabriqueDEquipement):
    def creer_arme(self):
        return "fléau d'armes"

    def creer_tenue(self):
        return "cape cirée"`, tests: `assert equiper(Aventurier("Borin"), FabriqueDesMarais()) == "Borin reçoit fléau d'armes et cape cirée", "résultat attendu du TP"\nassert isinstance(FabriqueDesMarais(), FabriqueDEquipement), "elle respecte le contrat"`, need: ["class FabriqueDesMarais(FabriqueDEquipement)"], why: "Une nouvelle famille = une nouvelle fabrique ; le client ne change pas." },
          { t: "fill", q: "Abstract Factory est facile pour ajouter une nouvelle ___, difficile pour ajouter un nouveau produit.", a: ["famille", "région", "region"], why: "Une région de plus = une fabrique de plus ; un produit de plus = toutes les fabriques à modifier." },
        ],
      },
      {
        id: "tpa-builder",
        title: "4 · Builder : le contrat sur mesure",
        learn: [
          "**Le problème** : un contrat a deux champs **obligatoires** (client, mission) et plein d'**options** (prime, clauses…). Un constructeur à sept paramètres devient illisible, et certaines règles ne se vérifient qu'**à la fin**.",
          "**Les étapes** : le produit final `Contrat`, **`@dataclass(frozen=True)`** (une fois signé, il ne peut plus être modifié) ; le `ContratBuilder` dont chaque méthode (`pour`, `mission`, `prime`, `clause`) règle **un** détail puis **renvoie `self`** (l'« interface fluide ») ; et `signer()`, qui **vérifie tout à la fin** puis livre un `Contrat` complet. Aucun contrat à moitié rempli ne peut exister.",
          "La prime vaut **10 par défaut** ; les clauses sont accumulées dans une liste, puis converties en `tuple` à la signature.",
        ],
        code: `${BUILDER}

contrat = (ContratBuilder()
           .pour("Mairie de Valbourg")
           .mission("Chasser le sanglier géant")
           .prime(90)
           .clause("prime doublée si capture vivante")
           .signer())
print(contrat.prime, len(contrat.clauses))
try:
    ContratBuilder().prime(50).signer()
except ValueError as erreur:
    print("Erreur :", erreur)`,
        retiens: "On construit pas à pas (return self), on valide à la fin (signer()).",
        ex: [
          { t: "qcm", code: `${BUILDER}\nc = ContratBuilder().pour("Mairie").mission("Escorte").signer()\nprint(c.prime, c.clauses)`, q: "Prédis l'affichage (aucune prime ni clause n'est donnée).", o: ["`None ()`", "`10 ()`", "`0 []`", "Une erreur ValueError"], a: 1, why: "La prime vaut 10 par défaut ; la liste de clauses vide devient le tuple ()." },
          { t: "qcm", q: "Pourquoi `Contrat` est-il `frozen=True` ?", o: ["Pour aller plus vite", "Une fois signé, un contrat ne peut plus être modifié", "Parce que le builder l'exige", "Pour le copier"], a: 1, why: "Le builder est modifiable ; le produit livré, lui, est figé." },
          { t: "py", q: "À vous · Écris `contrat_standard(client, mission)` qui utilise le builder et ajoute toujours la clause « assurance de la guilde ».", start: BUILDER, sol: `${BUILDER}

def contrat_standard(client, mission):
    return (ContratBuilder().pour(client).mission(mission)
            .clause("assurance de la guilde").signer())`, tests: `c = contrat_standard("Mairie", "Escorte")\nassert c.clauses == ("assurance de la guilde",), "résultat attendu du TP"\nassert (c.client, c.mission, c.prime) == ("Mairie", "Escorte", 10), "le reste vient du builder"`, need: ["ContratBuilder()"], why: "contrat_standard joue le rôle du « directeur » : une recette standard qui pilote le builder." },
        ],
      },
      {
        id: "tpa-prototype",
        title: "5 · Prototype : les monstres du bestiaire",
        learn: [
          "**Le problème** : le bestiaire garde des monstres **modèles**. Pour une variante (« comme le troll, mais plus fort »), on ne recrée pas tout : on **clone** le modèle, puis on modifie le clone.",
          "**Les étapes** : `Monstre` est une dataclass avec `butin: list = field(default_factory=list)` (une nouvelle liste pour chaque monstre, jamais `= []`, jour 1). Le `Bestiaire` commence **volontairement** avec `copy.copy` pour **voir** le piège : le modèle reçoit la couronne du clone ! La correction : `copy.deepcopy`.",
          "`copy.copy` copie le monstre mais **partage sa liste** `butin` (les deux pointent vers la même liste). `copy.deepcopy` copie aussi tout ce que le monstre contient : le clone a sa propre liste.",
        ],
        code: `import copy
from dataclasses import dataclass, field

@dataclass
class Monstre:
    nom: str
    pv: int
    butin: list = field(default_factory=list)

class Bestiaire:
    def __init__(self):
        self._modeles = {}
    def ajouter(self, cle, monstre):
        self._modeles[cle] = monstre
    def cloner(self, cle):
        return copy.deepcopy(self._modeles[cle])   # version 2 : copie profonde

bestiaire = Bestiaire()
bestiaire.ajouter("troll", Monstre("Troll", 80, ["massue"]))
alpha = bestiaire.cloner("troll")
alpha.nom = "Troll alpha"
alpha.pv = 160
alpha.butin.append("couronne")
print(alpha)
print(bestiaire.cloner("troll"))`,
        retiens: "Cloner un modèle = copy.deepcopy, sinon le clone et le modèle partagent leurs listes.",
        ex: [
          { t: "qcm", code: `import copy\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Monstre:\n    nom: str\n    pv: int\n    butin: list = field(default_factory=list)\n\nmodele = Monstre("Troll", 80, ["massue"])\nalpha = copy.copy(modele)\nalpha.nom = "Troll alpha"\nalpha.butin.append("couronne")\nprint(modele)`, q: "Version 1 du TP (copy.copy) · prédis l'affichage du modèle.", o: ["`Monstre(nom='Troll', pv=80, butin=['massue'])`", "`Monstre(nom='Troll', pv=80, butin=['massue', 'couronne'])`", "`Monstre(nom='Troll alpha', pv=80, butin=['massue', 'couronne'])`", "Une erreur"], a: 1, why: "Le nom est une nouvelle valeur pour le clone seulement, mais la liste butin est partagée : le modèle reçoit la couronne." },
          { t: "qcm", q: "Pourquoi `butin: list = field(default_factory=list)` et pas `butin: list = []` ?", o: ["C'est plus court", "Pour que chaque monstre ait sa propre liste (une valeur par défaut mutable serait partagée ; dataclass l'interdit d'ailleurs)", "Pour que la liste soit triée", "Pour la rendre immuable"], a: 1, why: "C'est le piège du jour 1 : une seule liste partagée par tous les objets." },
          { t: "py", q: "À vous · Avec le `Bestiaire` (copie profonde) fourni, ajoute un modèle `\"gobelin\"` (20 PV, butin `[\"dague\"]`), puis crée dans une boucle trois clones nommés « Gobelin 1 », « Gobelin 2 », « Gobelin 3 » et affiche leurs noms.", start: `import copy
from dataclasses import dataclass, field


@dataclass
class Monstre:
    nom: str
    pv: int
    butin: list = field(default_factory=list)


class Bestiaire:
    def __init__(self):
        self._modeles = {}

    def ajouter(self, cle, monstre):
        self._modeles[cle] = monstre

    def cloner(self, cle):
        return copy.deepcopy(self._modeles[cle])


bestiaire = Bestiaire()
`, sol: `import copy
from dataclasses import dataclass, field


@dataclass
class Monstre:
    nom: str
    pv: int
    butin: list = field(default_factory=list)


class Bestiaire:
    def __init__(self):
        self._modeles = {}

    def ajouter(self, cle, monstre):
        self._modeles[cle] = monstre

    def cloner(self, cle):
        return copy.deepcopy(self._modeles[cle])


bestiaire = Bestiaire()
bestiaire.ajouter("gobelin", Monstre("Gobelin", 20, ["dague"]))
for numero in range(1, 4):
    gobelin = bestiaire.cloner("gobelin")
    gobelin.nom = f"Gobelin {numero}"
    print(gobelin.nom)`, out: "Gobelin 1\nGobelin 2\nGobelin 3", tests: `assert bestiaire.cloner("gobelin").nom == "Gobelin", "le modèle garde son nom"`, need: ["bestiaire.cloner(\"gobelin\")"], why: "Chaque clone est indépendant ; renommer un clone ne touche pas le modèle." },
        ],
      },
      {
        id: "tpa-singleton",
        title: "6 · Singleton : la trésorerie unique (et sa critique)",
        learn: [
          "**Le problème** : la guilde n'a qu'**une** caisse. Si chaque fichier crée sa propre `Tresorerie()`, chacun compte son or de son côté et les comptes divergent.",
          "**Les étapes** : `__new__` **fabrique** l'objet (avant `__init__`) : on peut donc renvoyer un objet déjà existant. Premier appel : on crée l'instance et on met le solde à 100 ; ensuite, toujours la même. **Pas de `__init__` ici** : il s'exécuterait à chaque `Tresorerie()` et remettrait le solde à 100 ! `payer` lève `ValueError(\"Caisse insuffisante\")` si le montant dépasse le solde.",
          "**La version recommandée : recevoir la caisse.** `verser_prime(aventurier, montant, tresorerie)` reçoit la caisse **en paramètre** : c'est l'injection de dépendances du jour 3. En test, on peut lui donner une **fausse caisse**. Le Singleton est un **état global caché** ; quand c'est possible, préférez passer l'objet en paramètre.",
        ],
        code: `${TRESORERIE}

Tresorerie().encaisser(50)
print(Tresorerie().solde)
print(Tresorerie() is Tresorerie())`,
        retiens: "Le Singleton est un état global caché ; quand c'est possible, préférez passer l'objet en paramètre.",
        ex: [
          { t: "qcm", code: `${TRESORERIE}\nTresorerie().encaisser(50)\nTresorerie().payer(30)\nprint(Tresorerie().solde)`, q: "Prédis l'affichage.", o: ["`100`", "`120`", "`150`", "`20`"], a: 1, why: "Une seule caisse : 100 + 50 − 30 = 120." },
          { t: "qcm", q: "À vous (question écrite) · Pourquoi `verser_prime(aventurier, montant, tresorerie)` est-elle plus facile à tester qu'une fonction qui appellerait `Tresorerie()` directement ?", o: ["Parce qu'elle est plus courte", "Parce que la caisse est reçue en paramètre : en test, on lui passe une fausse caisse, sans toucher à l'état global partagé", "Parce qu'elle n'utilise pas de classe", "Parce que Tresorerie est abstraite"], a: 1, why: "La dépendance est visible et remplaçable ; le Singleton, lui, garderait son solde d'un test à l'autre." },
          { t: "py", q: "Écris `verser_prime(aventurier, montant, tresorerie)` (la caisse reçue paie, la bourse de l'aventurier augmente) et la doublure `FausseCaisse` dont `payer(montant)` note les paiements dans `self.paiements`. Le TP attend `30 [30]`.", start: `class Aventurier:
    def __init__(self, nom):
        self.nom = nom
        self.bourse = 0
`, sol: `class Aventurier:
    def __init__(self, nom):
        self.nom = nom
        self.bourse = 0


def verser_prime(aventurier, montant, tresorerie):
    tresorerie.payer(montant)
    aventurier.bourse += montant


class FausseCaisse:
    def __init__(self):
        self.paiements = []

    def payer(self, montant):
        self.paiements.append(montant)`, tests: `lyra = Aventurier("Lyra")\ncaisse = FausseCaisse()\nverser_prime(lyra, 30, caisse)\nassert (lyra.bourse, caisse.paiements) == (30, [30]), "résultat attendu : 30 [30]"`, need: ["tresorerie.payer(montant)"], ban: ["Tresorerie()"], why: "La fonction ne va pas chercher la caisse elle-même : le test lui donne une doublure." },
        ],
      },
      {
        id: "tpa-adapter",
        title: "7 · Adapter : l'ancien registre de réputation",
        learn: [
          "**Le problème** : l'administration royale fournit la réputation des clients avec une vieille classe **qu'on ne peut pas modifier**, qui répond par une **lettre** (A à E). Notre guilde veut un **score sur 100**. On ouvre `structure.py`, qui réutilise le builder et la trésorerie de la partie 1.",
          "**Les étapes** : `RegistreRoyal.cote(nom)` renvoie `\"ABCDE\"[len(nom) % 5]` (code hérité, à recopier tel quel). `AdaptateurRegistre` **contient** l'ancien objet (composition) et **traduit** : `SCORES = {\"A\": 100, \"B\": 80, \"C\": 60, \"D\": 40, \"E\": 20}`, `score(nom)` et `est_fiable(nom)` (score ≥ 60).",
          "`ReputationEnMemoire(scores)` a **les mêmes méthodes** que l'adaptateur : le reste du code peut utiliser l'un ou l'autre (pratique pour les tests).",
        ],
        code: `class RegistreRoyal:
    """Code de l'administration royale : NE PAS MODIFIER."""
    def cote(self, nom):
        return "ABCDE"[len(nom) % 5]

class AdaptateurRegistre:
    SCORES = {"A": 100, "B": 80, "C": 60, "D": 40, "E": 20}
    def __init__(self, registre):
        self._registre = registre               # (1) il A un registre
    def score(self, nom):
        lettre = self._registre.cote(nom)       # (2) l'ancienne interface...
        return self.SCORES[lettre]              # (3) ...traduite en score
    def est_fiable(self, nom):
        return self.score(nom) >= 60

${REPUTATION}
for reputation in [AdaptateurRegistre(RegistreRoyal()),
                   ReputationEnMemoire({"Mairie": 80})]:
    print(reputation.score("Mairie"), reputation.est_fiable("Mairie"))`,
        retiens: "Un Adapter traduit une interface existante (non modifiable) vers celle qu'attend notre code.",
        ex: [
          { t: "qcm", code: `class RegistreRoyal:\n    def cote(self, nom):\n        return "ABCDE"[len(nom) % 5]\n\nclass AdaptateurRegistre:\n    SCORES = {"A": 100, "B": 80, "C": 60, "D": 40, "E": 20}\n    def __init__(self, registre):\n        self._registre = registre\n    def score(self, nom):\n        return self.SCORES[self._registre.cote(nom)]\n\nprint(AdaptateurRegistre(RegistreRoyal()).score("Baron Noir"))`, q: "Prédis l'affichage (« Baron Noir » fait 10 caractères).", o: ["`100`", "`80`", "`20`", "`60`"], a: 0, why: "10 % 5 = 0 → lettre A → score 100." },
          { t: "py", q: "À vous · Écris `accepter_contrat(client, reputation)` qui renvoie `\"Contrat accepté\"` ou `\"Contrat refusé\"` selon `est_fiable`. Elle doit marcher avec les deux classes.", start: REPUTATION, sol: `${REPUTATION}

def accepter_contrat(client, reputation):
    if reputation.est_fiable(client):
        return "Contrat accepté"
    return "Contrat refusé"`, tests: `reputation = ReputationEnMemoire({"Mairie": 80, "Baron Noir": 20})\nassert accepter_contrat("Mairie", reputation) == "Contrat accepté", "Mairie : 80"\nassert accepter_contrat("Baron Noir", reputation) == "Contrat refusé", "Baron Noir : 20"\nclass FauxRegistre:\n    def est_fiable(self, nom):\n        return nom == "Roi"\nassert accepter_contrat("Roi", FauxRegistre()) == "Contrat accepté", "n'importe quel objet avec est_fiable convient"`, ban: ["isinstance"], why: "La fonction ne connaît que est_fiable : adaptateur, mémoire ou doublure, peu importe." },
          { t: "qcm", q: "Pourquoi `ReputationEnMemoire` est-elle utile ?", o: ["Elle remplace le registre royal en production", "Même interface que l'adaptateur : le code peut utiliser l'un ou l'autre, pratique pour les tests", "Elle modifie le registre royal", "Elle est plus rapide à écrire"], a: 1, why: "C'est une doublure qui respecte le même protocole." },
        ],
      },
      {
        id: "tpa-decorator",
        title: "8 · Decorator : les missions à options",
        learn: [
          "**Le problème** : une mission peut être **urgente** (prime × 1,5), **discrète** (prime + 30)… et les options se cumulent. Une sous-classe par combinaison ? Avec 3 options, il en faudrait 8. Non.",
          "**Les étapes** : la `Mission` de base (`titre()`, `prime()`) ; le décorateur de base `OptionDeMission`, qui **A une mission et offre les MÊMES méthodes qu'elle** (par défaut : on délègue) ; les options `Urgente` et `Discrete`, qui ne redéfinissent que ce qui change. Chaque option demande la valeur à la couche du dessous, puis la modifie : les couches **s'empilent**.",
          "**L'ordre des couches compte** : `Urgente(Discrete(escorte))` → (40 + 30) × 1,5 = 105.0 ; `Discrete(Urgente(escorte))` → 40 × 1,5 + 30 = 90.0.",
        ],
        code: `${MISSION}
escorte = Mission("Escorter le marchand", 40)
print(Urgente(Discrete(escorte)).prime())    # (40 + 30) x 1.5
print(Discrete(Urgente(escorte)).prime())    # 40 x 1.5 + 30
print(Urgente(Discrete(escorte)).titre())`,
        retiens: "Même interface + délégation = des couches cumulables à l'exécution.",
        ex: [
          { t: "qcm", code: `${MISSION}\nprint(Discrete(Discrete(Mission("Pister", 10))).prime())`, q: "Prédis l'affichage (deux fois la même option).", o: ["`40`", "`70`", "`10`", "`45.0`"], a: 1, why: "10 + 30 + 30 = 70 : chaque couche ajoute 30 à celle du dessous." },
          { t: "py", q: "À vous · Ajoute l'option `Nocturne` (prime + 15, titre inchangé). `Nocturne(Urgente(Mission(\"Escorter le marchand\", 40))).prime()` doit valoir `75.0`.", start: MISSION, sol: `${MISSION}

class Nocturne(OptionDeMission):
    def prime(self):
        return self._mission.prime() + 15`, tests: `n = Nocturne(Urgente(Mission("Escorter le marchand", 40)))\nassert n.prime() == 75.0, "40 x 1.5 + 15 = 75.0"\nassert n.titre() == "URGENT - Escorter le marchand", "titre inchangé par Nocturne"\nassert "titre" not in vars(Nocturne), "titre n'a pas besoin d'être écrit"`, need: ["class Nocturne(OptionDeMission)"], why: "Question du TP : quelle méthode n'a-t-on pas besoin d'écrire ? titre(), car OptionDeMission délègue déjà." },
          { t: "qcm", q: "Pour `Nocturne`, quelle méthode n'a-t-on pas besoin d'écrire ?", o: ["prime()", "titre()", "__init__ seulement", "Les deux"], a: 1, why: "Le titre ne change pas : la délégation par défaut de OptionDeMission suffit." },
        ],
      },
      {
        id: "tpa-composite",
        title: "9 · Composite : escouades et compagnies",
        learn: [
          "**Le problème** : on envoie en mission un aventurier seul, une escouade, ou une compagnie d'escouades. On veut calculer la puissance totale **sans jamais demander** « est-ce un groupe ? ».",
          "**Les étapes** : retour dans `creation.py` : l'aventurier apprend à répondre (`puissance()` = sa force ; `cout_journalier()` = 2 + force // 4) ; un aventurier seul est une **feuille**. L'`Escouade` répond avec **les MÊMES méthodes** : `recruter(membre)` accepte un aventurier OU une escouade et renvoie `self` ; `puissance()` additionne celle de chaque membre (si un membre est une escouade, elle fait pareil, et ainsi de suite) ; `cout_journalier()` fait le même calcul en version courte avec `sum(...)`.",
        ],
        code: `${AVENTURIER}

class Escouade:
    def __init__(self, nom):
        self.nom = nom
        self._membres = []
    def recruter(self, membre):              # un aventurier OU une escouade
        self._membres.append(membre)
        return self
    def puissance(self):
        total = 0
        for membre in self._membres:
            total += membre.puissance()      # feuille ou groupe : peu importe
        return total
    def cout_journalier(self):
        return sum(membre.cout_journalier() for membre in self._membres)

eclaireurs = Escouade("Éclaireurs").recruter(creer_aventurier("Lyra", "voleur"))
compagnie = Escouade("Compagnie du Loup")
compagnie.recruter(creer_aventurier("Borin", "guerrier"))
compagnie.recruter(eclaireurs)               # une escouade DANS une escouade
print(compagnie.puissance(), compagnie.cout_journalier())`,
        retiens: "Feuilles et groupes ont la même interface : la récursivité fait le travail, zéro isinstance.",
        ex: [
          { t: "qcm", q: "Testez · Borin (guerrier, force 9) et une escouade contenant Lyra (voleur, force 7). Que vaut `compagnie.cout_journalier()` ?", o: ["`4`", "`7`", "`16`", "`8`"], a: 1, why: "Borin : 2 + 9 // 4 = 4 ; Lyra : 2 + 7 // 4 = 3 ; total 7. La puissance, elle, vaut 9 + 7 = 16." },
          { t: "py", q: "À vous · Ajoute une méthode `taille()` qui compte les aventuriers : 1 pour un aventurier, la somme pour une escouade. Aucun `isinstance`.", start: `class Aventurier:
    def __init__(self, nom, force):
        self.nom, self.force = nom, force

    def puissance(self):
        return self.force


class Escouade:
    def __init__(self, nom):
        self.nom = nom
        self._membres = []

    def recruter(self, membre):
        self._membres.append(membre)
        return self

    def puissance(self):
        return sum(m.puissance() for m in self._membres)
`, sol: `class Aventurier:
    def __init__(self, nom, force):
        self.nom, self.force = nom, force

    def puissance(self):
        return self.force

    def taille(self):
        return 1


class Escouade:
    def __init__(self, nom):
        self.nom = nom
        self._membres = []

    def recruter(self, membre):
        self._membres.append(membre)
        return self

    def puissance(self):
        return sum(m.puissance() for m in self._membres)

    def taille(self):
        return sum(m.taille() for m in self._membres)`, tests: `eclaireurs = Escouade("Éclaireurs").recruter(Aventurier("Lyra", 7))\ncompagnie = Escouade("Compagnie").recruter(Aventurier("Borin", 9))\ncompagnie.recruter(eclaireurs)\nassert compagnie.taille() == 2, "résultat attendu du TP : 2"\nlegion = Escouade("Légion").recruter(compagnie).recruter(Escouade("Vide"))\nassert legion.taille() == 2, "une escouade vide compte 0"`, ban: ["isinstance"], why: "La feuille répond 1, le groupe additionne : la même question traverse tout l'arbre." },
          { t: "qcm", q: "Pourquoi `recruter` renvoie-t-il `self` ?", o: ["Pour enchaîner les recrutements : Escouade(\"X\").recruter(a).recruter(b)", "Parce que le Composite l'exige", "Pour copier l'escouade", "Pour vider la liste"], a: 0, why: "C'est l'interface fluide du Builder, réutilisée ici par commodité." },
        ],
      },
      {
        id: "tpa-proxy",
        title: "10 · Proxy : les archives lentes et secrètes",
        learn: [
          "**Le problème** : les archives sont dans une crypte : chaque consultation est **lente**. Et certains dossiers sont **réservés** au rang or. On veut ajouter un cache et un contrôle d'accès **sans toucher aux archives**.",
          "**Les étapes** : l'objet réel `ArchivesCrypte` (un compteur de classe `consultations` permet de vérifier combien de fois on descend vraiment). Proxy n° 1, `ArchivesEnCache` : **la MÊME méthode** `dossier(sujet)` ; on ne descend à la crypte que la **première** fois pour chaque sujet. Proxy n° 2, `ArchivesProtegees` : `SECRETS = [\"dragon noir\"]` ; si le lecteur n'est pas de rang or, `PermissionError(\"Rang or requis\")`, sinon on délègue.",
          "Les proxys s'empilent : **protection → cache → crypte**. Même structure que Decorator, intention différente : un Proxy **contrôle l'accès** (cache, droits, journal…).",
        ],
        code: `class ArchivesCrypte:
    consultations = 0                          # compteur, pour vérifier
    def dossier(self, sujet):
        ArchivesCrypte.consultations += 1      # une descente lente à la crypte...
        return f"Dossier[{sujet}]"

class ArchivesEnCache:
    def __init__(self, archives):
        self._archives = archives
        self._cache = {}
    def dossier(self, sujet):                  # la MÊME méthode que l'original
        if sujet not in self._cache:
            self._cache[sujet] = self._archives.dossier(sujet)
        return self._cache[sujet]

class ArchivesProtegees:
    SECRETS = ["dragon noir"]
    def __init__(self, archives, lecteur):
        self._archives = archives
        self._lecteur = lecteur
    def dossier(self, sujet):
        if sujet in self.SECRETS and self._lecteur.rang != "or":
            raise PermissionError("Rang or requis")
        return self._archives.dossier(sujet)

class Lecteur:
    def __init__(self, rang):
        self.rang = rang

archives = ArchivesEnCache(ArchivesCrypte())
archives.dossier("troll")
archives.dossier("troll")
print("Descentes à la crypte :", ArchivesCrypte.consultations)
protegees = ArchivesProtegees(archives, Lecteur("bronze"))
try:
    protegees.dossier("dragon noir")
except PermissionError as erreur:
    print("Erreur :", erreur)`,
        retiens: "Même structure que Decorator, intention différente : un Proxy contrôle l'accès (cache, droits, journal…).",
        ex: [
          { t: "qcm", code: `class Crypte:\n    consultations = 0\n    def dossier(self, s):\n        Crypte.consultations += 1\n        return s\n\nclass EnCache:\n    def __init__(self, a):\n        self._a, self._c = a, {}\n    def dossier(self, s):\n        if s not in self._c:\n            self._c[s] = self._a.dossier(s)\n        return self._c[s]\n\nc = EnCache(Crypte())\nfor s in ["troll", "liche", "troll", "liche", "orc"]:\n    c.dossier(s)\nprint(Crypte.consultations)`, q: "Prédis le nombre de descentes à la crypte.", o: ["`1`", "`3`", "`5`", "`2`"], a: 1, why: "Une descente par sujet différent : troll, liche, orc." },
          { t: "py", q: "À vous · Écris un troisième proxy, `ArchivesJournalisees`, qui note chaque sujet demandé dans `self.journal` avant de déléguer.", start: `class ArchivesCrypte:
    consultations = 0

    def dossier(self, sujet):
        ArchivesCrypte.consultations += 1
        return f"Dossier[{sujet}]"
`, sol: `class ArchivesCrypte:
    consultations = 0

    def dossier(self, sujet):
        ArchivesCrypte.consultations += 1
        return f"Dossier[{sujet}]"


class ArchivesJournalisees:
    def __init__(self, archives):
        self._archives = archives
        self.journal = []

    def dossier(self, sujet):
        self.journal.append(sujet)
        return self._archives.dossier(sujet)`, tests: `archives = ArchivesJournalisees(ArchivesCrypte())\nassert archives.dossier("troll") == "Dossier[troll]", "délègue à la crypte"\narchives.dossier("liche")\nassert archives.journal == ["troll", "liche"], "résultat attendu du TP"`, need: ["self._archives.dossier(sujet)"], why: "Même interface, une responsabilité (journaliser), délégation : un proxy de plus, empilable." },
          { t: "qcm", q: "Dans quel ordre les proxys du TP s'empilent-ils ?", o: ["crypte → cache → protection", "protection → cache → crypte", "cache → crypte → protection", "Ils ne s'empilent pas"], a: 1, why: "Le client parle à la protection, qui délègue au cache, qui délègue à la crypte." },
        ],
      },
      {
        id: "tpa-facade",
        title: "11 · Facade : le guichet de la guilde",
        learn: [
          "**Le problème** : pour déposer une mission, il faut vérifier la réputation, rédiger le contrat, encaisser une caution, afficher la mission… Un client ne devrait pas avoir à connaître toute cette machinerie.",
          "**Les étapes** : `Guichet(reputation)` (reçue en paramètre : facile à tester) et sa méthode `deposer_mission(client, texte, prime)` qui **orchestre** : **(1)** réputation (sinon `\"Refusé : réputation de <client> insuffisante\"`), **(2)** contrat avec le `ContratBuilder`, **(3)** caution de `prime // 10` encaissée par la `Tresorerie()`, **(4)** affichage d'une `Mission` sur le `tableau`. Puis `bilan()` : `\"<n> mission(s), caisse : <solde> po\"`.",
          "Le guichet **coordonne** : il appelle les autres objets, il ne calcule rien lui-même. Le client n'appelle qu'une méthode. Une Facade offre une **interface simple** devant un sous-système compliqué ; elle orchestre, elle ne devient pas une classe dieu.",
        ],
        code: `${TRESORERIE}
${BUILDER}
${MISSION}
${REPUTATION}

class Guichet:
    """Un seul point d'entrée pour déposer une mission."""
    def __init__(self, reputation):
        self.reputation = reputation        # reçue en paramètre : facile à tester
        self.tableau = []
    def deposer_mission(self, client, texte, prime):
        if not self.reputation.est_fiable(client):                  # (1) réputation
            return f"Refusé : réputation de {client} insuffisante"
        contrat = (ContratBuilder().pour(client)                    # (2) contrat
                   .mission(texte).prime(prime).signer())
        Tresorerie().encaisser(prime // 10)                         # (3) caution
        self.tableau.append(Mission(texte, contrat.prime))          # (4) affichage
        return f"Mission affichée : {texte} ({prime} po)"
    def bilan(self):
        return f"{len(self.tableau)} mission(s), caisse : {Tresorerie().solde} po"

guichet = Guichet(ReputationEnMemoire({"Mairie": 80, "Baron Noir": 20}))
print(guichet.deposer_mission("Mairie", "Chasser le sanglier", 90))
print(guichet.deposer_mission("Baron Noir", "Pister un rival", 200))
print(guichet.bilan())`,
        retiens: "Une Facade offre une interface simple devant un sous-système compliqué ; elle orchestre, elle ne devient pas une classe dieu.",
        ex: [
          { t: "qcm", q: "Testez · après le dépôt accepté de la Mairie (90 po) et le refus du Baron Noir, que vaut la caisse dans `bilan()` (départ : 100 po) ?", o: ["`100 po`", "`109 po`", "`120 po`", "`190 po`"], a: 1, why: "Seule la mission acceptée verse une caution : 90 // 10 = 9 ; 100 + 9 = 109." },
          { t: "py", q: "À vous · Ajoute au guichet (simplifié ici) une méthode `missions_disponibles()` qui renvoie la liste des titres affichés.", start: `${MISSION}
${REPUTATION}

class Guichet:
    def __init__(self, reputation):
        self.reputation = reputation
        self.tableau = []

    def deposer_mission(self, client, texte, prime):
        if not self.reputation.est_fiable(client):
            return f"Refusé : réputation de {client} insuffisante"
        self.tableau.append(Mission(texte, prime))
        return f"Mission affichée : {texte} ({prime} po)"
`, sol: `${MISSION}
${REPUTATION}

class Guichet:
    def __init__(self, reputation):
        self.reputation = reputation
        self.tableau = []

    def deposer_mission(self, client, texte, prime):
        if not self.reputation.est_fiable(client):
            return f"Refusé : réputation de {client} insuffisante"
        self.tableau.append(Mission(texte, prime))
        return f"Mission affichée : {texte} ({prime} po)"

    def missions_disponibles(self):
        return [mission.titre() for mission in self.tableau]`, tests: `guichet = Guichet(ReputationEnMemoire({"Mairie": 80}))\nguichet.deposer_mission("Mairie", "Chasser le sanglier", 90)\nassert guichet.missions_disponibles() == ["Chasser le sanglier"], "résultat attendu du TP"\nguichet.deposer_mission("Inconnu", "Voler", 10)\nassert guichet.missions_disponibles() == ["Chasser le sanglier"], "une mission refusée n'est pas affichée"`, need: ["def missions_disponibles(self)"], why: "Le client continue de ne parler qu'au guichet, qui demande les titres aux missions." },
          { t: "qcm", q: "Pourquoi le guichet reçoit-il la réputation en paramètre au lieu de créer `AdaptateurRegistre(RegistreRoyal())` lui-même ?", o: ["Pour être plus rapide", "Pour être facile à tester : on lui passe une ReputationEnMemoire", "Parce que l'adaptateur est un Singleton", "Parce que RegistreRoyal est interdit"], a: 1, why: "C'est l'injection de dépendances : le boss final lui passera le vrai adaptateur." },
        ],
      },
    ],
  });
})();
