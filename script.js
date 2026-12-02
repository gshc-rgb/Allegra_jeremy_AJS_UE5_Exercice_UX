"use strict";

fetch("livres.json")
  .then(function (reponse) {
    return reponse.json();
  })
  .then(function (data) {
    console.table(data);

    // --- 1. MISE À JOUR DES CARTES MÉTRIQUES (si elles existent sur la page) ---
    const elVentes = document.getElementById("total-ventes");
    if (elVentes) {
      const totalVentes = data.reduce((acc, livre) => acc + (livre.prix || livre.ventes || 0), 0);
      elVentes.textContent = `${totalVentes.toLocaleString()} CHF`;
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


    // --- 2. AFFICHAGE DE LA LISTE DES LIVRES ET FILTRES (si la zone de liste existe) ---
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


    // --- 3. GRAPHIQUES CHART.JS (si les canvas existent sur la page) ---
    const canvasMois = document.getElementById("graphique-mois");
    if (canvasMois) {
      const ventesParMois = data.reduce((acc, livre) => {
        const mois = livre.date ? livre.date.slice(0, 7) : "Inconnu";
        acc[mois] = (acc[mois] || 0) + (livre.prix || livre.ventes || 1);
        return acc;
      }, {});

      new Chart(canvasMois.getContext("2d"), {
        type: "line",
        data: {
          labels: Object.keys(ventesParMois),
          datasets: [{
            label: "Ventes par mois",
            data: Object.values(ventesParMois),
            borderColor: "#212529",
            backgroundColor: "rgba(33, 37, 41, 0.1)",
            fill: true,
            tension: 0.2
          }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
      });
    }



  })
  .catch(error => console.error("Erreur lors du chargement des données :", error));