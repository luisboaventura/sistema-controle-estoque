// ================= GRÁFICO =================
function atualizarGraficoStatus() {
    const canvas = document.getElementById("graficoStatus");

    const ok = produtos.filter(p => p.quantidade > 0 && (p.quantidade / p.minimo) * 100 > 30).length;
    const baixo = produtos.filter(p => p.quantidade > 0 && (p.quantidade / p.minimo) * 100 <= 30).length;
    const critico = produtos.filter(p => p.quantidade === 0).length;

    const dados = [ok, baixo, critico];

    if (graficoStatus) {
        graficoStatus.data.datasets[0].data = dados;
        graficoStatus.update();
        return;
    }

  graficoStatus = new Chart(canvas, {
    type: "bar",
    data: {
      labels: ["OK", "Baixo", "Crítico"],
      datasets: [{
        data: dados,
        borderRadius: 8,
        backgroundColor: ["#16a34a", "#facc15", "#dc2626"]
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
    }
  });
}