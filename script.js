"use strict";


fetch("livres.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    console.table(data);

    const elLivres = document.getElementById("total-livres");
    if (elLivres) {
      elLivres.textContent = data.length;
    }

    const elCategories = document.getElementById("total-categories");
    if (elCategories) {
      const categoriesUniques = new Set(
        data.map(function (livre) {
          return livre.genre || livre.categorie;
        })
      );
      elCategories.textContent = categoriesUniques.size;
    }

    const liste = document.getElementById("liste");
    if (liste) {
      const ancienneListe = data;

      function afficherLivres(listeDeLivres) {
        liste.innerHTML = "";
        for (const livre of listeDeLivres) {
          const carte = document.createElement("div");
          carte.className = "card mb-2";
          carte.innerHTML = `
              <div class="card-body">
                <h5 class="card-title">${livre.titre}</h5>
                <p class="card-text">${livre.annee} - ${livre.genre} - ${livre.pages} pages</p>
              </div>
            `;
          liste.appendChild(carte);
        }
      }

      afficherLivres(data);

      const boutonRomant = document.getElementById("btn-romant");
      const boutonRetour = document.getElementById("btn-retour");
      const boutonPlus = document.getElementById("btn-plus");

      const livre300page = data.filter(function (livre) {
        return livre.pages > 300;
      });
      const romant = data.filter(function (livre) {
        return livre.genre === "Romans";
      });

      if (boutonRomant) {
        boutonRomant.addEventListener("click", function () {
          afficherLivres(romant);
        });
      }
      if (boutonRetour) {
        boutonRetour.addEventListener("click", function () {
          afficherLivres(ancienneListe);
        });
      }
      if (boutonPlus) {
        boutonPlus.addEventListener("click", function () {
          afficherLivres(livre300page);
        });
      }
    }
  });


fetch("librairie_du_lac_ventes_2026.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (dataVentes) {
    const elVentes = document.getElementById("total-ventes");
    if (elVentes) {
      let totalVentes = 0;
      for (let i = 0; i < dataVentes.length; i++) {
        totalVentes += dataVentes[i].montant;
      }
      elVentes.textContent = totalVentes.toLocaleString("fr-CH", {
        style: "currency",
        currency: "CHF",
      });
    }

    const graph1 = document.getElementById("graphique");
    const graphiqueCategorie = document.getElementById("graphiqueCategorie");

    if (graph1) {
      const moisLabels = [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
      ];

      const ventesParMois = totauxParMois(dataVentes);
      const donneesGraphique = [];

      for (let i = 0; i < moisLabels.length; i++) {
        const moisMinuscule = moisLabels[i].toLowerCase();
        donneesGraphique.push(ventesParMois[moisMinuscule] || 0);
      }


      new Chart(graph1, {
        type: "bar",
        data: {
          labels: moisLabels,
          datasets: [
            {
              label: "Ventes par mois (CHF)",
              data: donneesGraphique,
            },
          ],
        },
      });
    }

    if (graphiqueCategorie) {
      const categorieLabels = ["Jeunesse", "Papeterie", "Romans", "BD"];
      const totauxCategories = totauxMontantsParCategorie(dataVentes);
      const donneesGraphique2 = [];

      for (let i = 0; i < categorieLabels.length; i++) {
        const cle = categorieLabels[i].toLowerCase().trim();
        donneesGraphique2.push(totauxCategories[cle] || 0);
      }

      new Chart(graphiqueCategorie, {
        type: "pie",
        data: {
          labels: categorieLabels,
          datasets: [
            {
              label: "Ventes par catégorie (CHF)",
              data: donneesGraphique2,
            },
          ],
        },
      });
    }

    function totauxMontantsParCategorie(ventes) {
      const totaux = {};

      for (const vente of ventes) {
        if (!vente.categorie) continue;
        const cle = vente.categorie.toLowerCase().trim();
        if (!totaux[cle]) {
          totaux[cle] = 0;
        }
        totaux[cle] += vente.montant;
      }

      return totaux;
    }
  });

function totauxParMois(ventes) {
  const totaux = {};
  for (let i = 0; i < ventes.length; i++) {
    const vente = ventes[i];
    if (!totaux[vente.mois]) {
      totaux[vente.mois] = 0;
    }
    totaux[vente.mois] += vente.montant;
  }
  return totaux;
}
