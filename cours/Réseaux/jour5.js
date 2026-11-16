/* Jour 5 · TP RIP v2 et routage statique : 4 LAN et une coupure (TP_RIP_statique.docx). */
COURS.day("reseaux", {
  id: "j5",
  label: "Jour 5",
  title: "TP : RIP v2 et routes statiques",
  summary: "Un triangle R1–R2–R3 en RIP v2 et un petit site R4 relié en statique. On coupe le lien R1–R3 : RIP répare seul, pas le statique. Puis la route flottante de secours.",
  bricks: [
    {
      id: "j5-plan",
      title: "La topologie et le plan d'adressage",
      learn: [
        "R1, R2 et R3 sont reliés **en triangle** et utilisent **RIP v2**. R4 est un petit site relié **uniquement à R3**, par une liaison série : on le relie avec des **routes statiques**.",
        "LAN : R1 G0/0 `192.168.1.1/24` (LAN1), R2 G0/0 `192.168.2.1/24` (LAN2), R3 G0/0 `192.168.3.1/24` (LAN3), R4 G0/0 `192.168.4.1/24` (LAN4). Liens : R1–R2 `10.0.12.0/30` (R1 G0/1 .1, R2 G0/1 .2), R1–R3 `10.0.13.0/30` (R1 G0/2 .1, R3 G0/1 .2), R2–R3 `10.0.23.0/30` (R2 G0/2 .1, R3 G0/2 .2), R3–R4 `10.0.34.0/30` (R3 S0/0/0 .1, R4 S0/0/0 .2).",
        "**Astuce pour retenir** : le réseau d'une liaison porte les numéros des deux routeurs (10.0.13.0 relie R1 et R3). Chaque PC a l'adresse .10 de son LAN et la passerelle .1.",
      ],
      code: `Appareil  Interface  Adresse IP     Masque            Relié à
R1        G0/0       192.168.1.1    255.255.255.0     LAN1
R1        G0/1       10.0.12.1      255.255.255.252   R2
R1        G0/2       10.0.13.1      255.255.255.252   R3
R2        G0/0       192.168.2.1    255.255.255.0     LAN2
R2        G0/1       10.0.12.2      255.255.255.252   R1
R2        G0/2       10.0.23.1      255.255.255.252   R3
R3        G0/0       192.168.3.1    255.255.255.0     LAN3
R3        G0/1       10.0.13.2      255.255.255.252   R1
R3        G0/2       10.0.23.2      255.255.255.252   R2
R3        S0/0/0     10.0.34.1      255.255.255.252   R4 (côté DCE)
R4        G0/0       192.168.4.1    255.255.255.0     LAN4
R4        S0/0/0     10.0.34.2      255.255.255.252   R3`,
      retiens: "10.0.XY.0 relie RX et RY. Triangle en RIP v2, R4 en statique.",
      ex: [
        { t: "qcm", q: "Quel réseau relie R2 et R3 ?", o: ["10.0.12.0/30", "10.0.23.0/30", "10.0.13.0/30", "10.0.34.0/30"], a: 1, why: "Le réseau d'une liaison porte les numéros des deux routeurs : 2 et 3." },
        { t: "fill", q: "La passerelle de PC3 est 192.168.3.___", a: ["1"], why: "Chaque PC a pour passerelle l'adresse .1 de son LAN, ici R3 G0/0." },
        { t: "qcm", q: "Quelle est l'adresse de R3 sur le lien vers R1 ?", o: ["10.0.13.1", "10.0.13.2", "10.0.31.2", "10.0.23.2"], a: 1, why: "R1 G0/2 = 10.0.13.1 et R3 G0/1 = 10.0.13.2." },
        { t: "qcm", q: "Combien de réseaux au total dans ce TP ?", o: ["4", "6", "8", "10"], a: 2, why: "4 LAN + 4 liens (12, 13, 23, 34) = 8 réseaux." },
      ],
    },
    {
      id: "j5-adressage",
      title: "Partie 1 : adresser sans aide",
      learn: [
        "Matériel : 4 routeurs 2911, 4 switchs 2960, 4 PC. **R3 et R4 ont besoin d'un module HWIC-2T** pour la liaison série : on l'ajoute **routeur éteint**.",
        "Sur chaque routeur : donner son nom (`hostname`), configurer les adresses de ses interfaces (`ip address`) et les allumer (`no shutdown`). Sur R3, ne pas oublier **l'horloge de la liaison série** : R3 est du **côté DCE** (`clock rate 64000`).",
        "Configurer l'adresse, le masque et la passerelle de chaque PC.",
      ],
      code: `R3(config)# interface s0/0/0
R3(config-if)# ip address 10.0.34.1 255.255.255.252
R3(config-if)# clock rate 64000
R3(config-if)# no shutdown`,
      retiens: "Module série routeur éteint, clock rate côté DCE (ici R3), no shutdown partout.",
      keys: [["HWIC-2T", "Module à 2 ports série à ajouter au routeur 2911, routeur éteint."]],
      ex: [
        { t: "qcm", q: "Sur la liaison R3–R4, quel routeur reçoit `clock rate 64000` ?", o: ["R4", "R3, côté DCE", "Les deux", "Aucun"], a: 1, why: "L'horloge se met seulement côté DCE ; dans ce TP c'est R3." },
        { t: "qcm", q: "Comment ajoute-t-on le module HWIC-2T dans Packet Tracer ?", o: ["Routeur allumé, à chaud", "Routeur éteint", "Par une commande CLI", "Il est déjà présent"], a: 1, why: "On éteint le routeur, on glisse le module, on rallume." },
        { t: "fill", q: "Sur R4, l'interface série a l'adresse 10.0.34.___", a: ["2"], why: "R3 S0/0/0 = .1 (DCE), R4 S0/0/0 = .2." },
      ],
    },
    {
      id: "j5-rip-triangle",
      title: "Partie 2 : RIP v2 sur le triangle",
      learn: [
        "Consignes : **RIP version 2** sur R1, R2 et R3, avec le **résumé automatique désactivé**. Chaque routeur annonce ses réseaux **directement connectés**. **Pas de RIP sur R4.**",
        "Sur R1, par exemple : `router rip`, `version 2`, `no auto-summary`, `network 192.168.1.0`, `network 10.0.0.0`. La ligne `network 10.0.0.0` couvre les deux liens 10.0.12.0 et 10.0.13.0. Sur R3, `network 10.0.0.0` active aussi RIP sur la liaison 10.0.34.0, mais R4 ne parle pas RIP : il n'y aura pas de voisin RIP de ce côté.",
        "On relève la ligne de LAN3 dans la table de R1 : `R 192.168.3.0/24 [120/1] via 10.0.13.2`. **1 saut**, par le lien direct R1–R3. Elle servira en partie 4.",
      ],
      code: `R1(config)# router rip
R1(config-router)# version 2
R1(config-router)# no auto-summary
R1(config-router)# network 192.168.1.0
R1(config-router)# network 10.0.0.0`,
      retiens: "Sur R1, LAN3 est à 1 saut via 10.0.13.2 tant que le lien R1–R3 est en place.",
      ex: [
        { t: "qcm", q: "Combien de commandes network faut-il sur R1 ?", o: ["1", "2", "3", "4"], a: 1, why: "network 192.168.1.0 et network 10.0.0.0 : les deux liens en 10.x sont dans le même réseau de classe A." },
        { t: "qcm", code: "R   192.168.3.0/24 [120/1] via 10.0.13.2, 00:00:08, GigabitEthernet0/2", q: "Prédis : par où passe le trafic de R1 vers LAN3 ?", o: ["Par R2", "Par le lien direct R1–R3 (10.0.13.2)", "Par R4", "Il ne passe pas"], a: 1, why: "via 10.0.13.2 = R3 sur le lien R1–R3, 1 saut. Le chemin par R2 ferait 2 sauts." },
        { t: "fill", q: "Dans ce TP, le routeur ___ ne fait pas de RIP.", a: ["R4"], why: "R4 est un petit site relié en statique." },
        { t: "qcm", q: "Après la partie 2, PC1 pingue-t-il PC4 ?", o: ["Oui", "Non : personne ne connaît LAN4 et R4 ne connaît personne", "Oui, via R3", "Seulement PC3"], a: 1, why: "R4 ne fait pas RIP : LAN4 n'est annoncé à personne, et R4 ne sait pas revenir." },
      ],
    },
    {
      id: "j5-r4-defaut",
      title: "Partie 3 : R4, une route par défaut",
      learn: [
        "R4 ne fait pas RIP : **personne ne connaît LAN4, et R4 ne connaît personne**. On va tout relier à la main, avec **4 routes statiques**. Rappel : `ip route <réseau à joindre> <masque> <adresse du prochain routeur>`. Le prochain routeur est toujours un **voisin direct**.",
        "**Étape 1** : R4 n'a qu'une seule sortie, R3. Plutôt que de lui apprendre tous les réseaux un par un, on lui dit : « tout ce que tu ne connais pas, envoie-le à R3 ». `R4(config)# ip route 0.0.0.0 0.0.0.0 10.0.34.1`.",
        "`0.0.0.0 0.0.0.0` veut dire « n'importe quel réseau » : c'est la **route par défaut**.",
      ],
      code: `R4(config)# ip route 0.0.0.0 0.0.0.0 10.0.34.1`,
      retiens: "Un routeur à une seule sortie : une route par défaut vers son voisin suffit.",
      ex: [
        { t: "fill", q: "Sur R4 : ip route 0.0.0.0 0.0.0.0 ___", a: ["10.0.34.1"], why: "Le seul voisin de R4 est R3, en 10.0.34.1 sur la liaison série." },
        { t: "qcm", q: "Pourquoi une route par défaut plutôt que 7 routes précises sur R4 ?", o: ["Elle est plus sûre", "R4 n'a qu'une seule sortie : tout part vers R3", "Les routes précises sont interdites", "Pour parler RIP"], a: 1, why: "Avec une seule sortie, une route par défaut couvre tous les réseaux inconnus." },
        { t: "qcm", q: "Que veut dire `0.0.0.0 0.0.0.0` ?", o: ["Aucun réseau", "N'importe quel réseau", "Le réseau local", "Le broadcast"], a: 1, why: "Masque 0.0.0.0 : aucun bit à comparer, toutes les adresses correspondent." },
      ],
    },
    {
      id: "j5-routes-lan4",
      title: "Partie 3 : la route vers LAN4 sur R3, R1 et R2",
      learn: [
        "**Étape 2** : R3 est le voisin de R4. Pour aller à LAN4, il envoie à R4 : `R3(config)# ip route 192.168.4.0 255.255.255.0 10.0.34.2`. Test : PC3 pingue PC4 ? **Oui**. PC1 pingue PC4 ? **Non**, car R1 ne connaît toujours pas LAN4.",
        "**Étape 3** : R1 et R2 ne sont pas voisins de R4. Ils doivent envoyer les paquets vers LAN4 **à R3**, chacun par **son lien direct avec R3** : `R1(config)# ip route 192.168.4.0 255.255.255.0 10.0.13.2` et `R2(config)# ip route 192.168.4.0 255.255.255.0 10.0.23.2`.",
        "Le réseau est maintenant **mixte** : les lignes **R** (RIP) et **S** (statique) cohabitent dans les tables. La route statique de R1 passe **obligatoirement** par le lien R1–R3.",
      ],
      code: `Routeur  Route statique   Prochain saut     Pourquoi
R4       0.0.0.0/0        10.0.34.1 (R3)    Seule sortie de R4
R3       192.168.4.0/24   10.0.34.2 (R4)    R4 possède LAN4
R1       192.168.4.0/24   10.0.13.2 (R3)    R3 sait aller à LAN4
R2       192.168.4.0/24   10.0.23.2 (R3)    R3 sait aller à LAN4`,
      retiens: "Le prochain saut est toujours un voisin direct : R1 et R2 visent R3, pas R4.",
      ex: [
        { t: "qcm", q: "Après l'étape 2 seule, pourquoi PC1 ne pingue-t-il pas PC4 ?", o: ["R4 n'a pas de route par défaut", "R1 ne connaît pas LAN4", "PC4 n'a pas de passerelle", "R3 ne connaît pas LAN4"], a: 1, why: "R3 et R4 sont prêts ; il manque la route vers 192.168.4.0 sur R1 (et R2)." },
        { t: "qcm", q: "Sur R1, quel prochain saut pour 192.168.4.0/24 ?", o: ["10.0.34.2 (R4)", "10.0.13.2 (R3)", "10.0.12.2 (R2)", "10.0.34.1"], a: 1, why: "Le prochain saut doit être un voisin direct. R4 n'est pas voisin de R1 ; R3 l'est, par 10.0.13.2." },
        { t: "fill", q: "Sur R2 : ip route 192.168.4.0 255.255.255.0 ___", a: ["10.0.23.2"], why: "R2 joint R3 par son lien direct 10.0.23.0/30 ; R3 y a l'adresse .2." },
        { t: "qcm", q: "Pourquoi R3 n'annonce-t-il pas lui-même LAN4 en RIP aux autres ?", o: ["LAN4 n'est pas connecté à R3 : la commande network ne peut pas l'annoncer", "RIP ne gère pas les /24", "R3 est en v1", "La série bloque RIP"], a: 0, why: "network ne déclare que les réseaux connectés ; LAN4 est connecté à R4. D'où les routes à la main sur R1 et R2." },
        { t: "qcm", q: "Combien de routes statiques en tout dans ce TP ?", o: ["2", "3", "4", "8"], a: 2, why: "R4 (défaut), R3, R1 et R2 vers LAN4 : 4 routes." },
      ],
    },
    {
      id: "j5-coupure",
      title: "Partie 4 : couper le lien R1–R3",
      learn: [
        "Préparation : sur PC1, deux invites. Dans la première, `ping -t 192.168.3.10` (vers PC3, **géré par RIP**). Dans la seconde, `ping -t 192.168.4.10` (vers PC4, **géré en statique**). Les deux répondent. On reste en **temps réel**, pas en mode Simulation. Puis on supprime le câble R1–R3 avec la gomme.",
        "**Vers PC3 (RIP)** : quelques pertes, puis le ping **repart**. Sur R1, `R 192.168.3.0` passe maintenant **via 10.0.12.2 (R2), avec 2 sauts**. **RIP a réparé, tout seul.**",
        "**Vers PC4 (statique)** : le ping **ne repart pas**. La ligne **S vers 192.168.4.0 a disparu** de la table de R1 : son prochain saut 10.0.13.2 n'est plus joignable. **Personne n'a réparé.**",
      ],
      code: `Ce que vous devez observer
               Vers PC3 (LAN3, RIP)              Vers PC4 (LAN4, statique)
Le ping        Quelques pertes, puis il repart   Il ne repart pas
Route sur R1   R 192.168.3.0 via 10.0.12.2,      La ligne S vers 192.168.4.0
               2 sauts                           a disparu
Qui a réparé ? RIP, tout seul                    Personne`,
      retiens: "Panne : RIP trouve un autre chemin seul ; la route statique reste morte.",
      ex: [
        { t: "qcm", q: "Lien R1–R3 coupé. Que devient la route de R1 vers LAN3 ?", o: ["Elle disparaît", "R 192.168.3.0 via 10.0.12.2, 2 sauts", "S 192.168.3.0 via 10.0.13.2", "Elle reste à 1 saut"], a: 1, why: "RIP passe par R2 : R2 puis R3, donc 2 sauts." },
        { t: "qcm", q: "Pourquoi la ligne S vers 192.168.4.0 disparaît-elle de R1 ?", o: ["RIP l'a supprimée", "Son prochain saut 10.0.13.2 n'est plus joignable", "R4 est tombé", "La distance a changé"], a: 1, why: "Le lien 10.0.13.0/30 n'existe plus : la route qui le vise n'est plus utilisable." },
        { t: "fill", q: "Après la coupure, le ping vers PC4 ne repart pas : ___ n'a réparé.", a: ["personne", "rien"], why: "Une route statique ne cherche pas d'autre chemin, contrairement à RIP." },
        { t: "qcm", q: "Pourquoi faut-il rester en mode temps réel et pas en Simulation ?", o: ["Pour voir les pertes et la reprise du ping continu", "La Simulation efface les routes", "RIP ne marche pas en Simulation", "Pour garder le câble"], a: 0, why: "Le ping -t doit tourner en continu pour observer les pertes puis la reprise." },
        { t: "qcm", q: "Le trafic de R2 vers LAN4 est-il touché par la coupure R1–R3 ?", o: ["Oui, il s'arrête", "Non : la route de R2 passe par 10.0.23.2, toujours joignable", "Oui, il passe par R1", "On ne peut pas savoir"], a: 1, why: "La route statique de R2 vise R3 par le lien R2–R3, qui n'est pas coupé." },
      ],
    },
    {
      id: "j5-flottante",
      title: "Pour aller plus loin : une route statique de secours",
      learn: [
        "On peut prévoir à l'avance un **second chemin statique**, utilisé seulement si le premier disparaît. Sur R1 : `ip route 192.168.4.0 255.255.255.0 10.0.12.2 5`.",
        "Le **5** à la fin est la **distance administrative** de cette route. Une route statique normale vaut 1 : avec 5, celle-ci est **moins prioritaire**. Tant que la route principale existe, R1 l'ignore ; quand la principale disparaît, celle-ci **prend le relais**. On l'appelle une **route flottante**.",
        "Le câble étant toujours coupé, on l'ajoute : le ping vers PC4 repart, et `tracert 192.168.4.10` depuis PC1 passe par R2 (10.0.12.2), puis R3, puis R4.",
      ],
      code: `R1(config)# ip route 192.168.4.0 255.255.255.0 10.0.12.2 5`,
      retiens: "Route flottante = même réseau, autre voisin, distance plus haute (5 > 1).",
      ex: [
        { t: "qcm", q: "Que signifie le 5 dans `ip route 192.168.4.0 255.255.255.0 10.0.12.2 5` ?", o: ["Le nombre de sauts", "La distance administrative", "Le numéro de la route", "La bande passante"], a: 1, why: "C'est la distance : 5 > 1, la route est en réserve." },
        { t: "qcm", q: "Lien R1–R3 en place, les deux routes configurées. Laquelle R1 utilise-t-il pour LAN4 ?", o: ["La flottante via 10.0.12.2", "La principale via 10.0.13.2", "Les deux en partage", "Aucune"], a: 1, why: "Même réseau, même masque : la distance tranche. 1 < 5, la principale gagne." },
        { t: "fill", q: "Une route de secours à distance plus haute s'appelle une route ___.", a: ["flottante"], why: "Elle « flotte » hors de la table tant que la principale existe." },
        { t: "qcm", q: "Avec la flottante et le câble coupé, par où passe `tracert 192.168.4.10` depuis PC1 ?", o: ["R1, R3, R4", "R1, R2, R3, R4", "R1, R4", "Il échoue"], a: 1, why: "La flottante envoie à R2 (10.0.12.2) ; R2 a sa route vers LAN4 via R3, puis R3 vers R4." },
        { t: "qcm", q: "Pourquoi R2 sait-il transmettre vers LAN4 dans ce cas ?", o: ["Grâce à RIP", "Grâce à sa propre route statique via 10.0.23.2", "Grâce à la route par défaut de R4", "Il ne le sait pas"], a: 1, why: "La partie 3 a mis ip route 192.168.4.0 … 10.0.23.2 sur R2." },
      ],
    },
    {
      id: "j5-remise",
      title: "Remise en état et bilan",
      learn: [
        "On remet le câble entre R1 et R3. On vérifie sur R1 que **LAN3 repasse par 10.0.13.2 avec 1 saut**, et que **la route statique principale vers LAN4 est revenue** (la flottante repart en réserve).",
        "Bilan du TP : le **dynamique** (RIP) s'adapte seul aux pannes et aux réparations ; le **statique** ne suit que ce qui a été tapé. Une **route flottante** donne au statique un secours, mais il faut l'avoir prévu à l'avance.",
      ],
      retiens: "Câble remis : RIP reprend le chemin court, la route statique principale revient, la flottante se retire.",
      ex: [
        { t: "qcm", q: "Câble R1–R3 remis. Que montre la route de R1 vers LAN3 ?", o: ["2 sauts via 10.0.12.2", "1 saut via 10.0.13.2", "Elle a disparu", "Une ligne S"], a: 1, why: "RIP reprend le chemin le plus court : 1 saut par le lien direct." },
        { t: "qcm", q: "Câble remis, que devient la route flottante vers LAN4 ?", o: ["Elle reste utilisée", "Elle repart en réserve : la principale (distance 1) revient", "Elle est supprimée de la configuration", "Elle passe à distance 1"], a: 1, why: "La principale redevient valide et gagne (1 < 5). La flottante reste dans la configuration, hors de la table." },
        { t: "fill", q: "En cas de panne, le routage ___ trouve seul un autre chemin.", a: ["dynamique"], why: "C'est la leçon du TP : RIP répare, le statique non." },
      ],
    },
  ],
});
