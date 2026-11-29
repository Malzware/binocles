/* ==========================================================================
   Binocles — Page Lunettes (liste des montures)
   1. Filtres par gamme : Tout / Soleil / Vue / Nouveautés
   2. Tri : prix croissant, prix décroissant, nouveautés d'abord
   3. Bouton « Voir plus de montures » (mobile : 8 montures par page)
   Le filtre peut être choisi depuis le sous-menu : lunettes.html?filtre=soleil
   Nécessite : produits.js et catalogue.js.
   ========================================================================== */

(function () {
  "use strict";

  var PAR_PAGE_MOBILE = 8;
  var DESKTOP = window.matchMedia("(min-width: 992px)");

  /* État courant de la page */
  var etat = {
    filtre: "tout",
    tri: "prix-croissant",
    affichees: PAR_PAGE_MOBILE
  };

  var grille, compteur, boutonVoirPlus, messageVide, boutonsFiltre, selectTri;

  /* ------------------------------------------------------------------------
     1. Filtrage : renvoie les montures de la gamme choisie
     ------------------------------------------------------------------------ */
  function filtrer(produits) {
    return produits.filter(function (produit) {
      if (etat.filtre === "soleil" || etat.filtre === "vue") {
        return produit.categorie === etat.filtre;
      }
      if (etat.filtre === "nouveautes") {
        return produit.nouveaute;
      }
      return true; // « Tout »
    });
  }

  /* ------------------------------------------------------------------------
     2. Tri : renvoie une copie triée (le catalogue d'origine n'est pas modifié)
     ------------------------------------------------------------------------ */
  function trier(produits) {
    var copie = produits.slice();
    if (etat.tri === "prix-croissant") {
      copie.sort(function (a, b) { return a.prix - b.prix; });
    } else if (etat.tri === "prix-decroissant") {
      copie.sort(function (a, b) { return b.prix - a.prix; });
    } else if (etat.tri === "nouveautes") {
      copie.sort(function (a, b) { return Number(b.nouveaute) - Number(a.nouveaute); });
    }
    return copie;
  }

  /* ------------------------------------------------------------------------
     Affichage : applique filtre + tri puis met à jour la grille, le compteur
     et le bouton « Voir plus ».
     ------------------------------------------------------------------------ */
  function mettreAJour() {
    var resultats = trier(filtrer(BINOCLES_PRODUITS));
    // Sur desktop, toutes les montures sont visibles d'un coup (comme la maquette)
    var limite = DESKTOP.matches ? resultats.length : etat.affichees;

    BinoclesCatalogue.afficher(grille, resultats.slice(0, limite));

    compteur.textContent = resultats.length;
    messageVide.hidden = resultats.length > 0;
    boutonVoirPlus.hidden = limite >= resultats.length;

    // État visuel des boutons de filtre
    boutonsFiltre.forEach(function (bouton) {
      bouton.setAttribute("aria-pressed", String(bouton.dataset.filtre === etat.filtre));
    });
  }

  /* Garde le filtre dans l'URL, pour pouvoir partager ou recharger la page */
  function enregistrerFiltreDansUrl() {
    var url = new URL(window.location.href);
    if (etat.filtre === "tout") {
      url.searchParams.delete("filtre");
    } else {
      url.searchParams.set("filtre", etat.filtre);
    }
    window.history.replaceState(null, "", url);
  }

  /* Lit le filtre demandé dans l'URL (liens du sous-menu « Lunettes ») */
  function lireFiltreDepuisUrl() {
    var filtre = new URLSearchParams(window.location.search).get("filtre");
    var valides = ["tout", "soleil", "vue", "nouveautes"];
    if (valides.indexOf(filtre) !== -1) {
      etat.filtre = filtre;
    }
  }

  /* ------------------------------------------------------------------------
     Écouteurs d'événements
     ------------------------------------------------------------------------ */
  function brancherEvenements() {
    boutonsFiltre.forEach(function (bouton) {
      bouton.addEventListener("click", function () {
        etat.filtre = bouton.dataset.filtre;
        etat.affichees = PAR_PAGE_MOBILE; // on repart de la première page
        enregistrerFiltreDansUrl();
        mettreAJour();
      });
    });

    selectTri.addEventListener("change", function () {
      etat.tri = selectTri.value;
      mettreAJour();
    });

    boutonVoirPlus.addEventListener("click", function () {
      etat.affichees += PAR_PAGE_MOBILE;
      mettreAJour();
    });

    // Passage mobile ↔ desktop (rotation d'une tablette, redimensionnement)
    DESKTOP.addEventListener("change", mettreAJour);
  }

  document.addEventListener("DOMContentLoaded", function () {
    grille = document.getElementById("grille-lunettes");
    if (!grille) return;

    compteur = document.querySelector("[data-compteur]");
    boutonVoirPlus = document.querySelector(".voir-plus");
    messageVide = document.querySelector(".catalogue-vide");
    boutonsFiltre = document.querySelectorAll(".filtre");
    selectTri = document.getElementById("tri");

    lireFiltreDepuisUrl();
    brancherEvenements();
    mettreAJour();
  });
})();
