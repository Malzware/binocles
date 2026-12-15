/* Scripts communs : navigation, retour en haut, newsletter et header accueil */

(function () {
  "use strict";

  // Breakpoint desktop (lg Bootstrap) avec souris
  var DESKTOP = window.matchMedia("(min-width: 992px) and (hover: hover)");

  // Souligne le lien de la page courante (via body[data-page])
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

  // Sur desktop, le clic sur "Lunettes" ouvre la page (le sous-menu s'ouvre au survol)
  function gererLienLunettes() {
    var lien = document.querySelector(".site-header .dropdown-toggle");
    if (!lien) return;

    lien.addEventListener("click", function (evenement) {
      if (DESKTOP.matches) {
        evenement.stopPropagation();
        window.location.href = lien.getAttribute("href");
      }
    });
  }

  // Ferme le menu mobile si on clique sur une ancre de la page courante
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

  // Retour en haut de page
  function gererRetourHaut() {
    document.querySelectorAll(".retour-haut").forEach(function (bouton) {
      bouton.addEventListener("click", function () {
        window.scrollTo({ top: 0 });
      });
    });
  }

  // Validation locale du formulaire newsletter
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

  // Header transparent en haut de l'accueil, blanc au défilement
  function gererHeaderAccueil() {
    if (document.body.dataset.page !== "accueil") return;
    var header = document.querySelector(".site-header");
    if (!header) return;

    function mettreAJour() {
      header.classList.toggle("est-defile", window.scrollY > 10);
    }

    window.addEventListener("scroll", mettreAJour, { passive: true });
    mettreAJour();
  }

  document.addEventListener("DOMContentLoaded", function () {
    marquerLienActif();
    gererLienLunettes();
    fermerMenuSurAncre();
    gererRetourHaut();
    gererNewsletter();
    gererHeaderAccueil();
  });
})();
