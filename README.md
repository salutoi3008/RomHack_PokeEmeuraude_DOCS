# Pokémon Émeraude — ROM hack

ROM hack de **Pokémon Émeraude** (version française, GBA) : une seconde histoire se mêle à celle de Hoenn, les équipes de dresseurs sont entièrement repensées et la courbe de niveaux est retravaillée.

Ce dépôt rassemble les documents de conception, les outils de suivi et les ressources du projet.

## Le projet

L'aventure d'Émeraude est conservée : les huit arènes, la Ligue et les événements de Hoenn restent le fil conducteur. Mais des **brèches temporelles** s'ouvrent peu à peu dans la région. Elles laissent apparaître des Pokémon venus d'autres lieux et d'autres temps, et attirent l'attention d'une mystérieuse organisation liée au temps.

## Ce que change le hack

- **Une histoire parallèle**, qui croise celle d'Émeraude et se prolonge après la Ligue.
- **De nouveaux Pokémon** : formes régionales et Pokémon de générations plus récentes, qui arrivent par les brèches.
- **Des équipes de dresseurs repensées** : champions d'arène, Conseil des 4 et Champion de la Ligue ont de nouvelles équipes, avec des Méga-Évolutions et des légendaires.
- **Une courbe de niveaux plus exigeante**, comparée à celle du jeu de base.
- **Un post-game** à explorer une fois la Ligue vaincue.

Le détail de la conception est consigné dans le document de conception du dossier `docs/`.

## Contenu du dépôt

```
├── README.md
├── courbe_niveaux_champions_arene.html   # Page : courbe de niveaux des dresseurs
├── courbe_niveaux.css                    # Styles communs (couleurs, cartes)
├── courbe_niveaux.js                     # Script de la courbe / du tableau
├── fiche_dresseur.html                   # Page : fiche détaillée d'un dresseur
├── fiche_dresseur.css                    # Styles propres aux fiches
├── fiche_dresseur.js                     # Remplit la fiche à partir des données
├── dresseurs-data.js                     # Données : équipes Vanilla et Hack
├── images/
│   ├── arenes/                           # Captures d'écran des arènes
│   └── sprites/                          # Portraits des dresseurs
└── docs/                                 # Documents de conception et de suivi
```

Cette arborescence présente les éléments principaux. D'autres dossiers (scripts, cartes, notes…) peuvent s'y ajouter au fil du projet.

## Pages web de suivi des équipes

Ces pages comparent, pour chaque champion d'arène, chaque membre du Conseil des 4 et le Champion de la Ligue, l'**équipe du jeu de base (Vanilla)** et l'**équipe de la ROM hack (Hack)**.

- **Courbe de niveaux** (`courbe_niveaux_champions_arene.html`) : vue d'ensemble des niveaux des dresseurs, avec un lien vers chaque fiche.
- **Fiche dresseur** (`fiche_dresseur.html?id=<identifiant>`) : sprite, lieu, badge, capture de l'arène, et les deux équipes côte à côte (niveau, types, attaques, talent, objet, nature). Les boutons Précédent / Suivant permettent de passer d'un dresseur à l'autre.

Pour ouvrir le site en local, ouvre simplement `courbe_niveaux_champions_arene.html` dans un navigateur.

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
- **Images** : nomme les fichiers comme dans `dresseurs-data.js`, en respectant **exactement** les majuscules, l'extension et l'absence d'accents (par exemple `images/arenes/roxanne.jpg`). GitHub Pages distingue les majuscules des minuscules, contrairement à Windows.

### Publier sur GitHub Pages

1. Dans le dépôt : **Settings → Pages**.
2. Source : branche `main`, dossier `/ (root)`.
3. L'adresse du site s'affiche sur cette même page après quelques minutes.

## Outils utilisés (liste non exhaustive)

- **Advance Map** — édition des cartes
- **XSE (Unofficial)** — scripts d'événements
- **HexManiac Advance** — édition de la ROM (données, tables, etc.)
- **mGBA** — émulateur pour tester

## Avertissement

Ce dépôt ne contient ni la ROM du jeu original, ni aucun fichier extrait de celui-ci. Il faut posséder légalement le jeu de base pour en jouer.

Pokémon et Pokémon Émeraude sont des marques de Nintendo / Game Freak / The Pokémon Company. Ce projet est un travail de fan, sans but lucratif et sans lien avec ces sociétés.

## Crédits

- Données des équipes Vanilla relevées sur [PokéBip](https://www.pokebip.com).
- Sprites des Pokémon : [PokeAPI/sprites](https://github.com/PokeAPI/sprites).
