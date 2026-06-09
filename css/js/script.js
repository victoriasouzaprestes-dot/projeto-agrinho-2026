function salvarLogin() {
  let produtor = document.getElementById("produtor").value;
  let fazenda = document.getElementById("fazenda").value;
  let cidade = document.getElementById("cidade").value;

  if (produtor === "" || fazenda === "" || cidade === "") {
    alert("Preencha todos os campos!");
    return;
  }

  localStorage.setItem("produtor", produtor);
  localStorage.setItem("fazenda", fazenda);
  localStorage.setItem("cidade", cidade);

  window.location.href = "dashboard.html";
}

function carregarDashboard() {
  document.getElementById("nomeProdutor").innerHTML = localStorage.getItem("produtor") || "---";
  document.getElementById("nomeFazenda").innerHTML = localStorage.getItem("fazenda") || "---";
  document.getElementById("cidade").innerHTML = localStorage.getItem("cidade") || "---";
  document.getElementById("areaTotal").innerHTML = localStorage.getItem("area") || "0";
  document.getElementById("lucro").innerHTML = localStorage.getItem("lucro") || "0";
}

function salvarFazenda() {
  let area = document.getElementById("area").value;
  let preservada = document.getElementById("preservada").value;
  let solo = document.getElementById("solo").value;

  localStorage.setItem("area", area);
  localStorage.setItem("preservada", preservada);
  localStorage.setItem("solo", solo);

  alert("Dados da fazenda salvos!");
}

function calcularFinanceiro() {
  let entrada = Number(document.getElementById("entrada").value);
  let saida = Number(document.getElementById("saida").value);
  let lucro = entrada - saida;

  localStorage.setItem("entrada", entrada);
  localStorage.setItem("saida", saida);
  localStorage.setItem("lucro", lucro);

  document.getElementById("resultado").innerHTML =
    "Lucro do mês: R$ " + lucro.toFixed(2);
}

function recomendarSafra() {
  let solo = document.getElementById("tipoSolo").value;
  let resultado = document.getElementById("sugestao");

  if (solo === "argiloso") {
    resultado.innerHTML = "Safra recomendada: Soja ou Milho.";
  } else if (solo === "arenoso") {
    resultado.innerHTML = "Safra recomendada: Amendoim ou Mandioca.";
  } else if (solo === "humoso") {
    resultado.innerHTML = "Safra recomendada: Hortaliças ou Café.";
  } else {
    resultado.innerHTML = "Selecione um tipo de solo.";
  }
}

