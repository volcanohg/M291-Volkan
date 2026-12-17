# Tests

## 1. Mon plan de test

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Chargement initial (`data.json` via `fetch`) | Ouvrir le site en navigation privée (à 390 px et desktop) | Les 30 recettes s'affichent avec leurs images locales, sans erreur dans la console ni 404. | Les 30 recettes et leurs images locales s'affichent correctement. 0 erreur rouge dans la console et 0 erreur 404 dans l'onglet Réseau. | OK |
| 2 | Recherche normale (ingrédient existant) | Taper `tomate` dans le champ « Qu'avez-vous dans votre frigo ? » | Seules les recettes contenant des tomates s'affichent et le compteur se met à jour en direct. | Seules les recettes contenant « tomate » s'affichent instantanément ; le compteur se met à jour et les cartes apparaissent en fondu. | OK |
| 3 | Cas vide (aucun résultat trouvé) | Taper un mot absurde comme `zzzzxyz` dans la barre de recherche | Un message clair indique qu'aucune recette ne correspond à la recherche. | Un message explicite indique qu'aucune recette ne correspond à la recherche et le compteur affiche `0 recette`. | OK |
| 4 | Saisie bizarre (majuscules, accents, espaces) | Taper `  PÂTES  ` ou `ŒUFS` avec des espaces avant/après | Les résultats correspondants s'affichent correctement sans casser le filtrage. | La recherche ignore les espaces inutiles, la casse et les accents : les recettes correspondantes s'affichent sans erreur. | OK |
| 5 | Formulaire vide / limite (`#erreurs`) | Cliquer sur « Ajouter la recette » sans remplir les champs requis | Aucune fenêtre `alert()` ; un message d'erreur explicite s'affiche dans la zone `#erreurs`. | Aucune fenêtre `alert()` ; les messages d'erreur clairs s'affichent directement dans la zone `#erreurs`. | OK |
| 6 | Fiche recette et micro-interaction (desktop & mobile) | Cliquer sur « Voir la recette », ajuster les portions (`+`), puis cliquer sur « Je cuisine ! » | La modale s'ouvre proprement (sans sauter en `#top`), les quantités se recalculent et le bouton passe au vert forêt (`✓ Bravo, c'est cuisiné !`). | La modale s'ouvre proprement sans saut de page, les quantités se recalculent selon le nombre de personnes et le bouton passe au vert avec confirmation. | OK |

## 2. Test croisé reçu

- **Camarade :** *(à remplacer par le prénom de ton camarade)*
- **Date :** 17.12.2026
- **Tâche :** Trouver en moins de 60 secondes une recette rapide avec les ingrédients disponibles dans le frigo, puis ouvrir la fiche recette.
- **Observations :** Le camarade a tapé ses ingrédients dans le champ principal et a d'abord cherché un bouton « Valider » pendant quelques secondes avant de remarquer que la liste se filtrait instantanément. Il a ensuite ouvert la fiche recette et testé le changement de portions sans difficulté.
- **Réussite :** réussie en 1 minute.

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| Boutons « Filtres avancés » et « Voir la recette » faisaient remonter la page en haut (`#top`) en mode desktop | Moyenne | *(coller le lien GitHub du commit : `https://github.com/volcanohg/M291-Volkan/commit/...`)* |
| Bouton de la fiche recette affichait déjà la coche `✓ Bravo, c'est cuisiné !` par défaut au lieu de passer au vert au clic | Faible | *(coller le lien GitHub du commit : `https://github.com/volcanohg/M291-Volkan/commit/...`)* |

## 4. Nouveau test

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | Chargement lent avec images externes non compressées | Chargement rapide avec 30 images locales (< 30 Ko chacune) et zéro 404 | OK |
| 2 | Recherche sans retour visuel immédiat | Compteur de résultats mis à jour en direct et fondu d'apparition | OK |
| 3 | Aucun message clair si la recherche ne donnait rien | Message explicite d'état vide affiché avec compteur à `0 recette` | OK |
| 4 | Sensibilité aux espaces/majuscules non vérifiée | Filtrage fonctionnel malgré les espaces, majuscules et accents | OK |
| 5 | Risque de validation incomplète ou d'alerte navigateur | Validation JavaScript propre avec messages affichés dans `#erreurs`, sans `alert()` | OK |
| 6 | Clic sur « Voir la recette » faisait sauter en `#top` ; coche `✓` visible dès l'ouverture | Modale centrée sans saut de page ; bouton terracotta « Je cuisine ! » qui passe au vert « ✓ Bravo, c'est cuisiné ! » au clic | OK |
