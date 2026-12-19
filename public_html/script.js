/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */



// Charger les tâches sauvegardées
let taches = JSON.parse(localStorage.getItem("mesTaches")) || [];

// Sauvegarder les tâches
function sauvegarderTaches() {
    localStorage.setItem("mesTaches", JSON.stringify(taches));
}

// Ajouter une tâche
function ajouterTache() {
    const champ = document.getElementById("nouvelleTache");
    const texte = champ.value.trim();

    if (texte === "") {
        alert("Écris une tâche avant de l'ajouter !");
        return;
    }

    taches.push({
        nom: texte,
        terminee: false
    });

    champ.value = "";
    sauvegarderTaches();
    afficherTaches();
}

// Afficher les tâches
function afficherTaches() {
    const liste = document.getElementById("listeTaches");
    liste.innerHTML = "";

    taches.forEach(function(tache, index) {
        const element = document.createElement("li");

        const texte = document.createElement("span");
        texte.textContent = tache.nom;

        if (tache.terminee) {
            texte.classList.add("terminee");
        }

        texte.onclick = function() {
            taches[index].terminee = !taches[index].terminee;
            sauvegarderTaches();
            afficherTaches();
        };

        const bouton = document.createElement("button");
        bouton.textContent = "Supprimer";
        bouton.classList.add("supprimer");

        bouton.onclick = function() {
            taches.splice(index, 1);
            sauvegarderTaches();
            afficherTaches();
        };

        element.appendChild(texte);
        element.appendChild(bouton);
        liste.appendChild(element);
    });

    const terminees = taches.filter(t => t.terminee).length;

    document.getElementById("compteur").textContent =
        taches.length + " tâche(s) - " +
        terminees + " terminée(s)";
}

// Ajouter avec la touche Entrée
document.getElementById("nouvelleTache").addEventListener(
    "keypress", function(event) {
        if (event.key === "Enter") {
            ajouterTache();
        }
    }
);

// Supprimer les tâches terminées
function supprimerTerminees() {
    taches = taches.filter(t => !t.terminee);
    sauvegarderTaches();
    afficherTaches();
}

// Affichage initial
afficherTaches();
