/* Fonctions utilitaires du catalogue et génération des cartes produit */

function nomCompletModele(modele, coloris) {
  const taille = coloris.taille ? " (" + coloris.taille + ")" : "";
  return modele.nom + taille + " - " + coloris.code;
}

function trouverModele(id) {
  // Renvoie le premier modèle qui correspond à l'id
  return BINOCLES_MODELES.find(function (modele) { return modele.id === id; });
}

function trouverColoris(modele, fichier) {
  // Renvoie le premier coloris qui correspond au nom de fichier
  return modele.coloris.find(function (coloris) { return coloris.fichier === fichier; });
}

function afficherCartesProduits(grille, liste) {
  let html = "";

  for (const element of liste) {
    const modele = element.modele;
    const coloris = element.coloris;
    const nom = nomCompletModele(modele, coloris);
    const lien = "produit.html?id=" + modele.id + "&coloris=" + coloris.fichier;
    const imageSurvol = coloris.photos[1]
      ? `<img src="${coloris.photos[1]}" alt="" loading="lazy" class="photo-survol" aria-hidden="true">`
      : "";

    html += `
      <article class="carte-produit">
        <a href="${lien}" class="carte-produit-lien">
          <div class="carte-produit-photo">
            <img src="${coloris.photos[0]}" alt="Monture ${nom}, vue de face" loading="lazy" width="800" height="1067">
            ${imageSurvol}
          </div>
          <h3 class="carte-produit-nom">${nom}</h3>
          <p class="carte-produit-prix">${modele.prix} €</p>
        </a>
      </article>
    `;
  }

  // Injecte toutes les cartes HTML générées dans la grille en une fois
  grille.innerHTML = html;
}

// Remplit les grilles [data-catalogue] (nouveautés sur l'accueil)
document.addEventListener("DOMContentLoaded", function () {
  for (const grille of document.querySelectorAll("[data-catalogue]")) {
    const nouveautes = BINOCLES_MODELES.filter(function (modele) { return modele.nouveaute; });
    // Lit l'attribut data-limite du HTML (ex. 8 nouveautés sur l'accueil)
    const limite = Number(grille.dataset.limite) || nouveautes.length;
    const liste = nouveautes.slice(0, limite).map(function (modele) {
      return { modele: modele, coloris: modele.coloris[0] };
    });
    afficherCartesProduits(grille, liste);
  }
});
