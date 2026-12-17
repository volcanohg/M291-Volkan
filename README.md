# Recette Express

Application web Mobile-First conçue pour permettre aux étudiants et aux personnes pressées de trouver rapidement une idée de repas avec les ingrédients disponibles dans leur réfrigérateur.

Site : https://viek.eleves.mediamatique.ch/recette-express/

- **Dossier Design Recette Express :** [Consulter le Dossier Design complet](./design/)
- **Direction visuelle :** Piste B (Chaleureuse / Terroir)
- **Démarche :** Mobile First (~360px), conformité WCAG 2.2 (zones d'interaction ≥ 48x48px)

## Fonctionnalités principales

- Recherche par ingrédients, filtres rapides par temps de préparation (< 15 min et < 30 min), filtres avancés (régimes et préférences) et barre de filtrage rapide des résultats.
- Fiche recette interactive en modale avec contrôle du nombre de personnes, liste de courses cochable et bouton de validation de cuisson.
- Formulaire d'ajout de recettes express avec attribution automatique d'une image aux nouvelles recettes (erreurs affichées dans `#erreurs`).
- Interface responsive Mobile-First, adaptée aux écrans desktop avec une grille multi-colonnes et 30 photos culinaires locales compressées pour accélérer le chargement.

*Note : Les fiches ajoutées via le formulaire restent affichées jusqu'au rechargement de la page : l'application ne dispose pas de serveur ni de base de données pour les enregistrer durablement.*

## Écarts avec la maquette

- **Écran d'accueil :** Ajout d'une barre de filtrage rapide des résultats au-dessus de la grille de recettes pour trouver un plat immédiatement sans faire défiler la page.
- **Écran Filtres :** Le panneau de filtres avancés s'ouvre directement sous les boutons de temps de préparation (et en grille large sur desktop) au lieu d'occuper un écran séparé.
- **Fiche recette (modale desktop) :** Sur ordinateur (`>= 768px`), la fiche détail s'affiche dans une modale centrée avec photo recadrée (`220px`), fermeture au clic extérieur et via la touche `Escape`.
- **Bouton « Je cuisine ! » :** Le bouton passe de la couleur terracotta au vert forêt (`✓ Bravo, c'est cuisiné !`) au clic pour confirmer visuellement la fin de la préparation.

## Ce que j'ai ajouté

- **Calculateur de portions dynamique (`- / +`) :** Utile pour ma persona qui cuisine parfois seule et parfois avec des amis. Les quantités d'ingrédients s'adaptent automatiquement en haut de la fiche recette.
- **Liste d'ingrédients cochable et formulaire d'ajout express :** Permet de cocher les ingrédients sortis du frigo et de proposer ses propres recettes (visible dans la fiche recette et en bas de la page).
- **Alternative écartée :** Une **connexion avec compte utilisateur et sauvegarde cloud** a été écartée car elle sortait du cadre technique imposé (HTML/CSS/JS seuls, sans serveur) et aurait ralenti l'accès immédiat aux recettes.

## Micro-interactions

- **Survol des cartes et des boutons (`:hover`)** — Il dit : *« Cet élément est cliquable et prêt à réagir. »*
- **Fondu d'apparition des résultats filtrés (`@keyframes`)** — Il dit : *« La liste vient d'être mise à jour selon tes critères. »*
- **Confirmation après ajout d'une recette (`✓ Recette ajoutée !`)** — Il dit : *« Ta nouvelle recette a bien été ajoutée à la liste. »*
- **Bouton de validation dans la fiche recette (`Je cuisine !` → `✓ Bravo, c'est cuisiné !`)** — Il dit : *« C'est validé, bon appétit ! »*

## Sources des icônes

- **Icônes SVG de l'interface** (loupe, minuteur, menu, coche) : icônes vectorielles intégrées (*création interne / libres de droits*).
- **Photographies culinaires (`images/recette-*.jpg`, `bg-cuisine.jpg`)** : 30 images locales compressées (< 30 Ko chacune) — *sources libres de droits (Unsplash / Pexels).*

## Journal IA

### Entrée 1 — Optimisation des performances et images locales
- **Prompt :** Diagnostiquer la lenteur de chargement dans `index.html`, `app.js` et `data.json`, vérifier la taille des images dans `images/` et optimiser le rendu DOM.
- **Résultat IA :** Passage à des images locales compressées, `DocumentFragment` pour l'insertion des cartes et limitation des animations CSS à 150 ms.
- **Correction manuelle :** Désactivation du mode *Slow 4G* et *Disable cache* dans DevTools pour valider la vitesse réelle.

### Entrée 2 — Ergonomie desktop de la modale et des filtres
- **Prompt :** Corriger l'affichage de la fiche recette (`Voir la recette`) et du panneau `Filtres avancés` en mode desktop (`>= 768px`) sans modifier le mobile.
- **Résultat IA :** Mise en page centrée de la modale avec bouton `✕ Fermer` à l'intérieur, photo recadrée et panneau de filtres en grille large.
- **Correction manuelle :** Suppression du saut vers `#top` au clic grâce à `e.preventDefault()` et ajout de la fermeture via la touche `Escape`.

### Entrée 3 — Feedback visuel du bouton « Je cuisine ! »
- **Prompt :** Retirer la coche `✓` affichée par défaut sur le bouton de la fiche recette et faire passer le bouton au vert au clic.
- **Résultat IA :** Création de la classe `.is-cooked` avec transition CSS fluide vers le vert forêt (`#2f6f4e`).
- **Correction manuelle :** Réinitialisation de l'état du bouton à chaque ouverture d'une nouvelle recette pour éviter qu'il ne reste vert d'une fiche à l'autre.

## État du projet

- **Fait :** Application HTML/CSS/JS sans framework, chargement `data.json` via `fetch`, recherche/filtres instantanés, formulaire validé dans `#erreurs`, responsive mobile-first et desktop, 30 images locales optimisées, micro-interactions UX.
- **À finaliser avant le rendu :** Compléter `UX.md` et `TESTS.md`, vérifier la publication sur `mediamatique.ch`, puis créer le dossier `release/` à la dernière séance.

---

# M291 — Volkan

## En ligne
[https://volcanohg.github.io/M291-Volkan/](https://volcanohg.github.io/M291-Volkan/)

Je suis actuellement en deuxième année de formation professionnelle pour adultes (FPA) afin d'obtenir mon CFC de **médiamaticien**.

## Ce que je veux apprendre
* Passionné par le multimédia, j'aime imaginer et concevoir des contenus visuels ainsi que des sites web interactifs.
À travers le module M291, je souhaite approfondir mes connaissances dans le développement et la structuration de projets numériques.
J'utilise l'intelligence artificielle comme un outil d'assistance pour coder, tout en conservant le contrôle total sur mes choix et mes créations.

## Mes 3 sites préférés

* [YouTube](https://www.youtube.com)
* [Design Inspiration](https://www.behance.net)
* [Gemini](https://gemini.google.com)

## État du projet
- **Lighthouse (mediamatique.ch) :** Accessibility `96` · Best Practices `100`
