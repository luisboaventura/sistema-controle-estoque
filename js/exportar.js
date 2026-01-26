// =========== EXPORTAR ESTOQUE ============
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