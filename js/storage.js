// ================= STORAGE =================
function salvarNoStorage() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
  localStorage.setItem("historico", JSON.stringify(historico));
}
