/* ==========================================================================
   Binocles — Catalogue des montures
   Données utilisées par l'accueil, la page Lunettes et la fiche produit.
   Le site n'a pas de serveur : le catalogue est un simple tableau JavaScript.

   Champs d'une monture :
     id          identifiant utilisé dans l'URL (produit.html?id=…)
     modele      nom du modèle, sans taille ni coloris
     nom         nom affiché sur les cartes
     prix        prix en euros
     categorie   "soleil" ou "vue" (filtres de la page Lunettes)
     nouveaute   true si la monture fait partie des nouveautés
     photo       photo de face (fond gris)
     photoSurvol photo de trois quarts, affichée au survol de la carte
     galerie     photos du carrousel de la fiche produit
     galeriesColoris  photos propres à un coloris (ex. AMARU bordeaux)
     description texte de présentation de la fiche produit
     coloris     pastilles de couleur proposées sur la fiche produit
     materiaux, taille : contenu de l'accordéon de la fiche produit
   ========================================================================== */

var BINOCLES_PRODUITS = (function () {
  "use strict";

  var DOSSIER = "assets/img/produits/";

  /* Les quatre modèles photographiés : chaque monture du catalogue
     reprend les photos et textes de son modèle. */
  var MODELES = {
    "project-19": {
      modele: "Project 19",
      photo: DOSSIER + "project-19.jpg",
      photoSurvol: DOSSIER + "project-19-survol.jpg",
      description: "Monture rectangulaire en acétate épais, aux angles adoucis. Deux rivets métalliques soulignent les tenons et les verres dégradés adoucissent le regard.",
      materiaux: "Face et branches en acétate de cellulose poli à la main. Charnières à cinq barillets. Verres en nylon dégradé avec protection UV400.",
      taille: "Œil : 50 - Pont : 22 - Branche : 145. Idéale pour les visages fins à moyens."
    },
    "roma": {
      modele: "ROMA",
      photo: DOSSIER + "roma.jpg",
      photoSurvol: DOSSIER + "roma-survol.jpg",
      description: "Monture aviateur revisitée en écaille, avec double pont métallique. Un classique des années 70, allégé pour être porté toute la journée.",
      materiaux: "Face en acétate écaille, double pont et branches en acier inoxydable. Verres en nylon dégradé avec traitement antireflet.",
      taille: "Œil : 52 - Pont : 20 - Branche : 145. Convient aux visages moyens à grands."
    },
    "luna": {
      modele: "LUNA",
      photo: DOSSIER + "luna.jpg",
      photoSurvol: DOSSIER + "luna-survol.jpg",
      description: "Monture ronde en acétate translucide, légère et lumineuse. Ses verres teintés lavande en font une paire aussi douce que graphique.",
      materiaux: "Acétate translucide, plaquettes intégrées. Verres en nylon teinté avec protection UV400.",
      taille: "Œil : 48 - Pont : 21 - Branche : 140. Idéale pour les visages anguleux."
    },
    "amaru": {
      modele: "AMARU",
      photo: DOSSIER + "amaru.jpg",
      photoSurvol: DOSSIER + "amaru-survol.jpg",
      galerie: [
        DOSSIER + "amaru-galerie-1.jpg",
        DOSSIER + "amaru-galerie-2.jpg",
        DOSSIER + "amaru-galerie-3.jpg"
      ],
      galeriesColoris: {
        C210: [
          DOSSIER + "amaru-c210-galerie-1.jpg",
          DOSSIER + "amaru-c210-galerie-2.jpg",
          DOSSIER + "amaru-c210-galerie-3.jpg"
        ]
      },
      description: "Monture unisexe percée de forme rectangulaire avec un double point de perçage sur les bords extérieurs des verres. La monture est dotée de plaquettes de nez en titane et d'embouts de branches épais en acétate.",
      materiaux: "Le cadre métallique est en acier inoxydable argenté (3 µ). Les embouts de branches sont en acétate vert translucide. Les plaquettes sont argentées. Les verres sont en nylon gris dégradé (3,8 mm d'épaisseur) avec traitement antireflet (AR) sur la face intérieure.",
      taille: "Œil : 52 - Pont : 23 - Branche : 145. Monture unisexe percée de forme rectangulaire. Idéale pour les visages moyens à grands."
    }
  };

  /* Coloris proposés sur la fiche produit (pastilles bicolores de la
     maquette : couleur du haut, couleur du bas) */
  var COLORIS = [
    { code: "C541", nom: "Vert et rose", couleurs: ["#edd0c3", "#8ba68b"] },
    { code: "C210", nom: "Bordeaux", couleurs: ["#813f3f", "#ad6666"] }
  ];

  /* Les montures du catalogue (24 au total, comme dans la maquette) */
  var MONTURES = [
    ["project-19-50-c155", "project-19", "Project 19 (50) - C155", 480, "soleil", true],
    ["roma-52-c210", "roma", "ROMA (52) - C210", 445, "soleil", true],
    ["luna-48-c318", "luna", "LUNA (48) - C318", 395, "vue", true],
    ["amaru-c541", "amaru", "AMARU - C541", 575, "soleil", true],
    ["project-19-52-c210", "project-19", "Project 19 (52) - C210", 480, "vue", false],
    ["roma-50-c101", "roma", "ROMA (50) - C101", 445, "vue", false],
    ["luna-46-c320", "luna", "LUNA (46) - C320", 395, "soleil", false],
    ["amaru-c210", "amaru", "AMARU - C210", 575, "vue", false],
    ["project-19-48-c318", "project-19", "Project 19 (48) - C318", 460, "soleil", false],
    ["roma-52-c155", "roma", "ROMA (52) - C155", 465, "soleil", true],
    ["luna-48-c101", "luna", "LUNA (48) - C101", 375, "vue", false],
    ["amaru-c318", "amaru", "AMARU - C318", 595, "soleil", false],
    ["project-19-50-c541", "project-19", "Project 19 (50) - C541", 480, "vue", true],
    ["roma-54-c318", "roma", "ROMA (54) - C318", 445, "soleil", false],
    ["luna-48-c541", "luna", "LUNA (48) - C541", 395, "soleil", true],
    ["amaru-c101", "amaru", "AMARU - C101", 555, "vue", false],
    ["project-19-52-c101", "project-19", "Project 19 (52) - C101", 470, "soleil", false],
    ["roma-52-c541", "roma", "ROMA (52) - C541", 445, "vue", false],
    ["luna-50-c210", "luna", "LUNA (50) - C210", 410, "vue", false],
    ["amaru-c155", "amaru", "AMARU - C155", 575, "soleil", true],
    ["project-19-50-c320", "project-19", "Project 19 (50) - C320", 490, "vue", false],
    ["roma-50-c320", "roma", "ROMA (50) - C320", 425, "soleil", false],
    ["luna-46-c155", "luna", "LUNA (46) - C155", 385, "soleil", false],
    ["amaru-c320", "amaru", "AMARU - C320", 575, "vue", false]
  ];

  /* Construit les objets « monture » complets à partir du tableau ci-dessus */
  return MONTURES.map(function (ligne) {
    var modele = MODELES[ligne[1]];
    return {
      id: ligne[0],
      modele: modele.modele,
      nom: ligne[2],
      prix: ligne[3],
      categorie: ligne[4],
      nouveaute: ligne[5],
      photo: modele.photo,
      photoSurvol: modele.photoSurvol,
      galerie: modele.galerie || [modele.photo, modele.photoSurvol],
      galeriesColoris: modele.galeriesColoris || {},
      description: modele.description,
      materiaux: modele.materiaux,
      taille: modele.taille,
      coloris: COLORIS
    };
  });
})();
