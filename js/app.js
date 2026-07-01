async function carregarDados() {
  const resposta = await fetch("data/dados_ficticios.json");
  const dados = await resposta.json();

  atualizarKPIs(dados);
  criarGraficoSessoes(dados);
  criarGraficoReceita(dados);
  gerarInsight(dados);
}

function atualizarKPIs(dados) {
  const totalContatos = dados.reduce((soma, item) => soma + item.contatos, 0);
  const totalSessoes = dados.reduce((soma, item) => soma + item.sessoes_realizadas, 0);
  const totalReceita = dados.reduce((soma, item) => soma + item.receita_estimada, 0);
  const pacientesAtivos = dados[dados.length - 1].pacientes_ativos;

  document.getElementById("kpi-contatos").textContent = totalContatos;
  document.getElementById("kpi-sessoes").textContent = totalSessoes;
  document.getElementById("kpi-receita").textContent = totalReceita.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  document.getElementById("kpi-pacientes").textContent = pacientesAtivos;
}

function criarGraficoSessoes(dados) {
  new Chart(document.getElementById("graficoSessoes"), {
    type: "line",
    data: {
      labels: dados.map(item => item.mes),
      datasets: [{
        label: "Sessões realizadas",
        data: dados.map(item => item.sessoes_realizadas),
        tension: 0.4
      }]
    }
  });
}

function criarGraficoReceita(dados) {
  new Chart(document.getElementById("graficoReceita"), {
    type: "bar",
    data: {
      labels: dados.map(item => item.mes),
      datasets: [{
        label: "Receita estimada",
        data: dados.map(item => item.receita_estimada)
      }]
    }
  });
}

function gerarInsight(dados) {
  const ultimoMes = dados[dados.length - 1];
  const mesAnterior = dados[dados.length - 2];

  const crescimentoSessoes = ultimoMes.sessoes_realizadas - mesAnterior.sessoes_realizadas;
  const crescimentoReceita = ultimoMes.receita_estimada - mesAnterior.receita_estimada;

  document.getElementById("insight-texto").textContent =
    `Em ${ultimoMes.mes}, houve ${ultimoMes.sessoes_realizadas} sessões realizadas, ` +
    `com receita estimada de ${ultimoMes.receita_estimada.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}. ` +
    `Em relação ao mês anterior, foram ${crescimentoSessoes} sessões a mais e variação de ` +
    `${crescimentoReceita.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} na receita estimada.`;
}

carregarDados();