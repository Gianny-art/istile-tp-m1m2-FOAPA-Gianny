# Analyse du projet ISTILE

## Périmètre et fonctionnement général

Ce document explique les fichiers du projet, en suivant leurs lignes et leurs blocs fonctionnels. Les lignes vides servent uniquement à séparer les parties et améliorer la lisibilité.

Le projet contient deux parties qui ne sont pas encore reliées :

1. Une page d’annuaire statique (`index.html` et `style.css`). Les six profils sont écrits directement dans le HTML.
2. Un programme Node.js (`src/main.js`) qui lit le JSON, exécute des transformations et appelle DummyJSON.

`package.json` lance uniquement le programme Node.js. La page HTML ne charge aucun fichier JavaScript : le champ de recherche et son bouton sont donc visuels, sans recherche fonctionnelle.

L’image `assets/istile-logo.webp` est un fichier binaire : elle n’a pas de lignes de texte à commenter. Elle sert de logo et de favicon.

## `package.json` — configuration Node.js

| Ligne | Rôle |
|---:|---|
| 1 | Ouvre l’objet JSON de configuration. |
| 2 | Donne au projet son nom npm. |
| 3 | Indique la version du projet. |
| 4 | Marque le paquet comme privé, donc non destiné à être publié sur npm. |
| 5 | Active le format de modules JavaScript ES (`import`/`export`) et le `await` au niveau supérieur. |
| 6 | Définit `npm start` comme commande lançant `node src/main.js`. |
| 7 | Ferme l’objet JSON. |

Il n’y a pas de dépendance npm déclarée : le code utilise Node.js et `fetch` natifs.

## `README.md` — présentation et lancement

| Ligne | Rôle |
|---:|---|
| 1 | Titre du dépôt/projet. |
| 2 | Nom de l’auteur indiqué dans le projet. |
| 3 | Ligne vide de séparation. |
| 4 | Résume le mini-annuaire, les données JSON, les transformations et les appels asynchrones à DummyJSON. |
| 5 | Ligne vide de séparation. |
| 6 | Titre de la section consacrée au lancement. |
| 7 | Ligne vide. |
| 8 | Ouvre un bloc de commande annoncé comme Bash. |
| 9 | Commande de démarrage : `npm start`. |
| 10 | Ferme le bloc de commande. |
| 11 | Ligne vide. |
| 12 | Décrit les trois scénarios réseau affichés par le programme : succès, utilisateur absent et erreur réseau. |

## `.gitignore` — fichiers exclus de Git

| Ligne | Rôle |
|---:|---|
| 1 | Ignore le fichier `.env`, qui peut contenir des variables locales ou des secrets. |
| 2 | Ignore les variantes `.env.*` (par exemple `.env.local`). |
| 3 | Ligne vide de séparation. |
| 4 | Ignore les dépendances installées dans `node_modules`. |
| 5 | Ignore les fichiers de compilation/construction dans `dist`. |

## `src/main.js` — point d’entrée et démonstration

