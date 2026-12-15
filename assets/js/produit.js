/* Fiche produit : chargement depuis l'URL, galerie, coloris et panier */

(function () {
  "use strict";

  var DESKTOP = window.matchMedia("(min-width: 992px)");
  var selection = { modele: null, coloris: null };

  // Descriptions par type de verres
  var VERRES = {
    soleil: "Verres en nylon teinté avec protection UV400 et traitement antireflet sur la face intérieure.",
    vue: "Verres de démonstration clairs : nos opticiens les remplacent par vos verres correcteurs en boutique."
  };

  // Récupère le modèle et le coloris depuis ?id=&coloris=
  function lireUrl() {
    var parametres = new URLSearchParams(window.location.search);
    var modele = BinoclesCatalogue.trouverModele(parametres.get("id")) || BINOCLES_MODELES[0];
    var coloris = BinoclesCatalogue.trouverColoris(modele, parametres.get("coloris")) || modele.coloris[0];
    return { modele: modele, coloris: coloris };
  }

  // Met à jour l'URL sans recharger la page
  function enregistrerUrl(modele, coloris) {
    var url = new URL(window.location.href);
    url.searchParams.set("id", modele.id);
    url.searchParams.set("coloris", coloris.fichier);
    window.history.replaceState(null, "", url);
  }

  // Injecte du texte dans les éléments [data-produit="cle"]
  function remplir(cle, texte) {
    document.querySelectorAll('[data-produit="' + cle + '"]').forEach(function (el) {
      el.textContent = texte;
    });
  }

  // Mise à jour des informations de la fiche
  function afficherModele(modele) {
    remplir("prix", BinoclesCatalogue.formaterPrix(modele.prix));
    remplir("description", modele.description);
  }

  function texteTaille(modele, coloris) {
    if (!coloris.taille) {
      return "Calibre standard. Nos opticiens ajustent la monture à votre visage en boutique.";
    }
    var autres = modele.tailles.filter(function (t) { return t !== coloris.taille; });
    var texte = "Calibre " + coloris.taille + " mm.";
    if (autres.length) {
      texte += " Ce modèle existe aussi en " + autres.join(" et ") + " mm (voir les autres coloris).";
    }
    return texte;
  }

  function afficherColoris(modele, coloris) {
    selection.modele = modele;
    selection.coloris = coloris;

    var nom = BinoclesCatalogue.nomComplet(modele, coloris);
    document.title = nom + " - Binocles Metz";
    remplir("nom", nom);
    remplir("coloris-nom", coloris.code);
    remplir("coloris-code", coloris.code.replace(/^C/, ""));
    remplir("materiaux", VERRES[coloris.categorie]);
    remplir("taille", texteTaille(modele, coloris));

    // Pré-remplit le formulaire de contact pour réserver ce modèle
    var lien = document.querySelector('[data-produit="lien-reserver"]');
    if (lien) {
      lien.href = "contact.html?sujet=reservation&produit=" + encodeURIComponent(nom);
    }
  }

  // Construit les slides et indicateurs du carrousel Bootstrap
  function construireGalerie(modele, coloris) {
    var galerie = document.getElementById("galerie-produit");
    var conteneur = galerie.querySelector(".carousel-inner");
    var points = galerie.querySelector(".carousel-indicators");
    var photos = coloris.photos;

    // Détruit l'ancienne instance avant de reconstruire la galerie
    var ancien = bootstrap.Carousel.getInstance(galerie);
    if (ancien) ancien.dispose();
    conteneur.replaceChildren();
    points.replaceChildren();

    var legendes = ["vue de face", "vue de trois quarts", "détail"];

    photos.forEach(function (source, index) {
      var diapo = document.createElement("div");
      diapo.className = "carousel-item" + (index === 0 ? " active" : "");

      var image = document.createElement("img");
      image.src = source;
      image.alt = BinoclesCatalogue.nomComplet(modele, coloris) + ", " + legendes[index];
      image.className = "galerie-image";
      image.width = 800;
      image.height = 1067;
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

    galerie.classList.toggle("galerie-unique", photos.length < 2);

    bootstrap.Carousel.getOrCreateInstance(galerie);
  }

  // Génère les pastilles radio bicolores
  function construireColoris(modele, colorisActif) {
    var liste = document.querySelector(".coloris-liste");
    liste.replaceChildren();

    modele.coloris.forEach(function (coloris) {
      var id = "coloris-" + coloris.fichier;

      var input = document.createElement("input");
      input.type = "radio";
      input.name = "coloris";
      input.id = id;
      input.value = coloris.fichier;
      input.className = "visually-hidden coloris-input";
      input.checked = coloris === colorisActif;

      var pastille = document.createElement("label");
      pastille.htmlFor = id;
      pastille.className = "coloris-pastille";
      pastille.title = coloris.code + (coloris.taille ? " - calibre " + coloris.taille : "");
      pastille.style.setProperty("--couleur-1", coloris.couleurs[0]);
      pastille.style.setProperty("--couleur-2", coloris.couleurs[1]);

      var texte = document.createElement("span");
      texte.className = "visually-hidden";
      texte.textContent = pastille.title;
      pastille.appendChild(texte);

      input.addEventListener("change", function () {
        afficherColoris(modele, coloris);
        construireGalerie(modele, coloris);
        enregistrerUrl(modele, coloris);
      });

      liste.append(input, pastille);
    });
  }

  // Ouvre tous les volets de l'accordéon sur desktop
  function ouvrirDetailsSurDesktop() {
    if (!DESKTOP.matches) return;
    document.querySelectorAll("#details-produit .accordion-collapse").forEach(function (volet) {
      volet.classList.add("show");
    });
    document.querySelectorAll("#details-produit .accordion-button").forEach(function (bouton) {
      bouton.classList.remove("collapsed");
      bouton.setAttribute("aria-expanded", "true");
    });
  }

  // Ajoute la sélection au panier et ouvre le tiroir
  function gererPanier() {
    var bouton = document.getElementById("ajouter-panier");
    if (!bouton || typeof BinoclesPanier === "undefined") return;

    bouton.addEventListener("click", function () {
      if (!selection.modele || !selection.coloris) return;

      BinoclesPanier.ajouter({
        id: selection.modele.id,
        coloris: selection.coloris.fichier,
        nom: BinoclesCatalogue.nomComplet(selection.modele, selection.coloris),
        prix: selection.modele.prix,
        image: selection.coloris.photos[0]
      });
      BinoclesPanier.ouvrir();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("galerie-produit")) return;

    var choix = lireUrl();
    afficherModele(choix.modele);
    afficherColoris(choix.modele, choix.coloris);
    construireGalerie(choix.modele, choix.coloris);
    construireColoris(choix.modele, choix.coloris);
    ouvrirDetailsSurDesktop();
    gererPanier();
  });
})();
