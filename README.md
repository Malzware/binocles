# Binocles

Site web mobile de **Binocles**, opticien indépendant et cabinet d’ophtalmologie à Metz (entreprise fictive).
Projet de cours « Développement du site mobile » : HTML, CSS, JavaScript et Bootstrap 5.

- **Site en ligne** : https://malzware.github.io/binocles/
- **Code source** : https://github.com/Malzware/binocles
- **Maquettes et wireframes** : dossier [`docs/wireframes/`](docs/wireframes/) (export de la maquette Figma)

## L’équipe

| Membre | Rôle fictif |
|---|---|
| Victor Briaux | Directeur et fondateur |
| Enzo Mauricio | Opticien-lunetier |
| Quentin Chudeau | Ophtalmologiste |
| George Kitoka Mokemba | Directeur artistique |

## Pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Hero avec vidéo de campagne en fond, nouveautés, bannière ophtalmologie |
| Lunettes | `lunettes.html` | 46 modèles (323 coloris), gamme choisie dans le sous-menu (soleil, vue, nouveautés), tri par prix |
| Fiche produit | `produit.html?id=…&coloris=…` | Photos (carrousel sur mobile), coloris, panier, détails en accordéon |
| Ophtalmologie | `ophtalmologie.html` | Présentation du cabinet |
| Rendez-vous | `rendez-vous.html` | Formulaire de prise de rendez-vous au cabinet |
| Équipe | `equipe.html` | Les 4 membres (bio au survol), notre histoire |
| Contact | `contact.html` | Formulaire, coordonnées, horaires, carte Google Maps |
| Informations légales | `mentions-legales.html` | Mentions, conditions, confidentialité, livraison |

## Fonctionnalités

**Navigation** (toutes les pages)
- Barre fixe équilibrée (3 liens à gauche : Lunettes, Ophtalmologie, Rendez-vous ; logo au centre ; 3 accès à droite : Équipe, Contact, Panier), sous-menu « Lunettes » déroulant au survol sur desktop, menu plein écran (offcanvas) sur mobile.
- Survol des liens de l’en-tête par soulignement du texte uniquement, lien de la page en cours souligné, bouton « Retour en haut », inscription à la newsletter vérifiée en JavaScript.

**Composants interactifs**
- Tiroir Panier latéral (Bootstrap Offcanvas) accessible depuis l’en-tête sur toutes les pages et sauvegardé dans `localStorage` : ajout depuis la fiche produit, sélection de quantité (1 à 10), suppression, notes de commande dépliables, calcul du sous-total et modale de confirmation.
- Carrousel Bootstrap de la fiche produit sur mobile (glisser au doigt, points indicateurs) ; sur desktop, les photos sont empilées et les informations restent visibles pendant le défilement.
- Pastilles de coloris : chaque modèle propose tous ses coloris ; le nom, le calibre, les photos et le lien de réservation changent avec le coloris choisi (gardé dans l’URL).
- Gamme de montures choisie dans le sous-menu (`lunettes.html?filtre=soleil`), tri par prix, bouton « Voir plus » sur mobile.
- Accordéon des détails produit.
- Vidéo de campagne en fond du hero de l’accueil : lecture automatique sans son, bouton pause, pas de lecture si le système demande moins d’animations.
- Cartes de l’équipe : la biographie remplace la photo au survol, au toucher ou au clavier.
- Formulaires de rendez-vous et de contact : validation des champs, des jours d’ouverture du cabinet, puis fenêtre de confirmation.
- Liens qui pré-remplissent les formulaires : `rendez-vous.html?prestation=depistage` choisit la prestation, « Réserver en boutique » remplit le message de contact.

**Retour visuel** : soulignement au survol dans l’en-tête, liens à 50 % d’opacité au survol dans le contenu, boutons qui s’inversent (noir ↔ blanc), photo produit de trois quarts au survol, champs dont le trait s’épaissit pendant la saisie.

## Technologies

- HTML5 sémantique, encodage UTF-8.
- CSS3 et **Bootstrap 5.3.3** (CDN jsDelivr) : grille, navbar, offcanvas (menu mobile et tiroir panier), dropdown, carousel, accordion, modal.
- JavaScript natif (sans framework), un fichier par fonctionnalité.
- Polices : Iosevka Charon (tous les titres et sur-titres) et Inter (textes courants, navigation et formulaires).
- Carte Google Maps intégrée en `iframe`, sans clé d’API.
- Aucun serveur : le panier est persisté en `localStorage` et les formulaires sont vérifiés dans le navigateur, rien n’est envoyé.

## Organisation des fichiers

```text
binocles/
├── index.html, lunettes.html, produit.html, ophtalmologie.html,
│   rendez-vous.html, equipe.html, contact.html, mentions-legales.html
├── assets/
│   ├── css/
│   │   ├── variables.css   couleurs, polices, échelle typographique
│   │   ├── base.css        typographie, liens, boutons, accessibilité
│   │   ├── components.css  navigation, footer, cartes, formulaires, fenêtres, panier
│   │   └── pages.css       styles propres à chaque page
│   ├── js/
│   │   ├── main.js         navigation, retour en haut, newsletter
│   │   ├── panier.js       tiroir panier latéral (localStorage, quantités, notes, sous-total)
│   │   ├── produits.js     catalogue : 46 modèles, 323 coloris
│   │   ├── catalogue.js    création des cartes produit
│   │   ├── lunettes.js     gamme, tri, « voir plus »
│   │   ├── produit.js      fiche produit (carrousel, coloris, ajout au panier)
│   │   ├── video.js        vidéo de campagne de l’accueil
│   │   ├── formulaires.js  validation, confirmation, pré-remplissage
│   │   └── equipe.js       cartes de l’équipe au toucher et au clavier
│   ├── img/                logo, icônes, photos (Figma)
│   │   └── produits/       photos des montures, un dossier par modèle
│   └── video/              vidéos du site (à ajouter)
└── docs/wireframes/        wireframes desktop et mobile
```