| Ligne | Rôle |
|---:|---|
| 1 | Importe la fonction Node.js asynchrone de lecture de fichiers. |
| 2 | Importe les deux fonctions d’accès à l’API du module `charger.js`. |
| 3 | Commence l’import groupé depuis `etudiants.js`. |
| 4 | Importe le filtre des étudiants ayant au moins 10/20. |
| 5 | Importe le classement par note décroissante. |
| 6 | Importe le comptage des étudiants par filière. |
| 7 | Importe la mise à jour immuable d’une note. |
| 8 | Importe le calcul de la moyenne générale. |
| 9 | Importe le calcul des moyennes par filière. |
| 10 | Importe le formatage des noms. |
| 11 | Termine l’import des fonctions étudiantes. |
| 12 | Ligne vide séparant les imports de la lecture des données. |
| 13 | Déclare `contenu` et commence la lecture du JSON. |
| 14 | Construit l’URL du fichier de données par rapport au module courant, pas au dossier de lancement. |
| 15 | Demande une lecture en texte UTF-8. |
| 16 | Ferme l’appel à `readFile`. |
| 17 | Parse le texte JSON et crée le tableau `etudiants`. |
| 18 | Ligne vide séparant le chargement des calculs. |
| 19 | Affiche la moyenne générale. |
| 20 | Affiche la liste des étudiants admis. |
| 21 | Affiche les noms formatés. |
| 22 | Affiche les effectifs par filière. |
| 23 | Affiche les moyennes par filière. |
| 24 | Ligne vide séparant les statistiques du classement. |
| 25 | Extrait l’identifiant et la note du premier étudiant et les stocke sous des noms explicites. |
| 26 | Calcule un classement par note. L’implémentation trie une copie, préservant l’ordre original. |
| 27 | Affiche le classement calculé. |
| 28 | Commence l’affichage de la preuve que le tri ne modifie pas les données sources. |
| 29 | Montre la note avant/après et compare la note de l’étudiant original à sa valeur initiale. |
| 30 | Termine cet affichage. |
| 31 | Ligne vide séparant le test de classement du test de mise à jour. |
| 32 | Calcule une nouvelle note en ajoutant un point à la note initiale. |
| 33 | Produit une nouvelle liste avec cette note mise à jour. |
| 34 | Recherche l’étudiant dans le tableau original. |
| 35 | Recherche l’étudiant correspondant dans le nouveau tableau. |
| 36 | Ligne vide. |
| 37 | Affiche la liste après mise à jour. |
| 38 | Commence l’affichage de vérifications sur la mise à jour. |
| 39 | Affiche si l’objet a été remplacé, si l’ancienne note reste conservée et quelle est la nouvelle note. |
| 40 | Termine cet affichage. |
| 41 | Ligne vide avant les appels HTTP. |
| 42 | Affiche le titre « Partie E » précédé d’un saut de ligne. |
| 43 | Ligne vide. |
| 44 | Attend le chargement de trois utilisateurs depuis l’API. |
| 45 | Affiche la réponse de chargement. |
| 46 | Ligne vide. |
| 47 | Demande l’utilisateur d’identifiant `99999`, cas prévu comme utilisateur inexistant. |
| 48 | Affiche le résultat, qui est `null` si le serveur renvoie 404. |
| 49 | Ligne vide. |
| 50 | Commence un second appel de recherche d’utilisateur pour tester une panne réseau. |
| 51 | Indique l’identifiant demandé. |
| 52 | Passe un hôte volontairement invalide pour déclencher l’erreur réseau. |
| 53 | Termine l’appel. |
| 54 | Affiche le résultat du scénario d’erreur réseau, normalement `null` après traitement dans `charger.js`. |

La ligne 25 suppose que le tableau contient au moins un étudiant. Avec une liste vide, l’accès à `etudiants[0]` ne permettrait pas d’extraire `id` et `note`.

## `src/etudiants.js` — transformations des données étudiantes

| Ligne(s) | Rôle |
|---:|---|
| 1 | Définit un utilitaire privé qui arrondit une valeur à deux décimales en la convertissant en nombre. |
| 2 | Séparation visuelle. |
| 3 | Déclare et exporte le calcul de moyenne générale. |
| 4 | Additionne les propriétés `note` avec `reduce`. |
| 5 | Divise la somme par le nombre d’étudiants, puis arrondit. Une liste vide donnerait `NaN`. |
| 6 | Ferme la fonction. |
| 7 | Séparation. |
| 8 | Déclare et exporte le filtre des étudiants admis. |
| 9 | Renvoie les éléments dont la note est supérieure ou égale à 10. |
| 10 | Ferme la fonction. |
| 11 | Séparation. |
| 12 | Déclare et exporte le formatage des noms. |
| 13 | Transforme chaque étudiant en texte « NOM Prénom » ; le nom est mis en majuscules selon les règles françaises. |
| 14 | Ferme la fonction. |
| 15 | Séparation. |
| 16 | Déclare le comptage par filière. |
| 17 | Parcourt les étudiants et accumule les comptes dans un objet. |
| 18 | Incrémente le compte de la filière courante ; `?? 0` initialise une filière absente à zéro. |
| 19 | Renvoie l’accumulateur à l’itération suivante. |
| 20 | Initialise l’accumulateur à un objet vide et termine `reduce`. |
| 21 | Ferme la fonction. |
| 22 | Séparation. |
| 23 | Déclare le calcul des moyennes par filière. |
| 24 | Regroupe les notes en parcourant la liste. |
| 25 | Récupère les totaux de la filière, ou crée un groupe initial avec somme et effectif à zéro. |
| 26 | Commence le remplacement de l’état du groupe courant. |
| 27 | Ajoute la note courante à la somme du groupe. |
| 28 | Incrémente le nombre d’étudiants de ce groupe. |
| 29 | Termine l’objet groupe. |
| 30 | Retourne l’accumulateur à `reduce`. |
| 31 | Initialise l’accumulateur à `{}` et termine la réduction. |
| 32 | Séparation entre agrégation et calcul des moyennes. |
| 33 | Convertit l’objet des totaux en paires clé/valeur pour les transformer. |
| 34 | Parcourt les paires et extrait filière, somme et effectif. |
| 35 | Place le nom de la filière dans le résultat. |
| 36 | Calcule et arrondit la moyenne de cette filière. |
| 37 | Termine la paire renvoyée par `map`. |
| 38 | Reconstruit un objet à partir des paires et ferme la fonction. |
| 39 | Ferme la fonction `moyenneParFiliere`. |
| 40 | Séparation. |
| 41 | Déclare le classement par note. |
| 42 | Copie le tableau avec `[...liste]`, puis le trie en ordre décroissant sans trier le tableau d’origine. |
| 43 | Ferme la fonction. |
| 44 | Séparation. |
| 45 | Déclare la mise à jour d’une note par identifiant. |
| 46 | Crée un nouveau tableau avec `map`. |
| 47 | Pour l’identifiant recherché, crée un nouvel objet contenant les propriétés existantes et la nouvelle note ; sinon garde l’objet tel quel. |
| 48 | Ferme `map` et retourne son résultat. |
| 49 | Ferme la fonction. |

