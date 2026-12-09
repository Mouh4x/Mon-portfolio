/* Applique le thème enregistré avant le premier affichage (évite le clignotement). */
try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}

if (matchMedia("(prefers-reduced-motion: no-preference)").matches &&
    (!location.hash || location.hash === "#accueil")) {
  document.documentElement.classList.add("intro-en-attente");
  // Rendre aussi le portrait visible si le script principal ne se charge pas.
  window.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.remove("intro-en-attente");
  }, { once: true });
}
