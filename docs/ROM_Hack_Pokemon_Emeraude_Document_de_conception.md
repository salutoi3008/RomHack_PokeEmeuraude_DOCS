# ROM Hack Pokémon Émeraude – Document de conception

*Auteur : Enzo · Dernière mise à jour : 11/12/2026 · Statut : phase de conception (avant codage)*

## 1. Principe de la ROM

| Élément              | Détail                                                                                                    |
|----------------------|-----------------------------------------------------------------------------------------------------------|
| **Base**             | Pokémon Émeraude (version française)                                                                      |
| **Objectif**         | Une ROM divertissante, plus difficile que l'original, avec des captures et des équipes variées            |
| **Pokémon**          | Jusqu'à la Génération 9 (au lieu des seules Gen 1 à 3)                                                    |
| **Histoire**         | La trame d'Émeraude reste inchangée (**trame A**) et une seconde trame originale s'y ajoute (**trame B**) |
| **Difficulté**       | Courbe de niveaux progressive, avec une Ligue aux niveaux 70 à 82 (Champion plafonné à ~93-95 en rematch) |
| **Nature du projet** | Première ROM hack d'Enzo, prête à prendre le temps nécessaire pour un résultat unique                     |

**Pourquoi la Gen 9 ?** Avec seulement les Gen 1 à 3, les équipes des champions de la Ligue étaient déséquilibrées (certains trop faibles par rapport à d'autres). Élargir le roster permet de varier les équipes et les captures.

## 2. Choix technique

| Sujet               | Décision                                                                                                                                              |
|---------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Base de travail** | pokeemerald-expansion (décompilation d'Émeraude), qui gère les espèces Gen 1 à 9, le type Fée, les talents modernes et le split physique/spécial      |
| **Outils**          | Éditeur de code (VS Code), Porymap pour les cartes, Poryscript ou fichiers .inc pour les scripts, compilation avec make (devkitARM, WSL sous Windows) |
| **Ancienne chaîne** | HexManiac Advance, Advance Map 1.92, XSE, mGBA (conservée comme archive)                                                                              |
| **À refaire**       | Cartes, PNJ, scripts, zones sauvages et équipes : rien ne s'importe depuis l'ancienne ROM                                                             |
| **Sauvegardes**     | Les sauvegardes de l'ancienne ROM seront incompatibles                                                                                                |
| **À vérifier**      | Support exact de certaines espèces Gen 9 (DLC Teal Mask et Indigo Disk) selon la version installée                                                    |

## 3. Plan de travail et suivi

| Phase                           | Contenu                                                                              | Statut      |
|---------------------------------|--------------------------------------------------------------------------------------|-------------|
| **1. Trame générale**           | Trame A, trame B, organisation, mentor, Pokémon des brèches                          | 🔄 En cours |
| **2a. Champions et Ligue**      | Équipes des 8 champions, du Conseil des 4 et du Champion (8 champions sur 8 et 2 membres du Conseil des 4 sur 4 validés) | 🔄 En cours |
| **2b. Boss de team**            | Équipes des chefs et lieutenants des organisations                                   | ⬜ À faire  |
| **2c. Dresseurs restants**      | Dresseurs de route, rival, rematchs                                                  | ⬜ À faire  |
| **3. Modifications de Pokémon** | Types, talents, attaques hors apprentissage normal, équilibrage des stats            | ⬜ À faire  |
| **4. Codage**                   | Installation, données, cartes, scripts                                               | ⬜ À faire  |

## 4. Trame A : l'histoire d'Émeraude

La trame principale reste celle d'Émeraude : l'aventure à travers Hoenn, les 8 arènes, la Ligue, ainsi que l'histoire des Teams Aqua et Magma. Elle est conservée avec une narration étendue autour de ces deux équipes et des lieux personnalisés (Vergazon, Poivressel, New Lavandia, Clémenti, Poudre Baie).

## 5. Trame B : les brèches temporelles

**Principe :** des brèches temporelles s'ouvrent dans Hoenn et laissent apparaître des Pokémon d'autres époques et d'autres mondes. Cela justifie la présence des Pokémon Gen 4 à 9 et des formes régionales.

| Acte         | Moment (trame A)                    | Événement (trame B)                                                                                 |
|--------------|-------------------------------------|-----------------------------------------------------------------------------------------------------|
| **Prologue** | Début, Bourg-en-Vol, routes 101-102 | Première anomalie : un Pokémon qui n'a rien à faire à Hoenn apparaît                                |
| **Acte 1**   | Arènes 1 à 3                        | Indices, PNJ qui observent des phénomènes étranges, premiers membres de l'organisation croisés      |
| **Acte 2**   | Arènes 4 à 6                        | Les brèches se multiplient, un lieutenant de l'organisation se révèle                               |
| **Acte 3**   | Arènes 7-8 et fin Aqua/Magma        | L'organisation passe à l'action, la trame B croise la trame A                                       |
| **Scission** | Après la Ligue                      | Le porte-parole rompt avec le boss, l'organisation se divise                                        |
| **Finale**   | Après la chute du boss              | RED annonce les failles ; après les avoir vaincues, combat contre RED, avec un Celebi en récompense |

**Finale :** une fois la Ligue vaincue, puis le boss de la team battu, le mystérieux dresseur RED apparaît et annonce de puissantes brèches (les failles). Quand le joueur a vaincu les Pokémon de chacune, il affronte RED et reçoit un Celebi. Sur la ROM actuelle, ce Celebi est déjà défini : shiny, niveau 80, nature Médic, Restes, attaques Soin, Prescience, Requiem et Psyko.

**Équipe de RED (combat final) :**

![Équipe de RED : Pikachu, Mewtwo, Rubombelle, Déméteros, Arceus, Leuphorie](media/image1.png)

## 6. L'organisation dans l'ombre

Elle est inspirée de la Team Plasma (Gen 5) : un double visage, avec un idéal affiché et un plan caché.

| Rôle                    | Ce qu'il affiche                                                             | Ce qu'il est vraiment                                                |
|-------------------------|------------------------------------------------------------------------------|----------------------------------------------------------------------|
| **Porte-parole**        | Un leader sincère qui veut protéger Hoenn en fermant les brèches à tout prix | Un idéaliste manipulé, qui ignore le plan du boss                    |
| **Boss de team**        | Un conseiller discret                                                        | Il veut contrôler les brèches et dominer les mondes qu'elles relient |
| **Sages / lieutenants** | Les relais du discours                                                       | Une partie suit le boss, une autre suit le porte-parole              |
| **Sbires**              | Des « gardiens » en mission de sauvetage                                     | Des exécutants qui ne savent pas pour qui ils travaillent            |

**Déroulé :**

| Phase             | Moment                        | Ce qui se passe                                                                                                  |
|-------------------|-------------------------------|------------------------------------------------------------------------------------------------------------------|
| **1. Façade**     | Actes 1-2                     | L'organisation paraît bienveillante, mais ses méthodes sont brutales (saisie de Pokémon « venus d'ailleurs »)    |
| **2. Révélation** | Acte 3                        | Le joueur découvre que le boss se sert du porte-parole                                                           |
| **3. Scission**   | Après la Ligue, avant le boss | Le porte-parole rompt avec le boss, l'organisation se divise en deux camps                                       |
| **4. Chute**      | Après la scission, avant RED  | Combat contre le boss, le porte-parole peut devenir un allié ponctuel                                            |
| **5. Épilogue**   | Après la chute du boss        | Les brèches restent ouvertes : RED apparaît, et les failles du post-game mènent au combat contre lui et à Celebi |

**Nom retenu :** Team Chrono. Après la scission, la faction du boss devient Chrono Noir.

## 7. Le porte-parole : mentor du joueur

| Élément            | Détail                                                                                                                                                              |
|--------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Origine**        | Un étranger venu d'un **monde parallèle**                                                                                                                           |
| **Motivation**     | Son monde a été abîmé par une brèche non contrôlée, d'où son envie de les refermer                                                                                  |
| **Rôle**           | Mentor du joueur, qui voit en lui une forme d'**héritage**                                                                                                          |
| **Caractère**      | A un bon fond, même s'il dirige l'organisation que le joueur affrontera                                                                                             |
| **Style d'équipe** | Pokémon Paradoxe, formes régionales et Pokémon évoluant par bonheur, pour montrer qu'il a beaucoup exploré les brèches et rencontré des mondes normalement inconnus |
| **Équipe exacte**  | **À définir** (en réflexion)                                                                                                                                        |

**Évolution du mentorat :**

| Acte             | Rôle du mentor                                          | Ce qu'il apporte au joueur                                           |
|------------------|---------------------------------------------------------|----------------------------------------------------------------------|
| **Prologue / 1** | Rencontre fortuite, il observe les premiers combats     | Conseils et un premier objet clé (détecteur de brèches, par exemple) |
| **2**            | Il met le joueur à l'épreuve (combat-test)              | Une attaque ou un objet rare, et de la confiance                     |
| **3**            | Le joueur découvre que son mentor dirige l'organisation | Le doute : quels conseils étaient sincères ?                         |
| **Scission**     | Il rompt avec le boss et le joueur choisit son camp     | Un allié ponctuel pour le combat contre le boss                      |
| **Épilogue**     | Son sort se joue                                        | La transmission : le joueur hérite de sa mission                     |

**Son sort (à choisir) :** il se sacrifie pour sceller une brèche, il retourne dans son monde, ou il disparaît en laissant un objet au joueur.

## 8. Les Pokémon des brèches

**Qui utilise quoi :**

| Camp                        | Position                            | Pokémon des brèches | Détail                                                                                        |
|-----------------------------|-------------------------------------|---------------------|-----------------------------------------------------------------------------------------------|
| **Porte-parole**            | Mentor                              | Équipe complète     | Réservée aux combats de la trame B                                                            |
| **Champions « adhérents »** | Suivent son idéologie               | 1 ou 2 par équipe   | Leur thème de type reste intact, leurs dialogues changent (3 champions sur 8, voir section 9) |
| **Aqua / Magma**            | Côté boss, sans connaître ses plans | 1 Paradoxe par chef | Choisi selon leur type                                                                        |
| **Boss de team**            | Manipulateur                        | Équipe de Paradoxes | Combat final de la trame B                                                                    |

**Comment les obtenir :**

| Source                               | Pokémon                                                                                     | Quand                                      |
|--------------------------------------|---------------------------------------------------------------------------------------------|--------------------------------------------|
| **Aventure (capture)**               | Formes régionales et Paradoxes « légers »                                                   | Zones de brèches, en nombre limité         |
| **Cadeau du porte-parole**           | 1 Pokémon symbolique pour l'héritage (à définir ; pas Riolu, déjà dans l'équipe de Bastien) | Moment clé de la trame B                   |
| **Post-game (missions secondaires)** | Paradoxes, Ultra-Chimères et légendaires, regroupés dans des failles                        | Combattus avant RED, capturables après RED |

