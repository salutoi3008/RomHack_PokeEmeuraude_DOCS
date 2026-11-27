# Pokémon Émeraude — Rom hack

Rom hack de **Pokémon Émeraude** (version française, GBA). Ce dépôt regroupe les documents, outils de suivi et ressources liés au projet.

> ⚠️ **Aucune ROM n'est incluse dans ce dépôt.** Les ROM commerciales sont protégées par le droit d'auteur : ne les publie pas sur GitHub. Si tu veux partager ta rom, distribue plutôt un **patch** (`.ups` ou `.bps`) à appliquer sur une ROM d'origine.

## Contenu du dépôt

```
rom hack/
└── Changement Arènes+Ligue/
    ├── courbe_niveaux_champions_arene.html   # Page : courbe de niveaux des champions
    ├── courbe_niveaux.css                    # Styles communs (couleurs, cartes)
    ├── courbe_niveaux.js                     # Script de la courbe / du tableau
    ├── fiche_dresseur.html                   # Page : fiche détaillée d'un dresseur
    ├── fiche_dresseur.css                    # Styles propres aux fiches
    ├── fiche_dresseur.js                     # Remplit la fiche à partir des données
    ├── dresseurs-data.js                     # Données : équipes Vanilla et Hack
    └── images/
        ├── arenes/                           # Captures d'écran des arènes
        └── sprites/                          # Portraits des dresseurs
            └── pokemon/                      # (sprites Pokémon locaux, optionnel)
```

*(Complète cette arborescence avec les autres dossiers de ta rom : scripts, cartes, tableurs, notes, etc.)*

## Pages web de suivi des équipes

Ces pages permettent de comparer, pour chaque champion d'arène, chaque membre du Conseil 4 et le Champion de la Ligue, l'**équipe du jeu de base (Vanilla)** et l'**équipe de la rom hack (Hack)**.

- **Courbe de niveaux** (`courbe_niveaux_champions_arene.html`) : vue d'ensemble des niveaux des dresseurs, avec un lien vers chaque fiche.
- **Fiche dresseur** (`fiche_dresseur.html?id=<identifiant>`) : sprite, lieu, badge, capture de l'arène, et les deux équipes côte à côte (niveau, types, attaques, talent, objet, nature). Des boutons Précédent / Suivant permettent de naviguer d'un dresseur à l'autre.

Pour ouvrir le site, ouvre simplement `courbe_niveaux_champions_arene.html` dans un navigateur.

### Modifier les données

Toutes les équipes sont dans **`dresseurs-data.js`**. Chaque dresseur a un `id`, un nom, un rôle, un lieu, un badge, une capture d'arène, un sprite, et deux tableaux : `vanillaTeam` et `hackTeam`.

Exemple de Pokémon :

```js
{
  pokemon: "Racaillou",
  dex: 74,                       // numéro de Pokédex : sert à charger le sprite
  level: 12,
  types: ["Roche", "Sol"],
  moves: ["Charge", "Boul'Armure", "Jet-Pierres", "Tomberoche"],
  ability: "Tête de Roc",
  item: "Aucun",
  nature: "?"                    // "?" si inconnue
}
```

- **Sprites des Pokémon** : le champ `dex` charge automatiquement le sprite de la version Émeraude depuis le dépôt [PokeAPI/sprites](https://github.com/PokeAPI/sprites) (connexion internet requise). Pour utiliser une image locale à la place, remplace `dex` par `sprite: "images/sprites/pokemon/nom.png"`.
- **Équipe Hack** : `hackTeam: []` affiche « Équipe à compléter ». Ajoute les Pokémon dans le tableau avec la même structure que ci-dessus.
- **Images** : nomme les fichiers comme dans `dresseurs-data.js`, en respectant **exactement** les majuscules, l'extension et l'absence d'accents (ex. `images/arenes/marc.jpg`, `images/sprites/clacia.png`). GitHub Pages distingue les majuscules des minuscules, contrairement à Windows.

### Publier sur GitHub Pages

1. Dans le dépôt : **Settings → Pages**.
2. Source : branche `main`, dossier `/ (root)`.
3. Le site sera disponible à l'adresse indiquée par GitHub après quelques minutes.

## Outils utilisés pour la rom

- **Advance Map** — édition des cartes
- **XSE (Unofficial)** — scripts d'événements
- **HexManiac Advance** — édition de la ROM (données, tables, etc.)
- **mGBA** — émulateur pour tester

## Avancement

- [x] Équipes Vanilla des 8 champions d'arène, du Conseil 4 et du Champion de la Ligue
- [ ] Équipes Hack des champions d'arène
- [ ] Équipes Hack du Conseil 4 et du Champion de la Ligue
- [x] Captures d'écran des arènes
- [x] Portraits des dresseurs

## Crédits

- Données des équipes Vanilla relevées sur [PokéBip](https://www.pokebip.com).
- Sprites des Pokémon : [PokeAPI/sprites](https://github.com/PokeAPI/sprites).
- Pokémon et Pokémon Émeraude sont des marques de Nintendo / Game Freak / The Pokémon Company. Ce projet est un travail de fan, sans but lucratif et sans lien avec ces sociétés.
