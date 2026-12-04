// ============================================================
// DONNÉES DE TOUS LES DRESSEURS (Champions d'arène, Conseil 4, Champion)
// ============================================================
// Ce fichier centralise TOUTES les infos utilisées par fiche_dresseur.html.
// Un seul fichier de données + une seule page modèle, plutôt que 13 pages
// HTML séparées : plus facile à corriger, et impossible d'oublier de
// mettre à jour une page quand tu changes un détail.
//
// Chaque dresseur est un objet avec :
//   - id          : identifiant utilisé dans l'URL (?id=roxanne) — doit
//                   être IDENTIQUE à la valeur correspondante dans le
//                   tableau "ids" de courbe_niveaux.js, sinon le lien
//                   depuis le tableau ne trouvera personne.
//   - name        : nom affiché sur la fiche
//   - role        : ex. "Championne d'arène n°1", "Conseil 4 — 1ᵉʳ combat"
//   - location    : ville/lieu du combat
//   - badge       : nom du badge/titre remporté (laisser "" si aucun,
//                   ex. pour le Conseil 4)
//   - arenaImage  : chemin vers une capture d'écran de l'arène
//   - sprite      : chemin vers le portrait/sprite du dresseur
//   - vanillaTeam : équipe d'origine du jeu de base (tableau de Pokémon)
//   - hackTeam    : équipe améliorée de TA rom hack (à toi de la remplir)
//
// Chaque Pokémon d'une équipe est un objet :
//   {
//     pokemon : nom du Pokémon,
//     sprite  : chemin vers son sprite,
//     level   : niveau,
//     types   : tableau de types (1 ou 2),
//     moves   : tableau de 1 à 4 attaques,
//     ability : talent (capacité spéciale),
//     item    : objet tenu ("Aucun" si rien),
//     nature  : nature — mets "?" si tu ne l'as pas (pokebip ne l'indique
//               pas toujours pour les dresseurs classiques du jeu de base)
//   }
//
// Les chemins d'images (arenaImage, sprite, pokemon.sprite) sont des
// PLACEHOLDERS : crée un dossier /images/arenes/ et /images/sprites/
// à côté de tes fichiers HTML et mets-y tes propres captures/sprites
// (comme sur pokebip). Tant que le fichier n'existe pas, l'image
// s'affichera juste comme une case vide/cassée — ça ne casse rien.
// ============================================================

