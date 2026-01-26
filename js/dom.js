// ================= ELEMENTOS =================
const tbody = document.querySelector(".tabela-produtos tbody");
const modal = document.getElementById("modalProduto");
const quantidadeInicialInput = document.getElementById("quantidadeInicial");
const nomeProduto = document.getElementById("nomeProduto");
const categoriaProduto = document.getElementById("categoriaProduto");
const minimoProduto = document.getElementById("minimoProduto");
const inputBusca = document.getElementById("buscaProduto");
const selectStatus = document.getElementById("filtroStatus");
const quantidadeAtualInput = document.getElementById("quantidadeAtual");
const inputBuscaHistorico = document.getElementById("buscaHistorico");
if (inputBuscaHistorico) {
  inputBuscaHistorico.addEventListener("input", atualizarHistorico);
}