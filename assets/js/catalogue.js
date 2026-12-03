/* ==========================================================================
   Binocles - Affichage des montures
   Fonctions communes autour du catalogue (produits.js) :
   - nom affiché d'un coloris : « DANE (51) - C302 »
   - recherche d'un modèle ou d'un coloris
   - création des cartes produit
   Les éléments portant l'attribut data-catalogue sont remplis avec les
   nouveautés : data-limite="8" → les 8 premiers modèles.
   Nécessite : produits.js chargé avant ce fichier.
   ========================================================================== */

var BinoclesCatalogue = (function () {
  "use strict";

  /* Formate un prix en euros à la française : 480 → « 480 € » */
  function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR") + " €";
  }

  /* Nom affiché d'une monture : modèle, calibre s'il est connu, coloris */
  function nomComplet(modele, coloris) {
    var taille = coloris.taille ? " (" + coloris.taille + ")" : "";
    return modele.nom + taille + " - " + coloris.code;
  }

  /* Recherche d'un modèle par son identifiant (null s'il n'existe pas) */
  function trouverModele(id) {
    return BINOCLES_MODELES.find(function (modele) { return modele.id === id; }) || null;
  }

  /* Recherche d'un coloris par son nom de fichier (ex. « 51-c302 ») */
  function trouverColoris(modele, fichier) {
    return modele.coloris.find(function (coloris) { return coloris.fichier === fichier; }) || null;
  }

  /* Adresse de la fiche produit d'un coloris */
  function lienFiche(modele, coloris) {
    return "produit.html?id=" + encodeURIComponent(modele.id) +
      "&coloris=" + encodeURIComponent(coloris.fichier);
  }

  /* Crée la carte d'une monture (composant « Carte produit » de la maquette).
     La photo de trois quarts apparaît au survol (voir components.css). */
  function creerCarte(modele, coloris) {
    var carte = document.createElement("article");
    carte.className = "carte-produit";

    var lien = document.createElement("a");
    lien.href = lienFiche(modele, coloris);
    lien.className = "carte-produit-lien";

    var cadre = document.createElement("div");
    cadre.className = "carte-produit-photo";

    var photo = document.createElement("img");
    photo.src = coloris.photos[0];
    photo.alt = "Monture " + nomComplet(modele, coloris) + ", vue de face";
    photo.loading = "lazy";
    photo.width = 800;
    photo.height = 1067;
    cadre.appendChild(photo);

    if (coloris.photos[1]) {
      var photoSurvol = document.createElement("img");
      photoSurvol.src = coloris.photos[1];
      photoSurvol.alt = "";
      photoSurvol.loading = "lazy";
      photoSurvol.className = "photo-survol";
      photoSurvol.setAttribute("aria-hidden", "true");
      cadre.appendChild(photoSurvol);
    }

    var nom = document.createElement("h3");
    nom.className = "carte-produit-nom";
    nom.textContent = nomComplet(modele, coloris);

    var prix = document.createElement("p");
    prix.className = "carte-produit-prix";
    prix.textContent = formaterPrix(modele.prix);

    lien.append(cadre, nom, prix);
    carte.appendChild(lien);
    return carte;
  }

  /* Remplit une grille. Chaque élément de la liste est { modele, coloris }. */
  function afficher(grille, liste) {
    var fragment = document.createDocumentFragment();
    liste.forEach(function (element) {
      fragment.appendChild(creerCarte(element.modele, element.coloris));
    });
    grille.replaceChildren(fragment);
  }

  /* Grilles simples (« Nouveautés » sur l'accueil) : premier coloris de chaque
     modèle nouveau, dans l'ordre du catalogue */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-catalogue]").forEach(function (grille) {
      var nouveautes = BINOCLES_MODELES.filter(function (modele) { return modele.nouveaute; });
      var limite = parseInt(grille.dataset.limite, 10) || nouveautes.length;
      afficher(grille, nouveautes.slice(0, limite).map(function (modele) {
        return { modele: modele, coloris: modele.coloris[0] };
      }));
    });
  });

  /* Fonctions réutilisées par la page Lunettes et la fiche produit */
  return {
    formaterPrix: formaterPrix,
    nomComplet: nomComplet,
    trouverModele: trouverModele,
    trouverColoris: trouverColoris,
    creerCarte: creerCarte,
    afficher: afficher
  };
})();
