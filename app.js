const screens = document.querySelectorAll('[data-screen]');
const overlay = document.getElementById('menu-overlay');
const recipeList = document.getElementById('recipe-list');
const loadingState = document.getElementById('loading-state');
const emptyState = document.getElementById('empty-state');
const resultCount = document.getElementById('result-count');
let toutesLesRecettes = [];
let selectedTime = 'all';
let darkMode = false;
let portions = 1;
let lastFocusedElement;
let feedbackAjoutTimer;
const boutonAjoutRecette = document.querySelector('#form-recette button[type="submit"]');
const texteBoutonAjout = boutonAjoutRecette.textContent;

function afficherRecettes(liste) {
  recipeList.replaceChildren();

  liste.forEach((recette) => {
    const article = document.createElement('article');
    article.className = 'recipe-card';
    article.dataset.id = recette.id;
    article.dataset.minutes = recette.temps;

    const imageContainer = document.createElement('div');
    imageContainer.className = 'recipe-image';
    const image = document.createElement('img');
    image.src = recette.image;
    image.alt = recette.titre;
    image.loading = 'lazy';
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
    recipeList.append(article);
  });
}

function normalizeText(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function showScreen(name) {
  screens.forEach((screen) => screen.classList.toggle('is-active', screen.dataset.screen === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterRecipes() {
  const query = normalizeText(document.getElementById('fridge-input').value.trim());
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
  document.getElementById('fridge-input').value = '';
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

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('[data-go]');
  if (!button) return;
  showScreen(button.dataset.go);
  overlay.hidden = true;
});

document.querySelectorAll('[data-time]').forEach((button) => button.addEventListener('click', () => {
  selectedTime = button.dataset.time;
  document.querySelectorAll('[data-time]').forEach((item) => item.classList.toggle('is-selected', item === button));
  document.getElementById('active-filter-label').textContent = selectedTime === 'all' ? 'Tous' : `< ${selectedTime} min`;
  filterRecipes();
}));

document.getElementById('fridge-input').addEventListener('input', filterRecipes);
document.getElementById('reset-search').addEventListener('click', resetAllFilters);
document.getElementById('back-to-top').addEventListener('click', () => document.getElementById('top').scrollIntoView({ behavior: 'smooth' }));

document.getElementById('menu-open').addEventListener('click', (event) => {
  lastFocusedElement = event.currentTarget;
  overlay.hidden = false;
  document.getElementById('menu-close').focus();
});
document.getElementById('menu-close').addEventListener('click', closeMenu);
overlay.addEventListener('click', (event) => { if (event.target === overlay) closeMenu(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !overlay.hidden) closeMenu(); });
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
document.getElementById('cooked-button').addEventListener('click', (event) => {
  event.currentTarget.textContent = '✓ Bravo, c’est cuisiné !';
  event.currentTarget.disabled = true;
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
  toutesLesRecettes.unshift({
    id: Date.now(),
    titre,
    ingredients,
    temps: 15,
    difficulte: "Facile",
    image: "images/fresh%20salad%20bowl.jpg"
  });
  event.currentTarget.reset();
  afficherRecettes(toutesLesRecettes);
  emptyState.hidden = true;
  resultCount.textContent = `${toutesLesRecettes.length} recettes`;
  boutonAjoutRecette.classList.add('pris');
  boutonAjoutRecette.textContent = '✓ Recette ajoutée !';
  window.clearTimeout(feedbackAjoutTimer);
  feedbackAjoutTimer = window.setTimeout(() => {
    boutonAjoutRecette.classList.remove('pris');
    boutonAjoutRecette.textContent = texteBoutonAjout;
  }, 1000);
});
