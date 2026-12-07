/* Cours « Administration Windows Server » construit à partir des supports de ce dossier :
   - 00 - Présentation du cours.pptx                 → résumé et note ci-dessous (plan, pas de notion)
   - 01 - Introduction Windows Serveur.pptx          → jour j1
   - 02 - Administrating The Active Directory.pptx   → jour j2
   - 03 - Administration des rôles réseaux.pptx      → jour j3
   - 04 - Stockage et partage des données.pptx       → jours j4a et j4b (support trop long pour un jour)
   - 05 - Sécurité et monitoring.pptx                → jour j5
   - 06 - Rôles d'infrastructure.pptx                → jour j6
   - 07 - Haute Disponibilité.pptx                   → jour j7
   Pas de base exécutable : les commandes PowerShell et Windows s'affichent, les exercices sont
   des QCM, des « Prédis » et des trous. Explications en style simplifié : une image concrète,
   des phrases courtes, chaque mot technique expliqué. */
COURS.add({
  id: "windows-server",
  title: "Administration Windows Server",
  subtitle: "Windows Server 2019 · AD · rôles réseau · stockage · haute dispo",
  summary:
    "Installer et configurer un serveur, piloter l'Active Directory avec les stratégies de groupe, mettre en place DHCP, DNS, RAID, partages, sécurité, IIS, WSUS, WDS, RDS, puis rendre les services hautement disponibles.",
  note:
    "Les exemples (ynov.com, pc1.paris.ynov.com, options DHCP 192.168.100.x, exercices GPO à OU1/OU2/OU3, Paul et Lori) sont ceux des supports. Cette page ne simule pas de serveur : les commandes sont à lire et à prédire. Les parties de TP citées par le cours se font sur ta machine virtuelle.",
});