## `src/charger.js` — appels à DummyJSON

| Ligne(s) | Rôle |
|---:|---|
| 1 | Définit l’URL de base de l’API distante. |
| 2 | Séparation. |
| 3 | Déclare un utilitaire privé pour construire une URL depuis un chemin et une base. |
| 4 | Supprime les `/` terminaux de la base, en ajoute un, puis construit une URL absolue. |
| 5 | Ferme l’utilitaire. |
| 6 | Séparation. |
| 7 | Déclare et exporte le chargement d’une liste d’utilisateurs. |
| 8 | Valeur par défaut : cinq utilisateurs. |
| 9 | Valeur par défaut : l’API officielle DummyJSON. Le paramètre peut être remplacé pour les tests. |
| 10 | Ouvre le corps de la fonction. |
| 11 | Commence le bloc de gestion des erreurs. |
| 12 | Construit l’URL `/users`. |
| 13 | Ajoute le paramètre de requête `limit`. |
| 14 | Ligne vide. |
| 15 | Envoie la requête HTTP avec `fetch` et attend la réponse. |
| 16 | Vérifie si le statut HTTP indique une réussite. |
| 17 | Transforme une réponse HTTP non réussie en exception avec son statut. |
| 18 | Ferme la condition. |
| 19 | Ligne vide. |
| 20 | Lit le JSON et en extrait le tableau `users`. |
| 21 | Transforme chaque utilisateur en un objet au format local. |
| 22 | Copie l’identifiant. |
| 23 | Renomme `firstName` en `prenom`. |
| 24 | Renomme `lastName` en `nom`. |
| 25 | Copie l’adresse e-mail. |
| 26 | Termine l’objet retourné pour chaque utilisateur. |
| 27 | Commence la gestion des erreurs réseau, HTTP ou de parsing. |
| 28 | Commence la journalisation explicite de l’erreur. |
| 29 | Message indiquant que la liste n’a pas pu être chargée. |
| 30 | Ajoute le message de l’exception. |
| 31 | Termine `console.error`. |
| 32 | Retourne un tableau vide en cas d’échec. |
| 33 | Ferme le `catch`. |
| 34 | Ferme la fonction de chargement de liste. |
| 35 | Séparation. |
| 36 | Déclare et exporte le chargement d’un utilisateur unique. |
| 37 | Reçoit l’identifiant demandé. |
| 38 | Utilise DummyJSON par défaut, avec possibilité de fournir une autre base. |
| 39 | Ouvre le corps de la fonction. |
| 40 | Commence le bloc de gestion d’erreur. |
| 41 | Envoie la requête à `/users/{id}`. |
| 42 | Ligne vide. |
| 43 | Traite explicitement le statut 404. |
| 44 | Journalise que l’utilisateur n’existe pas. |
| 45 | Renvoie `null` pour ce cas métier. |
| 46 | Ferme la condition 404. |
| 47 | Ligne vide. |
| 48 | Vérifie les autres statuts non réussis. |
| 49 | Transforme un statut d’échec en exception. |
| 50 | Ferme la condition. |
| 51 | Ligne vide. |
| 52 | Commence la lecture du JSON et renomme `id` en `identifiant`. |
| 53 | Attend et termine la lecture du corps JSON. |
| 54 | Commence l’objet local retourné. |
| 55 | Copie l’identifiant. |
| 56 | Renomme le prénom de l’API en `prenom`. |
| 57 | Renomme le nom de l’API en `nom`. |
| 58 | Copie l’e-mail. |
| 59 | Termine l’objet retourné. |
| 60 | Commence le traitement d’une erreur réseau, HTTP ou JSON. |
| 61 | Commence la journalisation de l’échec. |
| 62 | Identifie dans le message l’utilisateur concerné. |
| 63 | Ajoute le détail de l’exception. |
| 64 | Termine la journalisation. |
| 65 | Renvoie `null` après l’échec. |
| 66 | Ferme le `catch`. |
| 67 | Ferme la fonction. |