**Règle d'équilibrage :** aucun Paradoxe puissant avant la Ligue, pour protéger la courbe de niveaux.

### Post-game : déroulé et failles

| Étape                   | Contenu                                                                                                         |
|-------------------------|-----------------------------------------------------------------------------------------------------------------|
| **1. Ligue**            | Première victoire sur la Ligue.                                                                                 |
| **2. Scission et boss** | La team se scinde après la victoire sur la Ligue, puis combat contre le boss (sbires et lieutenants avant lui). |
| **3. RED apparaît**     | Il parle de mystérieuses brèches très puissantes qui renferment des Pokémon surpuissants : les failles.         |
| **4. Failles**          | Le joueur vainc tous les Pokémon de chaque faille et son boss de faille, sans pouvoir les capturer.             |
| **5. RED**              | Une fois les failles vaincues, combat contre RED (Celebi en récompense).                                        |
| **6. Captures**         | Après RED, retour dans les failles pour capturer les Pokémon qui y sont.                                        |
| **7. Rematchs**         | La Ligue peut être re-combattue à tout moment (niveaux un peu plus élevés).                                     |

| Faille                          | Contenu                                   | Boss de faille      |
|---------------------------------|-------------------------------------------|---------------------|
| **Paradoxes du passé**          | Tous les Paradoxes du passé               | À définir           |
| **Paradoxes du futur**          | Tous les Paradoxes du futur               | Miraidon (exemple)  |
| **Ultra-Espace**                | Les Ultra-Chimères                        | À définir           |
| **Légendaires (2 à 3 failles)** | Légendaires différents dans chaque faille | À définir plus tard |

