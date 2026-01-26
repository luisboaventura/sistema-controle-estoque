// ================= BUSINESS RULES =================
function calcularStatus(produto) {
  if (produto.quantidade === 0) return "Crítico";

  const perc = (produto.quantidade / produto.minimo) * 100;
  if (perc <= 30) return "Baixo";

  return "OK";
}

function getStatusClasse(produto) {
  const status = calcularStatus(produto);

  if (status === "Crítico") return "status-critico";
  if (status === "Baixo") return "status-baixo";
  return "status-ok";
}