const dresseurs = [
  {
    id: "roxanne",
    name: "Roxanne",
    role: "Championne d'arène n°1",
    location: "Mérouville",
    badge: "Badge Roche",
    arenaImage: "images/arenes/Mérouville.png",
    sprite: "images/sprites/roxanne.png",
    vanillaTeam: [
      {
        pokemon: "Racaillou",
        dex: 74,
        level: 12,
        types: ["Roche", "Sol"],
        moves: ["Charge", "Boul'Armure", "Jet-Pierres", "Tomberoche"],
        ability: "Tête de Roc",
        item: "Aucun",
        nature: "?"
      },
      {
        pokemon: "Racaillou",
        dex: 74,
        level: 12,
        types: ["Roche", "Sol"],
        moves: ["Charge", "Boul'Armure", "Jet-Pierres", "Tomberoche"],
        ability: "Tête de Roc",
        item: "Aucun",
        nature: "?"
      },
      {
        pokemon: "Tarinor",
        dex: 299,
        level: 15,
        types: ["Roche"],
        moves: ["Barrage", "Armure", "Charge", "Tomberoche"],
        ability: "Fermeté",
        item: "Baie Oran",
        nature: "?"
      }
    ],
    // Équipe de ta rom hack — à compléter (niveaux, attaques, objets...)
    hackTeam: []
  },

  // ------------------------------------------------------------
  // Les 12 dresseurs ci-dessous ont la structure prête, mais leur
  // équipe Vanilla n'est PAS remplie : je n'avais qu'une capture
  // fiable pour Roxanne. Pour les autres, le plus simple est de faire
  // comme pour Roxanne : un screenshot de leur page sur pokebip.com
  // (ou équivalent), et je remplis directement le bloc correspondant.
  //
  // "location" et "badge" sont volontairement laissés vides : dans un
  // ROM hack, les noms de ville et de badges peuvent avoir changé, donc
  // je préfère que tu les confirmes plutôt que de deviner.
  // ------------------------------------------------------------

  {
    id: "bastien", name: "Bastien", role: "Champion d'arène n°2",
    location: "Myokara", badge: "Badge Poing",
    arenaImage: "images/arenes/bastien.png", sprite: "images/sprites/bastien.png",
    vanillaTeam: [
      {
        pokemon: "Machoc",
        dex: 66,
        level: 16,
        types: ["Combat"],
        moves: ["Poing-Karaté", "Balayage", "Frappe Atlas", "Gonflette"],
        ability: "Cran",
        item: "Aucun",
        nature: "?"
      },
      {
        pokemon: "Méditikka",
        dex: 307,
        level: 16,
        types: ["Combat", "Psy"],
        moves: ["Mitra-Poing", "Mur Lumière", "Protection", "Gonflette"],
        ability: "Force Pure",
        item: "Aucun",
        nature: "?"
      },
      {
        pokemon: "Makuhita",
        dex: 296,
        level: 19,
        types: ["Combat"],
        moves: ["Cogne", "Corps Perdu", "Contre", "Gonflette"],
        ability: "Isograisse",
        item: "Baie Sitrus",
        nature: "?"
      }
    ],
    hackTeam: [
      {
        pokemon: "Hariyama",
        dex: 297,
        level: "?",
        types: ["Combat"],
        moves: ["Vampi-Poing", "Sabotage", "Poing Glace", "Séisme"],
        ability: "Cran",
        item: "Veste de Combat",
        nature: "Rigide"
      },
      {
        pokemon: "Chapignon",
        dex: 286,
        level: "?",
        types: ["Plante", "Combat"],
        moves: ["Canon Graine", "Façade", "Gonflette", "Abri"],
        ability: "Soin Poison",
        item: "Orbe Toxique",
        nature: "Prudent"
      },
      {
        pokemon: "Scarhino",
        dex: 214,
        level: "?",
        types: ["Insecte", "Combat"],
        moves: ["Close Combat", "Mégacorne", "Sabotage", "Façade"],
        ability: "Cran",
        item: "Orbe Flamme",
        nature: "Jovial"
      },
      {
        pokemon: "Tartard",
        dex: 62,
        level: "?",
        types: ["Eau", "Combat"],
        moves: ["Close Combat", "Aqua-Brèche", "Sabotage", "Séisme"],
        ability: "Glissade",
        item: "Orbe Vie",
        nature: "Rigide"
      }
    ]
  },
  {
    id: "voltere", name: "Voltère", role: "Champion d'arène n°3",
    location: "Lavandia", badge: "Badge Dynamo",
    arenaImage: "images/arenes/voltere.png", sprite: "images/sprites/voltere.png",
    vanillaTeam: [
        {
          pokemon: "Voltorbe",
          dex: 100,
          level: 20,
          types: ["Électrik"],
          moves: ["Roulade", "Étincelle", "Destruction", "Onde de Choc"],
          ability: "Anti-Bruit",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Dynavolt",
          dex: 309,
          level: 20,
          types: ["Électrik"],
          moves: ["Onde de Choc", "Groz'Yeux", "Vive-Attaque", "Grondement"],
          ability: "Statik",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Magnéton",
          dex: 82,
          level: 22,
          types: ["Électrik", "Acier"],
          moves: ["Ultrason", "Onde de Choc", "Cage-Éclair", "Sonicboom"],
          ability: "Magnépiège",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Élecsprint",
          dex: 310,
          level: 24,
          types: ["Électrik"],
          moves: ["Vive-Attaque", "Cage-Éclair", "Onde de Choc", "Grondement"],
          ability: "Statik",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "adriane", name: "Adriane", role: "Championne d'arène n°4",
    location: "Vermilava", badge: "Badge Chaleur",
    arenaImage: "images/arenes/adriane.png", sprite: "images/sprites/adriane.png",
    vanillaTeam: [
        {
          pokemon: "Chamallot",
          dex: 322,
          level: 24,
          types: ["Feu", "Sol"],
          moves: ["Surchauffe", "Bélier", "Ampleur", "Zénith"],
          ability: "Benêt",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Limagma",
          dex: 218,
          level: 24,
          types: ["Feu"],
          moves: ["Surchauffe", "Purédpois", "Mur Lumière", "Zénith"],
          ability: "Armumagma",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Camérupt",
          dex: 323,
          level: 26,
          types: ["Feu", "Sol"],
          moves: ["Surchauffe", "Charge", "Zénith", "Attraction"],
          ability: "Armumagma",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Chartor",
          dex: 324,
          level: 29,
          types: ["Feu"],
          moves: ["Surchauffe", "Zénith", "Plaquage", "Attraction"],
          ability: "Écran Fumée",
          item: "Herbeblanche",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "norman", name: "Norman", role: "Champion d'arène n°5",
    location: "Clémenti-Ville", badge: "Badge Balancier",
    arenaImage: "images/arenes/norman.png", sprite: "images/sprites/norman.png",
    vanillaTeam: [
        {
          pokemon: "Spinda",
          dex: 327,
          level: 27,
          types: ["Normal"],
          moves: ["Danse-Folle", "Rafale Psy", "Façade", "Encore"],
          ability: "Tempo Perso",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Vigoroth",
          dex: 288,
          level: 27,
          types: ["Normal"],
          moves: ["Tranche", "Façade", "Encore", "Feinte"],
          ability: "Esprit Vital",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Linéon",
          dex: 264,
          level: 29,
          types: ["Normal"],
          moves: ["Tranche", "Cognobidon", "Façade", "Coup d'Boule"],
          ability: "Ramassage",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Monaflèmit",
          dex: 289,
          level: 31,
          types: ["Normal"],
          moves: ["Riposte", "Bâillement", "Façade", "Feinte"],
          ability: "Absentéisme",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "alizee", name: "Alizée", role: "Championne d'arène n°6",
    location: "Bourg-en-Vol", badge: "Badge Plume",
    arenaImage: "images/arenes/alizee.png", sprite: "images/sprites/alizee.png",
    vanillaTeam: [
        {
          pokemon: "Tylton",
          dex: 333,
          level: 29,
          types: ["Normal", "Vol"],
          moves: ["Requiem", "Mimique", "Rune Protect", "Aéropique"],
          ability: "Médic Nature",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Tropius",
          dex: 357,
          level: 29,
          types: ["Plante", "Vol"],
          moves: ["Zénith", "Aéropique", "Lance-Soleil", "Synthèse"],
          ability: "Chlorophylle",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Bekipan",
          dex: 279,
          level: 30,
          types: ["Eau", "Vol"],
          moves: ["Pistolet à O", "Ultrason", "Abri", "Aéropique"],
          ability: "Regard Vif",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Airmure",
          dex: 227,
          level: 31,
          types: ["Acier", "Vol"],
          moves: ["Jet de Sable", "Furie", "Aile d'Acier", "Aéropique"],
          ability: "Regard Vif",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Altaria",
          dex: 334,
          level: 33,
          types: ["Dragon", "Vol"],
          moves: ["Séisme", "Dracosouffle", "Danse Draco", "Aéropique"],
          ability: "Médic Nature",
          item: "Baie Oran",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "levytatia", name: "Lévy & Tatia", role: "Champions d'arène n°7",
    location: "Algatia", badge: "Badge Esprit",
    arenaImage: "images/arenes/levytatia.png", sprite: "images/sprites/levytatia.png",
    vanillaTeam: [
        {
          pokemon: "Kaorine",
          dex: 344,
          level: 41,
          types: ["Sol", "Psy"],
          moves: ["Séisme", "Pouv.Antique", "Psyko", "Mur Lumière"],
          ability: "Lévitation",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Xatu",
          dex: 178,
          level: 41,
          types: ["Psy", "Vol"],
          moves: ["Psyko", "Zénith", "Onde Folie", "Plénitude"],
          ability: "Synchro",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Séléroc",
          dex: 337,
          level: 42,
          types: ["Roche", "Psy"],
          moves: ["Mur Lumière", "Psyko", "Hypnose", "Plénitude"],
          ability: "Lévitation",
          item: "Baie Sitrus",
          nature: "?"
        },
        {
          pokemon: "Solaroc",
          dex: 338,
          level: 42,
          types: ["Roche", "Psy"],
          moves: ["Zénith", "Lance-Soleil", "Psyko", "Lance-Flamme"],
          ability: "Lévitation",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "juan", name: "Juan", role: "Champion d'arène n°8",
    location: "Atalanopolis", badge: "Badge Pluie",
    arenaImage: "images/arenes/juan.png", sprite: "images/sprites/juan.png",
    vanillaTeam: [
        {
          pokemon: "Lovdisc",
          dex: 370,
          level: 41,
          types: ["Eau"],
          moves: ["Vibraqua", "Attraction", "Doux Baiser", "Fléau"],
          ability: "Glissade",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Barbicha",
          dex: 340,
          level: 41,
          types: ["Eau", "Sol"],
          moves: ["Danse Pluie", "Vibraqua", "Amnésie", "Séisme"],
          ability: "Benêt",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Phogleur",
          dex: 364,
          level: 43,
          types: ["Glace", "Eau"],
          moves: ["Encore", "Plaquage", "Onde Boréale", "Vibraqua"],
          ability: "Isograisse",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Colhomard",
          dex: 342,
          level: 43,
          types: ["Eau", "Ténèbres"],
          moves: ["Vibraqua", "Pince-Masse", "Provoc", "Groz'Yeux"],
          ability: "Hyper Cutter",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Hyporoi",
          dex: 230,
          level: 46,
          types: ["Eau", "Dragon"],
          moves: ["Vibraqua", "Reflet", "Laser Glace", "Repos"],
          ability: "Glissade",
          item: "Baie Maron",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "damien", name: "Damien", role: "Conseil 4 — 1ᵉʳ combat",
    location: "", badge: "",
    arenaImage: "images/arenes/damien.png", sprite: "images/sprites/damien.png",
    vanillaTeam: [
        {
          pokemon: "Grahyèna",
          dex: 262,
          level: 46,
          types: ["Ténèbres"],
          moves: ["Hurlement", "Damoclès", "Jet de Sable", "Mâchouille"],
          ability: "Intimidation",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Tengalice",
          dex: 275,
          level: 48,
          types: ["Plante", "Ténèbres"],
          moves: ["Tourmente", "Reflet", "Vantardise", "Extrasenseur"],
          ability: "Chlorophylle",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Cacturne",
          dex: 332,
          level: 46,
          types: ["Plante", "Ténèbres"],
          moves: ["Vampigraine", "Feinte", "Poing Dard", "Spore Coton"],
          ability: "Voile Sable",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Colhomard",
          dex: 342,
          level: 48,
          types: ["Eau", "Ténèbres"],
          moves: ["Surf", "Danse-Lames", "Force", "Façade"],
          ability: "Hyper Cutter",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Absol",
          dex: 359,
          level: 49,
          types: ["Ténèbres"],
          moves: ["Aéropique", "Éboulement", "Danse-Lames", "Tranche"],
          ability: "Pression",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "spectra", name: "Spectra", role: "Conseil 4 — 2ᵉ combat",
    location: "", badge: "",
    arenaImage: "images/arenes/spectra.png", sprite: "images/sprites/spectra.png",
    vanillaTeam: [
        {
          pokemon: "Téraclope",
          dex: 356,
          level: 48,
          types: ["Spectre"],
          moves: ["Poing Ombre", "Onde Folie", "Malédiction", "Abri"],
          ability: "Pression",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Branette",
          dex: 354,
          level: 49,
          types: ["Spectre"],
          moves: ["Ball'Ombre", "Rancune", "Feu Follet", "Feinte"],
          ability: "Insomnia",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Ténéfix",
          dex: 302,
          level: 50,
          types: ["Ténèbres", "Spectre"],
          moves: ["Ball'Ombre", "Reflet", "Ténèbres", "Feinte"],
          ability: "Regard Vif",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Branette",
          dex: 354,
          level: 49,
          types: ["Spectre"],
          moves: ["Ball'Ombre", "Psyko", "Tonnerre", "Façade"],
          ability: "Insomnia",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Téraclope",
          dex: 356,
          level: 51,
          types: ["Spectre"],
          moves: ["Ball'Ombre", "Laser Glace", "Éboulement", "Séisme"],
          ability: "Pression",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "clacia", name: "Claçia", role: "Conseil 4 — 3ᵉ combat",
    location: "", badge: "",
    arenaImage: "images/arenes/clacia.png", sprite: "images/sprites/clacia.png",
    vanillaTeam: [
        {
          pokemon: "Phogleur",
          dex: 364,
          level: 50,
          types: ["Glace", "Eau"],
          moves: ["Encore", "Plaquage", "Grêle", "Ball'Glace"],
          ability: "Isograisse",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Oniglali",
          dex: 362,
          level: 50,
          types: ["Glace"],
          moves: ["Mur Lumière", "Mâchouille", "Vent Glace", "Laser Glace"],
          ability: "Attention",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Phogleur",
          dex: 364,
          level: 52,
          types: ["Glace", "Eau"],
          moves: ["Attraction", "Damoclès", "Grêle", "Blizzard"],
          ability: "Isograisse",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Oniglali",
          dex: 362,
          level: 52,
          types: ["Glace"],
          moves: ["Ball'Ombre", "Explosion", "Grêle", "Laser Glace"],
          ability: "Attention",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Kaimorse",
          dex: 365,
          level: 53,
          types: ["Glace", "Eau"],
          moves: ["Surf", "Plaquage", "Laser Glace", "Glaciation"],
          ability: "Isograisse",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "aragon", name: "Aragon", role: "Conseil 4 — 4ᵉ combat",
    location: "", badge: "",
    arenaImage: "images/arenes/aragon.png", sprite: "images/sprites/aragon.png",
    vanillaTeam: [
        {
          pokemon: "Drackhaus",
          dex: 372,
          level: 52,
          types: ["Dragon"],
          moves: ["Tomberoche", "Dracogriffe", "Abri", "Damoclès"],
          ability: "Tête de Roc",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Altaria",
          dex: 334,
          level: 54,
          types: ["Dragon", "Vol"],
          moves: ["Damoclès", "Dracosouffle", "Danse Draco", "Aéropique"],
          ability: "Médic Nature",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Hyporoi",
          dex: 230,
          level: 53,
          types: ["Eau", "Dragon"],
          moves: ["Brouillard", "Danse Draco", "Surf", "Plaquage"],
          ability: "Glissade",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Libégon",
          dex: 330,
          level: 53,
          types: ["Sol", "Dragon"],
          moves: ["Lance-Flamme", "Mâchouille", "Dracosouffle", "Séisme"],
          ability: "Lévitation",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Drattak",
          dex: 373,
          level: 55,
          types: ["Dragon", "Vol"],
          moves: ["Lance-Flamme", "Dracogriffe", "Éboulement", "Mâchouille"],
          ability: "Intimidation",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  },
  {
    id: "marc", name: "Marc", role: "Champion de la Ligue",
    location: "", badge: "",
    arenaImage: "images/arenes/marc.png", sprite: "images/sprites/marc.png",
    vanillaTeam: [
        {
          pokemon: "Wailord",
          dex: 321,
          level: 57,
          types: ["Eau"],
          moves: ["Danse Pluie", "Giclédo", "Damoclès", "Blizzard"],
          ability: "Ignifu-Voile",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Tentacruel",
          dex: 73,
          level: 55,
          types: ["Eau", "Poison"],
          moves: ["Toxik", "Hydrocanon", "Bomb-Beurk", "Laser Glace"],
          ability: "Corps Sain",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Ludicolo",
          dex: 272,
          level: 56,
          types: ["Eau", "Plante"],
          moves: ["Giga-Sangsue", "Surf", "Vampigraine", "Reflet"],
          ability: "Glissade",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Barbicha",
          dex: 340,
          level: 56,
          types: ["Eau", "Sol"],
          moves: ["Séisme", "Surf", "Amnésie", "Ultralaser"],
          ability: "Benêt",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Léviator",
          dex: 130,
          level: 56,
          types: ["Eau", "Vol"],
          moves: ["Danse Draco", "Séisme", "Ultralaser", "Surf"],
          ability: "Intimidation",
          item: "Aucun",
          nature: "?"
        },
        {
          pokemon: "Milobellus",
          dex: 350,
          level: 58,
          types: ["Eau"],
          moves: ["Soin", "Surf", "Laser Glace", "Toxik"],
          ability: "Écaille Spé.",
          item: "Baie Sitrus",
          nature: "?"
        }
    ],
    hackTeam: []
  }
];
