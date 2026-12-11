const screens = document.querySelectorAll('[data-screen]');
const overlay = document.getElementById('menu-overlay');
const homeScreen = document.getElementById('screen-home');
const detailScreen = document.getElementById('screen-detail');
const filtersScreen = document.getElementById('screen-filters');
const quickFiltersPanel = document.querySelector('.quick-filters');
const advancedFiltersButton = document.querySelector('[data-go="filters"]');
const filtersScreenParent = filtersScreen.parentElement;
const filtersScreenNextSibling = filtersScreen.nextElementSibling;
const recipeList = document.getElementById('recipe-list');
const fridgeInput = document.getElementById('fridge-input');
const quickFilterInput = document.getElementById('filtre-rapide');
const loadingState = document.getElementById('loading-state');
const emptyState = document.getElementById('empty-state');
const resultCount = document.getElementById('result-count');
const boutonCuisiner = document.getElementById('cooked-button');
const texteBoutonCuisiner = 'Je cuisine !';
let toutesLesRecettes = [];
let selectedTime = 'all';
let darkMode = false;
let portions = 1;
let lastFocusedElement;
let feedbackAjoutTimer;
let detailReturnFocusTarget;
const boutonAjoutRecette = document.querySelector('#form-recette button[type="submit"]');
const texteBoutonAjout = boutonAjoutRecette.textContent;
function optimiserUrlImageRecette(url) {
  if (url.startsWith('https://www.themealdb.com/images/media/meals/')) {
    return url.endsWith('/preview') ? url : `${url}/preview`;
  }
  if (url.startsWith('https://images.unsplash.com/')) {
    return `${url.split('?')[0]}?auto=format&fit=crop&w=240&q=70`;
  }
  return url;
}

const IMAGE_RECETTE_SECOURS = 'images/recette-1.jpg';
const REGLES_IMAGES_RECETTES = [
  { termeApi: 'pasta', motsCles: ['pâte', 'pates', 'spaghetti', 'gnocchi'] },
  { termeApi: 'omelette', motsCles: ['omelette'] },
  { termeApi: 'egg', motsCles: ['œuf', 'oeuf'] },
  { termeApi: 'chicken', motsCles: ['poulet'] },
  { termeApi: 'beef', motsCles: ['bœuf', 'boeuf'] },
  { termeApi: 'salmon', motsCles: ['saumon'] },
  { termeApi: 'tuna', motsCles: ['thon'] },
  { termeApi: 'shrimp', motsCles: ['crevette'] },
  { termeApi: 'salad', motsCles: ['salade', 'avocat', 'lentille'] },
  { termeApi: 'rice', motsCles: ['riz', 'bowl'] },
  { termeApi: 'soup', motsCles: ['soupe', 'velouté', 'veloute'] },
  { termeApi: 'pie', motsCles: ['tarte', 'quiche'] },
  { termeApi: 'pizza', motsCles: ['pizza'] },
  { termeApi: 'wrap', motsCles: ['wrap', 'tortilla'] },
  { termeApi: 'sandwich', motsCles: ['croque', 'toast', 'pain'] },
  { termeApi: 'pancake', motsCles: ['crêpe', 'crepe', 'pancake', 'chocolat'] }
];

function trouverRegleImage(texte) {
  let meilleureRegle;
  let premierePosition = Infinity;

  REGLES_IMAGES_RECETTES.forEach((regle) => {
    regle.motsCles.forEach((motCle) => {
      const position = texte.indexOf(motCle);
      if (position !== -1 && position < premierePosition) {
        meilleureRegle = regle;
        premierePosition = position;
      }
    });
  });

  return meilleureRegle;
}

function obtenirTermeRechercheTheMealDB(recette) {
  const ingredients = Array.isArray(recette.ingredients)
    ? recette.ingredients.join(' ')
    : recette.ingredients || '';
  const titre = (recette.titre || '').toLowerCase();
  const regle = trouverRegleImage(titre) || trouverRegleImage(`${titre} ${ingredients}`.toLowerCase());
  return regle ? regle.termeApi : titre || ingredients;
}

async function rechercherImageTheMealDB(recette) {
  const terme = obtenirTermeRechercheTheMealDB(recette);
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(terme)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);

  const donnees = await response.json();
  const repas = Array.isArray(donnees.meals) ? donnees.meals[0] : null;
  return repas && typeof repas.strMealThumb === 'string'
    ? optimiserUrlImageRecette(repas.strMealThumb)
    : null;
}

