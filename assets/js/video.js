/* ==========================================================================
   Binocles — Vidéos
   1. Vidéo en fenêtre modale (hero de l'accueil, bouton « Lire la vidéo »)
   2. Lecteur intégré (section « Visite du cabinet » de la page Ophtalmologie)
   Si le fichier vidéo est absent, un message remplace le lecteur.
   ========================================================================== */

(function () {
  "use strict";

  var MESSAGE_ABSENTE = "La vidéo sera bientôt disponible.";

  /* Affiche un message à la place d'une vidéo qui ne peut pas être lue */
  function signalerErreur(video) {
    var message = document.createElement("p");
    message.className = "video-erreur";
    message.textContent = MESSAGE_ABSENTE;
    video.replaceWith(message);
  }

  /* ------------------------------------------------------------------------
     1. Fenêtre modale Bootstrap : lecture à l'ouverture, pause à la fermeture
     ------------------------------------------------------------------------ */
  function gererVideosModales() {
    document.querySelectorAll(".modal-video").forEach(function (modale) {
      var video = modale.querySelector("video");
      if (!video) return;

      video.addEventListener("error", function () { signalerErreur(video); }, true);

      modale.addEventListener("shown.bs.modal", function () {
        if (!video.isConnected) return;
        // Premier affichage : on lance le chargement (preload="none" dans le HTML)
        if (video.readyState === 0) video.load();
        var lecture = video.play();
        // play() renvoie une promesse rejetée si la lecture est impossible
        if (lecture && lecture.catch) lecture.catch(function () {});
      });

      modale.addEventListener("hide.bs.modal", function () {
        if (video.isConnected) video.pause();
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Lecteur intégré : l'affiche (poster + bouton lecture) est remplacée
        par la balise <video> au clic, pour ne charger la vidéo qu'à la demande.
     ------------------------------------------------------------------------ */
  function gererLecteursIntegres() {
    document.querySelectorAll(".lecteur-video").forEach(function (lecteur) {
      var bouton = lecteur.querySelector(".lecteur-video-bouton");
      if (!bouton) return;

      bouton.addEventListener("click", function () {
        var video = document.createElement("video");
        video.controls = true;
        video.playsInline = true;
        video.poster = lecteur.dataset.poster || "";
        video.className = "lecteur-video-media";

        var source = document.createElement("source");
        source.src = lecteur.dataset.src;
        source.type = "video/mp4";
        // L'erreur de chargement est émise par la balise <source>
        source.addEventListener("error", function () { signalerErreur(video); });
        video.appendChild(source);

        bouton.replaceWith(video);
        var lecture = video.play();
        if (lecture && lecture.catch) lecture.catch(function () {});
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    gererVideosModales();
    gererLecteursIntegres();
  });
})();
