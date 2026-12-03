/* ==========================================================================
   Binocles - Catalogue des montures
   Données utilisées par l'accueil, la page Lunettes et la fiche produit.
   Le site n'a pas de serveur : le catalogue est un simple tableau JavaScript.

   Généré à partir des photos fournies (dossier « images_johndalia ») :
   46 modèles, 323 coloris. Les photos sont rangées par modèle :
     assets/img/produits/<modèle>/<taille->coloris-<vue>.jpg
     vue 1 = face, vue 2 = trois-quarts (survol des cartes), vue 3 = gros plan

   Champs d'un modèle :
     id          identifiant utilisé dans l'URL (produit.html?id=…)
     nom         nom affiché
     prix        prix en euros (fictif)
     nouveaute   true si le modèle fait partie des nouveautés
     tailles     calibres disponibles (mm), vide si non précisé
     description texte de la fiche produit
     coloris     liste des coloris, créés par la fonction c() ci-dessous

   Champs d'un coloris :
     fichier     nom de base des photos (ex. « 51-c302 »)
     code        référence affichée (ex. « C302 »)
     taille      calibre en mm, ou null
     categorie   "soleil" ou "vue" (verres clairs), pour les filtres
     couleurs    [principale, secondaire] : couleurs de la monture mesurées
                 sur la photo de face (fond, verres, ombre et reflets exclus) ;
                 les deux sont identiques pour une monture d'une seule teinte
     photos      chemins des photos (vues 1 à 3)
   ========================================================================== */