## 9. Les champions adhérents

**Nombre d'adhérents :** 3 champions d'arène sur 8. Ils adhèrent à l'idéologie du porte-parole de Team Chrono (protéger Hoenn en fermant les brèches temporelles).

- **Voltère** (Lavandia, type Électrik)

- **Alizée** (Cimetronelle, type Vol)

- **Lévy & Tatia** (Algatia, type Psy)

**Pourquoi seulement 3 ?** Un nombre trop faible rendrait l'influence de Team Chrono trop discrète. Un nombre trop élevé diluerait le côté « organisation dans l'ombre » et affaiblirait l'impact de la scission. Trois adhérents permettent une présence progressive (un par grand acte de la trame B) sans saturer la Ligue.

### Raisons d'adhésion (lore)

**Voltère, Lavandia (Acte 1 / début Acte 2) :** Voltère est le premier adulte respectable que le joueur rencontre vraiment. Lavandia étant une ville technologique, les anomalies temporelles l'intriguent en tant qu'inventeur. Le discours du porte-parole (« protéger Hoenn en fermant les brèches ») colle à son côté pragmatique et un peu grandiloquent. Il donne le premier vrai signal que l'idéologie touche des gens « normaux » et respectés.

**Alizée, Cimetronelle (Acte 2) :** Cimetronelle est une ville très liée à la nature et à l'équilibre. Les brèches qui laissent entrer des Pokémon hors contexte peuvent être vues par Alizée comme une forme de pollution de l'écosystème. Son idéalisme et son attachement au ciel et à la liberté la rendent sensible au discours du porte-parole. C'est aussi le moment où les brèches se multiplient, ce qui rend son adhésion logique dans la progression de la menace.

