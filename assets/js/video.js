/* ==========================================================================
   Binocles - Vidéo de campagne (hero de l'accueil)
   La vidéo se lance seule, sans son et en boucle (attributs HTML).
   - Si le fichier est absent, l'affiche (poster) reste visible.
   - Si l'utilisateur a demandé moins d'animations, la vidéo ne se lance pas.
   - Un bouton permet de mettre en pause ou de relancer la lecture.
   ========================================================================== */

(function () {
  "use strict";

  var MOINS_ANIMATIONS = window.matchMedia("(prefers-reduced-motion: reduce)");

  function gererVideoHero() {
    var hero = document.querySelector(".hero-accueil");
    if (!hero) return;

    var video = hero.querySelector(".hero-accueil-media");
    var bouton = hero.querySelector(".hero-accueil-pause");
    if (!video || !bouton) return;

    // Réglage système « réduire les animations » : pas de lecture automatique
    if (MOINS_ANIMATIONS.matches) {
      video.removeAttribute("autoplay");
      video.pause();
    }

    // Le bouton n'apparaît que si la vidéo a pu être chargée
    // (il reste caché tant que le fichier vidéo n'existe pas)
    video.addEventListener("loadeddata", function () {
      bouton.hidden = false;
      bouton.textContent = video.paused ? "Lire la vidéo" : "Mettre en pause";
    });

    video.addEventListener("playing", function () {
      bouton.hidden = false;
      bouton.textContent = "Mettre en pause";
    });

    video.addEventListener("pause", function () {
      bouton.textContent = "Lire la vidéo";
    });

    bouton.addEventListener("click", function () {
      if (video.paused) {
        var lecture = video.play();
        // play() renvoie une promesse rejetée si la lecture est impossible
        if (lecture && lecture.catch) lecture.catch(function () {});
      } else {
        video.pause();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", gererVideoHero);
})();
