/* Page Lunettes : filtrage par gamme, tri et pagination mobile */

(function () {
  "use strict";

  var PAR_PAGE_MOBILE = 8;
  var DESKTOP = window.matchMedia("(min-width: 992px)");

  var etat = {
    filtre: "tout",
    tri: "prix-croissant",
    affichees: PAR_PAGE_MOBILE
  };

  var TITRES = {
    tout: "Nos derniers arrivages",
    soleil: "Lunettes de soleil",
    vue: "Lunettes de vue",
    nouveautes: "Nouveautés"
  };

  var grille, titre, compteur, boutonVoirPlus, messageVide, selectTri;

  // Filtre les modèles selon la gamme active (1 carte par modèle)
  function filtrer(modeles) {
    var resultats = [];
    modeles.forEach(function (modele) {
      var coloris = modele.coloris[0];
      if (etat.filtre === "soleil" || etat.filtre === "vue") {
        coloris = modele.coloris.find(function (c) { return c.categorie === etat.filtre; });
      } else if (etat.filtre === "nouveautes" && !modele.nouveaute) {
        coloris = null;
      }
      if (coloris) resultats.push({ modele: modele, coloris: coloris });
    });
    return resultats;
  }

  // Trie une copie des résultats sans modifier le catalogue
  function trier(resultats) {
    var copie = resultats.slice();
    if (etat.tri === "prix-croissant") {
      copie.sort(function (a, b) { return a.modele.prix - b.modele.prix; });
    } else if (etat.tri === "prix-decroissant") {
      copie.sort(function (a, b) { return b.modele.prix - a.modele.prix; });
    } else if (etat.tri === "nouveautes") {
      copie.sort(function (a, b) { return Number(b.modele.nouveaute) - Number(a.modele.nouveaute); });
    }
    return copie;
  }

  // Applique filtre + tri et met à jour la grille
  function mettreAJour() {
    var resultats = trier(filtrer(BINOCLES_MODELES));
    // Toutes les montures sur desktop, pagination sur mobile
    var limite = DESKTOP.matches ? resultats.length : etat.affichees;

    BinoclesCatalogue.afficher(grille, resultats.slice(0, limite));

    compteur.textContent = resultats.length;
    messageVide.hidden = resultats.length > 0;
    boutonVoirPlus.hidden = limite >= resultats.length;

  }

  // Met à jour le titre de la page selon le filtre
  function afficherTitre() {
    titre.textContent = TITRES[etat.filtre];
    if (etat.filtre !== "tout") {
      document.title = TITRES[etat.filtre] + " - Binocles Metz";
    }
  }

  // Lit le paramètre ?filtre= dans l'URL
  function lireFiltreDepuisUrl() {
    var filtre = new URLSearchParams(window.location.search).get("filtre");
    var valides = ["tout", "soleil", "vue", "nouveautes"];
    if (valides.indexOf(filtre) !== -1) {
      etat.filtre = filtre;
    }
  }

  // Événements : tri, "Voir plus" et changement de taille d'écran
  function brancherEvenements() {
    selectTri.addEventListener("change", function () {
      etat.tri = selectTri.value;
      mettreAJour();
    });

    boutonVoirPlus.addEventListener("click", function () {
      etat.affichees += PAR_PAGE_MOBILE;
      mettreAJour();
    });

    DESKTOP.addEventListener("change", mettreAJour);
  }

  document.addEventListener("DOMContentLoaded", function () {
    grille = document.getElementById("grille-lunettes");
    if (!grille) return;

    titre = document.getElementById("catalogue-titre");
    compteur = document.querySelector("[data-compteur]");
    boutonVoirPlus = document.querySelector(".voir-plus");
    messageVide = document.querySelector(".catalogue-vide");
    selectTri = document.getElementById("tri");

    lireFiltreDepuisUrl();
    afficherTitre();
    brancherEvenements();
    mettreAJour();
  });
})();
