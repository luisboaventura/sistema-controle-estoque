// ================= DASHBOARD =================
function atualizarCards() {
    cardTotalProdutos.innerText = produtos.length;
    cardCategorias.innerText = new Set(produtos.map(p => p.categoria)).size;
    cardItensFalta.innerText = produtos.filter(p => p.quantidade === 0).length;
    cardEntradasMes.innerText = historico.length;
}

function atualizarAlertas() {
    const lista = document.getElementById("listaAlertas");
    lista.innerHTML = "";

    produtos.forEach(p => {
        const perc = (p.quantidade / p.minimo) * 100;
        let nivel = "ok";
        if (p.quantidade === 0) nivel = "critico";
        else if (perc <= 30) nivel = "baixo";

        if (nivel !== "ok") {
        const div = document.createElement("div");
        div.className = `alerta-item alerta-${nivel}`;
        div.innerHTML = `<strong>${p.nome}</strong><br><small>${p.categoria}</small>`;
        lista.appendChild(div);
    }
  });
}