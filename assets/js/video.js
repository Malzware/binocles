/* Vidéo du hero de l'accueil (bouton pause / lecture) */

document.addEventListener("DOMContentLoaded", function () {
  const video = document.querySelector(".hero-accueil-media");
  const bouton = document.querySelector(".hero-accueil-pause");
  if (!video || !bouton) return;

  // N'affiche le bouton pause qu'une fois la vidéo chargée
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
      video.play();
    } else {
      video.pause();
    }
  });
});
