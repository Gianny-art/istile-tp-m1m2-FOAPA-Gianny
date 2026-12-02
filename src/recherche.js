const formulaire = document.querySelector("#recherche-formulaire");
const champRecherche = document.querySelector("#recherche-etudiant");
const cartes = [...document.querySelectorAll(".student-card")];
const compteur = document.querySelector("#student-count");
const messageVide = document.querySelector("#recherche-vide");

function normaliser(texte) {
    return texte
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr-FR");
}

function filtrerEtudiants() {
    const termes = normaliser(champRecherche.value)
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    let nombreAffiche = 0;
    for (const carte of cartes) {
        const nom = normaliser(
            carte.querySelector(".student-identity h3").textContent,
        );
        const correspond = termes.every((terme) => nom.includes(terme));
        carte.hidden = !correspond;
        if (correspond) {
            nombreAffiche += 1;
        }
    }

    compteur.textContent =
        `${nombreAffiche} profil${nombreAffiche === 1 ? "" : "s"} affiché${nombreAffiche === 1 ? "" : "s"}`;
    messageVide.hidden = nombreAffiche !== 0;
}

formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    filtrerEtudiants();
});

champRecherche.addEventListener("input", filtrerEtudiants);
