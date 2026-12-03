/* Jour 4 (2/2) · « Jour 4 - Patterns de création.pptx », fin de la partie 02 et suite :
   Abstract Factory (et face à Factory Method), Builder, Prototype (copie superficielle ou
   profonde), Singleton et sa critique, la grille « Choisir son pattern de création »,
   entraînements 3 à 5, Quête 4 et lancement du projet noté. */
COURS.day("poo", {
  id: "j4b",
  label: "Jour 4 (2/2)",
  title: "Abstract Factory, Builder, Prototype, Singleton",
  summary: "Créer des familles d'objets cohérents (Abstract Factory), construire pas à pas avec validation (Builder), cloner un modèle avec deepcopy (Prototype), garantir une instance unique… et s'en méfier (Singleton) ; choisir le bon pattern de création.",
  bricks: [
    {
      id: "j4b-abstract-factory",
      title: "Abstract Factory",
      learn: [
        "**Le problème** : un biome est un ensemble cohérent ; en forêt, le monstre, le trésor ET le décor doivent être « forêt ». Avec des fonctions de création séparées, rien n'empêche un loup gardant une potion de lave. **L'idée** : regrouper la création de **toute la famille** dans UN objet fabrique, une fabrique par biome. Le client reçoit une fabrique et lui demande tout : il ne peut plus rien mélanger.",
        "Analogie : un magasin de meubles par style (« Scandinave ») : la chaise, la table et le canapé sont forcément assortis. Changer de style = changer de magasin. **Le client est universel** : `generer_rencontre` ne connaît que l'interface `FabriqueDeBiome` ; changer de biome = **changer d'argument** (l'injection du jour 3, appliquée à la création).",
        "**Le point faible (à retenir)** : ajouter un NOUVEAU **produit** (un piège) oblige à modifier TOUTES les fabriques. **Fort en nouvelles familles, faible en nouveaux produits.**",
      ],
      code: `from abc import ABC, abstractmethod

class FabriqueDeBiome(ABC):
    @abstractmethod
    def creer_monstre(self, niveau): ...
    @abstractmethod
    def creer_tresor(self): ...
    @abstractmethod
    def decrire_lieu(self): ...

class FabriqueForet(FabriqueDeBiome):
    def creer_monstre(self, niveau):
        return f"Loup ({20 + 6 * niveau} PV)"
    def creer_tresor(self):
        return "Sève de chêne"
    def decrire_lieu(self):
        return "Une clairière éclairée par la lune."

class FabriqueVolcan(FabriqueDeBiome):
    def creer_monstre(self, niveau):
        return f"Salamandre ({30 + 7 * niveau} PV)"
    def creer_tresor(self):
        return "Parchemin de lave"
    def decrire_lieu(self):
        return "Une coulée de lave fume encore."

def generer_rencontre(fabrique: FabriqueDeBiome, niveau=1):
    return {"lieu": fabrique.decrire_lieu(),
            "monstre": fabrique.creer_monstre(niveau),
            "tresor": fabrique.creer_tresor()}

print(generer_rencontre(FabriqueVolcan(), 2))`,
      retiens: "Abstract Factory : une fabrique par famille, injectée au client ; forte pour ajouter des familles, faible pour ajouter des produits.",
      keys: [["Abstract Factory", "Interface de fabrique avec plusieurs méthodes creer_x() ; une implémentation par famille d'objets cohérents, passée au client."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q3 · Quel pattern garantit qu'un monstre de forêt ne vient jamais avec un trésor de volcan ?", o: ["Builder", "Prototype", "Abstract Factory", "Singleton"], a: 2, why: "Abstract Factory crée des familles d'objets cohérents : tout sort de la même fabrique." },
        { t: "qcm", q: "On veut ajouter un nouveau produit, un **piège**, à chaque biome. Que faut-il modifier ?", o: ["Seulement generer_rencontre", "L'interface FabriqueDeBiome ET toutes les fabriques", "Rien", "Seulement FabriqueForet"], a: 1, why: "C'est le point faible du pattern : fort en nouvelles familles, faible en nouveaux produits." },
        { t: "qcm", q: "On ajoute le biome Marais. Que faut-il modifier dans `generer_rencontre` ?", o: ["Ajouter un elif", "Rien : on écrit une FabriqueMarais et on la passe en argument", "Ajouter un isinstance", "La réécrire"], a: 1, why: "Défi de la quête : si vous devez toucher au client, le pattern est mal appliqué." },
        { t: "py", q: "Écris la fabrique abstraite `FabriqueDeBiome` (`creer_monstre()`, `creer_tresor()`), `FabriqueForet` (`\"Loup\"`, `\"Sève de chêne\"`), `FabriqueMarais` (`\"Crapaud géant\"`, `\"Potion de vase\"`) et le client `rencontre(fabrique)` qui renvoie `\"<monstre> garde <trésor>\"`.", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass FabriqueDeBiome(ABC):\n    @abstractmethod\n    def creer_monstre(self):\n        ...\n\n    @abstractmethod\n    def creer_tresor(self):\n        ...\n\n\nclass FabriqueForet(FabriqueDeBiome):\n    def creer_monstre(self):\n        return "Loup"\n\n    def creer_tresor(self):\n        return "Sève de chêne"\n\n\nclass FabriqueMarais(FabriqueDeBiome):\n    def creer_monstre(self):\n        return "Crapaud géant"\n\n    def creer_tresor(self):\n        return "Potion de vase"\n\n\ndef rencontre(fabrique):\n    return f"{fabrique.creer_monstre()} garde {fabrique.creer_tresor()}"`, tests: `assert rencontre(FabriqueForet()) == "Loup garde Sève de chêne", "forêt"\nassert rencontre(FabriqueMarais()) == "Crapaud géant garde Potion de vase", "marais"\ntry:\n    FabriqueDeBiome()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("FabriqueDeBiome doit être abstraite")`, ban: ["isinstance", "if "], why: "Le client ignore quel biome il sert : chaque famille vient d'une seule fabrique." },
      ],
    },
    {
      id: "j4b-fm-ou-af",
      title: "Factory Method ou Abstract Factory ?",
      learn: [
        "**Factory Method** crée **UN produit** (le monstre d'une salle) ; mécanisme : **l'héritage** (on sous-classe le créateur : `Salle` → `SalleDuTrone`) ; qui choisit la variante ? **la sous-classe** dans laquelle on se trouve ; on la reconnaît à **une méthode abstraite `creer_x()` appelée par un algorithme de la mère**.",
        "**Abstract Factory** crée **une FAMILLE** de produits (monstre + trésor + décor) ; mécanisme : **la composition** (on passe un objet fabrique au client) ; qui choisit ? **celui qui injecte la fabrique** (le jeu, le test…) ; on la reconnaît à **une interface avec PLUSIEURS `creer_x()`**, implémentée par une classe par famille.",
        "Moyen mnémotechnique : **Factory Method = une MÉTHODE à redéfinir ; Abstract Factory = un OBJET fabrique à passer.** Et les deux coopèrent : la méthode fabrique d'une salle peut appeler la fabrique du biome. C'est LA question piège classique.",
      ],
      retiens: "Factory Method = une méthode à redéfinir (héritage, un produit) ; Abstract Factory = un objet fabrique à passer (composition, une famille).",
      ex: [
        { t: "qcm", q: "Quel mécanisme utilise Abstract Factory pour choisir la variante ?", o: ["L'héritage du client", "La composition : on passe un objet fabrique au client", "Un if sur une chaîne", "Une variable globale"], a: 1, why: "Le client reçoit la fabrique : c'est celui qui l'injecte qui choisit la famille." },
        { t: "qcm", q: "Une interface avec `creer_bouton()`, `creer_cadre()`, `creer_curseur()`, implémentée par `ThemeClair` et `ThemeSombre`. Quel pattern ?", o: ["Factory Method", "Abstract Factory", "Builder", "Prototype"], a: 1, why: "Plusieurs creer_x() et une classe par famille : Abstract Factory." },
        { t: "qcm", q: "Une méthode `generer()` de la classe mère appelle `self.creer_obstacle()`, redéfinie dans chaque sous-classe. Quel pattern ?", o: ["Factory Method", "Abstract Factory", "Singleton", "Builder"], a: 0, why: "Une méthode abstraite de création appelée par l'algorithme de la mère : Factory Method." },
        { t: "fill", q: "Factory Method = une méthode à redéfinir ; Abstract Factory = un ___ fabrique à passer.", a: ["objet"], why: "Le moyen mnémotechnique du cours." },
      ],
    },
    {
      id: "j4b-themes",
      title: "Entraînement 3 · Abstract Factory : les thèmes",
      learn: [
        "Entraînement ★★☆ (`exercices/ex3_abstract_factory_themes.py`). `FabriqueTheme` (abstraite) : `creer_bouton(texte)` et `creer_cadre(titre)`. `ThemeClair` : `\"[ Jouer ]\"` et `\"+-- Menu --+\"` ; `ThemeSombre` : `\"▐ Jouer ▌\"` et `\"█▀▀ Menu ▀▀█\"`.",
        "`dessiner_menu(fabrique)` renvoie `[cadre « Menu », bouton « Jouer », bouton « Quitter »]`, **sans aucun if**. Puis ajoutez `ThemeRetro` (`\"<Jouer>\"`, `\"== Menu ==\"`) **sans modifier** `dessiner_menu`.",
        "Résultat attendu (en joignant par des espaces) : `+-- Menu --+ [ Jouer ] [ Quitter ]`, `█▀▀ Menu ▀▀█ ▐ Jouer ▌ ▐ Quitter ▌`, `== Menu == <Jouer> <Quitter>`.",
      ],
      code: `for theme in (ThemeClair(), ThemeSombre(), ThemeRetro()):
    print(" ".join(dessiner_menu(theme)))
# +-- Menu --+ [ Jouer ] [ Quitter ]
# █▀▀ Menu ▀▀█ ▐ Jouer ▌ ▐ Quitter ▌
# == Menu == <Jouer> <Quitter>`,
      brut: true,
      retiens: "Le menu ne connaît que l'interface du thème : un nouveau thème est une nouvelle fabrique, rien d'autre.",
      ex: [
        { t: "py", q: "Écris `FabriqueTheme` (abstraite, `creer_bouton(texte)`, `creer_cadre(titre)`), `ThemeClair`, `ThemeSombre`, `ThemeRetro` et `dessiner_menu(fabrique)`, sans aucun if.", start: `from abc import ABC, abstractmethod\n\n`, sol: `from abc import ABC, abstractmethod\n\n\nclass FabriqueTheme(ABC):\n    @abstractmethod\n    def creer_bouton(self, texte):\n        ...\n\n    @abstractmethod\n    def creer_cadre(self, titre):\n        ...\n\n\nclass ThemeClair(FabriqueTheme):\n    def creer_bouton(self, texte):\n        return f"[ {texte} ]"\n\n    def creer_cadre(self, titre):\n        return f"+-- {titre} --+"\n\n\nclass ThemeSombre(FabriqueTheme):\n    def creer_bouton(self, texte):\n        return f"▐ {texte} ▌"\n\n    def creer_cadre(self, titre):\n        return f"█▀▀ {titre} ▀▀█"\n\n\nclass ThemeRetro(FabriqueTheme):\n    def creer_bouton(self, texte):\n        return f"<{texte}>"\n\n    def creer_cadre(self, titre):\n        return f"== {titre} =="\n\n\ndef dessiner_menu(fabrique):\n    return [fabrique.creer_cadre("Menu"), fabrique.creer_bouton("Jouer"), fabrique.creer_bouton("Quitter")]`, tests: `assert " ".join(dessiner_menu(ThemeClair())) == "+-- Menu --+ [ Jouer ] [ Quitter ]", "thème clair"\nassert " ".join(dessiner_menu(ThemeSombre())) == "█▀▀ Menu ▀▀█ ▐ Jouer ▌ ▐ Quitter ▌", "thème sombre"\nassert " ".join(dessiner_menu(ThemeRetro())) == "== Menu == <Jouer> <Quitter>", "thème rétro"`, ban: ["if ", "isinstance"], why: "dessiner_menu est un client universel : il ne demande que des boutons et des cadres à la fabrique reçue." },
        { t: "qcm", q: "Pour ajouter `ThemeRetro`, combien de lignes de `dessiner_menu` faut-il changer ?", o: ["Zéro", "Une", "Trois", "Toutes"], a: 0, why: "Le client ne connaît que l'interface FabriqueTheme : une nouvelle famille s'ajoute sans le toucher." },
      ],
    },
    {
      id: "j4b-builder",
      title: "Builder : construire pas à pas",
      learn: [
        "**Le problème** : `Hero(\"Lyra\", \"mage\", None, [potion], 3, …)` : au sixième argument, plus personne ne sait lire l'appel. Certaines options sont facultatives, d'autres doivent être validées ensemble. **L'idée** : construire l'objet pas à pas dans un objet intermédiaire, **le builder**, qui mémorise les choix ; à la fin, `construire()` **valide le tout** et livre l'objet complet, d'un coup (comme un sandwich sur mesure).",
        "**`return self`** dans chaque méthode : elle règle UN aspect puis rend le builder, donc les appels s'enchaînent comme une phrase : c'est **l'interface fluide**. Les parenthèses autour de l'expression permettent d'enchaîner sur plusieurs lignes sans backslash.",
        "**Toute la validation vit dans `construire()`** : un héros sans nom ne peut pas exister, l'erreur part AVANT la création ; pas d'objet à moitié fini. Un **directeur** facultatif (`hero_de_depart()`) connaît une recette standard. En Python, des paramètres nommés suffisent souvent ; le Builder s'impose quand il y a des étapes, des règles de validation, des variantes. Vous en utilisez déjà : `select(…).where(…).order_by(…)` en SQLAlchemy, les chaînages pandas.",
      ],
      code: `class Hero:
    def __init__(self, nom, classe, arme, objets):
        self.nom, self.classe, self.arme, self.objets = nom, classe, arme, objets

class HeroBuilder:
    def __init__(self):
        self._nom = self._classe = self._arme = None
        self._objets = []
    def nomme(self, nom):
        self._nom = nom
        return self            # ← le secret de l'enchaînement
    def de_classe(self, classe):
        self._classe = classe
        return self
    def avec(self, objet):
        self._objets.append(objet)
        return self
    def construire(self):
        if not self._nom or not self._classe:
            raise ValueError("Il faut un nom et une classe")
        return Hero(self._nom, self._classe, self._arme, list(self._objets))

lyra = (HeroBuilder().nomme("Lyra").de_classe("mage")
        .avec("Petite potion").construire())
print(lyra.nom, lyra.classe, lyra.objets)`,
      retiens: "Builder : des méthodes qui renvoient self (interface fluide) et toute la validation dans construire().",
      keys: [
        ["Builder", "Objet intermédiaire qui mémorise les choix de construction pas à pas, puis valide et livre l'objet complet avec construire()."],
        ["Interface fluide", "Méthodes qui renvoient self pour enchaîner les appels : b.nomme(…).de_classe(…).construire()."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q4 · Pourquoi les méthodes d'un Builder renvoient-elles `self` ?", o: ["Pour la performance", "Pour enchaîner les appels", "C'est obligatoire en Python", "Pour le rendre immuable"], a: 1, why: "C'est l'interface fluide : builder.nomme(…).de_classe(…).construire()." },
        { t: "qcm", code: `class B:\n    def __init__(self):\n        self._nom = None\n    def nomme(self, n):\n        self._nom = n\n    def construire(self):\n        return self._nom\n\nprint(B().nomme("Lyra").construire())`, q: "Prédis le résultat (nomme oublie le return self).", o: ["`Lyra`", "`None`", "Une erreur AttributeError", "Une erreur TypeError"], a: 2, why: "nomme renvoie None ; None.construire() lève AttributeError : 'NoneType' object has no attribute 'construire'." },
        { t: "qcm", q: "Où vit la validation (« il faut un nom et une classe ») dans un Builder ?", o: ["Dans chaque méthode", "Dans construire()", "Dans le client", "Nulle part"], a: 1, why: "On vérifie tout à la fin : aucun objet incomplet ne peut être livré." },
        { t: "fill", q: "Des méthodes qui renvoient `self` pour enchaîner les appels forment une interface ___.", a: ["fluide"], why: "Les appels se lisent comme une phrase." },
      ],
    },
    {
      id: "j4b-forge",
      title: "Entraînement 4 · Builder : la forge sur mesure",
      learn: [
        "Entraînement ★★☆ (`exercices/ex4_builder_forge.py`). `ForgeBuilder` construit une `Epee` (dataclass gelée : `lame`, `garde`, `enchantements` en tuple, `degats`) avec une interface fluide : `.lame(...)`, `.garde(...)`, `.enchanter(...)` (cumulable), et `.forger()` qui valide et livre l'épée. Le directeur `epee_du_chevalier()` connaît une recette standard.",
        "Résultat attendu : `Epee(lame='acier', garde='dorée', enchantements=('feu', 'givre'), degats=18)` et `epee_du_chevalier().degats` → `15`. Les règles de calcul ne sont pas dans le support ; on fixe : dégâts de lame **fer 7, acier 10, mithril 13**, **+4 par enchantement** ; `forger()` sans lame lève `ValueError` ; la garde vaut `\"simple\"` par défaut ; le chevalier a une lame de fer enchantée « feu » et « lumière » (7 + 8 = 15).",
      ],
      code: `e = (ForgeBuilder().lame("acier").garde("dorée")
     .enchanter("feu").enchanter("givre")
     .forger())
print(e)
print(epee_du_chevalier().degats)
# Epee(lame='acier', garde='dorée', enchantements=('feu', 'givre'), degats=18)
# 15`,
      brut: true,
      retiens: "Le builder accumule les choix, forger() calcule, valide et livre un objet gelé ; le directeur réutilise une recette.",
      ex: [
        { t: "py", q: "Écris `Epee` (dataclass gelée), `ForgeBuilder` (méthodes fluides `lame`, `garde`, `enchanter`, puis `forger()`) et le directeur `epee_du_chevalier()`, avec les règles de la leçon.", start: `from dataclasses import dataclass\n\nDEGATS_LAME = {"fer": 7, "acier": 10, "mithril": 13}\n\n`, sol: `from dataclasses import dataclass\n\nDEGATS_LAME = {"fer": 7, "acier": 10, "mithril": 13}\n\n\n@dataclass(frozen=True)\nclass Epee:\n    lame: str\n    garde: str\n    enchantements: tuple\n    degats: int\n\n\nclass ForgeBuilder:\n    def __init__(self):\n        self._lame = None\n        self._garde = "simple"\n        self._enchantements = []\n\n    def lame(self, matiere):\n        self._lame = matiere\n        return self\n\n    def garde(self, style):\n        self._garde = style\n        return self\n\n    def enchanter(self, enchantement):\n        self._enchantements.append(enchantement)\n        return self\n\n    def forger(self):\n        if self._lame is None:\n            raise ValueError("Il faut une lame")\n        degats = DEGATS_LAME[self._lame] + 4 * len(self._enchantements)\n        return Epee(self._lame, self._garde, tuple(self._enchantements), degats)\n\n\ndef epee_du_chevalier():\n    return ForgeBuilder().lame("fer").enchanter("feu").enchanter("lumière").forger()`, tests: `e = ForgeBuilder().lame("acier").garde("dorée").enchanter("feu").enchanter("givre").forger()\nassert repr(e) == "Epee(lame='acier', garde='dorée', enchantements=('feu', 'givre'), degats=18)", "l'épée du support"\nassert epee_du_chevalier().degats == 15, "le chevalier : 15 dégâts"\nassert ForgeBuilder().lame("mithril").forger().garde == "simple", "garde simple par défaut"\ntry:\n    ForgeBuilder().garde("dorée").forger()\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("forger sans lame doit lever ValueError")\ntry:\n    e.degats = 99\nexcept Exception:\n    pass\nelse:\n    raise AssertionError("Epee doit être gelée")`, need: ["return self", "frozen=True"], why: "Chaque méthode règle un détail ; forger() est le seul endroit qui calcule et valide." },
        { t: "qcm", q: "Quel est le rôle de `epee_du_chevalier()` ?", o: ["C'est le builder", "C'est le directeur : il connaît une recette standard et pilote le builder", "C'est un Singleton", "C'est le produit"], a: 1, why: "Le directeur est facultatif ; il évite de répéter les mêmes étapes partout." },
      ],
    },
    {
      id: "j4b-prototype",
      title: "Prototype : cloner un modèle",
      learn: [
        "**Le problème** : le studio veut des variantes d'élite : « comme le gobelin, mais 2× plus de PV et une couronne ». Reconfigurer chaque variante de zéro est long, répétitif et fragile. **L'idée** : garder des **exemplaires modèles** (les prototypes) dans un registre, et créer chaque nouvel objet en **CLONANT** un modèle, puis en ne modifiant que ce qui change.",
        "Analogie : un document « modèle » qu'on duplique ; on ne change que le titre. Le cœur de `cloner(cle, **modifs)` : `copy.deepcopy` du modèle, puis `setattr(clone, attribut, valeur)` pour chaque modification.",
        "En Python, le module `copy` fait tout le travail : `copy.copy` (superficielle) et `copy.deepcopy` (profonde), personnalisables avec `__copy__` / `__deepcopy__`.",
      ],
      code: `import copy

class Monstre:
    def __init__(self, nom, pv, butin):
        self.nom, self.pv, self.butin = nom, pv, butin

class RegistreDePrototypes:
    def __init__(self):
        self._modeles = {}
    def ajouter(self, cle, modele):
        self._modeles[cle] = modele
    def cloner(self, cle, **modifs):
        clone = copy.deepcopy(self._modeles[cle])
        for attribut, valeur in modifs.items():
            setattr(clone, attribut, valeur)
        return clone

registre = RegistreDePrototypes()
registre.ajouter("gobelin", Monstre("Gobelin", 35, ["dague"]))
elite = registre.cloner("gobelin", nom="Gobelin d'élite", pv=70)
elite.butin.append("couronne")
print(elite.nom, elite.pv, elite.butin)
print(registre.cloner("gobelin").butin)    # le modèle est intact`,
      retiens: "Prototype : on clone un modèle réglé (deepcopy) et on ne modifie que ce qui change.",
      keys: [["Prototype", "Créer un objet en clonant un modèle existant (copy.deepcopy), puis en modifiant seulement ce qui change."]],
      ex: [
        { t: "qcm", q: "« Un éditeur de niveaux duplique une salle déjà décorée pour en faire des variantes. » Quel pattern ?", o: ["Builder", "Prototype", "Singleton", "Abstract Factory"], a: 1, why: "On repart d'un modèle déjà réglé qu'on clone : Prototype." },
        { t: "qcm", q: "Dans `cloner(cle, **modifs)`, à quoi sert `setattr(clone, attribut, valeur)` ?", o: ["À supprimer un attribut", "À modifier sur le clone chaque attribut passé par nom (pv=70…)", "À copier le modèle", "À enregistrer le modèle"], a: 1, why: "**modifs reçoit un dictionnaire {\"pv\": 70, …} ; setattr applique chaque valeur au clone." },
        { t: "py", q: "Écris `RegistreDePrototypes` avec `ajouter(cle, modele)` et `cloner(cle, **modifs)` (copie profonde + modifications). Le modèle ne doit jamais être modifié par un clone.", start: `import copy\n\n\nclass Monstre:\n    def __init__(self, nom, pv, butin):\n        self.nom, self.pv, self.butin = nom, pv, butin\n\n`, sol: `import copy\n\n\nclass Monstre:\n    def __init__(self, nom, pv, butin):\n        self.nom, self.pv, self.butin = nom, pv, butin\n\n\nclass RegistreDePrototypes:\n    def __init__(self):\n        self._modeles = {}\n\n    def ajouter(self, cle, modele):\n        self._modeles[cle] = modele\n\n    def cloner(self, cle, **modifs):\n        clone = copy.deepcopy(self._modeles[cle])\n        for attribut, valeur in modifs.items():\n            setattr(clone, attribut, valeur)\n        return clone`, tests: `r = RegistreDePrototypes()\nr.ajouter("troll", Monstre("Troll", 80, ["massue"]))\na = r.cloner("troll", nom="Troll alpha", pv=160)\nassert (a.nom, a.pv) == ("Troll alpha", 160), "modifications appliquées"\na.butin.append("couronne")\nm = r.cloner("troll")\nassert (m.nom, m.pv, m.butin) == ("Troll", 80, ["massue"]), "le modèle reste intact (copie profonde)"`, need: ["deepcopy", "setattr"], why: "deepcopy donne au clone ses propres listes ; setattr applique les variantes." },
      ],
    },
    {
      id: "j4b-copies",
      title: "Le piège : copie superficielle ou profonde ?",
      learn: [
        "`copy.copy` recrée l'objet… **mais PAS ce qu'il contient** : les attributs pointent vers les MÊMES listes, dicts et objets. `gobelin.butin` et `surface.butin` sont une seule et même liste : le clone pollue l'original.",
        "`copy.deepcopy` recopie tout, **récursivement** : chaque clone a SA liste de butin. C'est presque toujours lui qu'il faut pour un Prototype.",
        "Déjà vu au jour 1 : c'est le même piège que la liste en attribut de classe, **deux noms, une seule liste**.",
      ],
      code: `import copy

class Monstre:
    def __init__(self, nom, pv, degats, xp):
        self.nom, self.pv, self.degats, self.xp = nom, pv, degats, xp

gobelin = Monstre("Gobelin", 35, 6, 25)
gobelin.butin = ["dague", "pièce"]
surface = copy.copy(gobelin)       # copie superficielle
surface.butin.append("rubis")
print(gobelin.butin)               # l'original est modifié !
profond = copy.deepcopy(gobelin)   # copie profonde
profond.butin.append("émeraude")
print(gobelin.butin)               # l'original est intact
print(profond.butin)`,
      retiens: "copy.copy partage les objets contenus (listes, dicts) ; copy.deepcopy les recopie : pour un Prototype, deepcopy.",
      keys: [
        ["Copie superficielle", "copy.copy : un nouvel objet dont les attributs pointent vers les mêmes listes et objets que l'original."],
        ["Copie profonde", "copy.deepcopy : recopie récursivement tout ce que l'objet contient ; le clone est indépendant."],
      ],
      ex: [
        { t: "qcm", q: "Boss de fin Q5 · `copy.copy(obj)` sur un objet qui contient une liste…", o: ["copie aussi la liste", "partage la liste avec l'original", "lève une erreur", "vide la liste"], a: 1, why: "La copie superficielle partage les objets contenus : il faut deepcopy." },
        { t: "qcm", code: `import copy\n\nclass Sac:\n    def __init__(self):\n        self.objets = ["corde"]\n\na = Sac()\nb = copy.copy(a)\nb.objets.append("torche")\nprint(len(a.objets))`, q: "Prédis l'affichage.", o: ["`1`", "`2`", "`0`", "Une erreur"], a: 1, why: "a et b partagent la même liste : ajouter dans b l'ajoute aussi dans a." },
        { t: "qcm", code: `import copy\n\nclass Sac:\n    def __init__(self):\n        self.objets = ["corde"]\n\na = Sac()\nb = copy.deepcopy(a)\nb.objets.append("torche")\nprint(len(a.objets), len(b.objets))`, q: "Prédis l'affichage.", o: ["`2 2`", "`1 2`", "`1 1`", "`2 1`"], a: 1, why: "deepcopy donne à b sa propre liste : a garde un seul objet." },
        { t: "fill", q: "Pour qu'un clone ait ses propres listes, on utilise `copy.___`.", a: ["deepcopy", "deepcopy()"], why: "La copie profonde recopie récursivement les objets contenus." },
      ],
    },
    {
      id: "j4b-singleton",
      title: "Singleton : une seule instance",
      learn: [
        "**Le problème** : la difficulté est choisie UNE fois au menu. Si chaque module fait `Configuration()` de son côté, chacun obtient SA configuration : le combat joue en facile pendant que la boutique joue en difficile. **L'idée** : faire en sorte que `Configuration()` renvoie **toujours LE MÊME objet** (comme le tableau d'affichage de la gare, que tout le monde consulte).",
        "Le cœur : **intercepter `__new__`**. `__new__` **crée** l'objet, `__init__` l'**initialise**. Dans `__new__`, si `cls._instance` est `None`, on crée l'instance et on l'initialise ; ensuite on renvoie toujours la même.",
        "**Piège** : un `__init__` défini serait **rappelé à CHAQUE `Configuration()`** et réinitialiserait l'état. D'où l'initialisation dans `__new__`.",
      ],
      code: `class Configuration:
    _instance = None                       # attribut de classe

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.difficulte = "normal"
        return cls._instance

    def changer_difficulte(self, difficulte):
        self.difficulte = difficulte

Configuration().changer_difficulte("difficile")
print(Configuration().difficulte)              # difficile
print(Configuration() is Configuration())      # True`,
      retiens: "Singleton : __new__ renvoie toujours la même instance ; on initialise dans __new__, pas dans __init__.",
      keys: [["Singleton", "Classe dont tous les appels renvoient la même instance unique (en Python : on intercepte __new__)."]],
      ex: [
        { t: "qcm", q: "Boss de fin Q6 · Pour qu'une classe Python n'ait qu'une seule instance, on redéfinit en général…", o: ["__init__", "__new__", "__call__", "__str__"], a: 1, why: "__new__ crée l'objet : on y renvoie toujours la même instance." },
        { t: "qcm", code: `class Config:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n        return cls._instance\n    def __init__(self):\n        self.difficulte = "normal"\n\nConfig().difficulte = "difficile"\nprint(Config().difficulte)`, q: "Prédis l'affichage (cette version initialise dans __init__).", o: ["`difficile`", "`normal`", "Une erreur", "`None`"], a: 1, why: "C'est le piège du cours : __init__ est rappelé à chaque Config() et remet la difficulté à normal." },
        { t: "py", q: "Écris le Singleton `Configuration` : `difficulte` vaut `\"normal\"` au départ (initialisée dans `__new__`), `changer_difficulte(d)` la change, et toutes les créations renvoient le même objet.", start: `class Configuration:\n    pass\n`, sol: `class Configuration:\n    _instance = None\n\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.difficulte = "normal"\n        return cls._instance\n\n    def changer_difficulte(self, difficulte):\n        self.difficulte = difficulte`, tests: `assert Configuration().difficulte == "normal", "normal au départ"\nConfiguration().changer_difficulte("facile")\nassert Configuration().difficulte == "facile", "l'état est partagé"\nassert Configuration() is Configuration(), "toujours la même instance"\nassert "__init__" not in vars(Configuration), "pas de __init__ : il réinitialiserait l'état"`, need: ["__new__"], why: "__new__ garde l'unique instance ; aucun __init__ ne vient effacer l'état." },
      ],
    },
    {
      id: "j4b-mefiance",
      title: "Pourquoi se méfier du Singleton",
      learn: [
        "Avant : `creer_monstre` lit `Configuration().multiplicateur` en cachette. **Rien dans la signature n'annonce cette dépendance**, et en test il faut penser à réinitialiser le Singleton entre chaque test (le `conftest.py` de la quête le fait… c'est exactement le problème).",
        "Après : la configuration est **injectée** : `creer_monstre(type_monstre, niveau=1, config=CONFIG_PAR_DEFAUT)`. La dépendance se lit dans la signature ; en test, on passe la config qu'on veut : `creer_monstre(\"gobelin\", 1, Config(\"facile\"))`.",
        "**Le Singleton est un état global déguisé** : dépendances invisibles, tests qui s'influencent, couplage fort (souvent qualifié d'anti-pattern). En Python, préférez un **objet de module** (`CONFIG = Configuration()`) et surtout **l'injection**. Gardez le Singleton pour une ressource vraiment unique : journal, connexion.",
      ],
      code: `class Config:
    MULTIPLICATEURS = {"facile": 0.75, "normal": 1.0, "difficile": 1.5}
    def __init__(self, difficulte="normal"):
        self.multiplicateur = self.MULTIPLICATEURS[difficulte]

CONFIG_PAR_DEFAUT = Config()

def creer_gobelin(niveau=1, config=CONFIG_PAR_DEFAUT):
    pv = 25 + 8 * niveau
    return round(pv * config.multiplicateur)   # la dépendance est visible

print(creer_gobelin(1), creer_gobelin(1, Config("facile")))`,
      retiens: "Le Singleton est un état global caché ; préférez passer l'objet en paramètre (injection), et gardez-le pour une ressource vraiment unique.",
      ex: [
        { t: "qcm", q: "Boss de fin Q7 · Le principal reproche fait au Singleton ?", o: ["Il est lent", "C'est un état global caché", "Impossible en Python", "Il viole Liskov"], a: 1, why: "Dépendances invisibles, tests qui s'influencent : préférez l'injection." },
        { t: "qcm", q: "Défi « Adieu le Singleton » : une fois la configuration passée en paramètre de `creer_monstre`, le `conftest.py` qui la réinitialisait avant chaque test est-il encore utile ?", o: ["Oui, toujours", "Non : chaque test passe sa propre config, aucun état global ne fuit d'un test à l'autre", "Oui, pour la vitesse", "Non, car pytest l'interdit"], a: 1, why: "Sans état global, les tests ne peuvent plus s'influencer." },
        { t: "qcm", q: "Pour quel usage le cours garde-t-il le Singleton acceptable ?", o: ["La difficulté du jeu", "Une ressource vraiment unique : journal, connexion", "Tous les objets du jeu", "Les monstres"], a: 1, why: "Une ressource réellement unique justifie le pattern ; pour le reste, l'injection est plus saine." },
        { t: "qcm", code: `class Config:\n    def __init__(self, m=1.0):\n        self.multiplicateur = m\n\ndef creer(pv, config=Config()):\n    return round(pv * config.multiplicateur)\n\nprint(creer(40), creer(40, Config(1.5)))`, q: "Prédis l'affichage.", o: ["`40 40`", "`40 60`", "`60 60`", "Une erreur"], a: 1, why: "Sans argument, la config par défaut (×1.0) ; avec Config(1.5), 40 × 1.5 = 60." },
      ],
    },
    {
      id: "j4b-journal",
      title: "Entraînement 5 · Prototype et Singleton",
      learn: [
        "Entraînement ★★☆ (`exercices/ex5_prototype_singleton.py`). Partie Singleton : `JournalDeJeu` est une ressource vraiment unique, comme le cours le permet. Chaque `JournalDeJeu()` renvoie le même journal, et `ecrire(message)` ajoute à la liste `entrees`.",
        "Résultat attendu : après `JournalDeJeu().ecrire(\"Début de la partie\")` et `JournalDeJeu().ecrire(\"Un gobelin apparaît\")`, `JournalDeJeu() is JournalDeJeu()` vaut `True` et `JournalDeJeu().entrees` vaut `['Début de la partie', 'Un gobelin apparaît']`.",
      ],
      code: `JournalDeJeu().ecrire("Début de la partie")
JournalDeJeu().ecrire("Un gobelin apparaît")
print(JournalDeJeu() is JournalDeJeu())    # True
print(JournalDeJeu().entrees)
# ['Début de la partie', 'Un gobelin apparaît']`,
      brut: true,
      retiens: "Un journal d'événements est une ressource vraiment unique : un cas où le Singleton se défend.",
      ex: [
        { t: "py", q: "Écris le Singleton `JournalDeJeu` : la liste `entrees` est créée une seule fois (dans `__new__`), `ecrire(message)` y ajoute le message.", start: `class JournalDeJeu:\n    def __init__(self):\n        self.entrees = []\n\n    def ecrire(self, message):\n        self.entrees.append(message)\n`, sol: `class JournalDeJeu:\n    _instance = None\n\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.entrees = []\n        return cls._instance\n\n    def ecrire(self, message):\n        self.entrees.append(message)`, tests: `JournalDeJeu().ecrire("Début de la partie")\nJournalDeJeu().ecrire("Un gobelin apparaît")\nassert JournalDeJeu() is JournalDeJeu(), "une seule instance"\nassert JournalDeJeu().entrees == ["Début de la partie", "Un gobelin apparaît"], "les deux entrées sont conservées"`, need: ["__new__"], why: "Le départ avec __init__ efface la liste à chaque appel ; __new__ la crée une seule fois." },
        { t: "qcm", q: "« Le jeu doit utiliser un seul et même journal d'événements, partout. » Quelle réponse le cours donne-t-il ?", o: ["Builder", "Singleton (ou un objet de module injecté !)", "Prototype", "Factory Method"], a: 1, why: "C'est le cas 6 du quiz « Quel pattern de création ? » : Singleton, ou mieux un objet de module passé en paramètre." },
      ],
    },
    {
      id: "j4b-choisir",
      title: "Choisir son pattern de création",
      learn: [
        "« Je crée le même objet à dix endroits » → **Fabrique simple** (une fonction unique + un registre). « L'algorithme est commun, seule la création change » → **Factory Method** (une sous-classe par variante redéfinit `creer_x()`). « Ces objets doivent toujours aller ensemble » → **Abstract Factory** (une fabrique par famille, injectée).",
        "« Trop d'options, et des règles à vérifier » → **Builder** (pas à pas, validation dans `construire()`). « Des variantes d'un modèle déjà réglé » → **Prototype** (deepcopy, puis modifier la copie). « Il n'en faut qu'un pour tout le programme » → **Singleton** (`__new__`… ou mieux, un objet injecté).",
        "En cas de doute : commencez par **la solution la plus simple** (fonction, dictionnaire, paramètres nommés). Un pattern se mérite. Cette grille sert aussi pour le projet : la justification de chaque pattern doit ressembler à une ligne de ce tableau.",
      ],
      retiens: "Dix endroits → fabrique ; création qui varie → Factory Method ; famille → Abstract Factory ; options → Builder ; variantes → Prototype ; un seul → Singleton (ou injection).",
      ex: [
        { t: "qcm", q: "Le jeu crée des PNJ dont la classe dépend du type de quartier (port, château), dans un algorithme commun de génération de ville.", o: ["Factory Method", "Builder", "Prototype", "Singleton"], a: 0, why: "L'algorithme est commun, seule la création change selon la sous-classe de quartier." },
        { t: "qcm", q: "Une requête de recherche a 10 filtres facultatifs, à combiner librement avant de l'exécuter.", o: ["Abstract Factory", "Builder", "Singleton", "Prototype"], a: 1, why: "Beaucoup d'options facultatives, assemblées pas à pas : Builder." },
        { t: "qcm", q: "Le niveau d'hiver doit fournir neige, ennemis gelés et musique d'hiver, toujours ensemble.", o: ["Fabrique simple", "Abstract Factory", "Builder", "Prototype"], a: 1, why: "Une famille d'objets cohérents : Abstract Factory." },
        { t: "qcm", q: "Le code crée des objets à partir d'une chaîne lue dans un fichier (\"slime\", \"orc\").", o: ["Fabrique simple (registre)", "Singleton", "Builder", "Prototype"], a: 0, why: "Un nom → une recette : le registre. (Le prof note qu'une Factory Method peut aussi convenir selon le contexte.)" },
      ],
    },
    {
      id: "j4b-quete",
      title: "Quête 4 et projet noté",
      learn: [
        "**Quête 4 · Les fabriques du donjon** (PyQuest v0.4, on repart du corrigé de la quête 2) : **1.** Singleton `Configuration` (facile / normal / difficile, multiplicateur) +10 XP ; **2.** fabrique simple `creer_monstre(type, niveau)` avec le registre `@enregistrer` +20 ; **3.** Abstract Factory `FabriqueDeBiome`, `FabriqueForet`, `FabriqueVolcan`, `generer_rencontre()` +20 ; **4.** Factory Method `Salle`, `SalleOrdinaire`, `SalleDuTrone` +15 ; **5.** Builder `HeroBuilder` et le directeur `hero_de_depart()` +20 ; **6.** Prototype `RegistreDePrototypes.cloner(cle, **modifications)` +15. Le diagramme de séquence de `SalleDuTrone(2).entrer(hero)` montre que `jeu.main` ne connaît **aucune classe concrète** et que la difficulté s'applique en un seul point.",
        "**Projet noté (60 % de la note du module)** : en binôme, un petit jeu en Python ; **ce qui est évalué, c'est la conception**. Exigences : **au moins 4 design patterns**, dont au moins **1 de création, 1 de structure, 1 de comportement**, chacun justifié ; un **diagramme de classes** (Mermaid) et **au moins un diagramme de séquence** ; un code propre (SOLID, pas de classe dieu, dépendances injectées) ; des **tests pytest sur la logique** (pas l'affichage).",
        "Grille sur 20 : patterns pertinents et justifiés **6**, qualité du code **4**, diagrammes UML **3**, tests **3**, rapport et README **2**, jeu jouable **2**. Le rapport (3 à 5 pages) : pour chaque pattern, le problème rencontré, pourquoi ce pattern, ce qu'il a coûté. **Un pattern non justifié ne rapporte aucun point.** À éviter : les projets trop gros (un MMORPG) et ceux sans place pour les patterns (un simple quiz).",
      ],
      retiens: "Projet : au moins 4 patterns (un par famille), chacun justifié par son problème et son coût ; UML, SOLID et tests sur la logique.",
      ex: [
        { t: "qcm", q: "Combien de design patterns le projet doit-il contenir au minimum, et avec quelle contrainte ?", o: ["2, au choix", "4, dont au moins 1 de création, 1 de structure, 1 de comportement", "18, tous ceux du module", "4 patterns de création"], a: 1, why: "C'est l'exigence minimale du sujet, chacun justifié dans le rapport." },
        { t: "qcm", q: "Quel critère pèse le plus dans la grille du projet ?", o: ["Le jeu fonctionne (2 pts)", "Les tests (3 pts)", "Les patterns pertinents et justifiés (6 pts)", "Le README (2 pts)"], a: 2, why: "Le jeu est un prétexte : la conception est évaluée en premier." },
        { t: "qcm", q: "Sur quoi les tests pytest du projet doivent-ils porter ?", o: ["Sur l'affichage", "Sur la logique du jeu", "Sur la bibliothèque graphique", "Sur le README"], a: 1, why: "La logique se teste ; l'affichage change trop et dépend du terminal ou de la bibliothèque graphique." },
        { t: "qcm", q: "Dans le diagramme de séquence de la quête, où s'applique la difficulté ?", o: ["Dans chaque salle", "En un seul point : la fabrique interroge la Configuration et ajuste les PV", "Dans le héros", "Dans jeu.main"], a: 1, why: "Une seule porte d'entrée pour créer = un seul endroit pour appliquer la règle à tous les monstres." },
      ],
    },
  ],
});