**Lévy & Tatia, Algatia (Acte 3) :** Les jumeaux sont les plus sensibles aux phénomènes anormaux. Leur pouvoir psychique leur permet de ressentir les brèches plus clairement que les autres champions. Ils sont les derniers à être influencés, juste avant que la trame B croise vraiment la trame A. Leur adhésion crée un moment fort peu avant la Ligue, qui précède la scission de Team Chrono.

### Équipes retenues

Les équipes des trois adhérents (Voltère, Alizée, Lévy & Tatia) sont détaillées avec celles des autres champions dans la section 10.

### Notes de conception

- Les thèmes de type de chaque champion restent intacts.

- Le format 2 vs 2 de Lévy & Tatia est conservé pour respecter l'esprit du combat original d'Émeraude.

- Les sets complets (natures, talents, objets et attaques) sont à prévoir plus tard.

## 10. Équipes des champions d'arène

**Légende :** Adhérent Team Chrono : suit l'idéologie du porte-parole (1 à 2 Pokémon des brèches). Non-adhérent : champion classique. En gras : Pokémon des brèches ou particularité importante (Méga, forme régionale, légendaire…). Modifications de types : certains Pokémon reçoivent un type supplémentaire par rapport aux jeux officiels. Les niveaux respectent la courbe de niveaux (section 12).

| Champion         | Arène | Type     | Niv. max | Statut                         | Équipe  |
|------------------|-------|----------|----------|--------------------------------|---------|
| **Roxanne**      | 1     | Roche    | 20       | Non-adhérente                  | Validée |
| **Bastien**      | 2     | Combat   | 25       | Non-adhérent                   | Validée |
| **Voltère**      | 3     | Électrik | 32       | Adhérent Team Chrono           | Validée |
| **Adriane**      | 4     | Feu      | 39       | Non-adhérente (2 vs 2)         | Validée |
| **Norman**       | 5     | Normal   | 43       | Non-adhérent                   | Validée |
| **Alizée**       | 6     | Vol      | 47       | Adhérente Team Chrono          | Validée |
| **Lévy & Tatia** | 7     | Psy      | 60       | Adhérents Team Chrono (2 vs 2) | Validée |
| **Juan**         | 8     | Eau      | 68       | Non-adhérent                   | Validée |

### 1. Roxanne – Roche (niveau max 20)

**Non-adhérente • 1re arène • Validée**

| Pokémon     | Niveau | Type(s)           | Rôle / Notes                |
|-------------|--------|-------------------|-----------------------------|
| Méteno      | 17     | Roche / Vol       | Lead                        |
| Corayon     | 18     | Eau / Roche       | Polyvalent                  |
| Amagara     | 19     | Roche / Glace     | Attaquant spécial           |
| **Tarinor** | **20** | **Roche / Acier** | **Ace – Type Acier ajouté** |

### 2. Bastien – Combat (niveau max 25)

**Non-adhérent • 2e arène • Validée**

| Pokémon      | Niveau | Type(s)           | Rôle / Notes          |
|--------------|--------|-------------------|-----------------------|
| Riolu        | 21     | Combat            | Lead                  |
| Pohmotte     | 22     | Électrik / Combat | Attaquant polyvalent  |
| Chapignon    | 23     | Plante / Combat   | Physique + statut     |
| Brutalibré   | 24     | Combat / Vol      | Attaquant acrobatique |
| **Hariyama** | **25** | **Combat**        | **Ace**               |

### 3. Voltère – Électrik (niveau max 32)

**Adhérent Team Chrono • 3e arène • Validée**

| Pokémon            | Niveau | Type(s)             | Rôle / Notes                  |
|--------------------|--------|---------------------|-------------------------------|
| Magnéton           | 30     | Électrik / Acier    | Lead                          |
| Morpeko            | 30     | Électrik / Ténèbres | Pokémon des brèches           |
| Luxray             | 31     | Électrik            | Attaquant physique            |
| **Raichu d'Alola** | **31** | **Électrik / Psy**  | **Forme régionale (brèche)**  |
| Togedemaru         | 32     | Électrik / Acier    | Physique + pivots             |
| **Élecsprint**     | **32** | **Électrik**        | **Ace – Vitesse + paralysie** |

