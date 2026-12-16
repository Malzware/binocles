/* Catalogue des montures (47 modèles, 133 coloris) */

var BINOCLES_MODELES = (function () {
  "use strict";

  var DOSSIER = "assets/img/produits/";

  // Helper pour déclarer un coloris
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
    id: "rayban-meta",
    nom: "RAY-BAN X META",
    prix: 359,
    nouveaute: true,
    tailles: [52],
    description: "Monture connectée Ray-Ban x Meta en acétate sculpté : caméra 12 MP intégrée, audio open-ear dans les branches et assistant Meta AI. Déclinée en 3 coloris.",
    coloris: [
      c("52-c101", "C101", 52, "soleil", ["#1a1a1a", "#3d363a"], 3),
      c("52-c155", "C155", 52, "soleil", ["#6b442a", "#3a2518"], 3),
      c("52-c190", "C190", 52, "vue", ["#1a1a1a", "#d8d8d8"], 3)
    ]
  },
  {
    id: "project-19",
    nom: "PROJECT 19",
    prix: 480,
    nouveaute: true,
    tailles: [50],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("50-c101", "C101", 50, "soleil", ["#28292a", "#787e88"], 3),
      c("50-c136", "C136", 50, "soleil", ["#516285", "#36394a"], 3),
      c("50-c155", "C155", 50, "soleil", ["#80543f", "#5c3f32"], 3)
    ]
  },
  {
    id: "akira",
    nom: "AKIRA",
    prix: 465,
    nouveaute: true,
    tailles: [],
    description: "Monture Akira, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#2d2a2d", "#dec29d"], 3),
      c("c432", "C432", null, "vue", ["#99a28b", "#5a5c48"], 3),
      c("c409", "C409", null, "soleil", ["#2c2726", "#f0d2ac"], 3)
    ]
  },
  {
    id: "amaru",
    nom: "AMARU",
    prix: 575,
    nouveaute: true,
    tailles: [],
    description: "Monture Amaru, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c301", "C301", null, "soleil", ["#433f45", "#878389"], 3),
      c("c541", "C541", null, "vue", ["#adaba4", "#4b4f48"], 3),
      c("c500", "C500", null, "soleil", ["#ebcfa5", "#63514f"], 3)
    ]
  },
  {
    id: "kai",
    nom: "KAI",
    prix: 455,
    nouveaute: true,
    tailles: [],
    description: "Monture Kai, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#1f1d1f", "#72686a"], 3),
      c("c409", "C409", null, "soleil", ["#2a2625", "#edd2b0"], 3),
      c("c432", "C432", null, "soleil", ["#4f503e", "#e5c5b0"], 3)
    ]
  },
  {
    id: "r05",
    nom: "R05",
    prix: 560,
    nouveaute: true,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 3 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#575b64", "#b0b5bb"], 3),
      c("c501", "C501", null, "vue", ["#cbc3ae", "#514334"], 3),
      c("c512", "C512", null, "soleil", ["#ac9e9f", "#473835"], 3)
    ]
  },
  {
    id: "anya",
    nom: "ANYA",
    prix: 445,
    nouveaute: true,
    tailles: [],
    description: "Monture Anya, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c420", "C420", null, "soleil", ["#242124", "#a0928b"], 3),
      c("c432", "C432", null, "soleil", ["#494d3a", "#e6c6af"], 3),
      c("c440", "C440", null, "soleil", ["#4e342d", "#9e7659"], 3)
    ]
  },
  {
    id: "dane",
    nom: "DANE",
    prix: 435,
    nouveaute: true,
    tailles: [51],
    description: "Monture Dane, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("51-c302", "C302", 51, "soleil", ["#3d3a3a", "#756e6a"], 3),
      c("51-c409", "C409", 51, "soleil", ["#3f3b37", "#e8d5b6"], 3),
      c("51-c426", "C426", 51, "soleil", ["#4a4a4c", "#a3a1a0"], 3)
    ]
  },
  {
    id: "timothy",
    nom: "TIMOTHY",
    prix: 530,
    nouveaute: true,
    tailles: [],
    description: "Monture Timothy, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c301", "C301", null, "soleil", ["#9c98a4", "#4c494d"], 3),
      c("c506", "C506", null, "soleil", ["#8f958f", "#574e41"], 3),
      c("c519", "C519", null, "soleil", ["#9e98a1", "#564949"], 3)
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
    description: "Monture Axel, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c409", "C409", null, "soleil", ["#332e2c", "#efd4b2"], 3),
      c("c432", "C432", null, "vue", ["#5e634c", "#a7a591"], 3),
      c("c420", "C420", null, "soleil", ["#222124", "#9a8b85"], 3)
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
    description: "Monture Curtis, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#322d2f", "#d8c1b9"], 3),
      c("c475", "C475", null, "vue", ["#464443", "#aeaea8"], 3),
      c("c408", "C408", null, "soleil", ["#5d3d31", "#edcea5"], 3)
    ]
  },
  {
    id: "dwayne",
    nom: "DWAYNE",
    prix: 540,
    nouveaute: false,
    tailles: [],
    description: "Monture Dwayne, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c301", "C301", null, "soleil", ["#8c8b96", "#272626"], 3),
      c("c547", "C547", null, "vue", ["#bdc2bc", "#46433c"], 3),
      c("c303", "C303", null, "soleil", ["#2c2a2d", "#7c8ea9"], 3)
    ]
  },
  {
    id: "eddie",
    nom: "EDDIE",
    prix: 415,
    nouveaute: false,
    tailles: [],
    description: "Monture Eddie, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c107", "C107", null, "soleil", ["#211f22", "#828590"], 3),
      c("c115", "C115", null, "soleil", ["#221f21", "#dec3aa"], 3),
      c("c121", "C121", null, "soleil", ["#4a2623", "#cabcb8"], 3)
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
    description: "Monture Gina, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c105", "C105", null, "soleil", ["#312e2f", "#9b9296"], 3),
      c("c304", "C304", null, "vue", ["#2b282a", "#b0a6a8"], 3),
      c("c107", "C107", null, "soleil", ["#2c2c2f", "#677589"], 3)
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
    description: "Monture Joe, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#322f2f", "#e9cea2"], 3),
      c("c107", "C107", null, "soleil", ["#313135", "#858a94"], 3),
      c("c154", "C154", null, "soleil", ["#998c8a", "#eacfb9"], 3)
    ]
  },
  {
    id: "juno",
    nom: "JUNO",
    prix: 445,
    nouveaute: false,
    tailles: [53],
    description: "Monture Juno, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("53-c302", "C302", 53, "soleil", ["#3d3a3a", "#a69a8e"], 3),
      c("53-c409", "C409", 53, "soleil", ["#312e2b", "#ead5b3"], 3),
      c("53-c440", "C440", 53, "soleil", ["#6a4d3f", "#bc9e82"], 3)
    ]
  },
  {
    id: "lana",
    nom: "LANA",
    prix: 435,
    nouveaute: false,
    tailles: [],
    description: "Monture Lana, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c420", "C420", null, "soleil", ["#2d2b2f", "#978984"], 3),
      c("c432", "C432", null, "soleil", ["#8e937d", "#414536"], 3),
      c("c440", "C440", null, "soleil", ["#66483c", "#987964"], 3)
    ]
  },
  {
    id: "leo",
    nom: "LEO",
    prix: 415,
    nouveaute: false,
    tailles: [],
    description: "Monture Leo, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#222221", "#e9ce92"], 3),
      c("c107", "C107", null, "soleil", ["#222325", "#7e8a94"], 3),
      c("c154", "C154", null, "soleil", ["#8c807e", "#efd2b6"], 3)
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
    description: "Monture Miles, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c302", "C302", null, "soleil", ["#2f2c2f", "#625b5b"], 3),
      c("c409", "C409", null, "soleil", ["#332d2a", "#efd2ac"], 3),
      c("c432", "C432", null, "soleil", ["#8e8f7b", "#474a38"], 3)
    ]
  },
  {
    id: "paul",
    nom: "PAUL",
    prix: 405,
    nouveaute: false,
    tailles: [],
    description: "Monture Paul, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#2b2727", "#e0c298"], 3),
      c("c115", "C115", null, "soleil", ["#2b2829", "#d8bea9"], 3),
      c("c153", "C153", null, "soleil", ["#928178", "#e5c79f"], 3)
    ]
  },
  {
    id: "pierce",
    nom: "PIERCE",
    prix: 425,
    nouveaute: false,
    tailles: [],
    description: "Monture Pierce, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("c107", "C107", null, "soleil", ["#232225", "#858790"], 3),
      c("c135", "C135", null, "soleil", ["#555769", "#1c1919"], 3),
      c("c184", "C184", null, "soleil", ["#655e62", "#1e191a"], 3)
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
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c108", "C108", null, "soleil", ["#2e2b2d", "#0f0e0f"], 3),
      c("c141", "C141", null, "soleil", ["#301f1e", "#d79133"], 3),
      c("c162", "C162", null, "soleil", ["#3a3027", "#86735a"], 3)
    ]
  },
  {
    id: "project-05",
    nom: "PROJECT 05",
    prix: 450,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c101", "C101", null, "soleil", ["#2f2d30", "#8a8686"], 3),
      c("c190", "C190", null, "vue", ["#7c7276", "#d7c0a9"], 3),
      c("c106", "C106", null, "soleil", ["#333031", "#9a948b"], 3)
    ]
  },
  {
    id: "project-06",
    nom: "PROJECT 06",
    prix: 460,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c100", "C100", null, "soleil", ["#2e2c2e", "#0e0d0f"], 3),
      c("c163", "C163", null, "vue", ["#7c7358", "#b2ae9e"], 3),
      c("c100-1", "C100-1", null, "soleil", ["#3f3b46", "#b6b2be"], 3)
    ]
  },
  {
    id: "project-07",
    nom: "PROJECT 07",
    prix: 445,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c102", "C102", null, "soleil", ["#2f2c2e", "#b3adab"], 3),
      c("c102-1", "C102-1", null, "soleil", ["#302e2f", "#918b80"], 3),
      c("c159", "C159", null, "soleil", ["#655d75", "#38353f"], 3)
    ]
  },
  {
    id: "project-09",
    nom: "PROJECT 09",
    prix: 455,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c102", "C102", null, "soleil", ["#2f2c2e", "#b0aaa9"], 3),
      c("c190", "C190", null, "vue", ["#d4cbc5", "#605655"], 3),
      c("c106", "C106", null, "soleil", ["#302d2e", "#8d8781"], 3)
    ]
  },
  {
    id: "project-10",
    nom: "PROJECT 10",
    prix: 465,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c108", "C108", null, "soleil", ["#2d2a2c", "#b3acaa"], 3),
      c("c163", "C163", null, "vue", ["#6e5f43", "#a8a495"], 3),
      c("c109", "C109", null, "soleil", ["#2e2b2f", "#0f0e10"], 3)
    ]
  },
  {
    id: "project-13",
    nom: "PROJECT 13",
    prix: 470,
    nouveaute: false,
    tailles: [46],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("46-c109", "C109", 46, "soleil", ["#363639", "#81839d"], 3),
      c("46-c163", "C163", 46, "vue", ["#40382d", "#887e69"], 3),
      c("46-c148", "C148", 46, "soleil", ["#40302d", "#9c8a88"], 3)
    ]
  },
  {
    id: "project-14",
    nom: "PROJECT 14",
    prix: 435,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c108", "C108", null, "soleil", ["#373739", "#bdbbb9"], 3),
      c("c163", "C163", null, "vue", ["#8d7f5c", "#423d34"], 3),
      c("c142", "C142", null, "soleil", ["#442e2c", "#817987"], 3)
    ]
  },
  {
    id: "project-15",
    nom: "PROJECT 15",
    prix: 450,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c159", "C159", null, "soleil", ["#878699", "#3c3b45"], 3),
      c("c163", "C163", null, "soleil", ["#484337", "#a1a19b"], 3),
      c("c600", "C600", null, "soleil", ["#38383a", "#807e83"], 3)
    ]
  },
  {
    id: "project-16",
    nom: "PROJECT 16",
    prix: 475,
    nouveaute: false,
    tailles: [47],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("47-c101", "C101", 47, "soleil", ["#363638", "#a9acae"], 3),
      c("47-c190", "C190", 47, "vue", ["#9da6b2", "#645c53"], 3),
      c("47-c109", "C109", 47, "soleil", ["#343435", "#7a788b"], 3)
    ]
  },
  {
    id: "project-17",
    nom: "PROJECT 17",
    prix: 440,
    nouveaute: false,
    tailles: [],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("c142", "C142", null, "soleil", ["#402b29", "#da921c"], 3),
      c("c155", "C155", null, "soleil", ["#94684d", "#4d3125"], 3),
      c("c159", "C159", null, "soleil", ["#848291", "#3f3b42"], 3)
    ]
  },
  {
    id: "project-18",
    nom: "PROJECT 18",
    prix: 485,
    nouveaute: false,
    tailles: [51],
    description: "Monture en acétate aux lignes franches, issue de la ligne Project. Un dessin graphique qui se décline en 3 coloris.",
    coloris: [
      c("51-c102", "C102", 51, "soleil", ["#353536", "#bdbbb9"], 3),
      c("51-c159", "C159", 51, "soleil", ["#747081", "#323138"], 3),
      c("51-c163", "C163", 51, "soleil", ["#8d7f5a", "#3d3931"], 3)
    ]
  },
  {
    id: "r01",
    nom: "R01",
    prix: 545,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 3 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#2d2b32", "#80818e"], 3),
      c("c501", "C501", null, "vue", ["#a89987", "#473f38"], 3),
      c("c512", "C512", null, "soleil", ["#48393a", "#e2c8bc"], 3)
    ]
  },
  {
    id: "r02",
    nom: "R02",
    prix: 525,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 3 coloris.",
    coloris: [
      c("c303", "C303", null, "soleil", ["#8195b5", "#2e2c32"], 3),
      c("c501", "C501", null, "vue", ["#a9a49a", "#483c34"], 3),
      c("c522", "C522", null, "soleil", ["#6f7899", "#252328"], 3)
    ]
  },
  {
    id: "r03",
    nom: "R03",
    prix: 555,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 3 coloris.",
    coloris: [
      c("c409", "C409", null, "soleil", ["#928c84", "#3f3a3a"], 3),
      c("c432", "C432", null, "vue", ["#ae9d91", "#4a413a"], 3),
      c("c420", "C420", null, "soleil", ["#6c7a9f", "#34333b"], 3)
    ]
  },
  {
    id: "r04",
    nom: "R04",
    prix: 535,
    nouveaute: false,
    tailles: [],
    description: "Monture fine et légère de la ligne R, pensée pour se faire oublier au quotidien. Disponible en 3 coloris.",
    coloris: [
      c("c420", "C420", null, "soleil", ["#737992", "#2a282d"], 3),
      c("c426", "C426", null, "soleil", ["#8191ad", "#212023"], 3),
      c("c476", "C476", null, "soleil", ["#857d84", "#3a3337"], 3)
    ]
  },
  {
    id: "richy",
    nom: "RICHY",
    prix: 445,
    nouveaute: false,
    tailles: [50],
    description: "Monture Richy, dessinée pour un port quotidien et déclinée en 3 coloris.",
    coloris: [
      c("50-c409", "C409", 50, "soleil", ["#373430", "#d7ccb7"], 3),
      c("50-c432", "C432", 50, "vue", ["#5f644c", "#a8aa94"], 3),
      c("50-c440", "C440", 50, "soleil", ["#5d4439", "#bc9773"], 3)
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

  // Génère les chemins des photos : assets/img/produits/<id>/<fichier>-<vue>.jpg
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