function afficherRecettes(liste) {
  const fragment = document.createDocumentFragment();

  liste.forEach((recette, index) => {
    const article = document.createElement('article');
    article.className = 'recipe-card';
    article.dataset.go = 'detail';
    article.style.animationDelay = index < 6 ? `${index * 25}ms` : '0ms';
    article.dataset.id = recette.id;
    article.dataset.minutes = recette.temps;

    const imageContainer = document.createElement('div');
    imageContainer.className = 'recipe-image';
    const image = document.createElement('img');
    image.alt = `Photo de ${recette.titre}`;
    image.loading = index < 12 ? 'eager' : 'lazy';
    if (index < 6) {
      image.setAttribute('fetchpriority', 'high');
    } else if (index >= 12) {
      image.decoding = 'async';
    }
    image.onerror = () => {
      image.onerror = null;
      image.src = IMAGE_RECETTE_SECOURS;
    };
    image.src = typeof recette.image === 'string' && recette.image.trim()
      ? optimiserUrlImageRecette(recette.image)
      : IMAGE_RECETTE_SECOURS;
    imageContainer.append(image);

    const body = document.createElement('div');
    body.className = 'recipe-body';
    const title = document.createElement('h3');
    title.textContent = recette.titre;

    const meta = document.createElement('p');
    meta.className = 'recipe-meta';
    const time = document.createElement('span');
    time.textContent = `◷ ${recette.temps} min`;
    const difficulty = document.createElement('span');
    difficulty.textContent = `⚡ ${recette.difficulte}`;
    meta.append(time, difficulty);

    const ingredients = document.createElement('p');
    ingredients.className = 'recipe-ingredients';
    ingredients.textContent = recette.ingredients;

    const button = document.createElement('button');
    button.className = 'primary-button';
    button.type = 'button';
    button.dataset.go = 'detail';
    button.textContent = 'Voir la recette';

    body.append(title, meta, ingredients, button);
    article.append(imageContainer, body);
    fragment.append(article);
  });

  recipeList.replaceChildren(fragment);
}

