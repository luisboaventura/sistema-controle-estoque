// ================= MOVIMENTAÇÃO =================
function abrirMovimento(id, tipo) {
    produtoMovendo = produtos.find(p => p.id === id);
    if (!produtoMovendo) return;

    tipoMovimento = tipo;

    document.getElementById("quantidadeMovimento").value = "";
    document.getElementById("tituloMovimento").innerText =
        tipo === "ENTRADA" ? "Entrada de Produto" : "Saída de Produto";

    document.getElementById("modalMovimentar").classList.add("ativo");
}

function fecharModalMovimento() {
    document.getElementById("modalMovimentar").classList.remove("ativo");
}

function confirmarMovimento() {
    const qtd = parseInt(document.getElementById("quantidadeMovimento").value);
    if (isNaN(qtd) || qtd <= 0) {
        alert("Informe uma quantidade válida.");
        return;
    }

    if (tipoMovimento === "SAIDA" && qtd > produtoMovendo.quantidade) {
        alert("Quantidade maior que o estoque atual.");
        return;
    }

    if (tipoMovimento === "ENTRADA") {    
        produtoMovendo.quantidade += qtd;
        registrarHistorico("ENTRADA", produtoMovendo.nome, qtd);
        mostrarToast("✅ Entrada registrada!");
        } else {
        produtoMovendo.quantidade -= qtd;
        registrarHistorico("SAÍDA", produtoMovendo.nome, qtd);
        mostrarToast("✅ Saída registrada!");
    }


  salvarNoStorage();
  aplicarFiltros();
  atualizarTudo();
  fecharModalMovimento();
}
