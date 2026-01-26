// ================= TABELA =================
function aplicarFiltros() {
    let lista = produtos.filter(p => {
    const t = inputBusca.value.toLowerCase();

    if (
      !p.nome.toLowerCase().includes(t) &&
      !p.categoria.toLowerCase().includes(t)
    ) return false;

    const perc = (p.quantidade / p.minimo) * 100;
    let status = p.quantidade === 0 ? "critico" : perc <= 30 ? "baixo" : "ok";

    return selectStatus.value === "" || status === selectStatus.value;
});

// ================= ORDENAÇÃO =================
if (ordenacaoAtual.campo) {
  lista.sort((a, b) => {
    let v1, v2;

    if (ordenacaoAtual.campo === "status") {
      const statusA = a.quantidade === 0 ? 0 : (a.quantidade / a.minimo) <= 0.3 ? 1 : 2;
      const statusB = b.quantidade === 0 ? 0 : (b.quantidade / b.minimo) <= 0.3 ? 1 : 2;
      v1 = statusA;
      v2 = statusB;
    } else {
      v1 = a[ordenacaoAtual.campo];
      v2 = b[ordenacaoAtual.campo];
    }

    if (typeof v1 === "string") {
      v1 = v1.toLowerCase();
      v2 = v2.toLowerCase();
    }

    if (v1 < v2) return ordenacaoAtual.direcao === "asc" ? -1 : 1;
    if (v1 > v2) return ordenacaoAtual.direcao === "asc" ? 1 : -1;
    return 0;
  });
}

  renderizarTabela(lista);
}

function renderizarTabela(lista) {
    tbody.innerHTML = "";

    lista.forEach(p => {
    const perc = (p.quantidade / p.minimo) * 100;
    let statusTexto = "OK";
    let statusClasse = "status-ok";

    if (p.quantidade === 0) {
    statusTexto = "Crítico";
    statusClasse = "status-critico";
    } else if (perc <= 30) {
    statusTexto = "Baixo";
    statusClasse = "status-baixo";
    }

    tbody.innerHTML += `
      <tr>
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td>${p.quantidade}</td>
        <td>
            <span class="status-badge ${statusClasse}">
                ${statusTexto}
            </span>
        </td>
        <td>
          <button onclick="abrirMovimento(${p.id}, 'ENTRADA')">➕</button>
          <button onclick="abrirMovimento(${p.id}, 'SAIDA')">➖</button>
          <button onclick="editarProduto(${p.id})">✏️</button>
          <button onclick="removerProduto(${p.id})">🗑️</button>
        </td>
      </tr>
    `;
  });
}
// ================ ORDENAR TABELA ================
function ordenarTabela(campo) {
  if (ordenacaoAtual.campo === campo) {
    // Inverte a direção
    ordenacaoAtual.direcao = ordenacaoAtual.direcao === "asc" ? "desc" : "asc";
  } else {
    ordenacaoAtual.campo = campo;
    ordenacaoAtual.direcao = "asc";
  }

  aplicarFiltros();
}