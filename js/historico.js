// ================= HISTÓRICO =================
function registrarHistorico(tipo, nome, quantidade) {
    historico.unshift({
    data: new Date().toLocaleString("pt-BR"),
    tipo,
    produto: nome,
    quantidade
  });
}

function atualizarHistorico() {
    const lista = document.getElementById("listaHistorico");
    lista.innerHTML = "";

    let termo = "";
    const inputBuscaHistorico = document.getElementById("buscaHistorico");
    if (inputBuscaHistorico) {
        termo = inputBuscaHistorico.value.toLowerCase();
    }

    let historicoFiltrado = historico.filter(h => {
        if (!termo) return true;

        return (
        h.produto.toLowerCase().includes(termo) ||
        h.tipo.toLowerCase().includes(termo)
        );
    });

    if (historicoFiltrado.length === 0) {
        lista.innerHTML = `<p class="historico-vazio">Nenhuma movimentação.</p>`;
        return;
    }

    historicoFiltrado.slice(0, 200).forEach((h, index) => {
    const div = document.createElement("div");
    const classe = h.tipo === "ENTRADA" ? "hist-entrada" : "hist-saida";

    div.className = `historico-item ${classe}`;
    div.innerHTML = `
      <div class="hist-info">
        <strong>${h.tipo}</strong> - ${h.produto} (${h.quantidade})
        <br><small>${h.data}</small>
      </div>
      <button onclick="removerItemHistorico(${index})">🗑️</button>
    `;
    lista.appendChild(div);
    });
}

function removerItemHistorico(index) {
    if (!confirm("Remover este item do histórico?")) return;
    historico.splice(index, 1);
    salvarNoStorage();
    atualizarTudo();
}

function limparHistorico() {
    if (!confirm("Deseja apagar todo o histórico?")) return;
    historico = [];
    salvarNoStorage();
    atualizarTudo();
    mostrarToast("🗑️ Histórico apagado!");
    }

