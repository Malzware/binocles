/* Page Lunettes : filtrage par gamme, tri et pagination mobile */

let filtreActif = "tout";
let triActif = "prix-croissant";
let nbAffichees = 8;

const TITRES_CATALOGUE = {
  tout: "Nos derniers arrivages",
  soleil: "Lunettes de soleil",
  vue: "Lunettes de vue",
  nouveautes: "Nouveautés"
};

function filtrerModeles() {
  const resultats = [];

  for (const modele of BINOCLES_MODELES) {
    let coloris = modele.coloris[0];
    if (filtreActif === "soleil" || filtreActif === "vue") {
      coloris = modele.coloris.find(function (c) { return c.categorie === filtreActif; });
    } else if (filtreActif === "nouveautes" && !modele.nouveaute) {
      coloris = null;
    }
    if (coloris) resultats.push({ modele: modele, coloris: coloris });
  }

  return resultats;
}

function trierModeles(liste) {
  const copie = liste.slice();

  if (triActif === "prix-croissant") {
    copie.sort(function (a, b) { return a.modele.prix - b.modele.prix; });
  } else if (triActif === "prix-decroissant") {
    copie.sort(function (a, b) { return b.modele.prix - a.modele.prix; });
  } else if (triActif === "nouveautes") {
    copie.sort(function (a, b) { return Number(b.modele.nouveaute) - Number(a.modele.nouveaute); });
  }

  return copie;
}

function afficherCatalogue() {
  const grille = document.getElementById("grille-lunettes");
  const resultats = trierModeles(filtrerModeles());
  const limite = window.innerWidth >= 992 ? resultats.length : nbAffichees;

  afficherCartesProduits(grille, resultats.slice(0, limite));

  document.querySelector("[data-compteur]").textContent = resultats.length;
  document.querySelector(".catalogue-vide").hidden = resultats.length > 0;
  document.querySelector(".voir-plus").hidden = limite >= resultats.length;
}

document.addEventListener("DOMContentLoaded", function () {
  if (!document.getElementById("grille-lunettes")) return;

  const filtreUrl = new URLSearchParams(window.location.search).get("filtre");
  if (TITRES_CATALOGUE[filtreUrl]) {
    filtreActif = filtreUrl;
  }

  document.getElementById("catalogue-titre").textContent = TITRES_CATALOGUE[filtreActif];
  if (filtreActif !== "tout") {
    document.title = TITRES_CATALOGUE[filtreActif] + " - Binocles Metz";
  }

  document.getElementById("tri").addEventListener("change", function (event) {
    triActif = event.target.value;
    afficherCatalogue();
  });

  document.querySelector(".voir-plus").addEventListener("click", function () {
    nbAffichees += 8;
    afficherCatalogue();
  });

  window.addEventListener("resize", afficherCatalogue);
  afficherCatalogue();
});
