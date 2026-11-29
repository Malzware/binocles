/* ==========================================================================
   Binocles — Fiche produit (produit.html?id=…)
   1. Lecture de la monture demandée dans l'URL
   2. Remplissage des textes et du titre de la page
   3. Galerie photo (carrousel Bootstrap)
   4. Choix du coloris
   5. Ajout au panier (notification) et réservation en boutique
   Nécessite : produits.js et catalogue.js.
   ========================================================================== */

(function () {
  "use strict";

  var ID_PAR_DEFAUT = "amaru-c541";

  /* ------------------------------------------------------------------------
     1. Monture demandée : ?id=… ou, à défaut, la monture de la maquette
     ------------------------------------------------------------------------ */
  function trouverProduit() {
    var id = new URLSearchParams(window.location.search).get("id") || ID_PAR_DEFAUT;
    var produit = BINOCLES_PRODUITS.find(function (p) { return p.id === id; });
    return produit || BINOCLES_PRODUITS.find(function (p) { return p.id === ID_PAR_DEFAUT; });
  }

  /* Remplit tous les éléments [data-produit="cle"] avec le texte donné */
  function remplir(cle, texte) {
    document.querySelectorAll('[data-produit="' + cle + '"]').forEach(function (el) {
      el.textContent = texte;
    });
  }

  /* ------------------------------------------------------------------------
     2. Textes de la fiche
     ------------------------------------------------------------------------ */
  function afficherTextes(produit) {
    document.title = produit.nom + " — Binocles Metz";
    remplir("nom", produit.nom);
    remplir("toast-nom", produit.nom);
    remplir("prix", BinoclesCatalogue.formaterPrix(produit.prix));
    remplir("description", produit.description);
    remplir("materiaux", produit.materiaux);
    remplir("taille", produit.taille);

    // « Réserver en boutique » pré-remplit le formulaire de contact
    var lien = document.querySelector('[data-produit="lien-reserver"]');
    if (lien) {
      lien.href = "contact.html?sujet=reservation&produit=" + encodeURIComponent(produit.nom);
    }
  }

  /* ------------------------------------------------------------------------
     3. Galerie : une diapositive et un point indicateur par photo
     ------------------------------------------------------------------------ */
  function construireGalerie(produit) {
    var galerie = document.getElementById("galerie-produit");
    var conteneur = galerie.querySelector(".carousel-inner");
    var points = galerie.querySelector(".carousel-indicators");

    produit.galerie.forEach(function (source, index) {
      var diapo = document.createElement("div");
      diapo.className = "carousel-item" + (index === 0 ? " active" : "");

      var image = document.createElement("img");
      image.src = source;
      image.alt = produit.nom + ", photo " + (index + 1) + " sur " + produit.galerie.length;
      image.className = "galerie-image";
      if (index > 0) image.loading = "lazy";
      diapo.appendChild(image);
      conteneur.appendChild(diapo);

      var point = document.createElement("button");
      point.type = "button";
      point.dataset.bsTarget = "#galerie-produit";
      point.dataset.bsSlideTo = String(index);
      point.setAttribute("aria-label", "Afficher la photo " + (index + 1));
      if (index === 0) {
        point.className = "active";
        point.setAttribute("aria-current", "true");
      }
      points.appendChild(point);
    });

    // Une seule photo : flèches et points inutiles
    if (produit.galerie.length < 2) {
      galerie.classList.add("galerie-unique");
    }

    // Initialise le carrousel maintenant que les diapositives existent
    bootstrap.Carousel.getOrCreateInstance(galerie);
  }

  /* ------------------------------------------------------------------------
     4. Coloris : pastilles bicolores (boutons radio)
     ------------------------------------------------------------------------ */
  function construireColoris(produit) {
    var liste = document.querySelector(".coloris-liste");
    // Le coloris actif est celui indiqué dans le nom (ex. « C541 »)
    var codeActif = (produit.nom.match(/C\d+/) || [""])[0];

    produit.coloris.forEach(function (coloris, index) {
      var id = "coloris-" + coloris.code;
      var actif = coloris.code === codeActif || (!codeActif && index === 0);

      var input = document.createElement("input");
      input.type = "radio";
      input.name = "coloris";
      input.id = id;
      input.value = coloris.code;
      input.className = "visually-hidden coloris-input";
      input.checked = actif;

      var pastille = document.createElement("label");
      pastille.htmlFor = id;
      pastille.className = "coloris-pastille";
      pastille.title = coloris.nom + " (" + coloris.code + ")";
      pastille.style.setProperty("--couleur-1", coloris.couleurs[0]);
      pastille.style.setProperty("--couleur-2", coloris.couleurs[1]);

      var texte = document.createElement("span");
      texte.className = "visually-hidden";
      texte.textContent = coloris.nom;
      pastille.appendChild(texte);

      input.addEventListener("change", function () {
        remplir("coloris-nom", coloris.nom);
      });

      liste.append(input, pastille);
      if (actif) remplir("coloris-nom", coloris.nom);
    });

    // Si le coloris du nom n'existe pas dans la liste, on coche le premier
    if (!liste.querySelector("input:checked")) {
      liste.querySelector("input").checked = true;
    }
  }

  /* ------------------------------------------------------------------------
     5. Ajout au panier : notification (pas de vrai panier, site sans serveur)
     ------------------------------------------------------------------------ */
  function gererPanier() {
    var bouton = document.getElementById("ajouter-panier");
    var toast = document.getElementById("toast-panier");
    if (!bouton || !toast) return;

    bouton.addEventListener("click", function () {
      bootstrap.Toast.getOrCreateInstance(toast).show();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("galerie-produit")) return;

    var produit = trouverProduit();
    afficherTextes(produit);
    construireGalerie(produit);
    construireColoris(produit);
    gererPanier();
  });
})();