`chargerUtilisateurs` distingue un succès (tableau d’objets convertis) d’un échec (tableau vide). `chargerUtilisateur` distingue le 404 des autres exceptions dans les journaux, mais renvoie `null` pour les deux catégories.

## `data/etudiants.json` — les 20 fiches

Le fichier est un tableau JSON. La ligne 1 ouvre le tableau et la ligne 182 le ferme. Chaque fiche occupe neuf lignes : une accolade ouvrante, sept propriétés, puis une accolade fermante. Les virgules entre fiches indiquent qu’un autre objet suit.

Dans chaque fiche, les lignes de propriétés ont le même sens : `id` est l’identifiant, `prenom` et `nom` sont les noms, `email` est l’adresse, `filiere` est le cursus, `niveau` est l’année et `note` est la note numérique.

| Lignes | Contenu spécifique de la fiche |
|---:|---|
| 2–10 | ID 1 : Aïcha Ngo, Informatique, L3, note 14. |
| 11–19 | ID 2 : Paul Tchinda, Réseaux, L3, note 9. |
| 20–28 | ID 3 : Marie Fotso, Génie logiciel, L3, note 16. |
| 29–37 | ID 4 : Christelle Nkou, Informatique, L3, note 11,5. |
| 38–46 | ID 5 : Brice Essomba, Réseaux, L3, note 7,5. |
| 47–55 | ID 6 : Linda Mvondo, Génie logiciel, L3, note 13. |
| 56–64 | ID 7 : Rodrigue Kamga, Informatique, L3, note 10. |
| 65–73 | ID 8 : Sandrine Atangana, Réseaux, L3, note 15,5. |
| 74–82 | ID 9 : Hervé Tagne, Génie logiciel, L3, note 8. |
| 83–91 | ID 10 : Nadège Biyong, Informatique, L3, note 17. |
| 92–100 | ID 11 : Patrick Owona, Réseaux, L3, note 12. |
| 101–109 | ID 12 : Estelle Djomo, Génie logiciel, L3, note 9,5. |
| 110–118 | ID 13 : Ulrich Nana, Informatique, L3, note 6. |
| 119–127 | ID 14 : Carine Abena, Réseaux, L3, note 14,5. |
| 128–136 | ID 15 : Yannick Ewane, Génie logiciel, L3, note 10. |
| 137–145 | ID 16 : Mireille Tamba, Informatique, L3, note 12,5. |
| 146–154 | ID 17 : Cédric Mbida, Réseaux, L3, note 5. |
| 155–163 | ID 18 : Flora Ndzie, Génie logiciel, L3, note 18. |
| 164–172 | ID 19 : Armand Kenfack, Informatique, L3, note 9. |
| 173–181 | ID 20 : Joëlle Mekongo, Réseaux, L3, note 13,5. |
| 182 | Ferme le tableau JSON. |

La structure est homogène et exploitable par les fonctions de `src/etudiants.js`. La page HTML ne lit toutefois pas ce fichier ; ses six profils sont recopiés statiquement.

## `outils/simulerFetch.js` — fausse API locale optionnelle

