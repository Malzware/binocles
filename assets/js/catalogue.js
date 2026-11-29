/* ==========================================================================
   Binocles — Affichage des montures
   Crée les cartes produit à partir du catalogue (produits.js) dans tout
   élément portant l'attribut data-catalogue.
     data-limite="8"  → n'affiche que les 8 premières montures
   Nécessite : produits.js chargé avant ce fichier.
   ========================================================================== */

var BinoclesCatalogue = (function () {
  "use strict";

  /* Formate un prix en euros à la française : 480 → « 480 € » */
  function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR") + " €";
  }

  /* Crée la carte d'une monture (composant « Carte produit » de la maquette).
     La photo de trois quarts apparaît au survol (voir components.css). */
  function creerCarte(produit) {
    var carte = document.createElement("article");
    carte.className = "carte-produit";
    carte.dataset.categorie = produit.categorie;
    carte.dataset.nouveaute = produit.nouveaute;
    carte.dataset.prix = produit.prix;

    var lien = document.createElement("a");
    lien.href = "produit.html?id=" + encodeURIComponent(produit.id);
    lien.className = "carte-produit-lien";

    var cadre = document.createElement("div");
    cadre.className = "carte-produit-photo";

    var photo = document.createElement("img");
    photo.src = produit.photo;
    photo.alt = "Monture " + produit.nom + ", vue de face";
    photo.loading = "lazy";
    photo.width = 600;
    photo.height = 660;

    var photoSurvol = document.createElement("img");
    photoSurvol.src = produit.photoSurvol;
    photoSurvol.alt = "";
    photoSurvol.loading = "lazy";
    photoSurvol.className = "photo-survol";
    photoSurvol.setAttribute("aria-hidden", "true");

    cadre.append(photo, photoSurvol);

    var nom = document.createElement("h3");
    nom.className = "carte-produit-nom";
    nom.textContent = produit.nom;

    var prix = document.createElement("p");
    prix.className = "carte-produit-prix";
    prix.textContent = formaterPrix(produit.prix);

    lien.append(cadre, nom, prix);
    carte.appendChild(lien);
    return carte;
  }

  /* Remplit une grille avec une liste de montures */
  function afficher(grille, produits) {
    var fragment = document.createDocumentFragment();
    produits.forEach(function (produit) {
      fragment.appendChild(creerCarte(produit));
    });
    grille.replaceChildren(fragment);
  }

  /* Grilles simples de la page (ex. « Nos derniers arrivages » sur l'accueil) */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-catalogue]").forEach(function (grille) {
      var limite = parseInt(grille.dataset.limite, 10) || BINOCLES_PRODUITS.length;
      afficher(grille, BINOCLES_PRODUITS.slice(0, limite));
    });
  });

  /* Fonctions réutilisées par la page Lunettes et la fiche produit */
  return {
    formaterPrix: formaterPrix,
    creerCarte: creerCarte,
    afficher: afficher
  };
})();
