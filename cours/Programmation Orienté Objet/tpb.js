/* TP guidé (2/2) · « TP guidé - La Guilde des Aventuriers.pdf », pages 21 à 38 :
   partie 3 (Strategy, Observer, Command, State, Template Method, Iterator, Chain of
   Responsibility), le boss final main.py (les 18 patterns ensemble) et l'auto-évaluation.
   Résultats du boss final vérifiés en rejouant le main.py complet du PDF. */
(() => {
  // Le code de base du TP (creation.py), répété pour que les exemples s'exécutent seuls.
  const AVENTURIER = `from dataclasses import dataclass


@dataclass
class Aventurier:
    nom: str
    role: str
    pv: int
    force: int
    rang: str = "bronze"
    bourse: int = 0


def creer_aventurier(nom, role, niveau=1):
    recettes = {
        "guerrier": (30 + 5 * niveau, 8 + niveau),
        "voleur": (24 + 4 * niveau, 6 + niveau),
    }
    pv, force = recettes[role]
    return Aventurier(nom, role, pv, force)
`;
  const STRATEGIES = `class PartsEgales:
    def repartir(self, butin, aventuriers):
        part = butin // len(aventuriers)
        resultat = {}
        for aventurier in aventuriers:
            resultat[aventurier.nom] = part
        return resultat


class AuMerite:
    def repartir(self, butin, aventuriers):
        force_totale = sum(a.force for a in aventuriers)
        resultat = {}
        for aventurier in aventuriers:
            resultat[aventurier.nom] = butin * aventurier.force // force_totale
        return resultat


class Partage:
    def __init__(self, strategie):
        self.strategie = strategie

    def changer(self, strategie):
        self.strategie = strategie

    def distribuer(self, butin, aventuriers):
        return self.strategie.repartir(butin, aventuriers)
`;
  const BUS = `class BusDeLaGuilde:
    def __init__(self):
        self._abonnes = {}

    def abonner(self, evenement, fonction):
        if evenement not in self._abonnes:
            self._abonnes[evenement] = []
        self._abonnes[evenement].append(fonction)

    def publier(self, evenement, donnee):
        for fonction in list(self._abonnes.get(evenement, [])):
            fonction(donnee)


class Gazette:
    def __init__(self, bus):
        self.articles = []
        bus.abonner("mission_terminee", self.ecrire_article)

    def ecrire_article(self, heros):
        self.articles.append(f"{heros} triomphe !")
`;
  const REGISTRE = `class Registre:
    def __init__(self):
        self.faites = []
        self.annulees = []

    def executer(self, commande):
        commande.executer()
        self.faites.append(commande)
        self.annulees.clear()

    def annuler(self):
        if self.faites:
            commande = self.faites.pop()
            commande.annuler()
            self.annulees.append(commande)

    def refaire(self):
        if self.annulees:
            commande = self.annulees.pop()
            commande.executer()
            self.faites.append(commande)
`;
  const ETATS = `class Etat:
    NOM = "?"

    def publier(self, mission):
        return f"Impossible ({self.NOM})"

    def accepter(self, mission):
        return f"Impossible ({self.NOM})"

    def terminer(self, mission):
        return f"Impossible ({self.NOM})"


class Brouillon(Etat):
    NOM = "brouillon"

    def publier(self, mission):
        mission.etat = Publiee()
        return "Mission affichée"


class Publiee(Etat):
    NOM = "publiée"

    def accepter(self, mission):
        mission.etat = EnCours()
        return "Mission acceptée"


class EnCours(Etat):
    NOM = "en cours"

    def terminer(self, mission):
        mission.etat = Terminee()
        return "Mission terminée"


class Terminee(Etat):
    NOM = "terminée"


class MissionAvecEtat:
    def __init__(self, titre):
        self.titre = titre
        self.etat = Brouillon()

    def publier(self):
        return self.etat.publier(self)

    def accepter(self):
        return self.etat.accepter(self)

    def terminer(self):
        return self.etat.terminer(self)
`;
  const CEREMONIE = `from abc import ABC, abstractmethod


class Ceremonie(ABC):
    def derouler(self, heros):
        return [
            f"La guilde se rassemble pour {heros}",
            self.acte_principal(heros),
            self.feliciter(heros),
            "La salle se vide",
        ]

    @abstractmethod
    def acte_principal(self, heros):
        ...

    def feliciter(self, heros):
        return f"Trois hourras pour {heros} !"


class CeremonieDePromotion(Ceremonie):
    def acte_principal(self, heros):
        return f"{heros} reçoit l'insigne d'or"
`;
  const GUILDE = `class Guilde:
    def __init__(self):
        self._membres = []

    def enroler(self, aventurier):
        self._membres.append(aventurier)

    def __iter__(self):
        for aventurier in self._membres:
            if aventurier.rang == "or":
                yield aventurier
        for aventurier in self._membres:
            if aventurier.rang != "or":
                yield aventurier
`;
  const CHAINE = `from dataclasses import dataclass


@dataclass
class Demande:
    objet: str
    montant: int


class Valideur:
    LIMITE = 0
    TITRE = "?"

    def __init__(self, suivant=None):
        self.suivant = suivant

    def valider(self, demande):
        if demande.montant <= self.LIMITE:
            return f"{self.TITRE} approuve : {demande.objet}"
        if self.suivant is not None:
            return self.suivant.valider(demande)
        return f"Refusé (montant trop élevé) : {demande.objet}"


class Intendant(Valideur):
    LIMITE = 10
    TITRE = "Intendant"


class Tresorier(Valideur):
    LIMITE = 100
    TITRE = "Trésorier"


class GuildeMaitresse(Valideur):
    LIMITE = 1000
    TITRE = "Guilde-maîtresse"
`;

  COURS.day("poo", {
    id: "tpb",
    label: "TP guidé (2/2)",
    title: "La Guilde des Aventuriers : faire vivre la guilde",
    summary: "Les patterns du jour 6 dans le logiciel de la guilde : partage du butin (Strategy), gazette et tableau d'honneur (Observer), registre du quartier-maître (Command), cycle de vie d'une mission (State), cérémonies (Template Method), parcours de la guilde (Iterator), validation des dépenses (Chain), puis le boss final qui assemble les 18 patterns.",
    bricks: [
      {
        id: "tpb-strategy",
        title: "12 · Strategy : le partage du butin",
        learn: [
          "**Le problème** : au retour de mission, le butin se partage : à parts égales, ou au mérite… La règle dépend de l'escouade, et on veut pouvoir **en changer** sans toucher au reste du code. On ouvre `comportement.py`.",
          "**Les étapes** : une classe par façon de partager (`PartsEgales`, `AuMerite`), avec **la même méthode** `repartir(butin, aventuriers)` : elles sont interchangeables. `AuMerite` donne à chacun `butin * force // force_totale`. Puis `Partage(strategie)` : il **reçoit** une stratégie, peut **en changer** (`changer`), et **délègue** dans `distribuer`. `Partage` ne contient aucun calcul et aucun if.",
          "C'est le **code extérieur** qui choisit la stratégie (différence avec State, exercice 15).",
        ],
        code: `${AVENTURIER}
${STRATEGIES}
equipe = [creer_aventurier("Borin", "guerrier"), creer_aventurier("Lyra", "voleur")]
partage = Partage(PartsEgales())
print(partage.distribuer(100, equipe))
partage.changer(AuMerite())
print(partage.distribuer(100, equipe))`,
        retiens: "Une façon de faire = un objet interchangeable ; le contexte lui délègue.",
        ex: [
          { t: "qcm", code: `${AVENTURIER}\n${STRATEGIES}\nequipe = [creer_aventurier("Borin", "guerrier"), creer_aventurier("Lyra", "voleur")]\nprint(Partage(AuMerite()).distribuer(100, equipe))`, q: "Testez · Borin a 9 de force, Lyra 7. Prédis le partage au mérite.", o: ["`{'Borin': 50, 'Lyra': 50}`", "`{'Borin': 56, 'Lyra': 43}`", "`{'Borin': 56, 'Lyra': 44}`", "`{'Borin': 9, 'Lyra': 7}`"], a: 1, why: "100 × 9 // 16 = 56 et 100 × 7 // 16 = 43 : la division entière perd 1 pièce." },
          { t: "py", q: "À vous · Ajoute la stratégie `ToutAuPremier` : tout le butin au premier aventurier de la liste, 0 aux autres.", start: `${AVENTURIER}
${STRATEGIES}`, sol: `${AVENTURIER}
${STRATEGIES}

class ToutAuPremier:
    def repartir(self, butin, aventuriers):
        resultat = {}
        for aventurier in aventuriers:
            resultat[aventurier.nom] = 0
        resultat[aventuriers[0].nom] = butin
        return resultat`, tests: `equipe = [creer_aventurier("Borin", "guerrier"), creer_aventurier("Lyra", "voleur")]\nassert Partage(ToutAuPremier()).distribuer(100, equipe) == {"Borin": 100, "Lyra": 0}, "résultat attendu du TP"\nassert Partage(ToutAuPremier()).distribuer(30, equipe[::-1]) == {"Lyra": 30, "Borin": 0}, "le premier de la liste reçoit tout"`, need: ["def repartir(self, butin, aventuriers)"], why: "Une nouvelle règle = une nouvelle classe ; Partage n'a pas bougé." },
          { t: "qcm", q: "Dans ce TP, qui décide de passer de `PartsEgales` à `AuMerite` ?", o: ["La stratégie elle-même", "Le code extérieur, avec partage.changer(AuMerite())", "Un état", "Le bus"], a: 1, why: "C'est la signature de Strategy : le choix vient de l'extérieur." },
        ],
      },
      {
        id: "tpb-observer",
        title: "13 · Observer : la gazette et le tableau d'honneur",
        learn: [
          "**Le problème** : quand une mission se termine, la gazette écrit un article et le tableau d'honneur compte les victoires. Le code de mission ne doit **connaître ni l'un ni l'autre**, et on doit pouvoir ajouter d'autres réactions.",
          "**Le bus** : une liste d'abonnés **par événement** (comme au jour 6, mais avec un nom : `\"mission_terminee\"`, `\"promotion\"`…). `publier` parcourt une **copie** (`list(...)`) pour qu'un abonné puisse se désabonner pendant la boucle.",
          "**Les abonnés** s'inscrivent eux-mêmes en donnant **une de leurs méthodes** (`self.ecrire_article`, **sans parenthèses**). Le `TableauDHonneur` publie à son tour `\"promotion\"` à la 3e victoire : **un événement en déclenche un autre**. Le sujet publie, les abonnés réagissent ; personne ne connaît personne, à part le bus.",
        ],
        code: `${BUS}

class TableauDHonneur:
    def __init__(self, bus):
        self.bus = bus
        self.victoires = {}
        bus.abonner("mission_terminee", self.compter)
    def compter(self, heros):
        self.victoires[heros] = self.victoires.get(heros, 0) + 1
        if self.victoires[heros] == 3:
            self.bus.publier("promotion", heros)    # un événement en déclenche un autre

def feliciter(heros):
    print(f"{heros} passe au rang or !")

bus = BusDeLaGuilde()
gazette = Gazette(bus)
honneur = TableauDHonneur(bus)
bus.abonner("promotion", feliciter)
for _ in range(3):
    bus.publier("mission_terminee", "Lyra")
print(len(gazette.articles), gazette.articles[0])`,
        retiens: "Le sujet publie, les abonnés réagissent ; personne ne connaît personne, à part le bus.",
        ex: [
          { t: "qcm", q: "Pourquoi écrit-on `bus.abonner(\"mission_terminee\", self.ecrire_article)` sans parenthèses ?", o: ["C'est une faute de frappe", "On donne la méthode elle-même, que le bus appellera plus tard", "Pour l'appeler tout de suite", "Parce que ecrire_article n'a pas de paramètre"], a: 1, why: "Avec des parenthèses, on appellerait la méthode immédiatement et on abonnerait son résultat (None)." },
          { t: "qcm", code: `${BUS}\nbus = BusDeLaGuilde()\ng = Gazette(bus)\nbus.publier("promotion", "Borin")\nbus.publier("mission_terminee", "Lyra")\nbus.publier("mission_terminee", "Borin")\nprint(g.articles)`, q: "Prédis l'affichage.", o: ["`['Borin triomphe !', 'Lyra triomphe !', 'Borin triomphe !']`", "`['Lyra triomphe !', 'Borin triomphe !']`", "`['Lyra triomphe !']`", "`[]`"], a: 1, why: "La gazette n'est abonnée qu'à mission_terminee : la promotion ne la concerne pas." },
          { t: "py", q: "À vous · Ajoute au bus une méthode `desabonner(evenement, fonction)`. Une gazette désabonnée n'écrit plus d'article : le TP attend `['Lyra triomphe !']`.", start: BUS, sol: `class BusDeLaGuilde:
    def __init__(self):
        self._abonnes = {}

    def abonner(self, evenement, fonction):
        if evenement not in self._abonnes:
            self._abonnes[evenement] = []
        self._abonnes[evenement].append(fonction)

    def desabonner(self, evenement, fonction):
        self._abonnes[evenement].remove(fonction)

    def publier(self, evenement, donnee):
        for fonction in list(self._abonnes.get(evenement, [])):
            fonction(donnee)


class Gazette:
    def __init__(self, bus):
        self.articles = []
        bus.abonner("mission_terminee", self.ecrire_article)

    def ecrire_article(self, heros):
        self.articles.append(f"{heros} triomphe !")`, tests: `bus = BusDeLaGuilde()\ngazette = Gazette(bus)\nbus.publier("mission_terminee", "Lyra")\nbus.desabonner("mission_terminee", gazette.ecrire_article)\nbus.publier("mission_terminee", "Borin")\nassert gazette.articles == ["Lyra triomphe !"], "résultat attendu du TP"`, need: ["def desabonner(self, evenement, fonction)"], why: "gazette.ecrire_article désigne la même méthode liée : remove la retrouve dans la liste." },
        ],
      },
      {
        id: "tpb-command",
        title: "14 · Command : le registre du quartier-maître",
        learn: [
          "**Le problème** : le quartier-maître soigne, équipe, paie… et se trompe souvent. Il veut **annuler** et **refaire**. Un simple `borin.pv += 10` ne laisse aucune trace : impossible de revenir en arrière.",
          "**Les étapes** : une action devient un objet : `Soigner(aventurier, points)` **note l'état d'avant** (`pv_avant`) puis soigne ; `annuler()` le remet. Le `Registre` tient **deux piles** : `faites` et `annulees`. `executer` exécute, empile, et **vide la pile des annulées** (nouvelle action : plus rien à refaire) ; `annuler` fait passer une commande de « faites » à « annulées » ; `refaire` fait l'inverse. `pop()` retire le **dernier** élément : la dernière action est la première annulée.",
        ],
        code: `${AVENTURIER}

class Soigner:
    def __init__(self, aventurier, points):
        self.aventurier = aventurier
        self.points = points
    def executer(self):
        self.pv_avant = self.aventurier.pv      # (1) noter l'état d'avant
        self.aventurier.pv += self.points
    def annuler(self):
        self.aventurier.pv = self.pv_avant      # (2) le remettre

${REGISTRE}
borin = creer_aventurier("Borin", "guerrier")   # 35 PV
registre = Registre()
registre.executer(Soigner(borin, 10))
registre.executer(Soigner(borin, 5))
registre.annuler()
print(borin.pv)
registre.refaire()
print(borin.pv)`,
        retiens: "Une action = un objet executer() / annuler() ; deux piles donnent annuler / refaire.",
        ex: [
          { t: "qcm", q: "Testez · Borin a 35 PV. On soigne de 10, puis de 5, on annule, puis on refait. Quelles valeurs s'affichent après l'annulation puis après le refaire ?", o: ["`35` puis `50`", "`45` puis `50`", "`40` puis `45`", "`50` puis `55`"], a: 1, why: "35 + 10 + 5 = 50 ; annuler le dernier soin → 45 ; refaire → 50." },
          { t: "py", q: "À vous · Écris la commande `Payer(aventurier, montant, tresorerie)` : la caisse paie, la bourse de l'aventurier augmente ; `annuler()` fait l'inverse (la caisse réencaisse). Le TP attend `20 80` puis `0 100`.", start: `${AVENTURIER}
${REGISTRE}
class Tresorerie:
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
`, sol: `${AVENTURIER}
${REGISTRE}
class Tresorerie:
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


class Payer:
    def __init__(self, aventurier, montant, tresorerie):
        self.aventurier = aventurier
        self.montant = montant
        self.tresorerie = tresorerie

    def executer(self):
        self.tresorerie.payer(self.montant)
        self.aventurier.bourse += self.montant

    def annuler(self):
        self.tresorerie.encaisser(self.montant)
        self.aventurier.bourse -= self.montant`, tests: `lyra = creer_aventurier("Lyra", "voleur")\nregistre = Registre()\nregistre.executer(Payer(lyra, 20, Tresorerie()))\nassert (lyra.bourse, Tresorerie().solde) == (20, 80), "20 80"\nregistre.annuler()\nassert (lyra.bourse, Tresorerie().solde) == (0, 100), "0 100"\nregistre.refaire()\nassert (lyra.bourse, Tresorerie().solde) == (20, 80), "refaire rejoue le paiement"`, need: ["def annuler(self)"], why: "Ici l'inverse se calcule (réencaisser) : pas besoin de sauvegarder tout l'état." },
          { t: "qcm", q: "Pourquoi `executer` du registre vide-t-il la pile `annulees` ?", o: ["Pour libérer de la mémoire", "Après une nouvelle action, refaire l'ancienne branche n'a plus de sens", "Parce que pop l'exige", "Pour annuler deux fois"], a: 1, why: "C'est le comportement de tous les éditeurs : une nouvelle action efface les « refaire » en attente." },
        ],
      },
      {
        id: "tpb-state",
        title: "15 · State : le cycle de vie d'une mission",
        learn: [
          "**Le problème** : une mission passe par **brouillon → publiée → en cours → terminée**. On ne peut l'accepter que publiée, la terminer qu'en cours. Version interdite ici : des `if self.statut == \"...\"` partout.",
          "**Les étapes** : l'état de base `Etat` : **par défaut, tout est interdit** (`\"Impossible (<NOM>)\"`) ; chaque état concret **ne redéfinit que ce qu'il autorise**, et c'est **l'état lui-même qui remplace `mission.etat`** (`Brouillon.publier` fait `mission.etat = Publiee()`). `Brouillon` utilise `Publiee`, définie plus bas : pas de souci, le nom n'est cherché qu'à l'exécution.",
          "`MissionAvecEtat` démarre en `Brouillon()` et **délègue** : `publier()` renvoie `self.etat.publier(self)`, etc. Aucun if sur l'état. Face à Strategy : « **qui décide ?** »",
        ],
        code: `${ETATS}
mission = MissionAvecEtat("Chasser le sanglier")
print(mission.accepter())          # pas encore publiée !
print(mission.publier())
print(mission.accepter())
print(mission.terminer())
print(mission.etat.NOM)`,
        retiens: "Une classe par état, et ce sont les états qui décident du suivant. Face à Strategy : « qui décide ? »",
        ex: [
          { t: "qcm", code: `${ETATS}\nm = MissionAvecEtat("Escorte")\nm.publier()\nprint(m.terminer(), "/", m.accepter(), "/", m.publier())`, q: "Prédis l'affichage.", o: ["`Mission terminée / Mission acceptée / Mission affichée`", "`Impossible (publiée) / Mission acceptée / Impossible (en cours)`", "`Impossible (brouillon) / Impossible (brouillon) / Mission affichée`", "`Impossible (publiée) / Impossible (publiée) / Impossible (publiée)`"], a: 1, why: "Publiée : terminer est interdit, accepter passe en cours ; en cours, publier est interdit." },
          { t: "py", q: "À vous · Ajoute à `MissionAvecEtat` une méthode `statut()` qui renvoie le nom de l'état courant. Le TP attend `brouillon` puis `publiée`.", start: ETATS, sol: `${ETATS}

def _statut(self):
    return self.etat.NOM


MissionAvecEtat.statut = _statut`, tests: `mission = MissionAvecEtat("Chasser le sanglier")\nassert mission.statut() == "brouillon", "au départ : brouillon"\nmission.publier()\nassert mission.statut() == "publiée", "après publier : publiée"\nmission.accepter(); mission.terminer()\nassert mission.statut() == "terminée", "à la fin : terminée"`, need: ["self.etat.NOM"], why: "La mission demande son nom à l'état courant : toujours aucun if sur le statut." },
          { t: "qcm", q: "Dans ce TP, pourquoi `Terminee` n'a-t-elle aucune méthode ?", o: ["C'est un oubli", "Elle n'autorise rien : les méthodes par défaut d'Etat renvoient « Impossible (terminée) »", "Parce qu'elle est abstraite", "Pour supprimer la mission"], a: 1, why: "L'état de base interdit tout ; chaque état ne redéfinit que ce qu'il autorise." },
        ],
      },
      {
        id: "tpb-template",
        title: "16 · Template Method : les cérémonies de la guilde",
        learn: [
          "**Le problème** : toute cérémonie suit le même déroulé : ouverture, acte principal, félicitations, clôture. Seul l'acte principal change, et les félicitations sont **facultativement** personnalisables.",
          "**Les étapes** : `Ceremonie.derouler(heros)` est **la méthode modèle** : elle fixe l'ordre ; les filles ne la redéfinissent **jamais**. `acte_principal` est **obligatoire** (abstraite) ; `feliciter` est un **crochet** : il a un défaut (`\"Trois hourras pour <heros> !\"`). `CeremonieDePromotion` ne remplit que l'acte ; `CeremonieDAdieu` remplit l'acte ET redéfinit le crochet (`\"Bonne route, <heros>\"`).",
        ],
        code: `${CEREMONIE}

class CeremonieDAdieu(Ceremonie):
    def acte_principal(self, heros):
        return f"{heros} rend son insigne"
    def feliciter(self, heros):                  # on redéfinit le crochet
        return f"Bonne route, {heros}"

for ligne in CeremonieDePromotion().derouler("Lyra"):
    print(ligne)
print(CeremonieDAdieu().derouler("Borin")[2])`,
        retiens: "La mère fixe l'ordre des étapes, les filles remplissent les étapes qui varient (héritage).",
        ex: [
          { t: "qcm", code: `${CEREMONIE}\nprint(CeremonieDePromotion().derouler("Lyra")[2])`, q: "Prédis l'affichage.", o: ["`Lyra reçoit l'insigne d'or`", "`Trois hourras pour Lyra !`", "`La salle se vide`", "`Bonne route, Lyra`"], a: 1, why: "L'élément d'indice 2 est le crochet feliciter, non redéfini : la version par défaut." },
          { t: "py", q: "À vous · Ajoute `CeremonieDeBienvenue` : acte « <heros> prête serment », félicitations par défaut. Le TP attend `['Ysolde prête serment', 'Trois hourras pour Ysolde !']` pour `derouler(\"Ysolde\")[1:3]`.", start: CEREMONIE, sol: `${CEREMONIE}

class CeremonieDeBienvenue(Ceremonie):
    def acte_principal(self, heros):
        return f"{heros} prête serment"`, tests: `assert CeremonieDeBienvenue().derouler("Ysolde")[1:3] == ["Ysolde prête serment", "Trois hourras pour Ysolde !"], "résultat attendu du TP"\nassert "feliciter" not in vars(CeremonieDeBienvenue) and "derouler" not in vars(CeremonieDeBienvenue), "seule l'étape obligatoire est écrite"`, need: ["class CeremonieDeBienvenue(Ceremonie)"], why: "La fille ne remplit que le trou obligatoire ; le déroulé et le crochet viennent de la mère." },
          { t: "qcm", q: "Quelle est la différence entre `acte_principal` et `feliciter` ?", o: ["Aucune", "acte_principal est obligatoire (abstraite) ; feliciter est un crochet avec un comportement par défaut", "feliciter est la méthode modèle", "acte_principal est un crochet"], a: 1, why: "Étape abstraite = obligatoire ; crochet = facultatif, redéfinissable." },
        ],
      },
      {
        id: "tpb-iterator",
        title: "17 · Iterator : parcourir la guilde",
        learn: [
          "**Le problème** : on veut écrire `for membre in guilde:` **sans savoir comment les membres sont rangés**, avec les **rangs or en premier**. Et générer des **numéros de contrat à la demande**, sans fin.",
          "**Les étapes** : `Guilde.__iter__` parcourt la liste deux fois : d'abord les rangs or, puis les autres. `yield` donne un élément à la boucle `for`, puis **reprend ici** au tour suivant. Celui qui boucle ne sait pas que la liste est parcourue deux fois : c'est caché.",
          "`numeros_de_contrat(annee)` est un **générateur infini… mais paresseux** : `yield f\"{annee}-{numero:04d}\"`. Il ne calcule un numéro que quand on le lui demande. Ne faites **jamais** `list(numeros_de_contrat(2026))` : prenez-en quelques-uns avec `islice`.",
        ],
        code: `from itertools import islice
${AVENTURIER}
${GUILDE}
def numeros_de_contrat(annee):
    numero = 1
    while True:                          # infini... mais paresseux
        yield f"{annee}-{numero:04d}"
        numero += 1

guilde = Guilde()
guilde.enroler(creer_aventurier("Borin", "guerrier"))
lyra = creer_aventurier("Lyra", "voleur")
lyra.rang = "or"
guilde.enroler(lyra)
for membre in guilde:
    print(membre.nom, membre.rang)
print(list(islice(numeros_de_contrat(2026), 3)))`,
        retiens: "__iter__ + yield : l'objet fournit sa propre façon d'être parcouru.",
        ex: [
          { t: "qcm", code: `from itertools import islice\n\ndef numeros_de_contrat(annee):\n    numero = 1\n    while True:\n        yield f"{annee}-{numero:04d}"\n        numero += 1\n\nprint(list(islice(numeros_de_contrat(2027), 2)))`, q: "Prédis l'affichage.", o: ["`['2027-1', '2027-2']`", "`['2027-0001', '2027-0002']`", "`['2027-0000', '2027-0001']`", "Le programme ne s'arrête jamais"], a: 1, why: ":04d complète à 4 chiffres ; islice s'arrête après 2 numéros." },
          { t: "py", q: "À vous · Ajoute à `Guilde` la méthode spéciale `__len__`, pour que `len(guilde)` donne le nombre de membres.", start: `${AVENTURIER}
${GUILDE}`, sol: `${AVENTURIER}
class Guilde:
    def __init__(self):
        self._membres = []

    def enroler(self, aventurier):
        self._membres.append(aventurier)

    def __iter__(self):
        for aventurier in self._membres:
            if aventurier.rang == "or":
                yield aventurier
        for aventurier in self._membres:
            if aventurier.rang != "or":
                yield aventurier

    def __len__(self):
        return len(self._membres)`, tests: `guilde = Guilde()\nguilde.enroler(creer_aventurier("Borin", "guerrier"))\nguilde.enroler(creer_aventurier("Lyra", "voleur"))\nassert len(guilde) == 2, "résultat attendu du TP"\nassert len(Guilde()) == 0, "guilde vide"`, need: ["def __len__(self)"], why: "Comme __iter__, __len__ branche la guilde sur une fonction intégrée de Python." },
          { t: "qcm", q: "Dans `Guilde.__iter__`, pourquoi les rangs or sortent-ils en premier ?", o: ["Parce que la liste est triée", "Parce que __iter__ parcourt d'abord les membres de rang or, puis les autres", "Parce que yield trie automatiquement", "Par hasard"], a: 1, why: "Deux boucles successives dans __iter__ ; celui qui boucle ne le voit pas." },
        ],
      },
      {
        id: "tpb-chain",
        title: "18 · Chain of Responsibility : qui autorise la dépense ?",
        learn: [
          "**Le problème** : une dépense est validée par l'**intendant** (≤ 10 po), le **trésorier** (≤ 100 po) ou la **guilde-maîtresse** (≤ 1000 po). Le demandeur ne doit connaître que **le premier** de la chaîne.",
          "**Les étapes** : `Demande` (dataclass : `objet`, `montant`) ; le maillon de base `Valideur(suivant=None)` dont `valider(demande)` porte **tout le mécanisme** : traiter (`\"<TITRE> approuve : <objet>\"`), ou passer au suivant, ou refuser en bout de chaîne (`\"Refusé (montant trop élevé) : <objet>\"`). Les maillons (`Intendant`, `Tresorier`, `GuildeMaitresse`) n'ont **pas une seule méthode** : juste `LIMITE` et `TITRE`.",
          "Chaque maillon **traite ou transmet** ; on recompose la chaîne sans modifier les maillons.",
        ],
        code: `${CHAINE}
chaine = Intendant(Tresorier(GuildeMaitresse()))
print(chaine.valider(Demande("torches", 8)))
print(chaine.valider(Demande("destrier", 90)))
print(chaine.valider(Demande("château", 5000)))`,
        retiens: "Chaque maillon traite ou transmet ; on recompose la chaîne sans modifier les maillons.",
        ex: [
          { t: "qcm", code: `${CHAINE}\nprint(Tresorier(GuildeMaitresse()).valider(Demande("forge", 400)))`, q: "Prédis l'affichage (la chaîne commence au trésorier).", o: ["`Trésorier approuve : forge`", "`Guilde-maîtresse approuve : forge`", "`Refusé (montant trop élevé) : forge`", "`Intendant approuve : forge`"], a: 1, why: "400 > 100 : le trésorier passe à la guilde-maîtresse (400 ≤ 1000)." },
          { t: "py", q: "À vous · Ajoute un maillon `Greffier` qui note chaque demande (son objet) dans `self.journal` puis la transmet **toujours** au suivant. Le TP attend `Trésorier approuve : destrier` et `['destrier']`.", start: CHAINE, sol: `${CHAINE}

class Greffier(Valideur):
    def __init__(self, suivant=None):
        super().__init__(suivant)
        self.journal = []

    def valider(self, demande):
        self.journal.append(demande.objet)
        return self.suivant.valider(demande)`, tests: `greffier = Greffier(Intendant(Tresorier()))\nassert greffier.valider(Demande("destrier", 90)) == "Trésorier approuve : destrier", "le greffier transmet"\nassert greffier.journal == ["destrier"], "résultat attendu du TP"\ngreffier.valider(Demande("torches", 2))\nassert greffier.journal == ["destrier", "torches"], "il note toutes les demandes, même petites"`, need: ["self.suivant.valider(demande)"], why: "Un maillon qui ne traite jamais mais transmet toujours : il s'insère n'importe où dans la chaîne." },
          { t: "qcm", q: "Pourquoi les maillons `Intendant`, `Tresorier`, `GuildeMaitresse` n'ont-ils aucune méthode ?", o: ["C'est un oubli du TP", "Tout le mécanisme vit dans la classe mère Valideur ; chaque maillon ne dit que sa limite et son titre", "Parce qu'ils sont abstraits", "Parce que la chaîne est un Singleton"], a: 1, why: "La logique est écrite une fois, dans la mère ; les filles ne sont que des données." },
        ],
      },
      {
        id: "tpb-boss",
        title: "Le boss final : les 18 patterns ensemble",
        learn: [
          "`main.py` écrit en cinq morceaux, une **journée complète** de la guilde. **Le matin** : ouvrir la caisse (**Singleton**), recruter Borin et Lyra au niveau 2 (**fabrique simple**), les équiper au Nord (**Abstract Factory**), les enrôler dans la `Guilde` (**Iterator**, au bilan). **La commande de la mairie** : `Guichet(AdaptateurRegistre(RegistreRoyal()))` (**Facade + Adapter**, et le **Builder** dans le guichet), mission à options `Urgente(Discrete(...))` (**Decorator**) : (120 + 30) × 1,5 = **225.0 po** ; `QueteDeChasse(\"Le troll des glaces\", 4)` (**Factory Method**) ; le suivi `MissionAvecEtat` (**State**).",
          "**Le départ** : la `Compagnie du Loup` (**Composite**, puissance 10 + 8 = **18**), les archives en cache (**Proxy** : 1 descente), le `Troll alpha` cloné (**Prototype**), un soin annulé (**Command** : Borin reste à **40 PV**). **Le retour** : la mission terminée (**State**), le bus, la gazette et le tableau d'honneur (**Observer**), la promotion de Lyra avec la cérémonie (**Template Method**), le partage de la prime au mérite (**Strategy** : Borin **125**, Lyra **100**), le banquet validé par le trésorier (**Chain of Responsibility**).",
          "**Le bilan** : `Membres : Lyra (or), Borin (bronze)` (les rangs or d'abord) ; `Caisse : 22 po` (100 + 12 de caution + 225 de prime − 225 de primes versées − 90 de banquet) ; `Bourse de Lyra : 100 po`. **Dernier défi** : pour chacun des 18 patterns, dites en une phrase **quel problème il règle** dans cette journée : c'est exactement ce que votre rapport de projet devra faire.",
        ],
        code: `print("=== La grande journée de la guilde ===")
caisse = Tresorerie()                                    # Singleton
guilde = Guilde()                                        # (Iterator, au bilan)
borin = creer_aventurier("Borin", "guerrier", niveau=2)  # Fabrique simple
lyra = creer_aventurier("Lyra", "voleur", niveau=2)
for aventurier in (borin, lyra):
    guilde.enroler(aventurier)
    print(equiper(aventurier, FabriqueDuNord()))         # Abstract Factory
guichet = Guichet(AdaptateurRegistre(RegistreRoyal()))   # Facade + Adapter
print(guichet.deposer_mission("Mairie", "Chasser le troll", 120))   # (+ Builder)
mission = Urgente(Discrete(guichet.tableau[-1]))         # Decorator
print(QueteDeChasse("Le troll des glaces", 4).publier()) # Factory Method
suivi = MissionAvecEtat(mission.titre())                 # State
compagnie = Escouade("Compagnie du Loup").recruter(borin).recruter(lyra)   # Composite
archives = ArchivesEnCache(ArchivesCrypte())             # Proxy
alpha = bestiaire.cloner("troll")                        # Prototype
registre.executer(Soigner(borin, 15)); registre.annuler()   # Command
bus = BusDeLaGuilde()                                    # Observer
CeremonieDePromotion().derouler(heros)                   # Template Method
parts = Partage(AuMerite()).distribuer(prime, [borin, lyra])   # Strategy
chaine = Intendant(Tresorier(GuildeMaitresse()))         # Chain of Responsibility
# === Bilan de la journée ===
# Membres : Lyra (or), Borin (bronze)
# Caisse : 22 po · Bourse de Lyra : 100 po
# Patterns mobilisés : 18 / 18`,
        brut: true,
        retiens: "Pour chaque pattern, une phrase : le problème qu'il règle → pourquoi ce pattern → ce qu'il a coûté. C'est le rapport de projet.",
        ex: [
          { t: "qcm", q: "La mission de la mairie vaut 120 po ; on l'enveloppe dans `Urgente(Discrete(...))`. Quelle prime s'affiche ?", o: ["`210.0 po`", "`225.0 po`", "`195.0 po`", "`150 po`"], a: 1, why: "Discrete d'abord : 120 + 30 = 150 ; puis Urgente : 150 × 1,5 = 225.0." },
          { t: "qcm", q: "Borin (guerrier) et Lyra (voleur) sont recrutés au niveau 2. Quelle est la puissance de la Compagnie du Loup ?", o: ["`16`", "`18`", "`20`", "`9`"], a: 1, why: "Forces au niveau 2 : guerrier 8 + 2 = 10, voleur 6 + 2 = 8 ; le Composite additionne : 18." },
          { t: "qcm", q: "La prime de 225 po est partagée au mérite entre Borin (force 10) et Lyra (force 8). Quel partage ?", o: ["`{'Borin': 112, 'Lyra': 112}`", "`{'Borin': 125, 'Lyra': 100}`", "`{'Borin': 126, 'Lyra': 99}`", "`{'Borin': 100, 'Lyra': 125}`"], a: 1, why: "225 × 10 // 18 = 125 et 225 × 8 // 18 = 100." },
          { t: "qcm", q: "Dans `main.py`, quel pattern garantit que Lyra apparaît avant Borin dans le bilan ?", o: ["Strategy", "Iterator : la Guilde donne d'abord les rangs or", "Observer", "Prototype"], a: 1, why: "Lyra est passée au rang or lors de la promotion ; __iter__ la sert en premier." },
          { t: "qcm", q: "Après la journée, la caisse affiche 22 po. Lequel de ces mouvements n'en fait PAS partie ?", o: ["La caution de 12 po (120 // 10)", "La prime de 225 po encaissée puis reversée", "Le banquet de 90 po", "Le soin de Borin (15 PV)"], a: 3, why: "Le soin touche les PV, pas la caisse (et il a été annulé). 100 + 12 + 225 − 225 − 90 = 22." },
        ],
      },
    ],
  });
})();