| Ligne(s) | Rôle |
|---:|---|
| 1–4 | Commentaires : indiquent de n’utiliser le simulateur qu’en absence d’Internet, donnent les deux lignes d’activation à ajouter, et précisent qu’il renvoie des données de démonstration. |
| 5 | Tableau de huit prénoms de démonstration. |
| 6 | Tableau de huit noms de démonstration. |
| 7–10 | Fonction `fabriquer(id)` : construit un utilisateur, choisit prénom et nom en répétant les huit valeurs avec le modulo, génère l’e-mail, puis ferme l’objet. |
| 11 | Fonction `reponse` : fabrique un objet similaire à une réponse `fetch`, avec `ok`, `status` et une méthode asynchrone `json()`. |
| 12 | Ligne vide. |
| 13 | Déclare et exporte le remplacement simulé de `fetch`. |
| 14 | Convertit l’argument en objet `URL` pour examiner hôte, chemin et paramètres. |
| 15 | Retourne une promesse et programme la réponse avec `setTimeout`. |
| 16 | Si l’hôte contient `invalide`, rejette la promesse comme une erreur réseau. |
| 17 | Cherche un chemin correspondant exactement à `/users/{nombre}`. |
| 18 | Commence le cas d’une recherche d’utilisateur par ID. |
| 19 | Convertit l’ID extrait en nombre. |
| 20 | Renvoie 404 au-delà de l’ID 208, sinon 200 avec un utilisateur fabriqué. |
| 21 | Termine le cas d’utilisateur unique. |
| 22 | Commence le cas de la liste `/users`. |
| 23 | Lit `limit`, ou choisit 30 si le paramètre est absent. |
| 24 | Fabrique la liste en limitant le nombre d’utilisateurs à 208. |
| 25 | Renvoie une réponse 200 contenant la liste et les métadonnées de pagination simulées. |
| 26 | Termine le cas de liste. |
| 27 | Renvoie 404 pour tout autre chemin. |
| 28 | Ferme le délai et la promesse ; ajoute un délai fixe de 150 ms aux réponses. |
| 29 | Ferme la fonction. |

Ce simulateur n’est pas activé automatiquement : `main.js` n’importe pas ce module. Pour l’utiliser, il faudrait affecter `simulerFetch` à `globalThis.fetch` avant les appels API.

## `index.html` — structure et contenu de la page

Les descriptions ci-dessous suivent les blocs de lignes ; les lignes vides séparent les régions du document.

| Lignes | Rôle |
|---:|---|
| 1–2 | Déclare un document HTML5 et ouvre le document avec le français comme langue. |
| 3–10 | En-tête technique : encodage UTF-8, adaptation à la largeur de l’écran, description pour les moteurs de recherche, titre de l’onglet, favicon WebP, feuille CSS, puis fermeture de `head`. |
| 11 | Ouvre le corps visible de la page. |
| 12–22 | En-tête du site : conteneur de largeur commune, lien de marque vers la section recherche, logo décoratif, nom de l’annuaire et indication L3. Le `alt=""` du logo signifie qu’il est décoratif ; le lien a son propre libellé accessible. |
| 23–45 | Navigation principale avec trois ancres internes. Chaque lien contient une icône SVG décorative et un libellé visible : Recherche, Étudiants, Contact. Les attributs ARIA masquent les SVG aux lecteurs d’écran. |
| 46–47 | Ferme les conteneurs de navigation et d’en-tête. |
| 49 | Ouvre le contenu principal et le conteneur de mise en page. |
| 50–68 | Section héro/recherche. Le titre et le texte présentent l’annuaire ; trois statistiques affichent le nombre d’étudiants, de filières et le niveau. `aria-labelledby` associe la section à son titre. |
| 70–73 | Panneau de recherche : intitulé, question et texte d’aide. |
| 74–75 | Ouvre un formulaire de recherche et associe le libellé « Nom ou prénom » à l’entrée. `role="search"` annonce sa fonction. |
| 76–82 | Zone de contrôle : champ de recherche avec identifiant, nom et exemple de saisie. Les lignes intermédiaires définissent les attributs du champ. |
| 83 | Bouton de recherche de type `button`. Il ne soumet pas le formulaire et, faute de JavaScript, n’exécute pas de recherche. |
| 84–87 | Ferme la zone de contrôle, le formulaire, le panneau et la section héro. |
| 89–97 | Début de la section Étudiants : titre, texte de contexte et indicateur annonçant six profils visibles. |
| 98 | Ouvre la grille de cartes étudiants. |
| 99–114 | Carte 1 : Aïcha Ngo, avatar initiales AN, statut L3, note 14/20 et filière Informatique. Les balises `data` exposent la valeur numérique de la note. |
| 115–130 | Carte 2 : Paul Tchinda, initiales PT, L3, note 9/20, Réseaux. |
| 131–146 | Carte 3 : Marie Fotso, initiales MF, L3, note 16/20, Génie logiciel. |
| 147–162 | Carte 4 : Christelle Nkou, initiales CN, L3, note 11,5/20, Informatique. |
| 163–178 | Carte 5 : Brice Essomba, initiales BE, L3, note 7,5/20, Réseaux. |
| 179–194 | Carte 6 : Linda Mvondo, initiales LM, L3, note 13/20, Génie logiciel. |
| 195–196 | Ferme la grille et la section étudiants. |
| 198–203 | Section contact : titre, phrase d’accroche et texte expliquant comment joindre le secrétariat. |
| 204–210 | Lien `mailto:` qui ouvre le logiciel de courrier avec l’adresse contact. L’icône SVG est décorative ; l’adresse reste lisible dans le texte. |
| 211–212 | Ferme la section Contact et le contenu principal. |
| 214–219 | Pied de page : nom de l’établissement, description courte et lien de retour vers la section de recherche. |
| 220–221 | Ferme le corps et le document HTML. |

