const boutonsFiltres = document.querySelectorAll(".filtre");
const produits = document.querySelectorAll(".produit");
const boutonsAjouter = document.querySelectorAll(".ajouter");
const toastElement = document.getElementById("notification");
const toast = new bootstrap.Toast(toastElement);

let panier = [];

boutonsFiltres.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const categorie = bouton.dataset.categorie;

        boutonsFiltres.forEach(function (filtre) {
            const estActif = filtre === bouton;
            filtre.classList.toggle("active", estActif);
            filtre.setAttribute("aria-pressed", String(estActif));
        });

        produits.forEach(function (produit) {
            const doitAfficher =
                categorie === "tous" || produit.dataset.categorie === categorie;
            produit.classList.toggle("d-none", !doitAfficher);
        });
    });
});

boutonsAjouter.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const carte = bouton.closest(".produit");
        const nom = carte.querySelector(".card-title").textContent.trim();
        const prixTexte = carte.querySelector(".prix").textContent;
        const prix = Number(prixTexte.replace(/[^\d]/g, ""));

        panier.push({ nom: nom, prix: prix });
        afficherPanier();

        document.getElementById("messageToast").textContent =
            nom + " a été ajouté au panier !";
        toast.show();
    });
});

function afficherPanier() {
    const listePanier = document.getElementById("listePanier");
    let total = 0;

    listePanier.replaceChildren();

    if (panier.length === 0) {
        const messageVide = document.createElement("li");
        messageVide.className = "list-group-item text-muted";
        messageVide.textContent = "Votre panier est vide.";
        listePanier.appendChild(messageVide);
    }

    panier.forEach(function (produit, index) {
        total += produit.prix;

        const ligne = document.createElement("li");
        ligne.className = "list-group-item";

        const nomPrix = document.createElement("span");
        nomPrix.textContent =
            produit.nom + " — " +
            produit.prix.toLocaleString("fr-FR") + " FCFA";

        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.type = "button";
        boutonSupprimer.textContent = "Retirer";
        boutonSupprimer.setAttribute("aria-label", "Retirer " + produit.nom + " du panier");
        boutonSupprimer.className = "btn btn-danger btn-sm";
        boutonSupprimer.addEventListener("click", function () {
            panier.splice(index, 1);
            afficherPanier();
        });

        ligne.append(nomPrix, boutonSupprimer);
        listePanier.appendChild(ligne);
    });

    document.getElementById("totalPanier").textContent =
        total.toLocaleString("fr-FR");
    document.getElementById("nombrePanier").textContent = panier.length;
}