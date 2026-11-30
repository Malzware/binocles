/* ==========================================================================
   Binocles — Scripts communs à toutes les pages
   1. Lien actif dans la navigation
   2. Sous-menu « Lunettes » : clic direct vers la page sur desktop
   3. Fermeture du menu mobile au clic sur une ancre
   4. Bouton « Retour en haut »
   5. Inscription à la newsletter
   6. Accueil : header transparent qui devient blanc au défilement
   ========================================================================== */

(function () {
  "use strict";

  /* Point de rupture desktop, identique au breakpoint « lg » de Bootstrap */
  var DESKTOP = window.matchMedia("(min-width: 992px) and (hover: hover)");

  /* ------------------------------------------------------------------------
     1. Lien actif : la balise <body data-page="…"> indique la page en cours,
        le lien de navigation correspondant est souligné.
     ------------------------------------------------------------------------ */
  function marquerLienActif() {
    var page = document.body.dataset.page;
    if (!page) return;

    document.querySelectorAll("[data-page-lien]").forEach(function (lien) {
      if (lien.dataset.pageLien === page) {
        lien.classList.add("active");
        lien.setAttribute("aria-current", "page");
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Sur desktop, le sous-menu s'ouvre au survol (CSS). Un clic sur
        « Lunettes » doit alors ouvrir la page au lieu de replier le menu.
        Sur mobile, le clic garde son comportement Bootstrap (déplier).
     ------------------------------------------------------------------------ */
  function gererLienLunettes() {
    var lien = document.querySelector(".site-header .dropdown-toggle");
    if (!lien) return;

    lien.addEventListener("click", function (evenement) {
      if (DESKTOP.matches) {
        // Empêche Bootstrap de traiter le clic, puis suit le lien
        evenement.stopPropagation();
        window.location.href = lien.getAttribute("href");
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Dans le menu mobile, un lien vers une ancre de la page en cours
        (ex. « Prendre rendez-vous » sur la page Ophtalmologie) doit fermer
        le menu pour laisser voir la section.
     ------------------------------------------------------------------------ */
  function fermerMenuSurAncre() {
    var menu = document.getElementById("menu-principal");
    if (!menu || typeof bootstrap === "undefined") return;

    menu.querySelectorAll("a[href*='#']").forEach(function (lien) {
      lien.addEventListener("click", function () {
        var url = new URL(lien.href);
        if (url.pathname === window.location.pathname) {
          bootstrap.Offcanvas.getOrCreateInstance(menu).hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Retour en haut de page, avec défilement doux (géré par le CSS)
     ------------------------------------------------------------------------ */
  function gererRetourHaut() {
    document.querySelectorAll(".retour-haut").forEach(function (bouton) {
      bouton.addEventListener("click", function () {
        window.scrollTo({ top: 0 });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Newsletter : vérifie l'adresse email et affiche un message.
        Aucune donnée n'est envoyée (site sans serveur).
     ------------------------------------------------------------------------ */
  function gererNewsletter() {
    var formulaire = document.querySelector(".newsletter");
    if (!formulaire) return;

    var champ = formulaire.querySelector("input[type='email']");
    var message = formulaire.querySelector(".newsletter-message");

    formulaire.addEventListener("submit", function (evenement) {
      evenement.preventDefault();

      if (!champ.value.trim() || !champ.checkValidity()) {
        message.textContent = "Saisissez une adresse email valide.";
        message.classList.add("est-erreur");
        champ.focus();
        return;
      }

      message.textContent = "Merci ! Vous êtes inscrit·e à la newsletter Binocles.";
      message.classList.remove("est-erreur");
      formulaire.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. Sur l'accueil, le header est transparent au-dessus du hero (CSS).
        Dès que la page défile, la classe .est-defile le rend blanc.
     ------------------------------------------------------------------------ */
  function gererHeaderAccueil() {
    if (document.body.dataset.page !== "accueil") return;
    var header = document.querySelector(".site-header");
    if (!header) return;

    function mettreAJour() {
      header.classList.toggle("est-defile", window.scrollY > 10);
    }

    window.addEventListener("scroll", mettreAJour, { passive: true });
    mettreAJour(); // page rechargée au milieu : état correct dès l'arrivée
  }

  /* Lancement une fois le HTML chargé */
  document.addEventListener("DOMContentLoaded", function () {
    marquerLienActif();
    gererLienLunettes();
    fermerMenuSurAncre();
    gererRetourHaut();
    gererNewsletter();
    gererHeaderAccueil();
  });
})();