## `style.css` — présentation de la page

Les sélecteurs ci-dessous correspondent aux blocs CSS. Dans chaque bloc, les déclarations définissent les propriétés visibles ; les accolades ouvrent/ferment le bloc et les lignes vides ne changent pas le rendu.

### Variables, base et accessibilité

| Lignes | Rôle |
|---:|---|
| 1–11 | `:root` définit le thème clair et les variables réutilisées : couleurs bleue, rouge, verte, texte, texte secondaire, fond, bordure et largeur maximale du contenu. |
| 13–15 | Applique `box-sizing: border-box` à tous les éléments, afin que largeur et hauteur incluent bordures et padding. |
| 17–20 | Rend le défilement doux et ajoute un espace en haut lors d’un accès aux ancres. |
| 22–30 | Style général du `body` : largeur minimale mobile, suppression de la marge navigateur, couleurs de thème, police système, taille et interligne. |
| 32–35 | Définit la couleur et le décalage du soulignement des liens. |
| 37–39 | Change la couleur des liens au survol. |
| 41–46 | Ajoute un contour visible au clavier pour liens, champs et boutons ; l’offset l’écarte du contrôle. |
| 48–51 | `.container` limite la largeur, garde une marge intérieure latérale et centre le contenu. |

### En-tête, logo et navigation

| Lignes | Rôle |
|---:|---|
| 53–58 | `.site-header` positionne l’en-tête au-dessus des contenus, ajoute une bordure basse et un fond blanc. |
| 60–66 | `.header-content` utilise Flexbox, centre verticalement les éléments, les espace et fixe une hauteur minimale. |
| 68–75 | `.brand-lockup` aligne logo et texte, empêche le contenu de déborder et retire le soulignement. |
| 77–79 | Conserve la couleur du lien de marque au survol. |
| 81–92 | `.brand-logo` crée un cadre circulaire, masque le débordement, centre le contenu et ajoute bordure, fond et ombre. |
| 94–101 | L’image du logo remplit le cercle avec `object-fit`; `object-position` et `clip-path` recadrent la moitié supérieure. |
| 103–107 | Organise le texte de marque en grille et règle son interligne. |
| 109–114 | Donne au titre de marque sa couleur, sa taille et son poids. |
| 116–120 | Style du sous-titre de marque : marge haute, gris et petite taille. |
| 122–126 | Aligne les éléments de navigation horizontalement avec un espacement. |
| 128–140 | Présente les liens de navigation en ligne, avec hauteur, alignement, espacement, padding, couleur et typographie. Ajoute une transition douce. |
| 142–145 | Met un fond bleu pâle et une couleur bleue au lien de navigation survolé. |
| 147–157 | Style partagé des SVG de navigation et de contact : dimensions fixes, pas de rétrécissement, pas de remplissage, contour hérité de la couleur du texte et extrémités/jonctions arrondies. |

### Sections héro et recherche

| Lignes | Rôle |
|---:|---|
| 159–162 | Donne aux sections une marge verticale et une marge de défilement pour les ancres. |
| 164–179 | `.search-hero` est une grille à une colonne par défaut. Définit hauteur, alignement, espacement, padding, coins arrondis, plusieurs dégradés, ombre et texte blanc. |
| 181–183 | Limite la largeur du texte de présentation. |
| 185–192 | Définit le style générique des petits surtitres : marges, couleur, taille, graisse, espacement des lettres et capitales. |
| 194–196 | Rend le surtitre de la zone héro plus clair pour rester lisible sur le fond bleu. |
| 198–204 | Règle la largeur, la marge, la taille responsive, le crénage et l’interligne du grand titre. |
| 206–211 | Style du paragraphe du héro sauf éventuel surtitre : largeur, marge, blanc légèrement transparent et taille. |
| 213–218 | Aligne les statistiques, permet le retour à la ligne et règle leur espacement. |
| 220–228 | Présente chaque statistique en petite grille avec largeur, padding, bordure translucide, arrondi et fond translucide. |
| 230–232 | Agrandit les chiffres importants des statistiques. |
| 234–237 | Atténue et réduit le libellé des statistiques. |
| 239–246 | `.search-panel` crée une carte blanche avec padding responsive, bordure, arrondi, ombre et texte sombre. |
| 248–255 | Style le libellé du panneau en vert, petit, gras et en capitales. |
| 257–262 | Style le titre du panneau : marges supprimées, couleur bleue, taille et interligne. |
| 264–268 | Définit l’espacement et la couleur du texte d’aide du panneau. |
| 270–275 | Affiche le label du champ sur sa propre ligne et le met en évidence. |
| 277–280 | Organise le champ et le bouton dans une grille avec un espacement. |
| 282–292 | Style du champ : dimensions, padding, bordure, arrondi, fond, texte et police héritée. |
| 294–296 | Couleur du texte indicatif du champ. |
| 298–309 | Style du bouton : hauteur, padding, absence de bordure, couleur, curseur, police et transition. |
| 311–314 | Au survol, le bouton monte légèrement et adopte un bleu plus foncé. |