var BINOCLES_MODELES = (function () {
  "use strict";

  var DOSSIER = "assets/img/produits/";

  /* Crée un coloris (les photos sont ajoutées plus bas, une fois le modèle connu) */
  function c(fichier, code, taille, categorie, couleurs, nbPhotos) {
    return {
      fichier: fichier,
      code: code,
      taille: taille,
      categorie: categorie,
      couleurs: couleurs,
      nbPhotos: nbPhotos
    };
  }

  var modeles = [
  {
    id: "project-19",
    nom: "PROJECT 19",
    prix: 480,
    nouveaute: true,
    tailles: [50, 55],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 7 coloris.",
    coloris: [
      c("50-c101", "C101", 50, "soleil", ["#28292a", "#787e88"], 3),
      c("50-c136", "C136", 50, "soleil", ["#516285", "#36394a"], 3),
      c("50-c155", "C155", 50, "soleil", ["#80543f", "#5c3f32"], 3),
      c("50-c190", "C190", 50, "soleil", ["#b0a6a1", "#6e686b"], 3),
      c("55-c147", "C147", 55, "soleil", ["#54535e", "#908f97"], 3),
      c("55-c159", "C159", 55, "soleil", ["#828295", "#3a3941"], 3),
      c("55-c600", "C600", 55, "soleil", ["#333334", "#8d8b8e"], 3)
    ]
  },
  {
    id: "akira",
    nom: "AKIRA",
    prix: 465,
    nouveaute: true,
    tailles: [],
    description: "Monture Akira, dessinée pour un port quotidien et déclinée en 12 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#2d2a2d", "#dec29d"], 3),
      c("c320", "C320", null, "soleil", ["#211f21", "#817884"], 3),
      c("c321", "C321", null, "soleil", ["#222022", "#7b8494"], 3),
      c("c409", "C409", null, "soleil", ["#2c2726", "#f0d2ac"], 3),
      c("c420", "C420", null, "soleil", ["#2e2c30", "#998c88"], 3),
      c("c426", "C426", null, "soleil", ["#383439", "#868184"], 3),
      c("c432", "C432", null, "vue", ["#99a28b", "#5a5c48"], 3),
      c("c440", "C440", null, "soleil", ["#51362e", "#a37958"], 3),
      c("c461", "C461", null, "soleil", ["#895f53", "#4e3833"], 3),
      c("c476", "C476", null, "soleil", ["#e5c9bb", "#493c3e"], 3),
      c("c477", "C477", null, "soleil", ["#e1bf9e", "#3c2d29"], 3),
      c("c478", "C478", null, "soleil", ["#625776", "#b5aaa1"], 3)
    ]
  },
  {
    id: "amaru",
    nom: "AMARU",
    prix: 575,
    nouveaute: true,
    tailles: [],
    description: "Monture Amaru, dessinée pour un port quotidien et déclinée en 7 coloris.",
    coloris: [
      c("c301", "C301", null, "soleil", ["#433f45", "#878389"], 3),
      c("c500", "C500", null, "soleil", ["#ebcfa5", "#63514f"], 3),
      c("c511", "C511", null, "soleil", ["#e7c9af", "#584647"], 3),
      c("c517", "C517", null, "soleil", ["#e2c7b7", "#3d3842"], 3),
      c("c520", "C520", null, "soleil", ["#8a838b", "#3b373d"], 3),
      c("c524", "C524", null, "soleil", ["#848296", "#3f3c4d"], 3),
      c("c541", "C541", null, "vue", ["#adaba4", "#4b4f48"], 3)
    ]
  },
  {
    id: "kai",
    nom: "KAI",
    prix: 455,
    nouveaute: true,
    tailles: [],
    description: "Monture Kai, dessinée pour un port quotidien et déclinée en 14 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#1f1d1f", "#72686a"], 3),
      c("c320", "C320", null, "soleil", ["#322e32", "#736a75"], 3),
      c("c321", "C321", null, "soleil", ["#211e21", "#6e7c90"], 3),
      c("c409", "C409", null, "soleil", ["#2a2625", "#edd2b0"], 3),
      c("c415", "C415", null, "soleil", ["#8e7e83", "#2b2527"], 3),
      c("c420", "C420", null, "soleil", ["#302d32", "#a79c9c"], 3),
      c("c426", "C426", null, "soleil", ["#252326", "#8a8588"], 3),
      c("c432", "C432", null, "soleil", ["#4f503e", "#e5c5b0"], 3),
      c("c440", "C440", null, "soleil", ["#4f362e", "#a27756"], 3),
      c("c441", "C441", null, "vue", ["#795b4a", "#a6a091"], 3),
      c("c461", "C461", null, "soleil", ["#8d5e52", "#dbd0c7"], 3),
      c("c476", "C476", null, "soleil", ["#705b59", "#e5c8bb"], 3),
      c("c477", "C477", null, "soleil", ["#6f6150", "#e2c2a1"], 3),
      c("c478", "C478", null, "soleil", ["#5d516b", "#b1abb1"], 3)
    ]
  },
  {
    id: "r05",
    nom: "R05",
    prix: 560,
    nouveaute: true,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 6 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#575b64", "#b0b5bb"], 3),
      c("c501", "C501", null, "vue", ["#cbc3ae", "#514334"], 3),
      c("c512", "C512", null, "soleil", ["#ac9e9f", "#473835"], 3),
      c("c522", "C522", null, "soleil", ["#8a94ad", "#353437"], 3),
      c("c536", "C536", null, "vue", ["#c1bbaf", "#6a5b4b"], 3),
      c("c562", "C562", null, "soleil", ["#b59599", "#2b201c"], 3)
    ]
  },
  {
    id: "anya",
    nom: "ANYA",
    prix: 445,
    nouveaute: true,
    tailles: [],
    description: "Monture Anya, dessinée pour un port quotidien et déclinée en 12 coloris.",
    coloris: [
      c("c320", "C320", null, "soleil", ["#302d31", "#7f7881"], 3),
      c("c321", "C321", null, "soleil", ["#232022", "#757f93"], 3),
      c("c413", "C413", null, "soleil", ["#272426", "#e8cec1"], 3),
      c("c415", "C415", null, "soleil", ["#7e7176", "#e4c7b9"], 3),
      c("c420", "C420", null, "soleil", ["#242124", "#a0928b"], 3),
      c("c432", "C432", null, "soleil", ["#494d3a", "#e6c6af"], 3),
      c("c440", "C440", null, "soleil", ["#4e342d", "#9e7659"], 3),
      c("c441", "C441", null, "soleil", ["#89684f", "#3b2c27"], 3),
      c("c460", "C460", null, "soleil", ["#371c1e", "#835c58"], 3),
      c("c461", "C461", null, "soleil", ["#915f54", "#5c3832"], 3),
      c("c476", "C476", null, "soleil", ["#796663", "#e7ccbf"], 3),
      c("c478", "C478", null, "soleil", ["#655c74", "#2c2626"], 3)
    ]
  },
  {
    id: "dane",
    nom: "DANE",
    prix: 435,
    nouveaute: true,
    tailles: [51, 54],
    description: "Monture Dane, dessinée pour un port quotidien et déclinée en 10 coloris.",
    coloris: [
      c("51-c302", "C302", 51, "soleil", ["#3d3a3a", "#756e6a"], 3),
      c("51-c409", "C409", 51, "soleil", ["#3f3b37", "#e8d5b6"], 3),
      c("51-c420", "C420", 51, "soleil", ["#2f2e2e", "#a99f97"], 3),
      c("51-c426", "C426", 51, "soleil", ["#4a4a4c", "#a3a1a0"], 3),
      c("51-c440", "C440", 51, "soleil", ["#5f4538", "#cfb69e"], 3),
      c("51-c476", "C476", 51, "soleil", ["#96857e", "#554742"], 3),
      c("54-c321", "C321", 54, "soleil", ["#343334", "#a3a09e"], 3),
      c("54-c415", "C415", 54, "soleil", ["#92817b", "#362f2c"], 3),
      c("54-c441", "C441", 54, "vue", ["#a28b73", "#382d24"], 3),
      c("54-c477", "C477", 54, "soleil", ["#7a6d5b", "#ebd9b7"], 3)
    ]
  },
  {
    id: "timothy",
    nom: "TIMOTHY",
    prix: 530,
    nouveaute: true,
    tailles: [],
    description: "Monture Timothy, dessinée pour un port quotidien et déclinée en 6 coloris.",
    coloris: [
      c("c301", "C301", null, "soleil", ["#9c98a4", "#4c494d"], 3),
      c("c506", "C506", null, "soleil", ["#8f958f", "#574e41"], 3),
      c("c516", "C516", null, "soleil", ["#c88d92", "#684746"], 3),
      c("c519", "C519", null, "soleil", ["#9e98a1", "#564949"], 3),
      c("c529", "C529", null, "soleil", ["#8792b7", "#44434d"], 3),
      c("c531", "C531", null, "soleil", ["#a49b9c", "#574a47"], 3)
    ]
  },
  {
    id: "anthony",
    nom: "ANTHONY",
    prix: 395,
    nouveaute: false,
    tailles: [],
    description: "Monture Anthony, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c100", "C100", null, "vue", ["#262321", "#f1ca94"], 3),
      c("c114", "C114", null, "vue", ["#272321", "#eabba1"], 3),
      c("c126", "C126", null, "vue", ["#e9bba0", "#523a31"], 3)
    ]
  },
  {
    id: "axel",
    nom: "AXEL",
    prix: 455,
    nouveaute: false,
    tailles: [],
    description: "Monture Axel, dessinée pour un port quotidien et déclinée en 10 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#2b2628", "#81787c"], 3),
      c("c321", "C321", null, "soleil", ["#262426", "#727784"], 3),
      c("c409", "C409", null, "soleil", ["#332e2c", "#efd4b2"], 3),
      c("c415", "C415", null, "soleil", ["#867476", "#e3c7b9"], 3),
      c("c420", "C420", null, "soleil", ["#222124", "#9a8b85"], 3),
      c("c432", "C432", null, "vue", ["#5e634c", "#a7a591"], 3),
      c("c440", "C440", null, "soleil", ["#4b342d", "#d6bdad"], 3),
      c("c441", "C441", null, "soleil", ["#9b7353", "#2b211d"], 3),
      c("c460", "C460", null, "soleil", ["#3b2324", "#d6c5c5"], 3),
      c("c476", "C476", null, "soleil", ["#7a6665", "#eacfc3"], 3)
    ]
  },
  {
    id: "cillian",
    nom: "CILLIAN",
    prix: 405,
    nouveaute: false,
    tailles: [],
    description: "Monture Cillian, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#34322e", "#ddc69d"], 3),
      c("c105", "C105", null, "soleil", ["#2b2827", "#e1c7b0"], 3),
      c("c126", "C126", null, "soleil", ["#846053", "#e5cab3"], 3)
    ]
  },
  {
    id: "curtis",
    nom: "CURTIS",
    prix: 520,
    nouveaute: false,
    tailles: [],
    description: "Monture Curtis, dessinée pour un port quotidien et déclinée en 8 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#322d2f", "#d8c1b9"], 3),
      c("c408", "C408", null, "soleil", ["#5d3d31", "#edcea5"], 3),
      c("c419", "C419", null, "soleil", ["#373235", "#e8ccbe"], 3),
      c("c422", "C422", null, "soleil", ["#7b7ca0", "#4c454a"], 3),
      c("c427", "C427", null, "soleil", ["#45424f", "#b1a7a2"], 3),
      c("c454", "C454", null, "soleil", ["#8f9cb1", "#393537"], 3),
      c("c475", "C475", null, "vue", ["#464443", "#aeaea8"], 3),
      c("c479", "C479", null, "vue", ["#494e48", "#a8a5a0"], 3)
    ]
  },
  {
    id: "dwayne",
    nom: "DWAYNE",
    prix: 540,
    nouveaute: false,
    tailles: [],
    description: "Monture Dwayne, dessinée pour un port quotidien et déclinée en 8 coloris.",
    coloris: [
      c("c301", "C301", null, "soleil", ["#8c8b96", "#272626"], 3),
      c("c303", "C303", null, "soleil", ["#2c2a2d", "#7c8ea9"], 3),
      c("c506", "C506", null, "soleil", ["#8f938e", "#4b443b"], 3),
      c("c519", "C519", null, "soleil", ["#97919b", "#5e4b47"], 3),
      c("c520", "C520", null, "soleil", ["#99959f", "#3f3c3f"], 3),
      c("c528", "C528", null, "soleil", ["#7d86a5", "#444348"], 3),
      c("c531", "C531", null, "soleil", ["#968f97", "#5e4f47"], 3),
      c("c547", "C547", null, "vue", ["#bdc2bc", "#46433c"], 3)
    ]
  },
  {
    id: "eddie",
    nom: "EDDIE",
    prix: 415,
    nouveaute: false,
    tailles: [],
    description: "Monture Eddie, dessinée pour un port quotidien et déclinée en 4 coloris.",
    coloris: [
      c("c107", "C107", null, "soleil", ["#211f22", "#828590"], 3),
      c("c115", "C115", null, "soleil", ["#221f21", "#dec3aa"], 3),
      c("c121", "C121", null, "soleil", ["#4a2623", "#cabcb8"], 3),
      c("c134", "C134", null, "soleil", ["#2d2b32", "#dfbea6"], 3)
    ]
  },
  {
    id: "ewan",
    nom: "EWAN",
    prix: 395,
    nouveaute: false,
    tailles: [],
    description: "Monture Ewan, dessinée pour un port quotidien et déclinée en 2 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#201d1e", "#ddb785"], 3),
      c("c303", "C303", null, "soleil", ["#1c1a1d", "#717c90"], 3)
    ]
  },
  {
    id: "gina",
    nom: "GINA",
    prix: 425,
    nouveaute: false,
    tailles: [],
    description: "Monture Gina, dessinée pour un port quotidien et déclinée en 5 coloris.",
    coloris: [
      c("c105", "C105", null, "soleil", ["#312e2f", "#9b9296"], 3),
      c("c107", "C107", null, "soleil", ["#2c2c2f", "#677589"], 3),
      c("c151", "C151", null, "soleil", ["#5b342d", "#ddc2ad"], 3),
      c("c303", "C303", null, "soleil", ["#272729", "#7e899a"], 3),
      c("c304", "C304", null, "vue", ["#2b282a", "#b0a6a8"], 3)
    ]
  },
  {
    id: "jean",
    nom: "JEAN",
    prix: 385,
    nouveaute: false,
    tailles: [],
    description: "Monture Jean, dessinée pour un port quotidien et déclinée en 1 coloris.",
    coloris: [
      c("c121", "C121", null, "soleil", ["#2f2822", "#efd3b5"], 3)
    ]
  },
  {
    id: "joe",
    nom: "JOE",
    prix: 410,
    nouveaute: false,
    tailles: [],
    description: "Monture Joe, dessinée pour un port quotidien et déclinée en 8 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#322f2f", "#e9cea2"], 3),
      c("c107", "C107", null, "soleil", ["#313135", "#858a94"], 3),
      c("c115", "C115", null, "soleil", ["#2f2d2f", "#e3cab2"], 3),
      c("c151", "C151", null, "soleil", ["#58332d", "#d7bba3"], 3),
      c("c154", "C154", null, "soleil", ["#998c8a", "#eacfb9"], 3),
      c("c184", "C184", null, "soleil", ["#716a86", "#2e2928"], 3),
      c("c303", "C303", null, "soleil", ["#2c2a2d", "#7e8693"], 3),
      c("c307", "C307", null, "soleil", ["#363233", "#a6a3a5"], 3)
    ]
  },
  {
    id: "juno",
    nom: "JUNO",
    prix: 445,
    nouveaute: false,
    tailles: [53, 56],
    description: "Monture Juno, dessinée pour un port quotidien et déclinée en 10 coloris.",
    coloris: [
      c("c426", "C426", null, "soleil", ["#434345", "#919598"], 3),
      c("53-c302", "C302", 53, "soleil", ["#3d3a3a", "#a69a8e"], 3),
      c("53-c409", "C409", 53, "soleil", ["#312e2b", "#ead5b3"], 3),
      c("53-c420", "C420", 53, "soleil", ["#2f2e2f", "#787381"], 3),
      c("53-c440", "C440", 53, "soleil", ["#6a4d3f", "#bc9e82"], 3),
      c("53-c476", "C476", 53, "soleil", ["#9b8c88", "#534643"], 3),
      c("56-c321", "C321", 56, "soleil", ["#54575c", "#848d97"], 3),
      c("56-c408", "C408", 56, "soleil", ["#87765f", "#edd4b2"], 3),
      c("56-c424", "C424", 56, "soleil", ["#757384", "#272423"], 2),
      c("56-c477", "C477", 56, "soleil", ["#867b68", "#46382f"], 3)
    ]
  },
  {
    id: "lana",
    nom: "LANA",
    prix: 435,
    nouveaute: false,
    tailles: [],
    description: "Monture Lana, dessinée pour un port quotidien et déclinée en 9 coloris.",
    coloris: [
      c("c321", "C321", null, "soleil", ["#302d31", "#7a7f8a"], 3),
      c("c321-1", "C321-1", null, "soleil", ["#383230", "#e0ceb7"], 3),
      c("c415", "C415", null, "soleil", ["#948280", "#2c2324"], 3),
      c("c420", "C420", null, "soleil", ["#2d2b2f", "#978984"], 3),
      c("c432", "C432", null, "soleil", ["#8e937d", "#414536"], 3),
      c("c440", "C440", null, "soleil", ["#66483c", "#987964"], 3),
      c("c441", "C441", null, "soleil", ["#91755e", "#352722"], 3),
      c("c460", "C460", null, "soleil", ["#382121", "#774e4a"], 3),
      c("c461", "C461", null, "soleil", ["#906a5f", "#382520"], 3)
    ]
  },
  {
    id: "leo",
    nom: "LEO",
    prix: 415,
    nouveaute: false,
    tailles: [],
    description: "Monture Leo, dessinée pour un port quotidien et déclinée en 5 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#222221", "#e9ce92"], 3),
      c("c107", "C107", null, "soleil", ["#222325", "#7e8a94"], 3),
      c("c113", "C113", null, "soleil", ["#2c2c2d", "#f1d4b8"], 3),
      c("c154", "C154", null, "soleil", ["#8c807e", "#efd2b6"], 3),
      c("c303", "C303", null, "soleil", ["#2d3033", "#a8a29c"], 3)
    ]
  },
  {
    id: "martin",
    nom: "MARTIN",
    prix: 395,
    nouveaute: false,
    tailles: [],
    description: "Monture Martin, dessinée pour un port quotidien et déclinée en 2 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#2e2a29", "#e4c59a"], 3),
      c("c153", "C153", null, "soleil", ["#917f74", "#e3c59b"], 3)
    ]
  },
  {
    id: "matt",
    nom: "MATT",
    prix: 385,
    nouveaute: false,
    tailles: [],
    description: "Monture Matt, dessinée pour un port quotidien et déclinée en 1 coloris.",
    coloris: [
      c("c140", "C140", null, "vue", ["#deb8a2", "#452f26"], 3)
    ]
  },
  {
    id: "miles",
    nom: "MILES",
    prix: 465,
    nouveaute: false,
    tailles: [],
    description: "Monture Miles, dessinée pour un port quotidien et déclinée en 12 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#2f2c2f", "#625b5b"], 3),
      c("c320", "C320", null, "soleil", ["#363236", "#7f7981"], 3),
      c("c321", "C321", null, "soleil", ["#333034", "#787d8c"], 3),
      c("c409", "C409", null, "soleil", ["#332d2a", "#efd2ac"], 3),
      c("c420", "C420", null, "soleil", ["#282529", "#554e5d"], 3),
      c("c426", "C426", null, "soleil", ["#272427", "#858287"], 3),
      c("c432", "C432", null, "soleil", ["#8e8f7b", "#474a38"], 3),
      c("c440", "C440", null, "soleil", ["#573b32", "#ad825f"], 3),
      c("c461", "C461", null, "soleil", ["#ddcec2", "#5c3e37"], 3),
      c("c476", "C476", null, "soleil", ["#715e5c", "#e5cabe"], 3),
      c("c477", "C477", null, "soleil", ["#665b4f", "#dac3aa"], 3),
      c("c478", "C478", null, "soleil", ["#877e91", "#342c2d"], 3)
    ]
  },
  {
    id: "paul",
    nom: "PAUL",
    prix: 405,
    nouveaute: false,
    tailles: [],
    description: "Monture Paul, dessinée pour un port quotidien et déclinée en 4 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#2b2727", "#e0c298"], 3),
      c("c115", "C115", null, "soleil", ["#2b2829", "#d8bea9"], 3),
      c("c153", "C153", null, "soleil", ["#928178", "#e5c79f"], 3),
      c("c307", "C307", null, "soleil", ["#2e2a2b", "#a49e9e"], 3)
    ]
  },
  {
    id: "pierce",
    nom: "PIERCE",
    prix: 425,
    nouveaute: false,
    tailles: [],
    description: "Monture Pierce, dessinée pour un port quotidien et déclinée en 5 coloris.",
    coloris: [
      c("c107", "C107", null, "soleil", ["#232225", "#858790"], 3),
      c("c135", "C135", null, "soleil", ["#555769", "#1c1919"], 3),
      c("c154", "C154", null, "soleil", ["#836c67", "#e4c5b0"], 3),
      c("c184", "C184", null, "soleil", ["#655e62", "#1e191a"], 3),
      c("c303", "C303", null, "soleil", ["#262427", "#80838c"], 3)
    ]
  },
  {
    id: "project-01",
    nom: "PROJECT 01",
    prix: 430,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 2 coloris.",
    coloris: [
      c("c604", "C604", null, "soleil", ["#28292b", "#868d93"], 3),
      c("c621", "C621", null, "soleil", ["#2f1e1f", "#837763"], 3)
    ]
  },
  {
    id: "project-03",
    nom: "PROJECT 03",
    prix: 440,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c603", "C603", null, "soleil", ["#2a2b2d", "#0a0a0c"], 3),
      c("c604", "C604", null, "soleil", ["#2d2f33", "#8a949e"], 3),
      c("c621", "C621", null, "soleil", ["#3a2a2b", "#290a0b"], 3)
    ]
  },
  {
    id: "project-04",
    nom: "PROJECT 04",
    prix: 420,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 7 coloris.",
    coloris: [
      c("c108", "C108", null, "soleil", ["#2e2b2d", "#0f0e0f"], 3),
      c("c141", "C141", null, "soleil", ["#301f1e", "#d79133"], 3),
      c("c148", "C148", null, "soleil", ["#493633", "#d0b2a4"], 3),
      c("c148-2", "C148-2", null, "soleil", ["#845841", "#57392b"], 3),
      c("c162", "C162", null, "soleil", ["#3a3027", "#86735a"], 3),
      c("c182", "C182", null, "soleil", ["#503334", "#390d0d"], 3),
      c("c628", "C628", null, "soleil", ["#302c2b", "#120f0d"], 3)
    ]
  },
  {
    id: "project-05",
    nom: "PROJECT 05",
    prix: 450,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 11 coloris.",
    coloris: [
      c("c101", "C101", null, "soleil", ["#2f2d30", "#8a8686"], 3),
      c("c106", "C106", null, "soleil", ["#333031", "#9a948b"], 3),
      c("c123", "C123", null, "soleil", ["#904a36", "#733122"], 3),
      c("c126", "C126", null, "soleil", ["#4d3330", "#906a5c"], 3),
      c("c147", "C147", null, "soleil", ["#6c6972", "#3c3840"], 3),
      c("c155", "C155", null, "soleil", ["#5e3d2f", "#9c7a67"], 3),
      c("c158", "C158", null, "soleil", ["#878283", "#47464b"], 3),
      c("c182", "C182", null, "soleil", ["#523737", "#380d0d"], 3),
      c("c190", "C190", null, "vue", ["#7c7276", "#d7c0a9"], 3),
      c("c605", "C605", null, "soleil", ["#2d2b2e", "#666172"], 3),
      c("c642", "C642", null, "soleil", ["#453132", "#bc6523"], 3)
    ]
  },
  {
    id: "project-06",
    nom: "PROJECT 06",
    prix: 460,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 12 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#2e2c2e", "#0e0d0f"], 3),
      c("c100-1", "C100-1", null, "soleil", ["#3f3b46", "#b6b2be"], 3),
      c("c108", "C108", null, "soleil", ["#333032", "#c2bdbc"], 3),
      c("c123", "C123", null, "soleil", ["#a25234", "#6e3c30"], 3),
      c("c136", "C136", null, "soleil", ["#6a7693", "#383641"], 3),
      c("c142", "C142", null, "soleil", ["#342525", "#c06e28"], 3),
      c("c147", "C147", null, "soleil", ["#615e67", "#423f47"], 3),
      c("c158", "C158", null, "soleil", ["#6b6668", "#a6a5a6"], 3),
      c("c163", "C163", null, "vue", ["#7c7358", "#b2ae9e"], 3),
      c("c182", "C182", null, "soleil", ["#513536", "#390d0e"], 3),
      c("c190", "C190", null, "vue", ["#a5a29d", "#e5d2b9"], 3),
      c("c605", "C605", null, "soleil", ["#302d31", "#575160"], 3)
    ]
  },
  {
    id: "project-07",
    nom: "PROJECT 07",
    prix: 445,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 8 coloris.",
    coloris: [
      c("c102", "C102", null, "soleil", ["#2f2c2e", "#b3adab"], 3),
      c("c102-1", "C102-1", null, "soleil", ["#302e2f", "#918b80"], 3),
      c("c147", "C147", null, "soleil", ["#67636d", "#323037"], 3),
      c("c158", "C158", null, "soleil", ["#827e7e", "#3d3c40"], 3),
      c("c159", "C159", null, "soleil", ["#655d75", "#38353f"], 3),
      c("c600", "C600", null, "soleil", ["#2f2c2f", "#807878"], 3),
      c("c605", "C605", null, "soleil", ["#2d2a2d", "#615a6f"], 3),
      c("c642", "C642", null, "soleil", ["#382323", "#cf791d"], 3)
    ]
  },
  {
    id: "project-09",
    nom: "PROJECT 09",
    prix: 455,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 10 coloris.",
    coloris: [
      c("c102", "C102", null, "soleil", ["#2f2c2e", "#b0aaa9"], 3),
      c("c106", "C106", null, "soleil", ["#302d2e", "#8d8781"], 3),
      c("c123", "C123", null, "soleil", ["#9e533b", "#803724"], 3),
      c("c142", "C142", null, "soleil", ["#372525", "#644344"], 3),
      c("c155", "C155", null, "soleil", ["#5c3e32", "#a2806d"], 3),
      c("c159", "C159", null, "soleil", ["#3a3640", "#5e566c"], 3),
      c("c190", "C190", null, "vue", ["#d4cbc5", "#605655"], 3),
      c("c600", "C600", null, "soleil", ["#2e2c2e", "#100f10"], 3),
      c("c605", "C605", null, "soleil", ["#302d30", "#57515e"], 3),
      c("c622", "C622", null, "soleil", ["#322120", "#988a81"], 3)
    ]
  },
  {
    id: "project-10",
    nom: "PROJECT 10",
    prix: 465,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 12 coloris.",
    coloris: [
      c("c108", "C108", null, "soleil", ["#2d2a2c", "#b3acaa"], 3),
      c("c109", "C109", null, "soleil", ["#2e2b2f", "#0f0e10"], 3),
      c("c123", "C123", null, "soleil", ["#a45236", "#8b3017"], 3),
      c("c126", "C126", null, "soleil", ["#603f3b", "#aa7b61"], 3),
      c("c142", "C142", null, "soleil", ["#352322", "#b96227"], 3),
      c("c148", "C148", null, "soleil", ["#5e4844", "#d2b2a3"], 3),
      c("c159", "C159", null, "soleil", ["#7d7b8f", "#424149"], 3),
      c("c163", "C163", null, "vue", ["#6e5f43", "#a8a495"], 3),
      c("c190", "C190", null, "vue", ["#776e72", "#d6c2af"], 3),
      c("c600", "C600", null, "soleil", ["#2e2b2e", "#0f0e10"], 3),
      c("c606", "C606", null, "soleil", ["#2e2c2d", "#83817c"], 3),
      c("c628", "C628", null, "soleil", ["#312d2c", "#110e0d"], 3)
    ]
  },
  {
    id: "project-13",
    nom: "PROJECT 13",
    prix: 470,
    nouveaute: false,
    tailles: [46, 50],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 10 coloris.",
    coloris: [
      c("46-c109", "C109", 46, "soleil", ["#363639", "#81839d"], 3),
      c("46-c148", "C148", 46, "soleil", ["#40302d", "#9c8a88"], 3),
      c("46-c159", "C159", 46, "soleil", ["#7a7c98", "#41414a"], 3),
      c("46-c163", "C163", 46, "vue", ["#40382d", "#887e69"], 3),
      c("50-c105", "C105", 50, "soleil", ["#353436", "#8f8b8f"], 3),
      c("50-c123", "C123", 50, "soleil", ["#6e3529", "#a15136"], 3),
      c("50-c142", "C142", 50, "soleil", ["#392523", "#8b8392"], 3),
      c("50-c148-1", "C148-1", 50, "soleil", ["#44322f", "#9a8783"], 3),
      c("50-c155", "C155", 50, "soleil", ["#52362b", "#b08470"], 3),
      c("50-c182", "C182", 50, "soleil", ["#4c2b2c", "#a46b6e"], 3)
    ]
  },
  {
    id: "project-14",
    nom: "PROJECT 14",
    prix: 435,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 5 coloris.",
    coloris: [
      c("c108", "C108", null, "soleil", ["#373739", "#bdbbb9"], 3),
      c("c142", "C142", null, "soleil", ["#442e2c", "#817987"], 3),
      c("c159", "C159", null, "soleil", ["#828093", "#3e3d45"], 3),
      c("c163", "C163", null, "vue", ["#8d7f5c", "#423d34"], 3),
      c("c600", "C600", null, "soleil", ["#363637", "#8d8c8f"], 3)
    ]
  },
  {
    id: "project-15",
    nom: "PROJECT 15",
    prix: 450,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 5 coloris.",
    coloris: [
      c("c159", "C159", null, "soleil", ["#878699", "#3c3b45"], 3),
      c("c163", "C163", null, "soleil", ["#484337", "#a1a19b"], 3),
      c("c182", "C182", null, "soleil", ["#5b3f43", "#42191f"], 3),
      c("c600", "C600", null, "soleil", ["#38383a", "#807e83"], 3),
      c("c605", "C605", null, "soleil", ["#353537", "#848496"], 3)
    ]
  },
  {
    id: "project-16",
    nom: "PROJECT 16",
    prix: 475,
    nouveaute: false,
    tailles: [47, 52, 55],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 16 coloris.",
    coloris: [
      c("c101-3", "C101-3", null, "soleil", ["#3a3b3d", "#70757d"], 3),
      c("47-c101", "C101", 47, "soleil", ["#363638", "#a9acae"], 3),
      c("47-c109", "C109", 47, "soleil", ["#343435", "#7a788b"], 3),
      c("47-c123", "C123", 47, "soleil", ["#9f4f36", "#773020"], 3),
      c("47-c182", "C182", 47, "soleil", ["#4f3435", "#b29596"], 3),
      c("47-c190", "C190", 47, "vue", ["#9da6b2", "#645c53"], 3),
      c("47-c605", "C605", 47, "soleil", ["#272729", "#9597aa"], 3),
      c("47-c642", "C642", 47, "soleil", ["#3f3433", "#dca95f"], 3),
      c("52-c101-1", "C101-1", 52, "soleil", ["#2b2b2d", "#8e9faf"], 3),
      c("52-c109-1", "C109-1", 52, "soleil", ["#28292a", "#7b798d"], 3),
      c("52-c126", "C126", 52, "soleil", ["#543b38", "#a37d6e"], 3),
      c("52-c136", "C136", 52, "soleil", ["#93a9c8", "#3d4152"], 3),
      c("52-c142", "C142", 52, "soleil", ["#362927", "#d7964e"], 3),
      c("52-c163", "C163", 52, "vue", ["#3e372a", "#85785d"], 3),
      c("52-c605-1", "C605-1", 52, "soleil", ["#323234", "#77758c"], 3),
      c("55-c142-2", "C142-2", 55, "soleil", ["#403433", "#88808f"], 3)
    ]
  },
  {
    id: "project-17",
    nom: "PROJECT 17",
    prix: 440,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 4 coloris.",
    coloris: [
      c("c142", "C142", null, "soleil", ["#402b29", "#da921c"], 3),
      c("c155", "C155", null, "soleil", ["#94684d", "#4d3125"], 3),
      c("c159", "C159", null, "soleil", ["#848291", "#3f3b42"], 3),
      c("c605", "C605", null, "soleil", ["#353436", "#8a8a98"], 3)
    ]
  },
  {
    id: "project-18",
    nom: "PROJECT 18",
    prix: 485,
    nouveaute: false,
    tailles: [50, 51, 56],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 10 coloris.",
    coloris: [
      c("50-c605-1", "C605-1", 50, "soleil", ["#343335", "#8b8a98"], 3),
      c("51-c102", "C102", 51, "soleil", ["#353536", "#bdbbb9"], 3),
      c("51-c159", "C159", 51, "soleil", ["#747081", "#323138"], 3),
      c("51-c163", "C163", 51, "soleil", ["#8d7f5a", "#3d3931"], 3),
      c("51-c600", "C600", 51, "soleil", ["#353536", "#807e80"], 3),
      c("56-c108", "C108", 56, "soleil", ["#363537", "#bdbbba"], 3),
      c("56-c136", "C136", 56, "soleil", ["#587199", "#30323e"], 3),
      c("56-c142", "C142", 56, "soleil", ["#322625", "#d8984b"], 3),
      c("56-c158", "C158", 56, "soleil", ["#646062", "#424045"], 3),
      c("56-c605", "C605", 56, "soleil", ["#353436", "#676373"], 3)
    ]
  },
  {
    id: "r01",
    nom: "R01",
    prix: 545,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 6 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#2d2b32", "#80818e"], 3),
      c("c501", "C501", null, "vue", ["#a89987", "#473f38"], 3),
      c("c512", "C512", null, "soleil", ["#48393a", "#e2c8bc"], 3),
      c("c520", "C520", null, "soleil", ["#3a363c", "#7a7377"], 3),
      c("c531", "C531", null, "soleil", ["#403332", "#e0c3a0"], 3),
      c("c545", "C545", null, "soleil", ["#a19f99", "#373934"], 3)
    ]
  },
  {
    id: "r02",
    nom: "R02",
    prix: 525,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 4 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#8195b5", "#2e2c32"], 3),
      c("c501", "C501", null, "vue", ["#a9a49a", "#483c34"], 3),
      c("c522", "C522", null, "soleil", ["#6f7899", "#252328"], 3),
      c("c545", "C545", null, "vue", ["#3c3d37", "#a6a39c"], 3)
    ]
  },
  {
    id: "r03",
    nom: "R03",
    prix: 555,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 7 coloris.",
    coloris: [
      c("c409", "C409", null, "soleil", ["#928c84", "#3f3a3a"], 3),
      c("c420", "C420", null, "soleil", ["#6c7a9f", "#34333b"], 3),
      c("c426", "C426", null, "soleil", ["#484d5d", "#7f889c"], 3),
      c("c432", "C432", null, "vue", ["#ae9d91", "#4a413a"], 3),
      c("c440", "C440", null, "soleil", ["#7d7686", "#2a1b18"], 3),
      c("c460", "C460", null, "soleil", ["#a97079", "#533334"], 3),
      c("c476", "C476", null, "soleil", ["#88808a", "#433a3f"], 3)
    ]
  },
  {
    id: "r04",
    nom: "R04",
    prix: 535,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 5 coloris.",
    coloris: [
      c("c420", "C420", null, "soleil", ["#737992", "#2a282d"], 3),
      c("c426", "C426", null, "soleil", ["#8191ad", "#212023"], 3),
      c("c440", "C440", null, "soleil", ["#3b3336", "#d4b7ac"], 3),
      c("c476", "C476", null, "soleil", ["#857d84", "#3a3337"], 3),
      c("c477", "C477", null, "soleil", ["#342d2b", "#ddbd96"], 3)
    ]
  },
  {
    id: "richy",
    nom: "RICHY",
    prix: 445,
    nouveaute: false,
    tailles: [50, 53],
    description: "Monture Richy, dessinée pour un port quotidien et déclinée en 10 coloris.",
    coloris: [
      c("c420", "C420", null, "soleil", ["#2e2d2f", "#817f93"], 3),
      c("50-c409", "C409", 50, "soleil", ["#373430", "#d7ccb7"], 3),
      c("50-c415", "C415", 50, "soleil", ["#8a8287", "#473d3b"], 3),
      c("50-c432", "C432", 50, "vue", ["#5f644c", "#a8aa94"], 3),
      c("50-c440", "C440", 50, "soleil", ["#5d4439", "#bc9773"], 3),
      c("50-c460", "C460", 50, "soleil", ["#532f2d", "#9f736a"], 3),
      c("50-c476", "C476", 50, "soleil", ["#978985", "#534541"], 3),
      c("53-c302", "C302", 53, "soleil", ["#969094", "#37322f"], 3),
      c("53-c321", "C321", 53, "soleil", ["#46474b", "#93a1af"], 3),
      c("53-c441", "C441", 53, "vue", ["#b3b29d", "#453a32"], 3)
    ]
  },
  {
    id: "samuel",
    nom: "SAMUEL",
    prix: 405,
    nouveaute: false,
    tailles: [],
    description: "Monture Samuel, dessinée pour un port quotidien et déclinée en 2 coloris.",
    coloris: [
      c("c100-1", "C100-1", null, "soleil", ["#23211f", "#e7c98f"], 3),
      c("c194", "C194", null, "vue", ["#f5d290", "#9f7746"], 3)
    ]
  }
  ];

  /* Chemins des photos : assets/img/produits/<modèle>/<fichier>-<vue>.jpg */
  modeles.forEach(function (modele) {
    modele.coloris.forEach(function (coloris) {
      coloris.photos = [];
      for (var vue = 1; vue <= coloris.nbPhotos; vue++) {
        coloris.photos.push(DOSSIER + modele.id + "/" + coloris.fichier + "-" + vue + ".jpg");
      }
    });
  });

  return modeles;
})();
