/* Formulaires de rendez-vous et contact : validation, modale et pré-remplissage URL */

function verifierJourOuvert(champ) {
  if (!champ.dataset.joursOuverts || !champ.value) {
    champ.setCustomValidity("");
    return;
  }
  // Transforme "2,3,4,5,6" en tableau de nombres (0 = dimanche ... 6 = samedi)
  const jours = champ.dataset.joursOuverts.split(",").map(Number);
  const jour = new Date(champ.value).getDay();
  // Bloque la validation HTML5 si le jour est fermé ("" réautorise la saisie)
  champ.setCustomValidity(jours.includes(jour) ? "" : "Cabinet fermé ce jour-là");
}

function choisirOptionSelect(select, valeur) {
  for (const option of select.options) {
    if (option.value === valeur) {
      select.value = valeur;
      break;
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const demain = new Date();
  demain.setDate(demain.getDate() + 1);
  // Formate la date de demain en "AAAA-MM-JJ" (format exigé par <input type="date" min="...">)
  const dateMin = demain.toISOString().split("T")[0];

  for (const formulaire of document.querySelectorAll("form.formulaire")) {
    for (const champDate of formulaire.querySelectorAll("input[type='date']")) {
      champDate.min = dateMin;
      champDate.addEventListener("input", function () {
        verifierJourOuvert(champDate);
      });
    }

    formulaire.addEventListener("submit", function (event) {
      // Empêche l'envoi réel et le rechargement de la page
      event.preventDefault();

      for (const champDate of formulaire.querySelectorAll("[data-jours-ouverts]")) {
        verifierJourOuvert(champDate);
      }

      if (!formulaire.checkValidity()) {
        // Active l'affichage CSS des messages d'erreur .champ-erreur
        formulaire.classList.add("was-validated");
        const premier = formulaire.querySelector(":invalid");
        if (premier) premier.focus();
        return;
      }

      const modale = document.querySelector(formulaire.dataset.confirmation);
      if (modale) bootstrap.Modal.getOrCreateInstance(modale).show();

      formulaire.reset();
      formulaire.classList.remove("was-validated");
    });
  }

  // Pré-remplissage depuis l'URL (?prestation=, ?sujet=, ?produit=)
  // Lit les paramètres d'URL pour pré-remplir la prestation, le sujet ou le message
  const parametres = new URLSearchParams(window.location.search);
  const prestation = document.querySelector("select[name='prestation']");
  const sujet = document.querySelector("select[name='sujet']");
  const message = document.querySelector("textarea[name='message']");

  if (prestation && parametres.get("prestation")) {
    choisirOptionSelect(prestation, parametres.get("prestation"));
  }
  if (sujet && parametres.get("sujet")) {
    choisirOptionSelect(sujet, parametres.get("sujet"));
  }
  if (message && parametres.get("produit")) {
    message.value = "Bonjour, je souhaite réserver la monture « " + parametres.get("produit") + " » pour l’essayer en boutique.";
  }
});