### Cartes des étudiants et contact

| Lignes | Rôle |
|---:|---|
| 316–322 | Aligne l’en-tête de la section étudiants au bas, espace ses côtés et règle ses marges. |
| 325–327 | Réduit la marge basse des surtitres dans les blocs étudiant et contact. |
| 330–336 | Style commun aux titres Étudiants et Contact : marge nulle, bleu, taille responsive, crénage et interligne. |
| 338–341 | Style le dernier paragraphe du titre étudiant avec marge et couleur secondaire. |
| 343–352 | Présente le compteur de profils sous forme de badge arrondi, bordé et discret. |
| 354–358 | Grille des cartes en une colonne par défaut avec espacement. |
| 360–370 | Carte étudiant : positionnement, protection contre débordement, padding, bordure, arrondi, fond dégradé et ombre. Définit également les transitions d’interaction. |
| 372–378 | Pseudo-élément décoratif étroit sur le bord gauche de chaque carte, avec dégradé et contenu vide requis par CSS. |
| 380–384 | Au survol, la carte se soulève et reçoit une bordure et une ombre plus visibles. |
| 386–391 | Organise avatar, identité et note en trois colonnes ; les éléments sont centrés et espacés. |
| 393–404 | Avatar rond : dimensions, centrage en grille, bordure, fond dégradé et initiales bleues en gras. |
| 406–408 | Empêche la zone d’identité de forcer une largeur minimale excessive dans la grille. |
| 410–416 | Empêche le nom de déborder et définit sa marge, couleur, taille et interligne. |
| 418–423 | Affiche le statut sous le nom, avec marge et typographie secondaire. |
| 425–434 | Présente la note en petite grille centrée avec largeur minimale, padding, fond vert pâle, couleur et interligne. |
| 436–440 | Style le libellé « Note » en petit et en capitales. |
| 442–446 | Ajoute un petit espace au-dessus de la valeur numérique et la met en gras. |
| 448–451 | Réduit la taille et le poids du `/20`. |
| 453–461 | Aligne les détails de filière et ajoute un séparateur supérieur et de l’espace. |
| 463–466 | Style du terme de description « Filière ». |
| 468–477 | Retire la marge native de `dd`, ajoute padding, badge coloré et alignement du texte à droite. |
| 479–489 | Crée le panneau Contact en flex, espace ses éléments, ajoute marge/padding, bordure, arrondi et fond dégradé. |
| 491–493 | Réduit la taille du titre du bloc Contact. |
| 495–499 | Limite la largeur et règle l’apparence du texte descriptif de contact. |
| 501–515 | Affiche le lien e-mail comme bouton flex vert, avec dimensions, alignement, espacement, padding et transitions. |
| 517–521 | Au survol du bouton e-mail, le soulève et assombrit son fond en conservant le texte blanc. |

### Pied de page et adaptations responsive

