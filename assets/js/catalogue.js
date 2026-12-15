/* Fonctions utilitaires du catalogue et génération des cartes produit */

var BinoclesCatalogue = (function () {
  "use strict";

  // Formate un prix en euros : 480 -> "480 €"
  function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR") + " €";
  }

  // Nom affiché d'une monture (modèle, calibre, coloris)
  function nomComplet(modele, coloris) {
    var taille = coloris.taille ? " (" + coloris.taille + ")" : "";
    return modele.nom + taille + " - " + coloris.code;
  }

  // Recherche un modèle par id
  function trouverModele(id) {
    return BINOCLES_MODELES.find(function (modele) { return modele.id === id; }) || null;
  }

  // Recherche un coloris par nom de fichier
  function trouverColoris(modele, fichier) {
    return modele.coloris.find(function (coloris) { return coloris.fichier === fichier; }) || null;
  }

  // Lien vers la fiche produit d'un coloris
  function lienFiche(modele, coloris) {
    return "produit.html?id=" + encodeURIComponent(modele.id) +
      "&coloris=" + encodeURIComponent(coloris.fichier);
  }

  // Crée une carte produit (photo face + trois-quarts au survol)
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

  // Remplit une grille avec une liste de { modele, coloris }
  function afficher(grille, liste) {
    var fragment = document.createDocumentFragment();
    liste.forEach(function (element) {
      fragment.appendChild(creerCarte(element.modele, element.coloris));
    });
    grille.replaceChildren(fragment);
  }

  // Remplit les grilles [data-catalogue] (nouveautés sur l'accueil)
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-catalogue]").forEach(function (grille) {
      var nouveautes = BINOCLES_MODELES.filter(function (modele) { return modele.nouveaute; });
      var limite = parseInt(grille.dataset.limite, 10) || nouveautes.length;
      afficher(grille, nouveautes.slice(0, limite).map(function (modele) {
        return { modele: modele, coloris: modele.coloris[0] };
      }));
    });
  });

  return {
    formaterPrix: formaterPrix,
    nomComplet: nomComplet,
    trouverModele: trouverModele,
    trouverColoris: trouverColoris,
    creerCarte: creerCarte,
    afficher: afficher
  };
})();