HTML, CSS et JavaScript sont séparés : aucun style ni script dans les pages HTML.

## Lancer le site en local

Le site est statique. Ouvrir `index.html` dans un navigateur suffit. Pour un rendu identique à la version en ligne, lancer un petit serveur depuis le dossier du projet :

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Méthode de travail

Le projet suit un dépôt Git avec une branche par étape, fusionnée dans `main` une fois vérifiée :
`feature/fondations` → `feature/navigation` → une branche par page (`feature/page-accueil`, `feature/page-lunettes`…) → `docs/readme-deploiement`.

Quand la maquette a été retravaillée (version 2), le site a été adapté de la même façon : `refonte/styles-communs` → `refonte/accueil` → `refonte/lunettes` → `refonte/fiche-produit` → `refonte/ophtalmologie-rendez-vous` → `refonte/equipe-contact` → `refonte/verifications-mobile`.

Chaque page a été comparée à sa maquette Figma, en desktop (1512 px) et en mobile (390 px).

## Catalogue des montures

Les photos fournies (978 fichiers nommés `modele-taille-coloris_vue.jpg`) ont été triées par modèle :

- **46 modèles, 323 coloris**. Un modèle = une carte dans la liste et une fiche produit ; ses calibres (ex. DANE 51 et 54) et ses coloris sont des options de la fiche.
- **Vues** : 1 = face, 2 = trois-quarts (affichée au survol des cartes), 3 = gros plan. Les quatre photos « détail » isolées (vue 4) n’ont pas été gardées.
- **Écartés** : `project-19-55-c101-copie` (copie exacte de `project-19-50-c101`) et `project-1_1…3` (aucune référence de coloris dans le nom).
- **Pastilles de coloris** : les deux couleurs principales de la monture ont été mesurées sur la photo de face, en excluant le fond, les verres, l’ombre portée et les reflets. Une monture d’une seule teinte donne une pastille unie.
- **Gamme « vue »** : les coloris aux verres les plus clairs ; les autres sont classés « soleil ».
- Les prix et les descriptions sont fictifs. Les photos ont été réduites à 800 × 1067 px (40 Mo au lieu de 77).

## Difficultés rencontrées

- **Respecter deux maquettes avec un seul code** : certaines sections changent d’ordre ou de contenu entre mobile et desktop (page Contact, bannière de l’accueil). Nous avons utilisé une grille CSS avec zones nommées et la balise `<picture>` plutôt que de dupliquer le HTML.
- **Sous-menu au survol et au toucher** : Bootstrap ouvre les menus au clic. Sur desktop, le sous-menu s’ouvre au survol en CSS et un clic sur « Lunettes » mène à la page ; sur mobile, le clic déplie le sous-menu.
- **Une galerie, deux comportements** : sur la fiche produit, la maquette demande un carrousel sur mobile et des photos empilées sur desktop. Le même carrousel Bootstrap est utilisé, neutralisé en CSS à partir de 992 px.
- **Bio de l’équipe au survol** : le survol n’existe pas sur écran tactile. Un appui sur la carte affiche la bio, et le clavier est aussi pris en charge.
- **Site sans serveur** : le panier est géré côté client (`localStorage`), et l’envoi des formulaires, de la commande et de la newsletter est simulé par une fenêtre de confirmation.
- **Hébergement** : Glitch, cité dans la consigne, n’héberge plus de projets depuis 2025. Le site est publié sur GitHub Pages.

## Reste à faire

- Ajouter les photos des 4 membres de l’équipe (`assets/img/equipe/`), à la place des cadres gris.
- Ajouter la vidéo `assets/video/binocles-campagne.mp4` (hero de l’accueil). En attendant, l’affiche de la campagne s’affiche à sa place.
- Remplacer les liens vers Instagram, Facebook et TikTok par les vrais comptes.

## Utilisation d’une IA générative

<!-- À relire et compléter par le groupe avant le rendu : préciser ce qui a été fait à la main. -->

Nous avons utilisé **Claude** (Anthropic), via Claude Code, pour :

- **Maquettage** : compléter la maquette Figma (pages manquantes, versions mobiles, wireframes, prototype) à partir de nos consignes et de notre direction artistique.
- **Génération de code** : écriture du HTML, du CSS et du JavaScript à partir de la maquette, page par page.
- **Vérification et débogage** : tests dans le navigateur en mobile et desktop, correction des écarts avec la maquette.
- **Rédaction** : textes fictifs du site (descriptions des montures, biographies) et de ce README.

Les choix de design (nom, charte, structure des pages, contenu de l’équipe) et la validation de chaque étape ont été faits par le groupe.
