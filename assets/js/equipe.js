/* Cartes équipe : affichage de la bio au toucher et au clavier */

(function () {
  "use strict";

  var CLASSE_ACTIVE = "est-retournee";

  function basculer(carte, cartes) {
    var dejaActive = carte.classList.contains(CLASSE_ACTIVE);
    // Une seule carte ouverte à la fois
    cartes.forEach(function (autre) { autre.classList.remove(CLASSE_ACTIVE); });
    if (!dejaActive) carte.classList.add(CLASSE_ACTIVE);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var cartes = document.querySelectorAll(".carte-membre");

    cartes.forEach(function (carte) {
      // Écran tactile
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
