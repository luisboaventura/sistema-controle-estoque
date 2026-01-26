# 📦 Sistema de Controle de Estoque Web - v1.0

Um sistema completo de controle de estoque desenvolvido em **HTML, CSS e JavaScript puro (Vanilla JS) com arquitetura modular**, pensado para uso real em pequenas e médias empresas.

A aplicação permite gerenciar produtos, controlar entradas e saídas, acompanhar histórico de movimentações e visualizar indicadores em um dashboard.

---

## 🚀 Funcionalidades

* ✅ Cadastro, edição e remoção de produtos
* 📥 Entrada e 📤 saída de estoque
* 🕒 Histórico completo de movimentações
* 🔍 Busca e filtro de produtos
* 📊 Dashboard com indicadores e gráfico
* ⚠️ Status automático do estoque (OK, Baixo, Crítico)
* 💾 Persistência de dados usando LocalStorage
* 📤 Exportação do estoque para Excel (.xlsx) com múltiplas abas e formatação automática
* 📊 Geração automática de planilha Excel com 3 abas: Estoque, Histórico e Resumo
* 📜 Listas com scroll para não estourar a tela
* 🔔 Feedback visual com notificações (toast)

---

## 🖼️ Preview

![Dashboard](./assets/print_dashboard.png)
![Estoque](./assets/print_estoque.png)
![Histórico](./assets/print_historico.png)
![Produto](./assets/print_adicionar_produto.png)

---

## 🛠️ Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Chart.js
* LocalStorage 
* ExcelJS

---

## ▶️ Como executar o projeto

1. Clone este repositório ou baixe os arquivos:

```bash
git clone https://github.com/luisboaventura/sistema-controle-estoque.git
```

2. Abra o arquivo `index.html` no navegador

> ✅ Não precisa instalar nada. O sistema roda 100% no navegador.

---

## 📁 Estrutura do Projeto

```
/sistema-controle-estoque
 ├── index.html
 ├── style.css
 ├── js/
 │   ├── globals.js
 │   ├── business.js
 │   ├── storage.js
 │   ├── dashboard.js
 │   ├── grafico.js
 │   ├── tabela.js
 │   ├── produtos.js
 │   ├── historico.js
 │   ├── movimentacao.js
 │   ├── exportar.js
 │   ├── ui.js
 │   └── dom.js
 └── assets/
 
```

---

## 🧠 Arquitetura do Projeto

O projeto foi organizado em módulos por responsabilidade, simulando a arquitetura de uma aplicação real:

business.js → Regras de negócio (ex: cálculo de status)

storage.js → Persistência no LocalStorage

produtos.js → CRUD de produtos

movimentacao.js → Entrada e saída de estoque

historico.js → Registro e exibição de movimentações

tabela.js → Renderização, filtros e ordenação

dashboard.js → Indicadores e alertas

grafico.js → Gráfico de status do estoque

exportar.js → Exportação Excel com múltiplas abas

ui.js → Feedback visual (toast)

dom.js → Centralização dos seletores de DOM

globals.js → Estado global da aplicação

script.js → Orquestrador e inicialização do sistema

Essa organização facilita manutenção, escalabilidade e testes futuros.

---

## 💡 Observações

* Todos os dados ficam salvos no **LocalStorage do navegador** ao abrir pela primeira vez, o sistema inicia vazio.
* Se limpar os dados do navegador, o estoque será apagado
* O projeto pode ser facilmente adaptado para usar backend futuramente (Node, Firebase, etc)

---

## 🗺️ Roadmap (Próximas versões)

* 🔐 Sistema de login e usuários

* ☁️ Versão com backend e banco de dados

* 📄 Exportação para PDF

* 📈 Relatórios avançados

* 🏷️ Sistema de categorias e fornecedores

* 🎨 Melhorias visuais

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com foco em:

* Resolução de um **problema real de controle de estoque**
* Demonstrar domínio de **JavaScript puro e manipulação do DOM**
* Servir como **projeto de portfólio**

---

## 👨‍💻 Autor

**Luis Felipe Faria Da Boaventura**

---

## 📜 Licença

Este projeto é de uso livre para fins de estudo.

---

Se você gostou do projeto, deixe uma ⭐ no repositório 😄
