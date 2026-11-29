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
| Accueil | `index.html` | Hero avec vidéo de campagne, derniers arrivages, bannière ophtalmologie |
| Lunettes | `lunettes.html` | 24 montures, filtres (soleil, vue, nouveautés), tri par prix |
| Fiche produit | `produit.html?id=…` | Carrousel photo, coloris, panier, détails en accordéon, avantages |
| Ophtalmologie | `ophtalmologie.html` | Prestations remboursées par la Sécu, vidéo du cabinet, prise de rendez-vous |
| Équipe | `equipe.html` | Les 4 membres (bio au survol), notre histoire |
| Contact | `contact.html` | Formulaire, coordonnées, horaires, carte Google Maps |
| Informations légales | `mentions-legales.html` | Mentions, conditions, confidentialité, livraison |

## Fonctionnalités

**Navigation** (toutes les pages)
- Barre fixe avec sous-menu « Lunettes » : déroulant au survol sur desktop, menu plein écran (offcanvas) sur mobile.
- Lien de la page en cours souligné, bouton « Retour en haut », inscription à la newsletter vérifiée en JavaScript.

**Composants interactifs**
- Carrousel Bootstrap de la fiche produit : glisser au doigt, points indicateurs, flèches.
- Filtres et tri des montures, bouton « Voir plus » sur mobile. Le filtre choisi reste dans l’URL (`?filtre=soleil`).
- Accordéon des détails produit, pastilles de coloris, notification « ajouté au panier » (Toast).
- Vidéos : fenêtre modale sur l’accueil, lecteur chargé au clic sur la page Ophtalmologie.
- Cartes de l’équipe : la biographie remplace la photo au survol, au toucher ou au clavier.
- Formulaires de rendez-vous et de contact : validation des champs, des jours d’ouverture du cabinet, puis fenêtre de confirmation.
- Liens qui pré-remplissent les formulaires : « Prendre rendez-vous » choisit la prestation, « Réserver en boutique » remplit le message de contact.

**Retour visuel** : liens à 50 % d’opacité au survol ou à l’appui, boutons qui s’inversent (noir ↔ blanc), photo produit de trois quarts au survol, champs dont le trait s’épaissit pendant la saisie.

## Technologies

- HTML5 sémantique, encodage UTF-8.
- CSS3 et **Bootstrap 5.3.3** (CDN jsDelivr) : grille, navbar, offcanvas, dropdown, carousel, accordion, modal, toast, ratio.
- JavaScript natif (sans framework), un fichier par fonctionnalité.
- Polices : Iosevka Charon (titres) et Inter (textes).
- Carte Google Maps intégrée en `iframe`, sans clé d’API.
- Aucun serveur : les formulaires sont vérifiés dans le navigateur, rien n’est envoyé.

## Organisation des fichiers

```text
binocles/
├── index.html, lunettes.html, produit.html, ophtalmologie.html,
│   equipe.html, contact.html, mentions-legales.html
├── assets/
│   ├── css/
│   │   ├── variables.css   couleurs, polices, tailles (repris de Figma)
│   │   ├── base.css        typographie, liens, boutons, accessibilité
│   │   ├── components.css  navigation, footer, cartes, formulaires, fenêtres
│   │   └── pages.css       styles propres à chaque page
│   ├── js/
│   │   ├── main.js         navigation, retour en haut, newsletter
│   │   ├── produits.js     catalogue des 24 montures
│   │   ├── catalogue.js    création des cartes produit
│   │   ├── lunettes.js     filtres, tri, « voir plus »
│   │   ├── produit.js      fiche produit (carrousel, coloris, panier)
│   │   ├── video.js        vidéos (modale et lecteur intégré)
│   │   ├── formulaires.js  validation, confirmation, pré-remplissage
│   │   └── equipe.js       cartes de l’équipe au toucher et au clavier
│   ├── img/                logo, icônes, photos (exportés de Figma)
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

Chaque page a été comparée à sa maquette Figma, en desktop (1512 px) et en mobile (390 px).

## Difficultés rencontrées

- **Respecter deux maquettes avec un seul code** : certaines sections changent d’ordre ou de contenu entre mobile et desktop (page Contact, bannière de l’accueil). Nous avons utilisé une grille CSS avec zones nommées et la balise `<picture>` plutôt que de dupliquer le HTML.
- **Sous-menu au survol et au toucher** : Bootstrap ouvre les menus au clic. Sur desktop, le sous-menu s’ouvre au survol en CSS et un clic sur « Lunettes » mène à la page ; sur mobile, le clic déplie le sous-menu.
- **Bio de l’équipe au survol** : le survol n’existe pas sur écran tactile. Un appui sur la carte affiche la bio, et le clavier est aussi pris en charge.
- **Site sans serveur** : le panier, l’envoi des formulaires et la newsletter sont simulés (notification et fenêtre de confirmation).
- **Hébergement** : Glitch, cité dans la consigne, n’héberge plus de projets depuis 2025. Le site est publié sur GitHub Pages.

## Reste à faire

- Ajouter les photos des 4 membres de l’équipe (`assets/img/equipe/`), à la place des cadres gris.
- Ajouter les vidéos `assets/video/binocles-campagne.mp4` (accueil) et `assets/video/visite-cabinet.mp4` (ophtalmologie). En attendant, un message « La vidéo sera bientôt disponible » s’affiche.
- Remplacer les liens vers Instagram, Facebook et TikTok par les vrais comptes.

## Utilisation d’une IA générative

<!-- À relire et compléter par le groupe avant le rendu : préciser ce qui a été fait à la main. -->

Nous avons utilisé **Claude** (Anthropic), via Claude Code, pour :

- **Maquettage** : compléter la maquette Figma (pages manquantes, versions mobiles, wireframes, prototype) à partir de nos consignes et de notre direction artistique.
- **Génération de code** : écriture du HTML, du CSS et du JavaScript à partir de la maquette, page par page.
- **Vérification et débogage** : tests dans le navigateur en mobile et desktop, correction des écarts avec la maquette.
- **Rédaction** : textes fictifs du site (descriptions des montures, biographies) et de ce README.

Les choix de design (nom, charte, structure des pages, contenu de l’équipe) et la validation de chaque étape ont été faits par le groupe.
