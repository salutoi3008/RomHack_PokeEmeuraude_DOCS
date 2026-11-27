// ============================================================
// 1) LES DONNÉES
// ============================================================
const labels = ["Roxanne","Bastien","Voltère","Adriane","Norman","Alizée","Lévy&Tatia","Juan","Damien","Spectra","Claçia","Aragon","Marc"];

// "ids" est un second tableau, dans le MÊME ORDRE que "labels", qui donne
// l'identifiant technique de chaque dresseur. Il sert à construire le lien
// vers sa fiche : fiche_dresseur.html?id=roxanne
// On le sépare de "labels" pour garder les noms affichés (accents, "&"...)
// indépendants des identifiants utilisés dans les URLs et dans dresseurs-data.js.
const ids = ["roxanne","bastien","voltere","adriane","norman","alizee","levytatia","juan","damien","spectra","clacia","aragon","marc"];

const vanilla = [15, 19, 24, 29, 31, 33, 42, 46, 46, 48, 50, 52, 58];
const hack    = [20, 25, 32, 39, 43, 47, 60, 68, 74, 78, 82, 86, 90];


// ============================================================
// 2) REMPLISSAGE DU TABLEAU HTML
// ============================================================
const tbody = document.getElementById('table-body');

labels.forEach((label, i) => {
  const row = document.createElement('tr');

  // Le nom du dresseur est maintenant un <a> (lien) qui pointe vers
  // fiche_dresseur.html en lui passant "?id=..." dans l'URL.
  // C'est cette valeur que fiche_dresseur.js ira relire pour savoir
  // quel dresseur afficher (voir ce fichier pour le détail).
  row.innerHTML = `<td><a class="champion-link" href="fiche_dresseur.html?id=${ids[i]}">${label}</a></td><td class="num">${vanilla[i]}</td><td class="num">${hack[i]}</td><td class="diff">+${hack[i]-vanilla[i]}</td>`;

  tbody.appendChild(row);
});


// ============================================================
// 3) CRÉATION DU GRAPHIQUE AVEC CHART.JS
// ============================================================
const ctx = document.getElementById('chart').getContext('2d');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Vanilla',
        data: vanilla,
        borderColor: getComputedStyle(document.documentElement).getPropertyValue('--vanilla'),
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 4],
        pointRadius: 4,
        tension: 0.25
      },
      {
        label: 'Ton hack',
        data: hack,
        borderColor: getComputedStyle(document.documentElement).getPropertyValue('--hack'),
        backgroundColor: 'rgba(79, 209, 197, 0.12)',
        borderWidth: 3,
        pointRadius: 5,
        fill: true,
        tension: 0.25
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#e8e9ee', font: { size: 13 } } },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: { ticks: { color: '#9aa0ad' }, grid: { color: '#2b2f3a' } },
      y: {
        title: { display: true, text: 'Niveau', color: '#9aa0ad' },
        ticks: { color: '#9aa0ad' },
        grid: { color: '#2b2f3a' }
      }
    }
  }
});
