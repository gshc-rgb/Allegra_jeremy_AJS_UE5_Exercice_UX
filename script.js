"use strict";

fetch("livres.json")
  .then(function (reponse) {
    return reponse.json();
  })
  .then(function (data) {
    console.table(data);

    const elVentes = document.getElementById("total-ventes");
    if (elVentes) {
      const totalVentes = data.reduce((acc, livre) => acc + (livre.prix || livre.ventes || 0), 0);
      elVentes.textContent = totalVentes.toLocaleString()+ "CHF";
    }

    const elLivres = document.getElementById("total-livres");
    if (elLivres) {
      elLivres.textContent = data.length;
    }

    const elCategories = document.getElementById("total-categories");
    if (elCategories) {
      const categoriesUniques = [...new Set(data.map(livre => livre.genre || livre.categorie))];
      elCategories.textContent = categoriesUniques.length;
    }


    const liste = document.getElementById("liste");
    if (liste) {
      let ancienneListe = data;

      function afficherLivres(listeDeLivres) {
        liste.innerHTML = "";
        for (const livre of listeDeLivres) {
          const carte = document.createElement("div");
          carte.className = "card mb-2";
          carte.innerHTML = `
            <div class="card-body">
              <h5 class="card-title">${livre.titre}</h5>
              <p class="card-text">${livre.annee || ''} · ${livre.genre || ''} · ${livre.pages || ''} pages</p>
            </div>
          `;
          liste.appendChild(carte);
        }
      }

      // Affichage initial de tous les livres
      afficherLivres(data);

      // Gestion des boutons de filtres
      const boutonRomant = document.getElementById("btn-romant");
      const boutonRetour = document.getElementById("btn-retour");
      const boutonPlus = document.getElementById("btn-plus");

      const livre300page = data.filter(livre => livre.pages > 300);
      const romant = data.filter(livre => livre.genre === "Roman");

      if (boutonRomant) {
        boutonRomant.addEventListener("click", () => afficherLivres(romant));
      }
      if (boutonRetour) {
        boutonRetour.addEventListener("click", () => afficherLivres(ancienneListe));
      }
      if (boutonPlus) {
        boutonPlus.addEventListener("click", () => afficherLivres(livre300page));
      }
    }


    const graph1 = document.getElementById("graphique");
    new Chart(graph1, {
      type: "bar"
      ,
      data: {
        labels: ["Janvier"
          ,
          "Février"
          ,
          "Mars"
          ,
          "Avril"  
          ,
          "Mai",      
          "Juin" 
           ,
          "Juillet"
           ,
          "Août"
           ,
          "Septembre"
           ,
          "Ocotbre"
           ,
          "Novembre"
           ,
          "Décembre"
        ],
        datasets: [{
          label: "Vente par mois"
          ,
          data: [8500, 4500, 2500, 9500,5415,244,8148,447,489,2002,2002,2002],
        }],
      },
    });
  })
  