| Lignes | Rôle |
|---:|---|
| 523–526 | Ajoute une bordure supérieure et un fond blanc au pied de page. |
| 528–534 | Aligne les éléments du pied de page, fixe sa hauteur minimale et répartit les éléments. |
| 536–540 | Style du texte du pied de page en gris et petite taille. |
| 542–545 | Met en évidence « ISTILE » en bleu et en gras. |
| 547–551 | Réduit le lien de pied de page, le met en gras et enlève son soulignement. |
| 553–566 | À partir de 640 px, affiche deux colonnes de cartes, place champ et bouton de recherche sur une rangée et ajuste le padding du bouton. |
| 568–576 | À partir de 1024 px, place héro et panneau de recherche côte à côte et passe la grille étudiants à trois colonnes. |
| 578–614 | Jusqu’à 639 px : réserve de la place pour la navigation fixée en bas, réduit l’en-tête/logo/textes, puis transforme la navigation en barre inférieure fixe avec fond translucide et flou. |
| 616–624 | Dans la barre mobile, dispose les liens verticalement, centre leurs éléments et adapte dimensions et typographie. |
| 626–629 | Agrandit légèrement les icônes de navigation mobile. |
| 631–633 | Réduit les marges des sections sur téléphone. |
| 635–640 | Réorganise le héro sur une colonne et ajuste espacements, padding et arrondis pour le petit écran. |
| 642–645 | Ajuste la largeur et la taille responsive du titre héro sur mobile. |
| 647–650 | Réduit l’espace et la taille du texte descriptif du héro. |
| 652–655 | Resserre les statistiques sur mobile. |
| 657–660 | Réduit padding et largeur minimale des blocs statistiques. |
| 662–664 | Réduit le padding du panneau de recherche. |
| 666–669 | Aligne l’en-tête étudiants en haut et réduit ses marges. |
| 671–675 | Réduit le badge du nombre de profils sur mobile. |
| 677–679 | Réduit le padding des cartes étudiants. |
| 681–686 | Empile verticalement les éléments du contact sur mobile et règle leur espacement/marges. |
| 688–690 | Aligne le bouton contact au début de la colonne. |
| 692–695 | Réduit la hauteur minimale du conteneur de pied de page. |
| 697–712 | Jusqu’à 360 px, empile l’en-tête étudiants et réduit la grille supérieure des cartes ainsi que les avatars. |
| 714–721 | Pour les utilisateurs qui demandent une réduction des animations, neutralise le défilement doux et rend les transitions quasi instantanées. |

## `reponses.md` — réponses à l’exercice HTTP

| Ligne(s) | Rôle |
|---:|---|
| 1 | Titre de la partie C consacrée aux requêtes HTTP. |
| 2 | Ligne vide. |
| 3 | Question/réponse 1 : décrit la requête GET `/users/1`, le statut 200, le type JSON et deux propriétés de la réponse. |
| 4 | Ligne vide. |
| 5 | Question/réponse 2 : interprète le 404 de `/users/99999` et propose un message utilisateur explicite. |
| 6 | Ligne vide. |
| 7 | Introduit la question 3. |
| 8 | Réponse 3a : exemple d’interaction côté client, affichage d’erreur sous un champ. |
| 9 | Réponse 3b : exemple côté serveur, persistance d’une note. |
| 10 | Réponse 3c : vérification sécurisée du mot de passe côté serveur. |
| 11 | Réponse 3d : changement de couleur d’un bouton côté client. |
| 12 | Réponse 3e : vérification des droits avant une modification côté serveur. |
| 13 | Introduit la question 4 sur les statuts HTTP. |
| 14–17 | Décrit les réactions attendues pour 201, 401, 404 et 500 : confirmation, authentification, ressource manquante et erreur générique avec possibilité de réessayer. |

## `versions.txt` — environnement consigné

| Ligne(s) | Rôle |
|---:|---|
| 1 | En-tête annonçant la liste des versions utilisées. |
| 2 | Ligne vide. |
| 3 | Version de Node.js consignée : 24.22.1. |
| 4 | Version de npm consignée : 11.19.1. |
| 5 | Version de Git consignée pour Windows. |
| 6–9 | Lignes vides qui séparent le résumé des commandes copiées du terminal. |
| 10 | Invite de terminal et commande `node -v`. |
| 11 | Résultat de Node.js. |
| 12 | Ligne vide. |
| 13 | Invite de terminal et commande `npm -v`. |
| 14 | Résultat de npm. |
| 15 | Ligne vide. |
| 16 | Invite de terminal et commande `git --version`. |
| 17 | Résultat de Git. |

## `assets/istile-logo.webp`

Image WebP utilisée à la fois comme logo dans l’en-tête et comme favicon. Comme il s’agit d’un fichier binaire et non d’un fichier source textuel, une analyse ligne par ligne ne s’applique pas.

## Synthèse

- Les transformations des tableaux sont séparées des appels HTTP et sont testées/démontrées depuis `main.js`.
- Les transformations de classement et de mise à jour préservent les données source grâce à la copie de tableau et à la création d’un nouvel objet.
- L’API distante est utilisée directement ; une erreur réseau est capturée et journalisée.
- La page HTML et le script Node n’ont pas encore de lien : les profils affichés dans le navigateur ne sont pas chargés depuis le JSON et la recherche n’est pas active.
- Le simulateur `simulerFetch.js` est disponible, mais n’est pas branché par défaut.
