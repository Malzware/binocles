/* Fiche produit : chargement depuis l'URL, galerie, coloris et panier */

let modeleActif = null;
let colorisActif = null;

const TEXTES_VERRES = {
  soleil: "Verres en nylon teinté avec protection UV400 et traitement antireflet sur la face intérieure.",
  vue: "Verres de démonstration clairs : nos opticiens les remplacent par vos verres correcteurs en boutique."
};

function remplirTexteProduit(cle, texte) {
  for (const el of document.querySelectorAll('[data-produit="' + cle + '"]')) {
    el.textContent = texte;
  }
}

function afficherInfosProduit(modele, coloris) {
  modeleActif = modele;
  colorisActif = coloris;

  const nom = nomCompletModele(modele, coloris);
  document.title = nom + " - Binocles Metz";

  remplirTexteProduit("nom", nom);
  remplirTexteProduit("prix", modele.prix + " €");
  remplirTexteProduit("description", modele.description);
  remplirTexteProduit("coloris-nom", coloris.code);
  remplirTexteProduit("coloris-code", coloris.code.replace("C", ""));
  remplirTexteProduit("materiaux", TEXTES_VERRES[coloris.categorie]);

  let texteTaille = "Calibre standard. Nos opticiens ajustent la monture à votre visage en boutique.";
  if (coloris.taille) {
    const autres = modele.tailles.filter(function (t) { return t !== coloris.taille; });
    texteTaille = "Calibre " + coloris.taille + " mm.";
    if (autres.length) {
      texteTaille += " Ce modèle existe aussi en " + autres.join(" et ") + " mm (voir les autres coloris).";
    }
  }
  remplirTexteProduit("taille", texteTaille);

  const lien = document.querySelector('[data-produit="lien-reserver"]');
  if (lien) {
    // Encode les espaces et caractères spéciaux pour passer le nom dans l'URL vers contact.html
    lien.href = "contact.html?sujet=reservation&produit=" + encodeURIComponent(nom);
  }
}

function afficherGalerieProduit(modele, coloris) {
  const galerie = document.getElementById("galerie-produit");
  const conteneur = galerie.querySelector(".carousel-inner");
  const points = galerie.querySelector(".carousel-indicators");
  const ancien = bootstrap.Carousel.getInstance(galerie);
  // Détruit l'ancien carrousel Bootstrap avant de recréer les photos du nouveau coloris
  if (ancien) ancien.dispose();

  const legendes = ["vue de face", "vue de trois quarts", "détail"];
  let slidesHtml = "";
  let pointsHtml = "";

  coloris.photos.forEach(function (source, index) {
    const actif = index === 0 ? " active" : "";
    const alt = nomCompletModele(modele, coloris) + ", " + legendes[index];
    const lazy = index > 0 ? ' loading="lazy"' : "";

    slidesHtml += `
      <div class="carousel-item${actif}">
        <img src="${source}" alt="${alt}" class="galerie-image" width="800" height="1067"${lazy}>
      </div>
    `;

    pointsHtml += `
      <button type="button" data-bs-target="#galerie-produit" data-bs-slide-to="${index}"
        aria-label="Afficher la photo ${index + 1}"${index === 0 ? ' class="active" aria-current="true"' : ""}></button>
    `;
  });

  conteneur.innerHTML = slidesHtml;
  points.innerHTML = pointsHtml;
  galerie.classList.toggle("galerie-unique", coloris.photos.length < 2);
  bootstrap.Carousel.getOrCreateInstance(galerie);
}

function afficherColorisProduit(modele, selectionne) {
  const liste = document.querySelector(".coloris-liste");
  liste.innerHTML = "";

  for (const coloris of modele.coloris) {
    const id = "coloris-" + coloris.fichier;
    const titre = coloris.code + (coloris.taille ? " - calibre " + coloris.taille : "");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "coloris";
    input.id = id;
    input.value = coloris.fichier;
    input.className = "visually-hidden coloris-input";
    input.checked = coloris === selectionne;

    const pastille = document.createElement("label");
    pastille.htmlFor = id;
    pastille.className = "coloris-pastille";
    pastille.title = titre;
    // Passe la couleur hexadécimale au CSS pour dessiner la pastille bicolore
    pastille.style.setProperty("--couleur-1", coloris.couleurs[0]);
    pastille.style.setProperty("--couleur-2", coloris.couleurs[1]);
    pastille.innerHTML = `<span class="visually-hidden">${titre}</span>`;

    input.addEventListener("change", function () {
      afficherInfosProduit(modele, coloris);
      afficherGalerieProduit(modele, coloris);

      const url = new URL(window.location.href);
      url.searchParams.set("id", modele.id);
      url.searchParams.set("coloris", coloris.fichier);
      // Met à jour ?id=&coloris= dans la barre d'adresse sans recharger la page
      window.history.replaceState(null, "", url);
    });

    liste.append(input, pastille);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  if (!document.getElementById("galerie-produit")) return;

  // Récupère ?id= et ?coloris= dans l'URL au chargement
  const parametres = new URLSearchParams(window.location.search);
  const modele = trouverModele(parametres.get("id")) || BINOCLES_MODELES[0];
  const coloris = trouverColoris(modele, parametres.get("coloris")) || modele.coloris[0];

  afficherInfosProduit(modele, coloris);
  afficherGalerieProduit(modele, coloris);
  afficherColorisProduit(modele, coloris);

  // Ouvre les volets de l'accordéon sur desktop
  if (window.innerWidth >= 992) {
    for (const volet of document.querySelectorAll("#details-produit .accordion-collapse")) {
      volet.classList.add("show");
    }
    for (const bouton of document.querySelectorAll("#details-produit .accordion-button")) {
      bouton.classList.remove("collapsed");
      bouton.setAttribute("aria-expanded", "true");
    }
  }

  // Ajout au panier
  document.getElementById("ajouter-panier").addEventListener("click", function () {
    ajouterAuPanier({
      id: modeleActif.id,
      coloris: colorisActif.fichier,
      nom: nomCompletModele(modeleActif, colorisActif),
      prix: modeleActif.prix,
      image: colorisActif.photos[0]
    });
    ouvrirPanier();
  });
});
