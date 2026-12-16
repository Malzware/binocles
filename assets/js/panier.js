/* Gestion du panier (tiroir latéral + localStorage) */

// localStorage stocke du texte : JSON.parse le retransforme en tableau JS (|| [] si panier vide)
let panierArticles = JSON.parse(localStorage.getItem("binocles_panier")) || [];
let panierNote = localStorage.getItem("binocles_panier_note") || "";

function sauvegarderPanier() {
  // Convertit le tableau d'objets en texte JSON pour le sauvegarder dans localStorage
  localStorage.setItem("binocles_panier", JSON.stringify(panierArticles));
  localStorage.setItem("binocles_panier_note", panierNote);
}

function afficherPanier() {
  let totalArticles = 0;
  let sousTotal = 0;

  for (const article of panierArticles) {
    totalArticles += article.quantite;
    sousTotal += article.prix * article.quantite;
  }

  for (const el of document.querySelectorAll("[data-panier-compteur]")) {
    el.textContent = totalArticles;
  }

  const tiroir = document.getElementById("tiroir-panier");
  if (!tiroir) return;

  const estVide = panierArticles.length === 0;
  tiroir.querySelector(".panier-vide").hidden = !estVide;
  tiroir.querySelector(".panier-libelle-produit").hidden = estVide;
  tiroir.querySelector(".panier-pied").hidden = estVide;

  const liste = tiroir.querySelector(".panier-liste");
  liste.innerHTML = "";
  liste.hidden = estVide;

  for (const article of panierArticles) {
    const url = "produit.html?id=" + article.id + "&coloris=" + article.coloris;
    let options = "";
    for (let q = 1; q <= 10; q++) {
      const selected = q === article.quantite ? " selected" : "";
      options += `<option value="${q}"${selected}>${q}</option>`;
    }

    const li = document.createElement("li");
    li.className = "panier-article";
    li.innerHTML = `
      <a href="${url}" class="panier-article-photo">
        <img src="${article.image}" alt="${article.nom}" width="84" height="105">
      </a>
      <div class="panier-article-infos">
        <a href="${url}" class="panier-article-nom">${article.nom}</a>
        <p class="panier-article-prix">${article.prix} €</p>
        <select class="panier-qte" aria-label="Quantité pour ${article.nom}">${options}</select>
        <button type="button" class="lien panier-retirer">Retirer</button>
      </div>
    `;

    li.querySelector(".panier-qte").addEventListener("change", function (event) {
      // La valeur d'un <select> est toujours du texte ("2") : Number() la convertit en nombre
      article.quantite = Number(event.target.value);
      sauvegarderPanier();
      afficherPanier();
    });

    li.querySelector(".panier-retirer").addEventListener("click", function () {
      retirerDuPanier(article.cle);
    });

    liste.appendChild(li);
  }

  tiroir.querySelector("[data-panier-soustotal]").textContent = sousTotal + " € EUR";
  tiroir.querySelector("#panier-note").value = panierNote;
}

function ajouterAuPanier(nouvelArticle) {
  // Identifiant unique modèle + coloris pour distinguer deux couleurs d'une même monture
  const cle = nouvelArticle.id + "-" + nouvelArticle.coloris;
  // Cherche si cet article exact est déjà dans le panier
  const existant = panierArticles.find(function (item) { return item.cle === cle; });

  if (existant) {
    if (existant.quantite < 10) existant.quantite++;
  } else {
    panierArticles.push({
      cle: cle,
      id: nouvelArticle.id,
      coloris: nouvelArticle.coloris,
      nom: nouvelArticle.nom,
      prix: nouvelArticle.prix,
      image: nouvelArticle.image,
      quantite: 1
    });
  }

  sauvegarderPanier();
  afficherPanier();
}

function retirerDuPanier(cle) {
  // Recrée la liste en gardant tous les articles sauf celui à supprimer
  panierArticles = panierArticles.filter(function (item) { return item.cle !== cle; });
  sauvegarderPanier();
  afficherPanier();
}

function ouvrirPanier() {
  const tiroir = document.getElementById("tiroir-panier");
  // Ouvre le tiroir latéral Bootstrap en JS
  if (tiroir) bootstrap.Offcanvas.getOrCreateInstance(tiroir).show();
}

document.addEventListener("DOMContentLoaded", function () {
  afficherPanier();

  const tiroir = document.getElementById("tiroir-panier");
  if (!tiroir) return;

  const toggleNote = tiroir.querySelector("#panier-note-toggle");
  const zoneNote = tiroir.querySelector("#panier-note-zone");
  const iconeNote = tiroir.querySelector(".panier-note-icone");
  const champNote = tiroir.querySelector("#panier-note");

  toggleNote.addEventListener("click", function () {
    const ouvert = !zoneNote.hidden;
    zoneNote.hidden = ouvert;
    // Informe les lecteurs d'écran si la zone de note est ouverte ou fermée
    toggleNote.setAttribute("aria-expanded", String(!ouvert));
    iconeNote.textContent = ouvert ? "+" : "-";
    if (!ouvert) champNote.focus();
  });

  champNote.addEventListener("input", function () {
    panierNote = champNote.value;
    sauvegarderPanier();
  });

  tiroir.querySelector("#panier-payer").addEventListener("click", function () {
    if (panierArticles.length === 0) return;

    bootstrap.Offcanvas.getOrCreateInstance(tiroir).hide();
    panierArticles = [];
    panierNote = "";
    sauvegarderPanier();
    afficherPanier();

    const modale = document.getElementById("modale-commande");
    // Affiche la modale Bootstrap de confirmation
    if (modale) bootstrap.Modal.getOrCreateInstance(modale).show();
  });
});