### 4. Adriane – Feu (niveau max 39)

**Non-adhérente • 4e arène • Combat 2 vs 2 • Thème Soleil • Validée**

| Pokémon       | Niveau | Type(s)            | Rôle / Notes                             |
|---------------|--------|--------------------|------------------------------------------|
| Félinferno    | 35     | Feu / Ténèbres     | Lead – Intimidation                      |
| Chartor       | 36     | Feu                | Poseur de Soleil                         |
| Monthracite   | 36     | Feu / Roche        | Tank physique                            |
| Lugulabre     | 37     | Spectre / Feu      | Attaquant spécial                        |
| Sulfura       | 38     | Feu / Vol          | Légendaire                               |
| **Démolosse** | **39** | **Feu / Ténèbres** | **Ace – Première Méga (Méga-Démolosse)** |

### 5. Norman – Normal (niveau max 43)

**Non-adhérent • 5e arène • Validée**

| Pokémon             | Niveau | Type(s)              | Rôle / Notes                 |
|---------------------|--------|----------------------|------------------------------|
| **Zoroark d'Hisui** | **42** | **Normal / Spectre** | **Lead – Talent Illusion**   |
| Ursaking            | 41     | Normal / Sol         | Attaquant physique           |
| Ronflex             | 42     | Normal               | Tank                         |
| Meloetta            | 42     | Normal / Psy         | Attaquant spécial / Mythique |
| Porygon-Z           | 43     | Normal               | Attaquant spécial            |
| **Lockpin**         | **43** | **Normal**           | **Ace – Méga-Lockpin**       |

### 6. Alizée – Vol (niveau max 47)

**Adhérente Team Chrono • 6e arène • Validée**

| Pokémon                | Niveau | Type(s)            | Rôle / Notes                                      |
|------------------------|--------|--------------------|---------------------------------------------------|
| Roucarnage             | 44     | Vol / Normal       | Ace- Lead-Méga du champion ( Tient sa mega gemme) |
| Altaria                | 45     | Dragon / Vol       | Spécial / setup                                   |
| Dracolosse             | 45     | Dragon / Vol       | Tank physique                                     |
| Airmure                | 46     | Acier / Vol        | Attaquant physique                                |
| Gueriaigle d'Hisui     | 47     | Psy / Vol          | Forme régionale (brèche)                          |
| **Fulguris totémique** | **47** | **Électrik / Vol** | Pivot                                             |

### 7. Lévy & Tatia – Psy (niveau max 60)

**Adhérents Team Chrono • 7e arène • Combat 2 vs 2 • Validée**

**Équipe de Lévy**

| Pokémon       | Niveau | Type(s)          | Rôle / Notes                  |
|---------------|--------|------------------|-------------------------------|
| Mushana       | 57     | Psy              | Lead / status                 |
| Carmadura     | 58     | Feu / Psy        | Attaquant polyvalent          |
| **Farigiraf** | **59** | **Normal / Psy** | **Ace – Pokémon des brèches** |

**Équipe de Tatia**

| Pokémon               | Niveau | Type(s)         | Rôle / Notes                  |
|-----------------------|--------|-----------------|-------------------------------|
| Tokopiyon             | 58     | Psy/Fée         | Contrôle spécial              |
| **Mr. Mime de Galar** | **59** | **Glace / Psy** | **Forme régionale (brèche)**  |
| **Cléopsytra**        | **60** | **Psy**         | **Ace – Pokémon des brèches** |

### 8. Juan – Eau (niveau max 68)

**Non-adhérent • 8e arène • Validée**

| Pokémon                       | Niveau | Type(s)          | Rôle / Notes               |
|-------------------------------|--------|------------------|----------------------------|
| Lovdisc                       | 66     | Eau / Fée        | Support – Type Fée ajouté  |
| Hyporoi                       | 67     | Eau / Dragon     | Attaquant spécial          |
| Tarenbulle                    | 67     | Eau / Insecte    | Tank / contrôle            |
| Paragruel                     | 68     | Eau / Spectre    | Tank – Type Spectre ajouté |
| **Laggron**                   | **68** | **Eau / Sol**    | **Ace – Méga-Laggron**     |
| **Ogerpon (Masque du Puits)** | **68** | **Eau / Plante** | **Forme Masque du Puits**  |

### Résumé

**Les 8 champions d'arène sont validés.** Adhérents Team Chrono : Voltère, Alizée, Lévy & Tatia.

**Méga-Évolutions introduites :**

- Adriane : première Méga (Méga-Démolosse).

