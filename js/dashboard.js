/* Graphiques du dashboard avec Chart.js */
document.addEventListener("DOMContentLoaded", () => {
  const inscriptions = document.querySelector("#graph-inscriptions");
  const filieres = document.querySelector("#graph-filieres");

  if (inscriptions && typeof Chart !== "undefined") {
    new Chart(inscriptions, {
      type: "line",
      data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],
        datasets: [{
          label: "Inscriptions",
          data: [32, 45, 28, 19],
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.12)",
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: "#2563eb"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: true, position: "bottom" } },
        scales: {
          y: { beginAtZero: true, grid: { color: "#edf1f5" } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  if (filieres && typeof Chart !== "undefined") {
    new Chart(filieres, {
      type: "doughnut",
      data: {
        labels: ["DMN", "Web", "Autres"],
        datasets: [{
          label: "Étudiants",
          data: [55, 30, 15],
          backgroundColor: ["#2563eb", "#16a34a", "#f59e0b"],
          borderWidth: 0,
          hoverOffset: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: { legend: { display: true, position: "bottom" } }
      }
    });
  }
});
