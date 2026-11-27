// ============================================================
// FICHE DRESSEUR — remplit la page à partir de dresseurs-data.js
// en lisant l'identifiant passé dans l'URL (ex: fiche_dresseur.html?id=roxanne)
// ============================================================

// "new URLSearchParams(window.location.search)" lit la partie "?..." de
// l'URL actuelle et la transforme en objet facile à interroger.
// .get('id') récupère la valeur associée au paramètre "id" dans l'URL.
// Exemple : pour "fiche_dresseur.html?id=roxanne", currentId vaudra "roxanne".
// Sprites Pokémon (version Émeraude) : on construit l'URL à partir du numéro
// de Pokédex ("dex") écrit dans dresseurs-data.js. Si un Pokémon n'a pas de
// "dex", on retombe sur son champ "sprite" (chemin local).
const SPRITE_BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/";

const params = new URLSearchParams(window.location.search);
const currentId = params.get('id');

// .find() parcourt le tableau "dresseurs" (défini dans dresseurs-data.js,
// chargé juste avant ce script) et retourne le PREMIER élément dont la
// condition est vraie — ou "undefined" si aucun ne correspond.
const dresseur = dresseurs.find(d => d.id === currentId);

if (!dresseur) {
  // Cas où l'id dans l'URL ne correspond à personne (lien cassé, faute
  // de frappe, page ouverte directement sans "?id=..."). On remplace tout
  // le contenu de la page par un message clair plutôt que de laisser des
  // champs vides partout.
  document.querySelector('.wrap').innerHTML = `
    <a class="back-link" href="courbe_niveaux_champions_arene.html">&larr; Retour</a>
    <div class="panel"><p>Dresseur introuvable pour l'identifiant "${currentId}".</p></div>
  `;
} else {

  // ----------------------------------------------------------
  // Remplissage de l'en-tête
  // ----------------------------------------------------------
  document.getElementById('page-title').textContent = dresseur.name + " — Fiche dresseur";
  document.getElementById('dresseur-name').textContent = dresseur.name;
  document.getElementById('dresseur-role').textContent = dresseur.role;
  document.getElementById('dresseur-location').textContent = dresseur.location || "";
  document.getElementById('dresseur-sprite').src = dresseur.sprite;
  document.getElementById('dresseur-sprite').alt = dresseur.name;
  document.getElementById('dresseur-arena').src = dresseur.arenaImage;
  document.getElementById('dresseur-arena').alt = "Arène de " + dresseur.name;

  const badgeEl = document.getElementById('dresseur-badge');
  if (dresseur.badge) {
    badgeEl.textContent = dresseur.badge;
  } else {
    // Pas de badge pour un membre du Conseil 4 ou le Champion :
    // on retire complètement la pastille plutôt que d'afficher un vide.
    badgeEl.remove();
  }

  // ----------------------------------------------------------
  // Fonction qui construit les cartes Pokémon d'une équipe
  // ----------------------------------------------------------
  function renderTeam(team, container) {
    if (!team || team.length === 0) {
      container.innerHTML = '<p class="empty-note">Équipe à compléter.</p>';
      return;
    }

    // .map() transforme chaque Pokémon (objet) en un bloc de texte HTML.
    // .join('') recolle ensuite tous ces blocs bout à bout en UNE SEULE
    // chaîne de caractères (sans quoi on aurait un tableau de bouts de
    // HTML, que innerHTML ne saurait pas afficher directement).
    container.innerHTML = team.map(p => `
      <div class="poke-card">
        <div class="poke-card-head">
          <img src="${p.dex ? SPRITE_BASE + p.dex + '.png' : p.sprite}" alt="${p.pokemon}">
          <span class="poke-card-name">${p.pokemon}</span>
          <span class="poke-card-level">Niv. ${p.level}</span>
        </div>
        <div>
          ${p.types.map(t => `<span class="type-pill">${t}</span>`).join('')}
        </div>
        <div class="poke-moves">
          ${p.moves.map(m => `<span>${m}</span>`).join('')}
        </div>
        <div class="poke-meta">
          <span>Talent : ${p.ability}</span>
          <span>Objet : ${p.item}</span>
          <span>Nature : ${p.nature}</span>
        </div>
      </div>
    `).join('');
  }

  renderTeam(dresseur.vanillaTeam, document.getElementById('team-vanilla'));
  renderTeam(dresseur.hackTeam, document.getElementById('team-hack'));

  // ----------------------------------------------------------
  // Navigation précédent / suivant
  // ----------------------------------------------------------
  // findIndex() retourne la POSITION du dresseur actuel dans le tableau
  // "dresseurs" (0, 1, 2...), ce qui permet de retrouver facilement son
  // voisin de gauche (index - 1) et de droite (index + 1).
  const index = dresseurs.findIndex(d => d.id === currentId);
  const prev = dresseurs[index - 1];
  const next = dresseurs[index + 1];

  const prevBtn = document.getElementById('nav-prev');
  const nextBtn = document.getElementById('nav-next');

  if (prev) {
    prevBtn.href = `fiche_dresseur.html?id=${prev.id}`;
    prevBtn.textContent = `← ${prev.name}`;
  } else {
    // Pas de précédent pour le tout premier dresseur (Roxanne) :
    // on cache le bouton plutôt que de laisser un lien qui ne mène nulle part.
    prevBtn.style.visibility = 'hidden';
  }

  if (next) {
    nextBtn.href = `fiche_dresseur.html?id=${next.id}`;
    nextBtn.textContent = `${next.name} →`;
  } else {
    nextBtn.style.visibility = 'hidden';
  }
}
