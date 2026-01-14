// ================= STORAGE =================
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let historico = JSON.parse(localStorage.getItem("historico")) || [];
let produtoMovendo = null;
let tipoMovimento = null;
let graficoStatus = null;
let editandoId = null;
let ordenacaoAtual = { campo: null, direcao: "asc" };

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

function salvarNoStorage() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
    localStorage.setItem("historico", JSON.stringify(historico));
}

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

// ================= INIT =================
function atualizarTudo() {
    atualizarCards();
    atualizarAlertas();
    atualizarHistorico();
    atualizarGraficoStatus();
}

aplicarFiltros();
atualizarTudo();

// ================ ALERTAS ================
function mostrarToast(mensagem, tipo = "sucesso") {
    const container = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.className = `toast ${tipo}`;
    toast.innerText = mensagem;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ================ ORDENAR ================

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

// =========== EXPORTAR ESTOQUE ============

function calcularStatus(p) {
  if (p.quantidade === 0) return "Crítico";

  const perc = (p.quantidade / p.minimo) * 100;
  if (perc <= 30) return "Baixo";

  return "OK";
}

async function exportarEstoque() {
  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
  const historico = JSON.parse(localStorage.getItem("historico")) || [];

  if (produtos.length === 0) {
    alert("Nenhum produto para exportar!");
    return;
  }

  const workbook = new ExcelJS.Workbook();

  // ================= ABA 1 - ESTOQUE =================
  const abaEstoque = workbook.addWorksheet("Estoque");

  abaEstoque.columns = [
    { header: "Nome", key: "nome", width: 35 },
    { header: "Categoria", key: "categoria", width: 25 },
    { header: "Quantidade", key: "quantidade", width: 15 },
    { header: "Estoque Mínimo", key: "minimo", width: 20 },
    { header: "Status", key: "status", width: 15 }
  ];

  // Estilo cabeçalho
  abaEstoque.getRow(1).eachCell(cell => {
    cell.border = {
      top: { style: "medium" },
      left: { style: "medium" },
      bottom: { style: "medium" },
      right: { style: "medium" }
    };

    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E3A8A" } };
    cell.alignment = { horizontal: "center" };
  });

  produtos.forEach(p => {
    const status = calcularStatus(p);
    const row = abaEstoque.addRow({
      nome: p.nome,
      categoria: p.categoria,
      quantidade: p.quantidade,
      minimo: p.minimo,
      status: status
    });

 
  abaEstoque.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: rowNumber === 1 ? "medium" : "thin" },
        left: { style: rowNumber === 1 ? "medium" : "thin" },
        bottom: { style: rowNumber === 1 ? "medium" : "thin" },
        right: { style: rowNumber === 1 ? "medium" : "thin" }
      };
    });
  });


    const cellStatus = row.getCell(5);

    if (status === "OK") {
      cellStatus.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF16A34A" } };
      cellStatus.font = { bold: true, color: { argb: "FFFFFFFF" } };
    } else if (status === "Baixo") {
      cellStatus.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFACC15" } };
      cellStatus.font = { bold: true, color: { argb: "FF422006" } };
    } else {
      cellStatus.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDC2626" } };
      cellStatus.font = { bold: true, color: { argb: "FFFFFFFF" } };
    }

    cellStatus.alignment = { horizontal: "center" };
  });

  abaEstoque.views = [{ state: "frozen", ySplit: 1 }]; // congela cabeçalho

  // ================= ABA 2 - HISTÓRICO =================
  const abaHistorico = workbook.addWorksheet("Histórico");

  abaHistorico.columns = [
    { header: "Data", key: "data", width: 22 },
    { header: "Tipo", key: "tipo", width: 15 },
    { header: "Produto", key: "produto", width: 35 },
    { header: "Quantidade", key: "quantidade", width: 15 }
  ];

  abaHistorico.getRow(1).eachCell(cell => {
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F172A" } };
    cell.alignment = { horizontal: "center" };
  });

  historico.forEach(h => {
    const row = abaHistorico.addRow({
      data: h.data,
      tipo: h.tipo,
      produto: h.produto,
      quantidade: h.quantidade
    });

  abaHistorico.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: rowNumber === 1 ? "medium" : "thin" },
        left: { style: rowNumber === 1 ? "medium" : "thin" },
        bottom: { style: rowNumber === 1 ? "medium" : "thin" },
        right: { style: rowNumber === 1 ? "medium" : "thin" }
      };
    });
  });

    if (h.tipo === "ENTRADA") {
      row.eachCell(cell => {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDCFCE7" } };
      });
    } else {
      row.eachCell(cell => {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFEDD5" } };
      });
    }
  });

  abaHistorico.views = [{ state: "frozen", ySplit: 1 }];

  // ================= ABA 3 - RESUMO =================
  const abaResumo = workbook.addWorksheet("Resumo");

  const totalProdutos = produtos.length;
  const categorias = new Set(produtos.map(p => p.categoria)).size;
  const itensZerados = produtos.filter(p => p.quantidade === 0).length;
  const totalMovimentacoes = historico.length;

  abaResumo.columns = [
    { header: "Indicador", width: 35 },
    { header: "Valor", width: 20 }
  ];

  abaResumo.addRow(["📊 Resumo do Estoque", ""]);
  abaResumo.mergeCells("A1:B1");

  abaResumo.getCell("A1").font = { bold: true, size: 16, color: { argb: "FFFFFFFF" } };
  abaResumo.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E3A8A" } };
  abaResumo.getCell("A1").alignment = { horizontal: "center" };

  abaResumo.addRow(["Total de produtos", totalProdutos]);
  abaResumo.addRow(["Categorias", categorias]);
  abaResumo.addRow(["Itens zerados", itensZerados]);
  abaResumo.addRow(["Total de movimentações", totalMovimentacoes]);

  abaResumo.eachRow((row, rowNumber) => {
    if (rowNumber > 1) {
      row.getCell(1).font = { bold: true };
    }
  });

  abaResumo.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: rowNumber <= 2 ? "medium" : "thin" },
        left: { style: "medium" },
        bottom: { style: "thin" },
        right: { style: "medium" }
      };

      // Centraliza valores
      if (cell.col === 2) {
        cell.alignment = { horizontal: "center" };
      }
    });
  });


  // ================= GERAR ARQUIVO =================
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "controle_estoque.xlsx";
  link.click();
}
