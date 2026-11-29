/* ==========================================================================
   Binocles — Formulaires (prise de rendez-vous et contact)
   1. Date minimale : à partir de demain
   2. Validation à l'envoi (champs requis, email, téléphone, jours d'ouverture)
   3. Fenêtre de confirmation, puis remise à zéro du formulaire
   4. Pré-remplissage : liens « Prendre rendez-vous » des prestations,
      paramètres d'URL venant de la fiche produit (?sujet=reservation&produit=…)
   Aucune donnée n'est envoyée : le site n'a pas de serveur.
   ========================================================================== */

(function () {
  "use strict";

  /* Date au format AAAA-MM-JJ attendu par <input type="date"> */
  function formaterDate(date) {
    var mois = String(date.getMonth() + 1).padStart(2, "0");
    var jour = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + mois + "-" + jour;
  }

  /* ------------------------------------------------------------------------
     1. Les rendez-vous se prennent au plus tôt pour le lendemain
     ------------------------------------------------------------------------ */
  function fixerDateMinimale(formulaire) {
    formulaire.querySelectorAll("input[type='date']").forEach(function (champ) {
      var demain = new Date();
      demain.setDate(demain.getDate() + 1);
      champ.min = formaterDate(demain);
    });
  }

  /* ------------------------------------------------------------------------
     2. Validation
        Les règles simples (required, type="email", pattern) sont celles du
        HTML ; on ajoute ici la règle des jours d'ouverture du cabinet.
     ------------------------------------------------------------------------ */
  function verifierJourOuvert(champ) {
    if (!champ.dataset.joursOuverts || !champ.value) {
      champ.setCustomValidity("");
      return;
    }
    // getDay() : 0 = dimanche, 1 = lundi … 6 = samedi
    var jours = champ.dataset.joursOuverts.split(",").map(Number);
    var jour = new Date(champ.value + "T12:00:00").getDay();
    champ.setCustomValidity(jours.indexOf(jour) === -1 ? "Cabinet fermé ce jour-là" : "");
  }

  function estValide(formulaire) {
    formulaire.querySelectorAll("[data-jours-ouverts]").forEach(verifierJourOuvert);
    return formulaire.checkValidity();
  }

  /* Affiche les erreurs (classe Bootstrap was-validated) et place le
     curseur dans le premier champ à corriger */
  function signalerErreurs(formulaire) {
    formulaire.classList.add("was-validated");
    var premier = formulaire.querySelector(":invalid");
    if (premier) premier.focus();
  }

  /* ------------------------------------------------------------------------
     3. Envoi : confirmation dans une fenêtre modale Bootstrap
     ------------------------------------------------------------------------ */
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

    // Une fois les erreurs affichées, elles se mettent à jour pendant la saisie
    formulaire.addEventListener("input", function (evenement) {
      if (evenement.target.dataset.joursOuverts) verifierJourOuvert(evenement.target);
    });
  }

  /* ------------------------------------------------------------------------
     4a. Liens « Prendre rendez-vous » d'une carte prestation :
         présélectionnent la prestation dans le formulaire.
     ------------------------------------------------------------------------ */
  function gererLiensPrestation() {
    document.querySelectorAll("[data-prestation]").forEach(function (lien) {
      lien.addEventListener("click", function () {
        var select = document.querySelector("select[name='prestation']");
        if (select) select.value = lien.dataset.prestation;
      });
    });
  }

  /* ------------------------------------------------------------------------
     4b. Formulaire de contact ouvert depuis « Réserver en boutique »
     ------------------------------------------------------------------------ */
  function preremplirDepuisUrl() {
    var parametres = new URLSearchParams(window.location.search);
    var sujet = document.querySelector("select[name='sujet']");
    var message = document.querySelector("textarea[name='message']");

    if (sujet && parametres.get("sujet")) {
      sujet.value = parametres.get("sujet");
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
    gererLiensPrestation();
    preremplirDepuisUrl();
  });
})();
