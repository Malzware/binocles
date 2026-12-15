/* Formulaires de rendez-vous et contact : validation, modale et pré-remplissage URL */

(function () {
  "use strict";

  // Formate une date en AAAA-MM-JJ
  function formaterDate(date) {
    var mois = String(date.getMonth() + 1).padStart(2, "0");
    var jour = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + mois + "-" + jour;
  }

  // Empêche de choisir une date passée ou aujourd'hui
  function fixerDateMinimale(formulaire) {
    formulaire.querySelectorAll("input[type='date']").forEach(function (champ) {
      var demain = new Date();
      demain.setDate(demain.getDate() + 1);
      champ.min = formaterDate(demain);
    });
  }

  // Vérifie les jours d'ouverture via data-jours-ouverts (0 = dim ... 6 = sam)
  function verifierJourOuvert(champ) {
    if (!champ.dataset.joursOuverts || !champ.value) {
      champ.setCustomValidity("");
      return;
    }
    var jours = champ.dataset.joursOuverts.split(",").map(Number);
    var jour = new Date(champ.value + "T12:00:00").getDay();
    champ.setCustomValidity(jours.indexOf(jour) === -1 ? "Cabinet fermé ce jour-là" : "");
  }

  function estValide(formulaire) {
    formulaire.querySelectorAll("[data-jours-ouverts]").forEach(verifierJourOuvert);
    return formulaire.checkValidity();
  }

  // Active l'affichage des erreurs Bootstrap et focus le premier champ invalide
  function signalerErreurs(formulaire) {
    formulaire.classList.add("was-validated");
    var premier = formulaire.querySelector(":invalid");
    if (premier) premier.focus();
  }

  // Validation à l'envoi et ouverture de la modale de confirmation
  function gererEnvoi(formulaire) {
    formulaire.addEventListener("submit", function (evenement) {
      evenement.preventDefault();

      if (!estValide(formulaire)) {
        signalerErreurs(formulaire);
        return;
      }

      var modale = document.querySelector(formulaire.dataset.confirmation);
      if (modale) bootstrap.Modal.getOrCreateInstance(modale).show();

      formulaire.reset();
      formulaire.classList.remove("was-validated");
    });

    // Revalide le jour pendant la saisie
    formulaire.addEventListener("input", function (evenement) {
      if (evenement.target.dataset.joursOuverts) verifierJourOuvert(evenement.target);
    });
  }

  // Pré-remplit les champs depuis les paramètres d'URL (?prestation=, ?sujet=, ?produit=)
  function choisirOption(select, valeur) {
    var existe = Array.prototype.some.call(select.options, function (option) {
      return option.value === valeur;
    });
    if (existe) select.value = valeur;
  }

  function preremplirDepuisUrl() {
    var parametres = new URLSearchParams(window.location.search);
    var prestation = document.querySelector("select[name='prestation']");
    var sujet = document.querySelector("select[name='sujet']");
    var message = document.querySelector("textarea[name='message']");

    if (prestation && parametres.get("prestation")) {
      choisirOption(prestation, parametres.get("prestation"));
    }
    if (sujet && parametres.get("sujet")) {
      choisirOption(sujet, parametres.get("sujet"));
    }
    if (message && parametres.get("produit")) {
      message.value = "Bonjour, je souhaite réserver la monture « " + parametres.get("produit") + " » pour l’essayer en boutique.";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("form.formulaire").forEach(function (formulaire) {
      fixerDateMinimale(formulaire);
      gererEnvoi(formulaire);
    });
    preremplirDepuisUrl();
  });
})();
