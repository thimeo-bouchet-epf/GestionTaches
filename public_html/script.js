/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


let taches = [];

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
    afficherTaches();
}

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
            afficherTaches();
        };

        const bouton = document.createElement("button");
        bouton.textContent = "Supprimer";
        bouton.classList.add("supprimer");

        bouton.onclick = function() {
            taches.splice(index, 1);
            afficherTaches();
        };

        element.appendChild(texte);
        element.appendChild(bouton);
        liste.appendChild(element);
    });

    document.getElementById("compteur").textContent =
        taches.length + " tâche(s)";
}