function normalizeText(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function restoreFiltersScreen() {
  filtersScreen.classList.remove('desktop-filters-inline');
  if (filtersScreen.parentElement !== filtersScreenParent) {
    filtersScreenParent.insertBefore(filtersScreen, filtersScreenNextSibling);
  }
  advancedFiltersButton.setAttribute('aria-expanded', 'false');
}

function showScreen(name, triggerElement) {
  if (window.matchMedia('(min-width: 768px)').matches) {
    const detailWasOpen = detailScreen.classList.contains('desktop-detail-overlay');
    const filtersWereOpen = filtersScreen.classList.contains('desktop-filters-inline');

    if (name === 'filters') {
      if (filtersWereOpen) {
        showScreen('home');
        return;
      }
      detailScreen.classList.remove('is-active', 'desktop-detail-overlay');
      homeScreen.classList.add('is-active');
      quickFiltersPanel.after(filtersScreen);
      filtersScreen.classList.add('is-active', 'desktop-filters-inline');
      advancedFiltersButton.setAttribute('aria-expanded', 'true');
      return;
    }

    if (name === 'detail') {
      filtersScreen.classList.remove('is-active');
      restoreFiltersScreen();
      homeScreen.classList.add('is-active');
      detailScreen.classList.add('is-active', 'desktop-detail-overlay');
      detailReturnFocusTarget = triggerElement instanceof Element && triggerElement.matches('button')
        ? triggerElement
        : triggerElement && triggerElement.querySelector('button');
      detailScreen.querySelector('.back-button').focus();
      return;
    }

    if (name === 'home') {
      detailScreen.classList.remove('is-active', 'desktop-detail-overlay');
      filtersScreen.classList.remove('is-active');
      restoreFiltersScreen();
      homeScreen.classList.add('is-active');
      if (detailWasOpen && detailReturnFocusTarget && detailReturnFocusTarget.isConnected) {
        detailReturnFocusTarget.focus();
      } else if (filtersWereOpen) {
        advancedFiltersButton.focus();
      }
      return;
    }
  }

  detailScreen.classList.remove('desktop-detail-overlay');
  restoreFiltersScreen();
  screens.forEach((screen) => screen.classList.toggle('is-active', screen.dataset.screen === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterRecipes() {
  const query = normalizeText(fridgeInput.value.trim());
  const filteredRecipes = toutesLesRecettes.filter((recette) => {
    const matchesTime = selectedTime === 'all' || recette.temps <= Number(selectedTime);
    const searchableText = normalizeText(`${recette.titre} ${recette.ingredients}`);
    return matchesTime && (!query || searchableText.includes(query));
  });

  afficherRecettes(filteredRecipes);
  emptyState.hidden = filteredRecipes.length !== 0;
  resultCount.textContent = `${filteredRecipes.length} recette${filteredRecipes.length > 1 ? 's' : ''}`;
}

function updateFilterCount() {
  const selectedFilters = document.querySelectorAll('.filters-panel input:checked').length;
  document.getElementById('filter-total').textContent = selectedFilters;
}

function resetAllFilters() {
  fridgeInput.value = '';
  quickFilterInput.value = '';
  selectedTime = 'all';
  document.querySelectorAll('[data-time]').forEach((item) => item.classList.toggle('is-selected', item.dataset.time === 'all'));
  document.getElementById('active-filter-label').textContent = 'Tous';
  document.querySelectorAll('.filters-panel input').forEach((input) => { input.checked = false; });
  updateFilterCount();
  filterRecipes();
}

function closeMenu() {
  overlay.hidden = true;
  if (lastFocusedElement) lastFocusedElement.focus();
}

function reinitialiserFeedbackCuisine() {
  boutonCuisiner.classList.remove('is-cooked');
  boutonCuisiner.disabled = false;
  boutonCuisiner.textContent = texteBoutonCuisiner;
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const control = event.target.closest('[data-go]');
  if (!control || (control.matches('.recipe-card') && !window.matchMedia('(min-width: 768px)').matches)) return;
  event.preventDefault();
  if (control.dataset.go === 'detail') reinitialiserFeedbackCuisine();
  showScreen(control.dataset.go, control);
  overlay.hidden = true;
});

detailScreen.addEventListener('click', (event) => {
  if (event.target === detailScreen && detailScreen.classList.contains('desktop-detail-overlay')) {
    showScreen('home');
  }
});

window.addEventListener('resize', () => {
  const isDesktop = window.matchMedia('(min-width: 768px)').matches;
  if (isDesktop) {
    if (detailScreen.classList.contains('is-active') && !homeScreen.classList.contains('is-active')) {
      showScreen('detail', detailReturnFocusTarget);
    } else if (filtersScreen.classList.contains('is-active') && !homeScreen.classList.contains('is-active')) {
      showScreen('filters', advancedFiltersButton);
    }
    return;
  }

  if (detailScreen.classList.contains('desktop-detail-overlay')) {
    showScreen('detail');
  } else if (filtersScreen.classList.contains('desktop-filters-inline')) {
    showScreen('filters');
  }
});

document.querySelectorAll('[data-time]').forEach((button) => button.addEventListener('click', () => {
  selectedTime = button.dataset.time;
  document.querySelectorAll('[data-time]').forEach((item) => item.classList.toggle('is-selected', item === button));
  document.getElementById('active-filter-label').textContent = selectedTime === 'all' ? 'Tous' : `< ${selectedTime} min`;
  filterRecipes();
}));

fridgeInput.addEventListener('input', () => {
  quickFilterInput.value = fridgeInput.value;
  filterRecipes();
});
quickFilterInput.addEventListener('input', () => {
  fridgeInput.value = quickFilterInput.value;
  filterRecipes();
});
document.getElementById('reset-search').addEventListener('click', resetAllFilters);
document.getElementById('back-to-top').addEventListener('click', () => document.getElementById('top').scrollIntoView({ behavior: 'smooth' }));

document.getElementById('menu-open').addEventListener('click', (event) => {
  lastFocusedElement = event.currentTarget;
  overlay.hidden = false;
  document.getElementById('menu-close').focus();
});
document.getElementById('menu-close').addEventListener('click', closeMenu);
overlay.addEventListener('click', (event) => { if (event.target === overlay) closeMenu(); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!overlay.hidden) {
    closeMenu();
    return;
  }
  if (window.matchMedia('(min-width: 768px)').matches && detailScreen.classList.contains('desktop-detail-overlay')) {
    showScreen('home');
  }
});
document.getElementById('about-button').addEventListener('click', () => alert('Recette Express vous aide à cuisiner simplement, avec les ingrédients du quotidien.'));
document.getElementById('dark-mode-button').addEventListener('click', (event) => {
  darkMode = !darkMode;
  document.body.classList.toggle('dark-mode', darkMode);
  event.currentTarget.querySelector('span').textContent = darkMode ? '●' : '○';
});

document.querySelectorAll('.filters-panel input').forEach((input) => input.addEventListener('change', updateFilterCount));
document.getElementById('reset-filters').addEventListener('click', resetAllFilters);
document.getElementById('reset-all-top').addEventListener('click', resetAllFilters);
document.getElementById('apply-filters').addEventListener('click', () => {
  const maxTime = document.querySelector('input[name="max-time"]:checked');
  selectedTime = maxTime ? maxTime.value : 'all';
  document.querySelectorAll('[data-time]').forEach((item) => item.classList.toggle('is-selected', item.dataset.time === selectedTime));
  document.getElementById('active-filter-label').textContent = selectedTime === 'all' ? 'Tous' : `< ${selectedTime} min`;
  showScreen('home');
  filterRecipes();
});

document.getElementById('portion-minus').addEventListener('click', () => {
  portions = Math.max(1, portions - 1);
  document.getElementById('portion-value').textContent = `${portions} personne${portions > 1 ? 's' : ''}`;
});
document.getElementById('portion-plus').addEventListener('click', () => {
  portions = Math.min(8, portions + 1);
  document.getElementById('portion-value').textContent = `${portions} personne${portions > 1 ? 's' : ''}`;
});
boutonCuisiner.addEventListener('click', () => {
  boutonCuisiner.classList.add('is-cooked');
  boutonCuisiner.textContent = '✓ Bravo, c’est cuisiné !';
  boutonCuisiner.disabled = true;
});
updateFilterCount();

loadingState.hidden = false;
fetch('data.json')
  .then((response) => {
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    return response.json();
  })
  .then((recettes) => {
    if (!Array.isArray(recettes)) throw new TypeError('Le fichier data.json doit contenir une liste de recettes.');
    recettes.forEach((recette) => {
      if (typeof recette.image === 'string' && recette.image.startsWith('images/')) {
        const imagePrechargee = new Image();
        imagePrechargee.src = recette.image;
      }
    });
    toutesLesRecettes = recettes;
    loadingState.hidden = true;
    afficherRecettes(toutesLesRecettes);
    filterRecipes();
  })
  .catch((error) => {
    console.error('Échec du chargement des recettes :', error);
    loadingState.textContent = 'Impossible de charger les recettes. Vérifiez le fichier data.json.';
    loadingState.hidden = false;
  });

document.getElementById('form-recette').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const titre = String(formData.get('titre') || '').trim();
  const ingredients = String(formData.get('ingredients') || '').trim();
  const messagesErreurs = [];

  if (titre.length < 3) messagesErreurs.push('Erreur : le nom de la recette doit contenir au moins 3 caractères.');
  if (ingredients.length < 3) messagesErreurs.push('Erreur : les ingrédients doivent contenir au moins 3 caractères.');

  const erreurs = document.getElementById('erreurs');
  if (messagesErreurs.length > 0) {
    erreurs.textContent = messagesErreurs.join(' ');
    erreurs.hidden = false;
    return;
  }

  erreurs.textContent = '';
  erreurs.hidden = true;
  const recetteAjoutee = {
    id: Date.now(),
    titre,
    ingredients,
    temps: 15,
    difficulte: "Facile",
    image: IMAGE_RECETTE_SECOURS
  };
  toutesLesRecettes.unshift(recetteAjoutee);
  event.currentTarget.reset();
  afficherRecettes(toutesLesRecettes);
  emptyState.hidden = true;
  resultCount.textContent = `${toutesLesRecettes.length} recettes`;
  boutonAjoutRecette.classList.add('pris');
  boutonAjoutRecette.textContent = '✓ Recette ajoutée !';
  rechercherImageTheMealDB(recetteAjoutee)
    .then((imageUrl) => {
      if (!imageUrl) {
        console.warn('Aucune image TheMealDB trouvée pour cette recette; l’image de secours est conservée.');
        return;
      }

      recetteAjoutee.image = imageUrl;
      const carte = Array.from(recipeList.querySelectorAll('.recipe-card'))
        .find((item) => item.dataset.id === String(recetteAjoutee.id));
      const image = carte && carte.querySelector('img');
      if (image) image.src = imageUrl;
    })
    .catch((error) => {
      console.error('Échec de la recherche d’image TheMealDB :', error);
    });
  window.clearTimeout(feedbackAjoutTimer);
  feedbackAjoutTimer = window.setTimeout(() => {
    boutonAjoutRecette.classList.remove('pris');
    boutonAjoutRecette.textContent = texteBoutonAjout;
  }, 1000);
});
