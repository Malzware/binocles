/* ==========================================================================
   Binocles — Page Équipe
   Sur desktop, la biographie remplace la photo au survol (CSS :hover).
   Les écrans tactiles n'ont pas de survol : un appui sur la carte affiche
   la biographie, un second appui (ou un appui sur une autre carte) la masque.
   Au clavier : Entrée ou Espace sur une carte fait de même.
   ========================================================================== */

(function () {
  "use strict";

  var CLASSE_ACTIVE = "est-retournee";

  function basculer(carte, cartes) {
    var dejaActive = carte.classList.contains(CLASSE_ACTIVE);
    // Une seule carte retournée à la fois
    cartes.forEach(function (autre) { autre.classList.remove(CLASSE_ACTIVE); });
    if (!dejaActive) carte.classList.add(CLASSE_ACTIVE);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var cartes = document.querySelectorAll(".carte-membre");

    cartes.forEach(function (carte) {
      // Appui sur écran tactile
      carte.addEventListener("click", function () {
        if (window.matchMedia("(hover: none)").matches) {
          basculer(carte, cartes);
        }
      });

      // Clavier
      carte.addEventListener("keydown", function (evenement) {
        if (evenement.key === "Enter" || evenement.key === " ") {
          evenement.preventDefault();
          basculer(carte, cartes);
        }
      });
    });
  });
})();
