// ================= PRODUTOS =================
function salvarProduto() {
    const nome = nomeProduto.value.trim();
    const categoria = categoriaProduto.value;
    const minimo = parseInt(minimoProduto.value);
    const quantidadeInicial = parseInt(quantidadeInicialInput.value) || 0;

    if (!nome || !categoria || isNaN(minimo) || minimo < 0 || quantidadeInicial < 0) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    if (editandoId) {
        const p = produtos.find(p => p.id === editandoId);
        if (!p) return;

        p.nome = nome;
        p.categoria = categoria;
        p.minimo = minimo;
    } else {
        produtos.push({
        id: Date.now(),
        nome,
        categoria,
        quantidade: quantidadeInicial,
        quantidadeInicial: quantidadeInicial,
        minimo
        });
    }

salvarNoStorage();
aplicarFiltros();
atualizarTudo();
fecharModal();

mostrarToast("✅ Produto salvo com sucesso!");

}

function editarProduto(id) {
    const p = produtos.find(p => p.id === id);
    if (!p) return;

    nomeProduto.value = p.nome;
    categoriaProduto.value = p.categoria;
    minimoProduto.value = p.minimo;

    quantidadeInicialInput.value = p.quantidadeInicial || p.quantidade;
    quantidadeAtualInput.value = p.quantidade;

    // Bloquear edição
    quantidadeInicialInput.disabled = true;
    quantidadeAtualInput.disabled = true;

    editandoId = id;
    modal.classList.add("ativo");
}

function removerProduto(id) {
    if (!confirm("Remover produto?")) return;
    produtos = produtos.filter(p => p.id !== id);
    salvarNoStorage();
    aplicarFiltros();
    atualizarTudo();
    mostrarToast("🗑️ Produto removido!");
}

