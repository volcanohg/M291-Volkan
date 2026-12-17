# UX

## 1. Pour qui, pour quoi

- **Persona :** Lucas, 18 ans, étudiant qui utilise principalement son smartphone (Samsung Galaxy S23) d'une seule main et est gêné de perdre du temps à chercher une idée de repas avec les quelques ingrédients présents dans son frigo. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Trouver en moins de 60 secondes une recette simple et rapide adaptée aux ingrédients disponibles dans mon frigo. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** Une application Mobile-First sans compte ni surcharge qui filtre instantanément des recettes express selon les ingrédients, le temps disponible et les préférences alimentaires.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Écran 1 : Accueil et recherche | Affiche le champ « Qu'avez-vous dans votre frigo ? », les boutons de temps (`< 15 min`, `< 30 min`, `Tous`) et la liste des recettes filtrées en direct. | Ajout d'une barre de filtrage rapide au-dessus des résultats pour affiner la liste sans scroller. | Page d'accueil, en haut et au centre (`index.html`) |
| Écran 2 : Filtres avancés | Ouvre les options de temps max et de régimes/préférences (végétarien, sans cuisson, etc.) avec bouton de réinitialisation. | S'ouvre directement sous les filtres rapides (en grille large sur desktop) au lieu d'un écran séparé pour limiter les clics. | Clic sur le bouton `Filtres avancés` |
| Écran 3 : Fiche recette (Mode cuisine) | Présente la photo, le calculateur de portions (`- / +`), la liste d'ingrédients cochable, les étapes et le bouton « Je cuisine ! ». | Affichée en modale centrée sur desktop (`>= 768px`) avec photo recadrée (`220px`) et fermeture au clic extérieur ou via `Escape`. | Clic sur `Voir la recette` d'une carte |

Liens utiles : [design/brief.md](design/brief.md) · [design/maquettes/](design/maquettes/)

## 3. Les cinq critères

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant en `16 px` minimum (à vérifier dans DevTools `F12`) ; lignes courtes dans la modale et les cartes pour éviter la fatigue visuelle sur mobile (`390 px`). | Page d'accueil et modale recette (`index.html`) |
| Navigation | Boutons de filtre actif surlignés en terracotta, compteur de recettes mis à jour en direct (`X recettes`), bouton `Réinitialiser les filtres` et `✕ Fermer` / `← Retour à la liste` dans la fiche recette. | En haut de la page d'accueil et dans la modale |
| Retour visuel | Survol (`:hover`) sur les cartes/boutons ; fondu d'apparition des résultats ; confirmation « ✓ Recette ajoutée ! » après soumission ; passage au vert forêt « ✓ Bravo, c'est cuisiné ! » au clic dans la fiche recette ; erreurs affichées dans `#erreurs`. | `README.md` (section `Micro-interactions`) et test sur le site |
| Cohérence | Même palette (crème `#fcf9f2`, terracotta `#d85c43`, vert forêt `#2f6f4e`), même style de boutons arrondis et mêmes cartes recettes sur mobile et desktop. | Page d'accueil, filtres avancés et modale recette |
| Accessibilité visuelle | Contrastes mesurés dans WebAIM (`13,5:1` texte principal, `14,2:1` titres, `4,6:1` accent corrigé, `10,8:1` textes secondaires) et aucune information donnée par la couleur seule (icônes + textes explicites sur chaque état et bouton). | [design/contrastes.md](design/contrastes.md) |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** Pendant le test utilisateur, le camarade cherchait un bouton « Valider » après avoir tapé ou sélectionné un filtre, avant de comprendre que la liste se mettait à jour instantanément. · [design/observation.md](design/observation.md)
- **Ce que j'ai changé :** Mise en évidence plus claire de la mise à jour instantanée (compteur dynamique du nombre de recettes affichées, animation d'apparition des cartes et barre de filtrage rapide des résultats).
- **Commit :** *(à coller ici : lien complet GitHub du commit correspondant, ex. `https://github.com/volcanohg/M291-Volkan/commit/...`)*
- **Avant / après :** Avant : le filtrage se faisait sans confirmation visuelle claire du changement de résultats. Après : les cartes apparaissent en fondu, le compteur de recettes se met à jour en direct et la barre de filtrage rapide confirme la prise en compte immédiate.

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** La persistance des données (critère *Retour visuel / Usage quotidien*) : lorsqu'une recette personnelle est ajoutée via le formulaire, elle disparaît au rechargement de la page faute de serveur ou de base de données (indiqué dans `README.md`).
- **Ce que je changerais avec une semaine de plus :** J'ajouterais une sauvegarde locale (`localStorage`) pour conserver les recettes ajoutées par Lucas et ses ingrédients favoris, ainsi qu'un mode sombre pour cuisiner confortablement le soir.
