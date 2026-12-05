/* Validation des formulaires du TP 2 */
function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

document.addEventListener("DOMContentLoaded", () => {
  const formulaireConnexion = document.querySelector("#connexion");
  const formulaireInscription = document.querySelector("#inscription");

  const emailValide = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const motDePasseValide = (password) => password.length >= 8 && /\d/.test(password);

  if (formulaireConnexion) {
    formulaireConnexion.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = formulaireConnexion.querySelector("#email");
      const password = formulaireConnexion.querySelector("#password");
      let valide = true;

      valide = verifier(email, emailValide(email.value.trim()) ? "" : "Adresse e-mail invalide") && valide;
      valide = verifier(password, motDePasseValide(password.value) ? "" : "8 caractères minimum, dont un chiffre") && valide;

      if (valide) {
        window.location.href = "dashboard.html";
      }
    });
  }

  if (formulaireInscription) {
    formulaireInscription.addEventListener("submit", (e) => {
      e.preventDefault();
      const nom = formulaireInscription.querySelector("#nom");
      const email = formulaireInscription.querySelector("#email");
      const password = formulaireInscription.querySelector("#password");
      const confirmation = formulaireInscription.querySelector("#confirmation");
      let valide = true;

      valide = verifier(nom, nom.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères") && valide;
      valide = verifier(email, emailValide(email.value.trim()) ? "" : "Adresse e-mail invalide") && valide;
      valide = verifier(password, motDePasseValide(password.value) ? "" : "8 caractères minimum, dont un chiffre") && valide;
      valide = verifier(confirmation, confirmation.value === password.value && confirmation.value !== "" ? "" : "Les mots de passe ne correspondent pas") && valide;

      if (valide) {
        window.location.href = "dashboard.html";
      }
    });
  }
});
