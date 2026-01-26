// ================= EVENTOS =================
inputBusca.addEventListener("input", aplicarFiltros);
selectStatus.addEventListener("change", aplicarFiltros);

document.querySelector(".btn-add").addEventListener("click", () => {
    editandoId = null;
    nomeProduto.value = "";
    categoriaProduto.value = "";
    minimoProduto.value = "";
    quantidadeInicialInput.value = "";
    quantidadeAtualInput.value = "";
    
    quantidadeInicialInput.disabled = false;
    quantidadeAtualInput.disabled = true;

    modal.classList.add("ativo");
});

// ================= FUNÇÕES =================
function fecharModal() {
    modal.classList.remove("ativo");
}

// ================= INIT =================
function atualizarTudo() {
    atualizarCards();
    atualizarAlertas();
    atualizarHistorico();
    atualizarGraficoStatus();
}

aplicarFiltros();
atualizarTudo();
