/* Cartes équipe : affichage de la bio au toucher et au clavier */

document.addEventListener("DOMContentLoaded", function () {
  const cartes = document.querySelectorAll(".carte-membre");

  function basculer(carte) {
    const dejaActive = carte.classList.contains("est-retournee");
    for (const autre of cartes) {
      autre.classList.remove("est-retournee");
    }
    if (!dejaActive) carte.classList.add("est-retournee");
  }

  for (const carte of cartes) {
    carte.addEventListener("click", function () {
      // Détecte un écran tactile (sans survol souris) pour ouvrir la bio au clic
      if (window.matchMedia("(hover: none)").matches) {
        basculer(carte);
      }
    });

    carte.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        // Empêche la barre Espace de faire défiler la page vers le bas
        event.preventDefault();
        basculer(carte);
      }
    });
  }
});
