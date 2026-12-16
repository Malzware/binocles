/* Scripts communs : navigation, retour en haut, newsletter et header accueil */

document.addEventListener("DOMContentLoaded", function () {
  // Souligne le lien de la page courante
  const page = document.body.dataset.page;
  if (page) {
    for (const lien of document.querySelectorAll("[data-page-lien]")) {
      if (lien.dataset.pageLien === page) {
        lien.classList.add("active");
        lien.setAttribute("aria-current", "page");
      }
    }
  }

  // Sur desktop, clic sur "Lunettes" ouvre directement la page
  const lienLunettes = document.querySelector(".site-header .dropdown-toggle");
  if (lienLunettes) {
    lienLunettes.addEventListener("click", function (event) {
      if (window.innerWidth >= 992) {
        event.stopPropagation();
        window.location.href = lienLunettes.getAttribute("href");
      }
    });
  }

  // Ferme le menu mobile si on clique sur une ancre de la même page
  const menu = document.getElementById("menu-principal");
  if (menu) {
    for (const lien of menu.querySelectorAll("a[href*='#']")) {
      lien.addEventListener("click", function () {
        const url = new URL(lien.href);
        if (url.pathname === window.location.pathname) {
          bootstrap.Offcanvas.getOrCreateInstance(menu).hide();
        }
      });
    }
  }

  // Boutons retour en haut
  for (const bouton of document.querySelectorAll(".retour-haut")) {
    bouton.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
    });
  }

  // Newsletter
  const newsletter = document.querySelector(".newsletter");
  if (newsletter) {
    const champ = newsletter.querySelector("input[type='email']");
    const message = newsletter.querySelector(".newsletter-message");

    newsletter.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!champ.value.trim() || !champ.checkValidity()) {
        message.textContent = "Saisissez une adresse email valide.";
        message.classList.add("est-erreur");
        champ.focus();
        return;
      }
      message.textContent = "Merci ! Vous êtes inscrit·e à la newsletter Binocles.";
      message.classList.remove("est-erreur");
      newsletter.reset();
    });
  }

  // Header transparent en haut de l'accueil, blanc au défilement
  if (page === "accueil") {
    const header = document.querySelector(".site-header");
    function majHeader() {
      header.classList.toggle("est-defile", window.scrollY > 10);
    }
    window.addEventListener("scroll", majHeader);
    majHeader();
  }
});
