/* Vidéo du hero de l'accueil (pause et prefers-reduced-motion) */

(function () {
  "use strict";

  var MOINS_ANIMATIONS = window.matchMedia("(prefers-reduced-motion: reduce)");

  function gererVideoHero() {
    var hero = document.querySelector(".hero-accueil");
    if (!hero) return;

    var video = hero.querySelector(".hero-accueil-media");
    var bouton = hero.querySelector(".hero-accueil-pause");
    if (!video || !bouton) return;

    // Désactive la lecture auto si l'utilisateur réduit les animations
    if (MOINS_ANIMATIONS.matches) {
      video.removeAttribute("autoplay");
      video.pause();
    }

    // Affiche le bouton pause uniquement si la vidéo charge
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
        // Ignore le rejet si le navigateur bloque la lecture
        if (lecture && lecture.catch) lecture.catch(function () {});
      } else {
        video.pause();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", gererVideoHero);
})();
