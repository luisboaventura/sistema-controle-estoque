// ================= STORAGE =================
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let historico = JSON.parse(localStorage.getItem("historico")) || [];
let produtoMovendo = null;
let tipoMovimento = null;
let graficoStatus = null;
let editandoId = null;
let ordenacaoAtual = { campo: null, direcao: "asc" };
