/* ==========================================================================
   Binocles — Panier latéral (tiroir Offcanvas commun à toutes les pages)
   1. Persistance des articles et des notes de commande dans localStorage
   2. Ajout, changement de quantité (1 à 10) et suppression d'un article
   3. Mise à jour en direct du compteur d'en-tête et du sous-total
   4. Notes de commande dépliables et validation de démonstration (modale)
   ========================================================================== */

var BinoclesPanier = (function () {
  "use strict";

  var CLE_ARTICLES = "binocles_panier";
  var CLE_NOTE = "binocles_panier_note";
  var MAX_QUANTITE = 10;

  var articles = [];
  var note = "";

  /* ------------------------------------------------------------------------
     1. Stockage local (protégé en cas de navigation privée restrictive)
     ------------------------------------------------------------------------ */
  function charger() {
    try {
      var brut = window.localStorage.getItem(CLE_ARTICLES);
      var parsed = brut ? JSON.parse(brut) : [];
      articles = Array.isArray(parsed) ? parsed : [];
      note = window.localStorage.getItem(CLE_NOTE) || "";
    } catch (erreur) {
      articles = [];
      note = "";
    }
  }

  function sauvegarder() {
    try {
      window.localStorage.setItem(CLE_ARTICLES, JSON.stringify(articles));
      window.localStorage.setItem(CLE_NOTE, note);
    } catch (erreur) {
      // Stockage indisponible : l'état reste en mémoire pour la session
    }
  }

  /* ------------------------------------------------------------------------
     2. Formatage et calculs
     ------------------------------------------------------------------------ */
  function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR") + " €";
  }

  function totalQuantite() {
    return articles.reduce(function (somme, article) {
      return somme + article.quantite;
    }, 0);
  }

  function calculerSousTotal() {
    return articles.reduce(function (somme, article) {
      return somme + article.prix * article.quantite;
    }, 0);
  }

  function lienArticle(article) {
    return "produit.html?id=" + encodeURIComponent(article.id) +
      "&coloris=" + encodeURIComponent(article.coloris);
  }

  /* ------------------------------------------------------------------------
     3. Rendu du tiroir et des compteurs dans le header
     ------------------------------------------------------------------------ */
  function creerElementArticle(article) {
    var item = document.createElement("li");
    item.className = "panier-article";

    var url = lienArticle(article);

    // Vignette produit cliquable
    var lienPhoto = document.createElement("a");
    lienPhoto.href = url;
    lienPhoto.className = "panier-article-photo";

    var image = document.createElement("img");
    image.src = article.image;
    image.alt = article.nom;
    image.width = 84;
    image.height = 105;
    lienPhoto.appendChild(image);

    // Colonne d'informations : nom, prix, quantité, retirer
    var infos = document.createElement("div");
    infos.className = "panier-article-infos";

    var lienNom = document.createElement("a");
    lienNom.href = url;
    lienNom.className = "panier-article-nom";
    lienNom.textContent = article.nom;

    var prix = document.createElement("p");
    prix.className = "panier-article-prix";
    prix.textContent = formaterPrix(article.prix);

    var select = document.createElement("select");
    select.className = "panier-qte";
    select.setAttribute("aria-label", "Quantité pour " + article.nom);

    for (var q = 1; q <= MAX_QUANTITE; q++) {
      var option = document.createElement("option");
      option.value = String(q);
      option.textContent = String(q);
      if (q === article.quantite) option.selected = true;
      select.appendChild(option);
    }

    select.addEventListener("change", function () {
      changerQuantite(article.cle, parseInt(select.value, 10));
    });

    var boutonRetirer = document.createElement("button");
    boutonRetirer.type = "button";
    boutonRetirer.className = "lien panier-retirer";
    boutonRetirer.textContent = "Retirer";
    boutonRetirer.addEventListener("click", function () {
      retirer(article.cle);
    });

    infos.append(lienNom, prix, select, boutonRetirer);
    item.append(lienPhoto, infos);
    return item;
  }

  function afficher() {
    var qteTotale = totalQuantite();
    var estVide = articles.length === 0;

    // Compteurs dans le header (desktop + mobile) et titre du tiroir
    document.querySelectorAll("[data-panier-compteur]").forEach(function (el) {
      el.textContent = String(qteTotale);
    });

    var tiroir = document.getElementById("tiroir-panier");
    if (!tiroir) return;

    var blocVide = tiroir.querySelector(".panier-vide");
    var libelleProduit = tiroir.querySelector(".panier-libelle-produit");
    var liste = tiroir.querySelector(".panier-liste");
    var pied = tiroir.querySelector(".panier-pied");
    var sousTotalEl = tiroir.querySelector("[data-panier-soustotal]");
    var champNote = tiroir.querySelector("#panier-note");

    if (blocVide) blocVide.hidden = !estVide;
    if (libelleProduit) libelleProduit.hidden = estVide;
    if (pied) pied.hidden = estVide;

    if (liste) {
      var fragment = document.createDocumentFragment();
      articles.forEach(function (article) {
        fragment.appendChild(creerElementArticle(article));
      });
      liste.replaceChildren(fragment);
      liste.hidden = estVide;
    }

    if (sousTotalEl) {
      sousTotalEl.textContent = formaterPrix(calculerSousTotal()) + " EUR";
    }

    if (champNote && champNote.value !== note) {
      champNote.value = note;
    }
  }

  /* ------------------------------------------------------------------------
     4. Actions publiques du panier
     ------------------------------------------------------------------------ */
  function ajouter(article) {
    var cle = article.id + "::" + article.coloris;
    var existant = articles.find(function (item) { return item.cle === cle; });

    if (existant) {
      existant.quantite = Math.min(MAX_QUANTITE, existant.quantite + 1);
    } else {
      articles.push({
        cle: cle,
        id: article.id,
        coloris: article.coloris,
        nom: article.nom,
        prix: article.prix,
        image: article.image,
        quantite: 1
      });
    }

    sauvegarder();
    afficher();
  }

  function changerQuantite(cle, quantite) {
    var article = articles.find(function (item) { return item.cle === cle; });
    if (!article) return;

    var q = Math.max(1, Math.min(MAX_QUANTITE, quantite || 1));
    article.quantite = q;
    sauvegarder();
    afficher();
  }

  function retirer(cle) {
    articles = articles.filter(function (item) { return item.cle !== cle; });
    sauvegarder();
    afficher();
  }

  function vider() {
    articles = [];
    note = "";
    sauvegarder();
    afficher();
  }

  function ouvrir() {
    var tiroir = document.getElementById("tiroir-panier");
    if (!tiroir || typeof bootstrap === "undefined") return;
    bootstrap.Offcanvas.getOrCreateInstance(tiroir).show();
  }

  /* ------------------------------------------------------------------------
     5. Interactions du tiroir (notes de commande et paiement fictif)
     ------------------------------------------------------------------------ */
  function brancherEvenements() {
    var tiroir = document.getElementById("tiroir-panier");
    if (!tiroir) return;

    var toggleNote = tiroir.querySelector("#panier-note-toggle");
    var zoneNote = tiroir.querySelector("#panier-note-zone");
    var iconeNote = tiroir.querySelector(".panier-note-icone");
    var champNote = tiroir.querySelector("#panier-note");
    var boutonPayer = tiroir.querySelector("#panier-payer");

    if (toggleNote && zoneNote) {
      toggleNote.addEventListener("click", function () {
        var ouvert = !zoneNote.hidden;
        zoneNote.hidden = ouvert;
        toggleNote.setAttribute("aria-expanded", String(!ouvert));
        if (iconeNote) iconeNote.textContent = ouvert ? "+" : "−";
        if (!ouvert && champNote) champNote.focus();
      });
    }

    if (champNote) {
      champNote.addEventListener("input", function () {
        note = champNote.value;
        sauvegarder();
      });
    }

    if (boutonPayer) {
      boutonPayer.addEventListener("click", function () {
        if (articles.length === 0) return;

        var instanceTiroir = bootstrap.Offcanvas.getInstance(tiroir);
        if (instanceTiroir) instanceTiroir.hide();

        vider();

        var modale = document.getElementById("modale-commande");
        if (modale && typeof bootstrap !== "undefined") {
          bootstrap.Modal.getOrCreateInstance(modale).show();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    charger();
    brancherEvenements();
    afficher();
  });

  return {
    ajouter: ajouter,
    changerQuantite: changerQuantite,
    retirer: retirer,
    vider: vider,
    ouvrir: ouvrir
  };
})();
