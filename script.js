
const champ = document.getElementById("nouvelle-tache");
const bouton = document.getElementById("btn-ajouter");
const ul = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");

// Mettre à jour le nombre de tâches restantes
function mettreAJourCompteur() {
    const n = ul.querySelectorAll("li:not(.terminee)").length;
    compteur.textContent = n + " tâche(s) restante(s)";
}

// Ajouter une nouvelle tâche
function ajouterTache() {
    const texte = champ.value.trim();

    if (texte === "") {
        return;
    }

    const li = document.createElement("li");
    li.className = "tache";
    li.textContent = texte;

    // Marquer une tâche comme terminée
    li.addEventListener("click", function () {
        li.classList.toggle("terminee");
        mettreAJourCompteur();
    });

    ul.appendChild(li);

    champ.value = "";
    mettreAJourCompteur();
}

// Écouter le clic sur le bouton
bouton.addEventListener("click", ajouterTache);