- Norman : Méga-Lockpin.

- Alizée : Méga-Roucarnage.

- Juan : Méga-Laggron.

**Modifications de types retenues :**

- Tarinor : Roche / Acier.

- Lovdisc : Eau / Fée.

- Paragruel : Eau / Spectre.

**Sets :** les sets complets (natures, talents, objets et attaques) sont à prévoir plus tard.

## 11. Conseil des 4 et Champion de la Ligue

**Première visite • niveaux 70 à 82.**

**Règles :** chaque membre possède une Méga-Évolution, un gros légendaire (plus fort que ceux utilisés par les champions d'arène) et peut en posséder un second, moins fort. Aucun Pokémon Paradoxe. En gras : Méga-Évolution, légendaire ou particularité importante. Les rematchs (équipes légèrement modifiées) seront traités plus tard.

| Membre | Type | Niv. max | Équipe |
|---|---|---|---|
| **Damien** | Ténèbres | 72 | Validée |
| **Spectra** | Spectre | 73 | Validée (2 vs 2) |
| **Glacia** | Glace | 74 | À définir |
| **Aragon** | Dragon | 75 | À définir |
| **Marc** (Champion, élève de Juan) | Eau | 82 | À définir |

### 1. Damien – Ténèbres (niveau max 72)

**Validée • Premier membre du Conseil des 4**

| Pokémon | Niv. | Type(s) | Rôle / Notes |
|---|---|---|---|
| Angoliath | 69 | Ténèbres / Fée | Lead – Farceur + murs |
| Dinglu | 70 | Sol / Ténèbres | Mur + Double hazards |
| Amphinobi | 70 | Eau / Ténèbres | Sweeper Protean |
| Miascarade | 71 | Plante / Ténèbres | Attaquant rapide |
| **Yveltal** | **71** | **Ténèbres / Vol** | **Légendaire** |
| **Absol** | **72** | **Ténèbres** | **Ace – Méga-Absol** |

### 2. Spectra – Spectre (niveau max 73)

**Validée • Deuxième membre • Combat 2 vs 2**

| Pokémon | Niv. | Type(s) | Rôle / Notes |
|---|---|---|---|
| Théffroi | 69 | Plante / Spectre | Très utile en 2 vs 2 |
| Gromagon | 70 | Acier / Spectre | Attaquant rapide (type modifié) |
| Mimiqui | 70 | Spectre / Fée | Mur / Déguisement |
| Ténéfix | 71 | Ténèbres / Spectre | Support / mur (type modifié) |
| **Sylveroy Cavalier d'Effroi** | **72** | **Psy / Spectre** | **Légendaire** |
| **Éctoplasma** | **73** | **Spectre / Poison** | **Ace – Méga-Éctoplasma** |

### 3. Glacia – Glace (niveau max 74)

**À définir • Troisième membre du Conseil des 4**

*Équipe en attente de conception.*

### 4. Aragon – Dragon (niveau max 75)

**À définir • Quatrième membre du Conseil des 4**

*Équipe en attente de conception.*

### 5. Marc – Champion (Eau) (niveau max 82)

**À définir • Champion de la Ligue • Élève de Juan**

*Équipe en attente de conception.*

### Résumé

**Validés :** Damien, Spectra. **Restants :** Glacia, Aragon, Marc.

**Méga-Évolutions introduites :**

- Damien : Méga-Absol.

- Spectra : Méga-Éctoplasma.

**Légendaires :**

- Damien : Yveltal (gros légendaire) et Dinglu (second, moins fort).

- Spectra : Sylveroy Cavalier d'Effroi.

**Particularités :**

- Spectra : combat 2 vs 2.

- Gromagon : type Acier / Spectre (modifié).

- Ténéfix : type Ténèbres / Spectre (modifié).

**Sets :** les sets complets (natures, talents, objets et attaques) sont à prévoir plus tard.

## 12. Courbe de niveaux

| Dresseur                                        | Niveau                                                     |
|-------------------------------------------------|------------------------------------------------------------|
| Félix (Chasseur de Insectes, Forêt Petijour)    | 14                                                         |
| Roxanne                                         | 20                                                         |
| Bastien                                         | 25                                                         |
| Voltère                                         | 32                                                         |
| Adriane                                         | 39                                                         |
| Norman                                          | 43                                                         |
| Alizée                                          | 47                                                         |
| Lévy et Tatia                                   | 60                                                         |
| Juan                                            | 68                                                         |
| Conseil des 4 (Damien, Spectra, Glacia, Aragon) | 72 / 73 / 74 / 75                                          |
| Champion Marc (première visite)                 | 82                                                         |
| Ligue rematch (post-game)                       | Un peu plus élevés (à définir), Champion plafonné à ~93-95 |
| Boss de la team (après la Ligue)                | ~91-93                                                     |
| RED (combat final, le plus dur de la ROM)       | 95-99                                                      |

La progression est plus forte que dans l'original, de +5 niveaux à Roxanne jusqu'à +22 à Juan. Le saut entre Alizée et Lévy et Tatia reproduit la structure d'origine. Les équipes de la Ligue seront légèrement modifiées pour les rematchs (à traiter plus tard).

## 13. Acquis de la ROM actuelle à reporter

| Élément                    | État                                                                                              |
|----------------------------|---------------------------------------------------------------------------------------------------|
| Talents des starters       | Gobou → Absorb Eau, Braségali → Turbo, Arcko → Chlorophylle                                       |
| Évolutions                 | Échanges remplacés (Onix → Steelix par Pierre Peau Métal, Mackogneur au niveau 40)                |
| Évolutions Gen 4 (Phase 1) | 16 évolutions de Pokémon Gen 1-3 déjà prévues                                                     |
| Rival                      | Trois variantes selon le starter                                                                  |
| Bourg-en-Vol               | PNJ pêcheur donnant la Vieille Canne                                                              |
| Zones sauvages             | Bourg-en-Vol, routes 101 et 102, Clémenti-Ville, Bois Clémenti, Grotte Mystérieuse                |
| IA des dresseurs           | CheckBadMove, TryToKO, CheckViability, SetupFirstTurn, PreferStrongestMove, HPAware (Risky évité) |

## 14. Décisions à prendre

| Sujet                      | Question                                                                                                                                                                                                                                                                                                          |
|----------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Organisation               | Décidé : Team Chrono (faction du boss après la scission : Chrono Noir).                                                                                                                                                                                                                                           |
| Boss                       | Décidé : combattu après la Ligue et la scission, niveau ~91-93. Reste à définir son équipe.                                                                                                                                                                                                                       |
| Mentor                     | Quel est son sort final ? Quelle est son équipe exacte ?                                                                                                                                                                                                                                                          |
| Champions                  | Décidé : 3 champions sur 8 adhèrent (Voltère, Alizée, Lévy & Tatia), voir section 9.                                                                                                                                                                                                                              |
| Pokémon des brèches        | Quels Pokémon précis sont capturables pendant l'aventure et lesquels en post-game ?                                                                                                                                                                                                                               |
| **Cadeau du porte-parole** | À définir (pas Riolu, déjà dans l'équipe de Bastien).                                                                                                                                                                                                                                                             |
| **Méga-Évolutions**        | Décidé : toutes les Méga des générations 6 et 7. Celles apparues depuis Légendes Z-A ne sont pas incluses pour l'instant, elles seront ajoutées plus tard si la ROM le permet. Déjà utilisées par les champions : Méga-Démolosse (Adriane), Méga-Lockpin (Norman), Méga-Roucarnage (Alizée), Méga-Laggron (Juan) ; par le Conseil des 4 : Méga-Absol (Damien), Méga-Éctoplasma (Spectra). |
| **Équipes des champions**  | Les 8 champions sont validés (voir section 10). Sets complets à prévoir plus tard.                                                                                                                                                                                                                                |
| **Conseil des 4 et Champion** | Damien et Spectra validés (voir section 11). Restent Glacia, Aragon et Marc. Rematchs et sets à prévoir plus tard. |
| **Failles du post-game**   | Décidé : structure (voir section 8). Les légendaires déjà utilisés par les champions (Sulfura, Meloetta, Ogerpon, Tokopiyon, Fulguris), par le Conseil des 4 (Yveltal, Dinglu, Sylveroy Cavalier d'Effroi) et par RED (Mewtwo, Arceus, Déméteros) sont mis de côté pour les failles. Reste à définir le contenu des failles de légendaires et les boss de faille.                     |
| Espèces Gen 9              | Lesquelles sont disponibles dans la version installée de pokeemerald-expansion ?                                                                                                                                                                                                                                  |

## 15. Journal des décisions

| Date       | Décision                                                                                                                                                                                                                                                       |
|------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 29/11/2026 | Intégrer les Pokémon jusqu'à la Gen 9 pour des équipes plus variées, via pokeemerald-expansion                                                                                                                                                                 |
| 29/11/2026 | Ordre de travail : trame, puis équipes, puis modifications de Pokémon, puis codage                                                                                                                                                                             |
| 29/11/2026 | Trame A inchangée, trame B ajoutée (brèches temporelles, combat contre RED et Celebi après la Ligue)                                                                                                                                                           |
| 29/11/2026 | Organisation inspirée de la Team Plasma : porte-parole sincère, boss manipulateur, scission                                                                                                                                                                    |
| 29/11/2026 | Porte-parole : étranger d'un monde parallèle, mentor du joueur                                                                                                                                                                                                 |
| 29/11/2026 | Pokémon des brèches : quelques-uns en aventure, le reste en post-game                                                                                                                                                                                          |
| 29/11/2026 | RED : combat le plus dur de la ROM, niveaux 95-99                                                                                                                                                                                                              |
| 29/11/2026 | Boss de la team : combattu après la Ligue, niveau ~91-93                                                                                                                                                                                                       |
| 29/11/2026 | Ligue rematch en post-game : niveaux 88 à 96 (Champion ~96)                                                                                                                                                                                                    |
| 29/11/2026 | Nom de l'organisation : Team Chrono (faction du boss après la scission : Chrono Noir)                                                                                                                                                                          |
| 09/12/2026 | Champions adhérents : 3 sur 8 (Voltère, Alizée, Lévy & Tatia), équipes avec 1 ou 2 Pokémon des brèches, intégrés en section 9                                                                                                                                  |
| 09/12/2026 | Ordre du post-game : Ligue, puis scission et boss de team, puis RED qui annonce les failles, combat contre RED une fois les failles vaincues, captures ensuite, rematchs de la Ligue à tout moment                                                             |
| 09/12/2026 | Niveaux de la Ligue (première visite) : Damien 74, Spectra 78, Clacia 82, Aragon 86, Marc 90 ; équipe de la Ligue inchangée aux rematchs                                                                                                                       |
| 09/12/2026 | Rematch de la Ligue : Champion plafonné à ~93-95 (remplace 88-96, Champion ~96)                                                                                                                                                                                |
| 09/12/2026 | Failles du post-game : Paradoxes du passé et du futur, Ultra-Chimères, 2 à 3 failles de légendaires ; Pokémon à vaincre sans capture, boss de faille, puis RED, puis captures                                                                                  |
| 09/12/2026 | Équipes des champions : Roxanne, Bastien, Voltère (équipe mise à jour), Adriane, Alizée et Lévy & Tatia validés ; Norman et Juan à définir ; Adriane utilise la première Méga-Évolution (Méga-Démolosse), combat 2 vs 2 sous le soleil. Intégrés en section 10 |
| 09/12/2026 | Voltère : Élecsprint en fin d'équipe (ace) ; Lévy : Carmadura remplace Métalosse                                                                                                                                                                               |
| 09/12/2026 | Cadeau du porte-parole : Riolu retiré (déjà dans l'équipe de Bastien), Pokémon à définir                                                                                                                                                                       |
| 09/12/2026 | Méga-Évolutions : toutes celles des générations 6 et 7 ; celles apparues depuis Légendes Z-A seront ajoutées plus tard si la ROM le permet (remplace l'objectif « toutes les Méga existantes »)                                                                |
| 11/12/2026 | Équipes des 8 champions toutes validées (Norman et Juan définis, autres équipes mises à jour), intégrées en section 10                                                                                                                                         |
| 11/12/2026 | Méga-Évolutions des champions : Méga-Démolosse (Adriane), Méga-Lockpin (Norman), Méga-Laggron (Juan)                                                                                                                                                           |
| 11/12/2026 | Alizée : Roucarnage ajoute une Méga (Méga-Roucarnage), lead de l'équipe ; Fulguris totémique remplace Démétéros totémique                                                                                                                                      |
| 11/12/2026 | Légendaires déjà utilisés par les champions et par RED : mis de côté pour les failles de légendaires                                                                                                                                                           |
| 11/12/2026 | Modifications de types : Tarinor Roche / Acier, Lovdisc Eau / Fée, Paragruel Eau / Spectre                                                                                                                                                                     |
| 11/12/2026 | Sets complets des champions : à prévoir plus tard                                                                                                                                                                                                              |
| 11/12/2026 | Niveaux de la Ligue (première visite) : Damien 72, Spectra 73, Glacia 74, Aragon 75, Marc 82 (remplacent 74 / 78 / 82 / 86 et 90) ; nom Glacia conservé |
| 11/12/2026 | Équipes de Damien et Spectra validées (section 11) ; Glacia, Aragon et Marc à définir |
| 11/12/2026 | Règle du Conseil des 4 : chaque membre a une Méga, un gros légendaire et peut en avoir un second moins fort ; aucun Pokémon Paradoxe |
| 11/12/2026 | Rematchs de la Ligue : équipes légèrement modifiées, à traiter plus tard (remplace « équipe inchangée ») |
