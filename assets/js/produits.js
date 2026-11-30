/* ==========================================================================
   Binocles — Catalogue des montures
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
     couleurs    [monture, verres] : couleurs de la pastille, mesurées sur
                 la photo de face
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
      c("50-c101", "C101", 50, "soleil", ["#18181c", "#7d8898"], 3),
      c("50-c136", "C136", 50, "soleil", ["#383b4b", "#9396a4"], 3),
      c("50-c155", "C155", 50, "soleil", ["#5a3f34", "#b18a78"], 3),
      c("50-c190", "C190", 50, "soleil", ["#828b9b", "#a9b2c0"], 3),
      c("55-c147", "C147", 55, "soleil", ["#3a3841", "#95939b"], 3),
      c("55-c159", "C159", 55, "soleil", ["#5d5c69", "#a7a8b6"], 3),
      c("55-c600", "C600", 55, "soleil", ["#1a191d", "#939197"], 3)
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
      c("c302", "C302", null, "soleil", ["#1e1b1f", "#89828c"], 3),
      c("c320", "C320", null, "soleil", ["#383639", "#98939b"], 3),
      c("c321", "C321", null, "soleil", ["#43464e", "#8e9cb2"], 3),
      c("c409", "C409", null, "soleil", ["#392e25", "#817867"], 3),
      c("c420", "C420", null, "soleil", ["#302a35", "#777289"], 3),
      c("c426", "C426", null, "soleil", ["#312f36", "#8394ae"], 3),
      c("c432", "C432", null, "vue", ["#7b7d6a", "#c7c8b9"], 3),
      c("c440", "C440", null, "soleil", ["#594039", "#8e868f"], 3),
      c("c461", "C461", null, "soleil", ["#876256", "#b18677"], 3),
      c("c476", "C476", null, "soleil", ["#6c6067", "#9c939a"], 3),
      c("c477", "C477", null, "soleil", ["#655c4e", "#8b8373"], 3),
      c("c478", "C478", null, "soleil", ["#5e5571", "#8e8a9f"], 3)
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
      c("c301", "C301", null, "soleil", ["#504c53", "#a39dab"], 3),
      c("c500", "C500", null, "soleil", ["#7c7b88", "#95a7c5"], 3),
      c("c511", "C511", null, "soleil", ["#7a7073", "#a69fb2"], 3),
      c("c517", "C517", null, "soleil", ["#575668", "#888fae"], 3),
      c("c520", "C520", null, "soleil", ["#666269", "#9d97a6"], 3),
      c("c524", "C524", null, "soleil", ["#636276", "#9193b4"], 3),
      c("c541", "C541", null, "vue", ["#80837f", "#c3c5bf"], 3)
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
      c("c302", "C302", null, "soleil", ["#1a181b", "#8f868f"], 3),
      c("c320", "C320", null, "soleil", ["#353237", "#918994"], 3),
      c("c321", "C321", null, "soleil", ["#37393f", "#8f9cb1"], 3),
      c("c409", "C409", null, "soleil", ["#392e25", "#7d7566"], 3),
      c("c415", "C415", null, "soleil", ["#6c6165", "#9d969e"], 3),
      c("c420", "C420", null, "soleil", ["#2b262f", "#787289"], 3),
      c("c426", "C426", null, "soleil", ["#29282e", "#8898b1"], 3),
      c("c432", "C432", null, "soleil", ["#676857", "#b6b4aa"], 3),
      c("c440", "C440", null, "soleil", ["#533c37", "#92878e"], 3),
      c("c441", "C441", null, "vue", ["#71645c", "#bcbcb0"], 3),
      c("c461", "C461", null, "soleil", ["#805b52", "#aa7b6d"], 3),
      c("c476", "C476", null, "soleil", ["#6a5c61", "#978d94"], 3),
      c("c477", "C477", null, "soleil", ["#6c6052", "#8d8677"], 3),
      c("c478", "C478", null, "soleil", ["#594d6b", "#898197"], 3)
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
      c("c303", "C303", null, "soleil", ["#6d7582", "#a7bbd3"], 3),
      c("c501", "C501", null, "vue", ["#93928d", "#ccd1cb"], 3),
      c("c512", "C512", null, "soleil", ["#777378", "#a7a6b1"], 3),
      c("c522", "C522", null, "soleil", ["#666c7e", "#93a0bd"], 3),
      c("c536", "C536", null, "vue", ["#96928d", "#cfd4ce"], 3),
      c("c562", "C562", null, "soleil", ["#927279", "#d3a5b0"], 3)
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
      c("c320", "C320", null, "soleil", ["#39373b", "#918b95"], 3),
      c("c321", "C321", null, "soleil", ["#42454c", "#8592a8"], 3),
      c("c413", "C413", null, "soleil", ["#3c3436", "#8f8891"], 3),
      c("c415", "C415", null, "soleil", ["#6c6166", "#979198"], 3),
      c("c420", "C420", null, "soleil", ["#38323c", "#726b81"], 3),
      c("c432", "C432", null, "soleil", ["#6d6b5e", "#aeafa6"], 3),
      c("c440", "C440", null, "soleil", ["#56423c", "#8b8089"], 3),
      c("c441", "C441", null, "soleil", ["#7a6d61", "#b3b2a4"], 3),
      c("c460", "C460", null, "soleil", ["#502829", "#ac7077"], 3),
      c("c461", "C461", null, "soleil", ["#7c5a52", "#b18779"], 3),
      c("c476", "C476", null, "soleil", ["#776a6d", "#958d93"], 3),
      c("c478", "C478", null, "soleil", ["#625971", "#898599"], 3)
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
      c("51-c302", "C302", 51, "soleil", ["#242325", "#9a9599"], 3),
      c("51-c409", "C409", 51, "soleil", ["#4b4235", "#a29a8e"], 3),
      c("51-c420", "C420", 51, "soleil", ["#3d3a3f", "#918e9c"], 3),
      c("51-c426", "C426", 51, "soleil", ["#313339", "#8596ab"], 3),
      c("51-c440", "C440", 51, "soleil", ["#69554d", "#a49a9e"], 3),
      c("51-c476", "C476", 51, "soleil", ["#8c8080", "#b5a9a6"], 3),
      c("54-c321", "C321", 54, "soleil", ["#484d55", "#8398b4"], 3),
      c("54-c415", "C415", 54, "soleil", ["#736a69", "#aea5a7"], 3),
      c("54-c441", "C441", 54, "vue", ["#847769", "#babbab"], 3),
      c("54-c477", "C477", 54, "soleil", ["#857d6d", "#a9a297"], 3)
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
      c("c301", "C301", null, "soleil", ["#6e6b71", "#aba7b3"], 3),
      c("c506", "C506", null, "soleil", ["#847e6f", "#9da39d"], 3),
      c("c516", "C516", null, "soleil", ["#a2787a", "#d39ea5"], 3),
      c("c519", "C519", null, "soleil", ["#877f85", "#aaa5b1"], 3),
      c("c529", "C529", null, "soleil", ["#686c85", "#98a0c2"], 3),
      c("c531", "C531", null, "soleil", ["#837c80", "#aaa7b3"], 3)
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
      c("c100", "C100", null, "vue", ["#382b1f", "#decdb1"], 3),
      c("c114", "C114", null, "vue", ["#342520", "#cfb9ae"], 3),
      c("c126", "C126", null, "vue", ["#6f5953", "#d7bcac"], 3)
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
      c("c302", "C302", null, "soleil", ["#3d3739", "#928b94"], 3),
      c("c321", "C321", null, "soleil", ["#303137", "#8a95ac"], 3),
      c("c409", "C409", null, "soleil", ["#372c24", "#8b8076"], 3),
      c("c415", "C415", null, "soleil", ["#685c61", "#9a929a"], 3),
      c("c420", "C420", null, "soleil", ["#2c272f", "#7a7589"], 3),
      c("c432", "C432", null, "vue", ["#747365", "#c3c2b5"], 3),
      c("c440", "C440", null, "soleil", ["#513b34", "#8e848b"], 3),
      c("c441", "C441", null, "soleil", ["#6d5e53", "#b4b1a4"], 3),
      c("c460", "C460", null, "soleil", ["#482524", "#a97177"], 3),
      c("c476", "C476", null, "soleil", ["#6c5f60", "#a09397"], 3)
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
      c("c100", "C100", null, "soleil", ["#302822", "#928c8d"], 3),
      c("c105", "C105", null, "soleil", ["#2f2827", "#8d898c"], 3),
      c("c126", "C126", null, "soleil", ["#634b49", "#9d8f8d"], 3)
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
      c("c303", "C303", null, "soleil", ["#635a5b", "#a2b3cf"], 3),
      c("c408", "C408", null, "soleil", ["#8b7969", "#a6a29d"], 3),
      c("c419", "C419", null, "soleil", ["#655e5f", "#a39eaa"], 3),
      c("c422", "C422", null, "soleil", ["#6a6780", "#9594b4"], 3),
      c("c427", "C427", null, "soleil", ["#5b595f", "#9698b3"], 3),
      c("c454", "C454", null, "soleil", ["#69625f", "#96a7c3"], 3),
      c("c475", "C475", null, "vue", ["#5d5a56", "#c0c2bc"], 3),
      c("c479", "C479", null, "vue", ["#535453", "#cbcdc9"], 3)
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
      c("c301", "C301", null, "soleil", ["#73727a", "#a19eaa"], 3),
      c("c303", "C303", null, "soleil", ["#5b6578", "#91a2bf"], 3),
      c("c506", "C506", null, "soleil", ["#797872", "#9da19d"], 3),
      c("c519", "C519", null, "soleil", ["#817c83", "#a4a1ac"], 3),
      c("c520", "C520", null, "soleil", ["#7a7880", "#a6a2ae"], 3),
      c("c528", "C528", null, "soleil", ["#717794", "#9098ba"], 3),
      c("c531", "C531", null, "soleil", ["#88828a", "#a6a2ae"], 3),
      c("c547", "C547", null, "vue", ["#a4a5a1", "#caceca"], 3)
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
      c("c107", "C107", null, "soleil", ["#202632", "#8995a9"], 3),
      c("c115", "C115", null, "soleil", ["#2a2529", "#888089"], 3),
      c("c121", "C121", null, "soleil", ["#462321", "#6d4743"], 3),
      c("c134", "C134", null, "soleil", ["#302c39", "#807a92"], 3)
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
      c("c100", "C100", null, "soleil", ["#302828", "#898189"], 3),
      c("c303", "C303", null, "soleil", ["#1d2029", "#8592a6"], 3)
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
      c("c105", "C105", null, "soleil", ["#363032", "#aea8af"], 3),
      c("c107", "C107", null, "soleil", ["#222730", "#8393ab"], 3),
      c("c151", "C151", null, "soleil", ["#533a3b", "#90899a"], 3),
      c("c303", "C303", null, "soleil", ["#1c1f25", "#8393ac"], 3),
      c("c304", "C304", null, "vue", ["#221b1e", "#dabdc6"], 3)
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
      c("c121", "C121", null, "soleil", ["#3f301f", "#bdaf9b"], 3)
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
      c("c100", "C100", null, "soleil", ["#383231", "#b3aeb2"], 3),
      c("c107", "C107", null, "soleil", ["#262a33", "#8493ac"], 3),
      c("c115", "C115", null, "soleil", ["#312c2d", "#a09da3"], 3),
      c("c151", "C151", null, "soleil", ["#5a3c3b", "#978fa0"], 3),
      c("c154", "C154", null, "soleil", ["#8b807e", "#aca6ac"], 3),
      c("c184", "C184", null, "soleil", ["#696378", "#a3a0ad"], 3),
      c("c303", "C303", null, "soleil", ["#22242c", "#8d9cb7"], 3),
      c("c307", "C307", null, "soleil", ["#231c1c", "#ad8479"], 3)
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
      c("c426", "C426", null, "soleil", ["#252a2e", "#869cad"], 3),
      c("53-c302", "C302", 53, "soleil", ["#262426", "#96939a"], 3),
      c("53-c409", "C409", 53, "soleil", ["#463e34", "#948d7f"], 3),
      c("53-c420", "C420", 53, "soleil", ["#3c3940", "#818094"], 3),
      c("53-c440", "C440", 53, "soleil", ["#665149", "#9d97a0"], 3),
      c("53-c476", "C476", 53, "soleil", ["#86797a", "#a7a0a4"], 3),
      c("56-c321", "C321", 56, "soleil", ["#4c5056", "#8ea8c2"], 3),
      c("56-c408", "C408", 56, "soleil", ["#867b6a", "#968e7c"], 3),
      c("56-c424", "C424", 56, "soleil", ["#5d5b63", "#818095"], 2),
      c("56-c477", "C477", 56, "soleil", ["#857d6d", "#958e7f"], 3)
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
      c("c321", "C321", null, "soleil", ["#363b48", "#8391a9"], 3),
      c("c321-1", "C321-1", null, "soleil", ["#312820", "#898279"], 3),
      c("c415", "C415", null, "soleil", ["#82797d", "#9e979d"], 3),
      c("c420", "C420", null, "soleil", ["#2a262e", "#807b88"], 3),
      c("c432", "C432", null, "soleil", ["#585850", "#acada4"], 3),
      c("c440", "C440", null, "soleil", ["#4f3b34", "#8e8589"], 3),
      c("c441", "C441", null, "soleil", ["#74675c", "#b4b4a7"], 3),
      c("c460", "C460", null, "soleil", ["#3e1d20", "#a67076"], 3),
      c("c461", "C461", null, "soleil", ["#775851", "#ab7d70"], 3)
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
      c("c100", "C100", null, "soleil", ["#302921", "#939296"], 3),
      c("c107", "C107", null, "soleil", ["#232b31", "#8398ac"], 3),
      c("c113", "C113", null, "soleil", ["#352f2e", "#96949a"], 3),
      c("c154", "C154", null, "soleil", ["#837c7f", "#b2a7a2"], 3),
      c("c303", "C303", null, "soleil", ["#0c131a", "#7691a8"], 3)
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
      c("c100", "C100", null, "soleil", ["#282120", "#a5a0a6"], 3),
      c("c153", "C153", null, "soleil", ["#827671", "#a89fa0"], 3)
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
      c("c140", "C140", null, "vue", ["#5f392b", "#cebaae"], 3)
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
      c("c302", "C302", null, "soleil", ["#201c20", "#88818b"], 3),
      c("c320", "C320", null, "soleil", ["#363337", "#968f99"], 3),
      c("c321", "C321", null, "soleil", ["#3e4049", "#8591a6"], 3),
      c("c409", "C409", null, "soleil", ["#3e3428", "#7f7567"], 3),
      c("c420", "C420", null, "soleil", ["#342f39", "#756f83"], 3),
      c("c426", "C426", null, "soleil", ["#2d2d33", "#8292aa"], 3),
      c("c432", "C432", null, "soleil", ["#6b6a5d", "#afaea5"], 3),
      c("c440", "C440", null, "soleil", ["#59443f", "#8f878f"], 3),
      c("c461", "C461", null, "soleil", ["#846258", "#ab7f72"], 3),
      c("c476", "C476", null, "soleil", ["#6f6265", "#958c93"], 3),
      c("c477", "C477", null, "soleil", ["#675f53", "#867f71"], 3),
      c("c478", "C478", null, "soleil", ["#7b7281", "#a7a1b3"], 3)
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
      c("c100", "C100", null, "soleil", ["#2b221e", "#a6a1a7"], 3),
      c("c115", "C115", null, "soleil", ["#2e2727", "#9d989e"], 3),
      c("c153", "C153", null, "soleil", ["#837570", "#a59fa3"], 3),
      c("c307", "C307", null, "soleil", ["#1f1513", "#af8579"], 3)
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
      c("c107", "C107", null, "soleil", ["#1c212c", "#858fa2"], 3),
      c("c135", "C135", null, "soleil", ["#5d5c73", "#858497"], 3),
      c("c154", "C154", null, "soleil", ["#7e7373", "#a29696"], 3),
      c("c184", "C184", null, "soleil", ["#70677b", "#b4afb9"], 3),
      c("c303", "C303", null, "soleil", ["#15191f", "#828d9d"], 3)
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
      c("c604", "C604", null, "soleil", ["#19191b", "#768fa3"], 3),
      c("c621", "C621", null, "soleil", ["#2e201f", "#8c806d"], 3)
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
      c("c603", "C603", null, "soleil", ["#08080b", "#4e4f55"], 3),
      c("c604", "C604", null, "soleil", ["#060608", "#5b6976"], 3),
      c("c621", "C621", null, "soleil", ["#24090b", "#796355"], 3)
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
      c("c108", "C108", null, "soleil", ["#110f12", "#594f52"], 3),
      c("c141", "C141", null, "soleil", ["#2d1615", "#9a8a76"], 3),
      c("c148", "C148", null, "soleil", ["#372724", "#8d8082"], 3),
      c("c148-2", "C148-2", null, "soleil", ["#4e342c", "#a77d6b"], 3),
      c("c162", "C162", null, "soleil", ["#382d24", "#968272"], 3),
      c("c182", "C182", null, "soleil", ["#38161a", "#9a6f71"], 3),
      c("c628", "C628", null, "soleil", ["#161110", "#6a6057"], 3)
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
      c("c101", "C101", null, "soleil", ["#131217", "#7d889c"], 3),
      c("c106", "C106", null, "soleil", ["#131112", "#9d9d93"], 3),
      c("c123", "C123", null, "soleil", ["#743125", "#9e8b7c"], 3),
      c("c126", "C126", null, "soleil", ["#523532", "#96888d"], 3),
      c("c147", "C147", null, "soleil", ["#3b3940", "#9b98a1"], 3),
      c("c155", "C155", null, "soleil", ["#56382e", "#b98d7b"], 3),
      c("c158", "C158", null, "soleil", ["#4e4d53", "#9daaba"], 3),
      c("c182", "C182", null, "soleil", ["#331719", "#b58284"], 3),
      c("c190", "C190", null, "vue", ["#757b92", "#d0cdcf"], 3),
      c("c605", "C605", null, "soleil", ["#131116", "#767189"], 3),
      c("c642", "C642", null, "soleil", ["#281819", "#837587"], 3)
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
      c("c100", "C100", null, "soleil", ["#232024", "#837d83"], 3),
      c("c100-1", "C100-1", null, "soleil", ["#5a5269", "#a7a3b3"], 3),
      c("c108", "C108", null, "soleil", ["#242022", "#706467"], 3),
      c("c123", "C123", null, "soleil", ["#704034", "#a08d7e"], 3),
      c("c136", "C136", null, "soleil", ["#4b4c5f", "#898895"], 3),
      c("c142", "C142", null, "soleil", ["#322323", "#76677d"], 3),
      c("c147", "C147", null, "soleil", ["#47454c", "#9f9aa3"], 3),
      c("c158", "C158", null, "soleil", ["#545258", "#9ba9ba"], 3),
      c("c163", "C163", null, "vue", ["#5f5b4b", "#c1c3b5"], 3),
      c("c182", "C182", null, "soleil", ["#422427", "#b98688"], 3),
      c("c190", "C190", null, "vue", ["#92a7c0", "#d4d5d6"], 3),
      c("c605", "C605", null, "soleil", ["#221f24", "#6f6682"], 3)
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
      c("c102", "C102", null, "soleil", ["#151215", "#6d6264"], 3),
      c("c102-1", "C102-1", null, "soleil", ["#161417", "#a4a595"], 3),
      c("c147", "C147", null, "soleil", ["#39363d", "#a7a3ac"], 3),
      c("c158", "C158", null, "soleil", ["#444248", "#9cafc4"], 3),
      c("c159", "C159", null, "soleil", ["#585165", "#9e99ac"], 3),
      c("c600", "C600", null, "soleil", ["#161417", "#89848b"], 3),
      c("c605", "C605", null, "soleil", ["#131115", "#6e6680"], 3),
      c("c642", "C642", null, "soleil", ["#2d1716", "#7b6e86"], 3)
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
      c("c102", "C102", null, "soleil", ["#242023", "#736669"], 3),
      c("c106", "C106", null, "soleil", ["#211f20", "#a4a497"], 3),
      c("c123", "C123", null, "soleil", ["#733f37", "#9d9080"], 3),
      c("c142", "C142", null, "soleil", ["#312426", "#796c82"], 3),
      c("c155", "C155", null, "soleil", ["#5a4039", "#ba8f7d"], 3),
      c("c159", "C159", null, "soleil", ["#564e62", "#a49faf"], 3),
      c("c190", "C190", null, "vue", ["#6c7486", "#c6c3c8"], 3),
      c("c600", "C600", null, "soleil", ["#222023", "#858086"], 3),
      c("c605", "C605", null, "soleil", ["#211e24", "#726b82"], 3),
      c("c622", "C622", null, "soleil", ["#322122", "#a8a494"], 3)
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
      c("c108", "C108", null, "soleil", ["#131114", "#685c5f"], 3),
      c("c109", "C109", null, "soleil", ["#131115", "#68627b"], 3),
      c("c123", "C123", null, "soleil", ["#723629", "#9b8c7c"], 3),
      c("c126", "C126", null, "soleil", ["#442a28", "#8d7e7f"], 3),
      c("c142", "C142", null, "soleil", ["#271615", "#73657b"], 3),
      c("c148", "C148", null, "soleil", ["#372524", "#a19aa0"], 3),
      c("c159", "C159", null, "soleil", ["#656370", "#b0b0bc"], 3),
      c("c163", "C163", null, "vue", ["#473d31", "#bdbbad"], 3),
      c("c190", "C190", null, "vue", ["#626779", "#b9b9c0"], 3),
      c("c600", "C600", null, "soleil", ["#121014", "#7e797f"], 3),
      c("c606", "C606", null, "soleil", ["#131214", "#a3a494"], 3),
      c("c628", "C628", null, "soleil", ["#181311", "#796e64"], 3)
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
      c("46-c109", "C109", 46, "soleil", ["#151519", "#888aa6"], 3),
      c("46-c148", "C148", 46, "soleil", ["#332626", "#a39ba1"], 3),
      c("46-c159", "C159", 46, "soleil", ["#6f6f86", "#aeafc2"], 3),
      c("46-c163", "C163", 46, "vue", ["#3e372f", "#bebeb0"], 3),
      c("50-c105", "C105", 50, "soleil", ["#1c1b1e", "#a09da3"], 3),
      c("50-c123", "C123", 50, "soleil", ["#65362e", "#9f8f7c"], 3),
      c("50-c142", "C142", 50, "soleil", ["#381f1f", "#9b98b1"], 3),
      c("50-c148-1", "C148-1", 50, "soleil", ["#392c2c", "#a49da2"], 3),
      c("50-c155", "C155", 50, "soleil", ["#51362e", "#bc8a74"], 3),
      c("50-c182", "C182", 50, "soleil", ["#3a1c1f", "#c18387"], 3)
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
      c("c108", "C108", null, "soleil", ["#17171a", "#84898f"], 3),
      c("c142", "C142", null, "soleil", ["#362120", "#938e9e"], 3),
      c("c159", "C159", null, "soleil", ["#63616e", "#a5a5b5"], 3),
      c("c163", "C163", null, "vue", ["#4f483b", "#c0c2b2"], 3),
      c("c600", "C600", null, "soleil", ["#19181a", "#a2a0a6"], 3)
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
      c("c159", "C159", null, "soleil", ["#52505e", "#a8a9b8"], 3),
      c("c163", "C163", null, "soleil", ["#322e27", "#9c9b90"], 3),
      c("c182", "C182", null, "soleil", ["#44232a", "#af7f86"], 3),
      c("c600", "C600", null, "soleil", ["#1a191c", "#807d83"], 3),
      c("c605", "C605", null, "soleil", ["#19191b", "#6b6a78"], 3)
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
      c("c101-3", "C101-3", null, "soleil", ["#111113", "#788291"], 3),
      c("47-c101", "C101", 47, "soleil", ["#2b2b2d", "#96a5b5"], 3),
      c("47-c109", "C109", 47, "soleil", ["#28272b", "#7d7b8f"], 3),
      c("47-c123", "C123", 47, "soleil", ["#783b30", "#a38b75"], 3),
      c("47-c182", "C182", 47, "soleil", ["#44292c", "#b8888b"], 3),
      c("47-c190", "C190", 47, "vue", ["#878c93", "#afbbc9"], 3),
      c("47-c605", "C605", 47, "soleil", ["#2b2a2e", "#9193a8"], 3),
      c("47-c642", "C642", 47, "soleil", ["#413433", "#8d8499"], 3),
      c("52-c101-1", "C101-1", 52, "soleil", ["#272729", "#9fb2c7"], 3),
      c("52-c109-1", "C109-1", 52, "soleil", ["#2b2a2e", "#8c8aa2"], 3),
      c("52-c126", "C126", 52, "soleil", ["#4c393a", "#aea5ac"], 3),
      c("52-c136", "C136", 52, "soleil", ["#4c576f", "#a6aabb"], 3),
      c("52-c142", "C142", 52, "soleil", ["#372c2b", "#8e8599"], 3),
      c("52-c163", "C163", 52, "vue", ["#423b30", "#bebfb2"], 3),
      c("52-c605-1", "C605-1", 52, "soleil", ["#242427", "#8b8ba5"], 3),
      c("55-c142-2", "C142-2", 55, "soleil", ["#2c1e1e", "#817889"], 3)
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
      c("c142", "C142", null, "soleil", ["#281613", "#90858c"], 3),
      c("c155", "C155", null, "soleil", ["#51372d", "#b48b79"], 3),
      c("c159", "C159", null, "soleil", ["#55515a", "#a9a9b7"], 3),
      c("c605", "C605", null, "soleil", ["#111113", "#7b7b87"], 3)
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
      c("50-c605-1", "C605-1", 50, "soleil", ["#1a191d", "#787886"], 3),
      c("51-c102", "C102", 51, "soleil", ["#1a1a1b", "#7a7982"], 3),
      c("51-c159", "C159", 51, "soleil", ["#55535f", "#a1a0b0"], 3),
      c("51-c163", "C163", 51, "soleil", ["#443d33", "#b1ae9d"], 3),
      c("51-c600", "C600", 51, "soleil", ["#1b1b1d", "#88858b"], 3),
      c("56-c108", "C108", 56, "soleil", ["#1a191c", "#81818a"], 3),
      c("56-c136", "C136", 56, "soleil", ["#383c4d", "#9896a3"], 3),
      c("56-c142", "C142", 56, "soleil", ["#301e1c", "#80778d"], 3),
      c("56-c158", "C158", 56, "soleil", ["#3f3d43", "#899bb1"], 3),
      c("56-c605", "C605", 56, "soleil", ["#1a191c", "#7a778c"], 3)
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
      c("c303", "C303", null, "soleil", ["#2d323f", "#94a6c4"], 3),
      c("c501", "C501", null, "vue", ["#565550", "#b6bab5"], 3),
      c("c512", "C512", null, "soleil", ["#554d55", "#94919d"], 3),
      c("c520", "C520", null, "soleil", ["#413e46", "#8c8b98"], 3),
      c("c531", "C531", null, "soleil", ["#50494d", "#94919d"], 3),
      c("c545", "C545", null, "soleil", ["#5a5e5b", "#b3b8b4"], 3)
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
      c("c303", "C303", null, "soleil", ["#3f424d", "#90a5c5"], 3),
      c("c501", "C501", null, "vue", ["#807a70", "#babfbb"], 3),
      c("c522", "C522", null, "soleil", ["#4b4d5c", "#808aaa"], 3),
      c("c545", "C545", null, "vue", ["#777874", "#b7bbb6"], 3)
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
      c("c409", "C409", null, "soleil", ["#545658", "#8a9091"], 3),
      c("c420", "C420", null, "soleil", ["#404453", "#7986a9"], 3),
      c("c426", "C426", null, "soleil", ["#3f4655", "#91a7c7"], 3),
      c("c432", "C432", null, "vue", ["#6d6a66", "#b6bcb5"], 3),
      c("c440", "C440", null, "soleil", ["#59535f", "#908da1"], 3),
      c("c460", "C460", null, "soleil", ["#795057", "#bf8794"], 3),
      c("c476", "C476", null, "soleil", ["#675f69", "#9693a0"], 3)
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
      c("c420", "C420", null, "soleil", ["#404250", "#7a86a6"], 3),
      c("c426", "C426", null, "soleil", ["#343949", "#8da4c6"], 3),
      c("c440", "C440", null, "soleil", ["#5a525a", "#9391a0"], 3),
      c("c476", "C476", null, "soleil", ["#5e5863", "#918f9d"], 3),
      c("c477", "C477", null, "soleil", ["#555453", "#8b8f90"], 3)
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
      c("c420", "C420", null, "soleil", ["#313039", "#8d8fa7"], 3),
      c("50-c409", "C409", 50, "soleil", ["#443e34", "#938d7c"], 3),
      c("50-c415", "C415", 50, "soleil", ["#6f6668", "#9d989e"], 3),
      c("50-c432", "C432", 50, "vue", ["#7b7c6a", "#bec2b3"], 3),
      c("50-c440", "C440", 50, "soleil", ["#614e45", "#a0999c"], 3),
      c("50-c460", "C460", 50, "soleil", ["#5f3734", "#c2888d"], 3),
      c("50-c476", "C476", 50, "soleil", ["#8a7e7f", "#a6a0a6"], 3),
      c("53-c302", "C302", 53, "soleil", ["#4a4545", "#a29da5"], 3),
      c("53-c321", "C321", 53, "soleil", ["#484e56", "#8faac4"], 3),
      c("53-c441", "C441", 53, "vue", ["#85796d", "#b9bdad"], 3)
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
      c("c100-1", "C100-1", null, "soleil", ["#312a1c", "#a59d90"], 3),
      c("c194", "C194", null, "vue", ["#a57464", "#d6ba9b"], 3)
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
