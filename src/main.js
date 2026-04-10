import './style.css';


// On récupère les éléments HTML dont on a besoin
const btn = document.getElementById("btn");              // Bouton pour charger les données
const result = document.getElementById("result");        // Zone où afficher les résultats

const searchInput = document.getElementById("search");   // Champ de recherche
const searchBtn = document.getElementById("searchBtn");  // Bouton pour lancer la recherche



// Fonction qui va chercher des données depuis une URL
async function getData(url) {
    const response = await fetch(url);   // On appelle l'API
    const data = await response.json();  // On transforme la réponse en JSON
    return data.results;                 // On renvoie seulement la liste des résultats
}



// Fonction qui affiche les données dans la page
function displayRecords(records) {

    result.innerHTML = ""; // On vide l'affichage avant de mettre les nouveaux résultats

    // On parcourt chaque élément reçu depuis l'API
    for (const item of records) {

        // On crée une "carte" pour afficher les infos d'un document
        const card = document.createElement("div");
        card.classList.add("card");

        // Titre du document
        const titre = document.createElement("h3");
        titre.textContent = item.titre || "Titre inconnu";

        // Auteur
        const auteur = document.createElement("p");
        auteur.textContent = "Auteur : " + (item.auteur || "Auteur inconnu");

        // Type de document
        const type = document.createElement("p");
        type.textContent = "Type : " + (item.type_de_document || "Non renseigné");

        // Nombre de réservations
        const reservations = document.createElement("p");
        reservations.textContent = "Réservations : " + (item.reservations || "Non renseigné");

        // Rang du document
        const rang = document.createElement("p");
        rang.textContent = "Rang : " + (item.rang || "Non renseigné");

        // Description (cachée par défaut)
        const description = document.createElement("p");
        description.textContent = "Aucune description disponible";
        description.style.display = "none"; // On la cache

        // Bouton pour afficher / cacher la description
        const btnToggle = document.createElement("button");
        btnToggle.textContent = "Voir plus";

        btnToggle.addEventListener("click", () => {
            // Si la description est cachée → on l'affiche
            if (description.style.display === "none") {
                description.style.display = "block";
                btnToggle.textContent = "Voir moins";
            } 
            // Sinon → on la cache
            else {
                description.style.display = "none";
                btnToggle.textContent = "Voir plus";
            }
        });

        // On ajoute tous les éléments dans la carte
        card.appendChild(titre);
        card.appendChild(auteur);
        card.appendChild(type);
        card.appendChild(reservations);
        card.appendChild(rang);
        card.appendChild(btnToggle);
        // card.appendChild(description); // Tu peux décommenter si tu veux afficher la description

        // On ajoute la carte dans la zone d'affichage
        result.appendChild(card);
    }
}



// Quand on clique sur le bouton "Charger les données"
btn.addEventListener("click", async function () {

    result.textContent = "Chargement..."; // Message temporaire

    // URL de l'API pour récupérer les 20 documents les plus réservés
    const url =
        "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/les-1000-titres-les-plus-reserves-dans-les-bibliotheques-de-pret/records?limit=20";

    try {
        const records = await getData(url); // On récupère les données
        displayRecords(records);            // On les affiche
    } catch (error) {
        result.textContent = "Erreur : " + error; // En cas d'erreur
    }
});



// Quand on clique sur le bouton de recherche
searchBtn.addEventListener("click", async () => {

    const query = searchInput.value.toLowerCase(); // On récupère le mot-clé

    // Si l'utilisateur n'a rien tapé
    if (!query) {
        result.textContent = "Veuillez entrer un mot-clé";
        return;
    }

    result.textContent = "Recherche en cours...";

    // URL avec filtre : on cherche les titres contenant le mot tapé
    const url = `https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/les-1000-titres-les-plus-reserves-dans-les-bibliotheques-de-pret/records?where=titre like '%${query}%'&limit=20`;

    try {
        const records = await getData(url); // On récupère les résultats filtrés
        displayRecords(records);            // On les affiche
    } catch (error) {
        result.textContent = "Erreur : " + error;
    }
});
