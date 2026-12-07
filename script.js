// Metalúrgica Digital - IHM
// Tudo roda no navegador, os dados ficam em arrays e o localStorage guarda OS, rascunho e avisos.

// ---------- DADOS ----------

var robos = [
  {
    id: "R-01", nome: "Robô Solda Ponto KUKA KR-210", setor: "Solda Ponto", estado: "Falha",
    resumo: "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático acionado.",
    descricao: "Célula principal de ponteamento estrutural do chassi — Linha Automotiva A.",
    temp: 94, limite: 80, corrente: "48.5 A", rede: "Trifásico 380V", ciclos: "142.890", revisao: "Revisão a cada 150k", vibracao: 4.2, oee: 61.5,
    ficha: [
      ["Fabricante / Modelo", "KUKA Robotics KR 210 R2700"],
      ["Carga Útil Máxima", "210 kg / Alcance 2.700 mm"],
      ["Controlador IHM", "KR C4 Industrial Ethernet"],
      ["Pinça de Solda", "Servo-pinça MFDC 1000Hz"],
      ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
      ["Última Preventiva", "12/10/2026"]
    ],
    historico: [
      ["falha", "Hoje, 19:42", "Alarme E-402: Temperatura do transformador excedeu 90°C."],
      ["atencao", "Hoje, 18:15", "Pré-alarme térmico: 82°C detectado durante pico de ciclo."],
      ["ok", "Ontem, 14:10", "Calibração de eletrodos concluída sem desvios."]
    ]
  },
  {
    id: "R-02", nome: "Robô Solda MIG ABB IRB-2600", setor: "Solda MIG", estado: "Atenção",
    resumo: "Oscilação na vazão do gás de proteção e proximidade do limite térmico (76°C).",
    descricao: "Célula de soldagem MIG de longarinas — Linha Automotiva B.",
    temp: 76, limite: 80, corrente: "36.2 A", rede: "Trifásico 380V", ciclos: "98.410", revisao: "Revisão a cada 120k", vibracao: 3.1, oee: 83,
    ficha: [
      ["Fabricante / Modelo", "ABB IRB 2600-12/1.65"],
      ["Carga Útil Máxima", "12 kg / Alcance 1.650 mm"],
      ["Controlador IHM", "ABB IRC5 Compact"],
      ["Tocha de Solda", "Fronius TPS 4000 MIG/MAG"],
      ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
      ["Última Preventiva", "03/09/2026"]
    ],
    historico: [
      ["atencao", "Hoje, 17:30", "Vazão de gás abaixo de 12 L/min em 3 ciclos seguidos."],
      ["atencao", "Hoje, 15:02", "Temperatura do cabo da tocha em 76°C."],
      ["ok", "Ontem, 09:40", "Troca de bico de contato realizada."]
    ]
  },
  {
    id: "P-04", nome: "Prensa Hidráulica Schuler 800T", setor: "Estamparia", estado: "Falha",
    resumo: "Queda abrupta de pressão no circuito hidráulico secundário e vibração elevada.",
    descricao: "Prensa de estampagem de painéis estruturais — Linha de Estamparia.",
    temp: 88, limite: 75, corrente: "112 A", rede: "Trifásico 440V", ciclos: "512.300", revisao: "Revisão a cada 500k", vibracao: 6.8, oee: 54,
    ficha: [
      ["Fabricante / Modelo", "Schuler Hydraulic Press 800T"],
      ["Força Nominal", "8.000 kN"],
      ["Controlador IHM", "Siemens S7-1500 PLC"],
      ["Cortina de Luz", "Categoria 4 • NR-12"],
      ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 02"],
      ["Última Preventiva", "25/08/2026"]
    ],
    historico: [
      ["falha", "Hoje, 19:35", "Pressão do circuito secundário caiu abaixo de 120 bar."],
      ["atencao", "Hoje, 16:50", "Vibração do cabeçote acima de 5 mm/s."],
      ["ok", "Ontem, 08:15", "Troca do filtro de óleo hidráulico."]
    ]
  },
  {
    id: "R-05", nome: "Robô Solda Ponto FANUC R-2000iC", setor: "Solda Ponto", estado: "Ok",
    resumo: "Operando dentro dos parâmetros ideais.",
    descricao: "Célula de ponteamento de portas — Linha Automotiva A.",
    temp: 58, limite: 80, corrente: "41.0 A", rede: "Trifásico 380V", ciclos: "76.250", revisao: "Revisão a cada 150k", vibracao: 1.4, oee: 94.8,
    ficha: [
      ["Fabricante / Modelo", "FANUC R-2000iC/210F"],
      ["Carga Útil Máxima", "210 kg / Alcance 2.655 mm"],
      ["Controlador IHM", "FANUC R-30iB Plus"],
      ["Pinça de Solda", "Servo-pinça X-type"],
      ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
      ["Última Preventiva", "28/10/2026"]
    ],
    historico: [
      ["ok", "Hoje, 12:00", "Todos os parâmetros dentro da faixa nominal."],
      ["ok", "Ontem, 16:20", "Troca de eletrodos programada concluída."],
      ["ok", "Ontem, 08:05", "Teste de torque dos servos aprovado."]
    ]
  },
  {
    id: "PT-02", nome: "Cabine Pintura Eletrostática Dürr", setor: "Pintura", estado: "Ok",
    resumo: "Pressão positiva da cabine e exaustão estabilizadas.",
    descricao: "Cabine de pintura eletrostática a pó — Linha de Acabamento.",
    temp: 26, limite: 40, corrente: "22.8 A", rede: "Trifásico 380V", ciclos: "31.870", revisao: "Revisão a cada 80k", vibracao: 0.9, oee: 91.5,
    ficha: [
      ["Fabricante / Modelo", "Dürr EcoBell3 Booth"],
      ["Capacidade", "40 peças/hora"],
      ["Controlador IHM", "Beckhoff CX5140"],
      ["Exaustão", "Filtro de cartucho 12.000 m³/h"],
      ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 02"],
      ["Última Preventiva", "15/10/2026"]
    ],
    historico: [
      ["ok", "Hoje, 14:20", "Pressão diferencial dentro do nominal (35 Pa)."],
      ["ok", "Ontem, 10:00", "Limpeza dos filtros de exaustão concluída."],
      ["ok", "Há 2 dias", "Calibração dos atomizadores aprovada."]
    ]
  },
  {
    id: "R-08", nome: "Robô Solda MIG Yaskawa Motoman", setor: "Solda MIG", estado: "Atenção",
    resumo: "Contador atingiu 98,6% de vida útil preventiva do redutor do eixo 3.",
    descricao: "Célula de soldagem MIG de suportes — Linha Automotiva B.",
    temp: 71, limite: 80, corrente: "39.4 A", rede: "Trifásico 380V", ciclos: "147.900", revisao: "Revisão a cada 150k", vibracao: 2.7, oee: 85.4,
    ficha: [
      ["Fabricante / Modelo", "Yaskawa Motoman MA1440"],
      ["Carga Útil Máxima", "6 kg / Alcance 1.440 mm"],
      ["Controlador IHM", "Yaskawa YRC1000"],
      ["Tocha de Solda", "Binzel Robo WH 455D"],
      ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
      ["Última Preventiva", "30/09/2026"]
    ],
    historico: [
      ["atencao", "Hoje, 13:45", "Vida útil do redutor do eixo 3 em 98,6%."],
      ["ok", "Ontem, 15:30", "Lubrificação dos eixos 1 a 6 realizada."],
      ["ok", "Há 3 dias", "Verificação de backlash dentro da tolerância."]
    ]
  }
];

var osInicial = [
  {
    numero: "OS-2026-089",
    equipamento: "[P-04] Prensa Hidráulica Schuler 800T",
    prioridade: "Crítica (Linha Parada)",
    diagnostico: "Vazamento identificado no bloco distribuidor hidráulico B. Necessária substituição de vedação.",
    solicitante: "Marcos Oliveira (Mat. 3104)",
    hora: "Hoje, 19:35"
  }
];

var avisosIniciais = [
  {
    titulo: "Redirecionamento Temporário de Lote — Célula R-01 para R-05",
    categoria: "Decisão de Engenharia",
    hora: "Hoje, 19:45",
    responsavel: "Eng. Rodrigo Rabenhorst",
    texto: "Devido ao sobreaquecimento do transformador no Robô R-01, o lote #442 de chassis deve ser absorvido pela célula FANUC R-05 até a conclusão da Ordem de Serviço."
  },
  {
    titulo: "Inspeção Obrigatória de Cortinas de Luz NR-12 (Estamparia)",
    categoria: "Segurança / NR-12",
    hora: "Hoje, 14:00",
    responsavel: "Segurança do Trabalho",
    texto: "Antes de rearmar qualquer prensa hidráulica após manutenção corretiva, validar o teste de intertravamento óptico junto ao líder de turno."
  }
];


// ---------- FUNÇÕES AUXILIARES ----------

function pegar(id) {
  return document.getElementById(id);
}

function icone(nome) {
  return '<svg class="ic"><use href="#i-' + nome + '"/></svg>';
}

// Transforma o texto em texto "seguro" (evita injeção de HTML/script - XSS).
// Toda informação digitada pelo usuário passa por aqui antes de ir para a tela.
function limpar(texto) {
  var div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function lerStorage(chave, padrao) {
  try {
    var salvo = localStorage.getItem(chave);
    if (salvo) {
      return JSON.parse(salvo);
    }
  } catch (erro) {
    console.log("Não deu para ler o localStorage", erro);
  }
  return padrao;
}

function salvarStorage(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (erro) {
    return false;
  }
}

function buscarRobo(id) {
  for (var i = 0; i < robos.length; i++) {
    if (robos[i].id === id) {
      return robos[i];
    }
  }
}

function classeDoEstado(estado) {
  if (estado === "Falha") return "falha";
  if (estado === "Atenção") return "atencao";
  return "ok";
}

function virgula(numero) {
  return String(numero).replace(".", ",");
}

function dataHora() {
  var d = new Date();
  var h = String(d.getHours()).padStart(2, "0");
  var m = String(d.getMinutes()).padStart(2, "0");
  return "Hoje, " + h + ":" + m;
}

function nomeDoRobo(robo) {
  return "[" + robo.id + "] " + robo.nome;
}


// ---------- VARIÁVEIS GERAIS ----------

var listaOS = lerStorage("ihm_os", osInicial);
var avisos = lerStorage("ihm_avisos", avisosIniciais);
var roboAtual = "R-01";
var filtros = { texto: "", setor: "todos", estado: "todos" };


// ---------- NAVEGAÇÃO ENTRE TELAS ----------

function mostrarTela(nome) {
  var telas = document.querySelectorAll(".tela");
  for (var i = 0; i < telas.length; i++) {
    telas[i].hidden = true;
  }
  pegar("tela-" + nome).hidden = false;

  var abas = document.querySelectorAll(".aba");
  for (var j = 0; j < abas.length; j++) {
    abas[j].classList.remove("ativa");
    if (abas[j].dataset.tela === nome) {
      abas[j].classList.add("ativa");
    }
  }

  if (nome === "detalhe") {
    mostrarDetalhe();
  }
  window.scrollTo(0, 0);
}

var botoesAba = document.querySelectorAll(".aba");
for (var i = 0; i < botoesAba.length; i++) {
  botoesAba[i].addEventListener("click", function () {
    mostrarTela(this.dataset.tela);
  });
}

pegar("btnVoltar").addEventListener("click", function () {
  mostrarTela("monitoramento");
});

function abrirDetalhe(id) {
  roboAtual = id;
  mostrarTela("detalhe");
}

// vai para a tela de OS já com o equipamento (e a prioridade) escolhidos
function abrirOS(id, prioridade) {
  mostrarTela("os");
  pegar("osEquip").value = nomeDoRobo(buscarRobo(id));
  if (prioridade) {
    pegar("osPrioridade").value = prioridade;
  }
  pegar("osEquip").focus();
}


// ---------- MODO TÉCNICO / ENGENHEIRO ----------

var botoesModo = document.querySelectorAll(".btn-modo");
for (var m = 0; m < botoesModo.length; m++) {
  botoesModo[m].addEventListener("click", function () {
    var engenheiro = this.dataset.modo === "engenheiro";

    for (var k = 0; k < botoesModo.length; k++) {
      botoesModo[k].classList.remove("ativo");
    }
    this.classList.add("ativo");

    if (engenheiro) {
      document.body.classList.add("engenheiro");
      pegar("visaoTitulo").textContent = "Visão: Engenheiro de Produção (Desktop / Sala de Controle)";
      pegar("visaoTexto").textContent = "Painel analítico com indicadores de eficiência (OEE), filtros combinados e consulta a especificações técnicas.";
    } else {
      document.body.classList.remove("engenheiro");
      pegar("visaoTitulo").textContent = "Visão: Técnico de Manutenção (Tablet Chão de Fábrica)";
      pegar("visaoTexto").textContent = "Controles ampliados para toque (touch-friendly), alertas críticos em destaque e acesso direto à Ordem de Serviço.";
    }
  });
}


// ---------- RELÓGIO ----------

function atualizarHora() {
  var d = new Date();
  var h = String(d.getHours()).padStart(2, "0");
  var m = String(d.getMinutes()).padStart(2, "0");
  pegar("hora").textContent = "Turno 02 • " + h + ":" + m;
}
atualizarHora();
setInterval(atualizarHora, 30000);


// ---------- TELA 1: MONITORAMENTO ----------

function contarPorEstado(estado) {
  var total = 0;
  for (var i = 0; i < robos.length; i++) {
    if (robos[i].estado === estado) total++;
  }
  return total;
}

function mostrarIndicadores() {
  var ok = contarPorEstado("Ok");
  var atencao = contarPorEstado("Atenção");
  var falha = contarPorEstado("Falha");

  // OEE global = média do OEE de todos os robôs
  var soma = 0;
  for (var i = 0; i < robos.length; i++) {
    soma += robos[i].oee;
  }
  var media = soma / robos.length;

  pegar("oee").textContent = virgula(media.toFixed(1)) + "%";
  pegar("qtdOk").textContent = ok;
  pegar("qtdTotal").textContent = robos.length;
  pegar("qtdAtencao").textContent = atencao;
  pegar("qtdFalha").textContent = falha;
  pegar("contAlertas").textContent = atencao + falha;
}

function mostrarAlerta() {
  var caixa = pegar("alertaBox");
  var primeiro = null;
  var quantidade = 0;

  for (var i = 0; i < robos.length; i++) {
    if (robos[i].estado === "Falha") {
      quantidade++;
      if (primeiro === null) primeiro = robos[i];
    }
  }

  if (primeiro === null) {
    caixa.innerHTML = "";
    return;
  }

  caixa.innerHTML =
    '<div class="alerta">' +
      '<div class="alerta-icone">' + icone("alert") + '</div>' +
      '<div class="alerta-texto">' +
        '<span class="alerta-tag">AÇÃO IMEDIATA NECESSÁRIA</span>' +
        '<span class="alerta-qtd">' + quantidade + ' equipamento(s) em falha crítica</span>' +
        '<h2>' + limpar(primeiro.nome) + ' (' + limpar(primeiro.id) + ') — ' + limpar(primeiro.setor) + '</h2>' +
        '<p>' + limpar(primeiro.resumo) + '</p>' +
      '</div>' +
      '<div class="alerta-botoes">' +
        '<button class="btn contorno" id="btnInspecionar">' + icone("search") + 'Inspecionar Robô</button>' +
        '<button class="btn vermelho" id="btnOSUrgente">' + icone("wrench") + 'Abrir OS Urgente</button>' +
      '</div>' +
    '</div>';

  pegar("btnInspecionar").addEventListener("click", function () {
    abrirDetalhe(primeiro.id);
  });
  pegar("btnOSUrgente").addEventListener("click", function () {
    abrirOS(primeiro.id, "Crítica (Linha Parada)");
  });
}

// monta a lista de setores no select (sem repetir)
function montarSetores() {
  var setores = [];
  for (var i = 0; i < robos.length; i++) {
    if (setores.indexOf(robos[i].setor) === -1) {
      setores.push(robos[i].setor);
    }
  }
  var html = '<option value="todos">Todos os Setores (' + setores.length + ')</option>';
  for (var j = 0; j < setores.length; j++) {
    html += "<option>" + limpar(setores[j]) + "</option>";
  }
  pegar("setor").innerHTML = html;
}

// verifica se o robô passa pelos 3 filtros ao mesmo tempo
function passaNoFiltro(robo) {
  var texto = filtros.texto.trim().toLowerCase();

  if (texto !== "") {
    var achou = robo.id.toLowerCase().indexOf(texto) !== -1 ||
                robo.nome.toLowerCase().indexOf(texto) !== -1 ||
                robo.setor.toLowerCase().indexOf(texto) !== -1;
    if (!achou) return false;
  }
  if (filtros.setor !== "todos" && robo.setor !== filtros.setor) return false;
  if (filtros.estado !== "todos" && robo.estado !== filtros.estado) return false;
  return true;
}

function mostrarCards() {
  var html = "";
  var encontrados = 0;

  for (var i = 0; i < robos.length; i++) {
    var r = robos[i];
    if (!passaNoFiltro(r)) continue;
    encontrados++;

    var classe = classeDoEstado(r.estado);
    var corTemp = "";
    if (classe === "falha") corTemp = "txt-vermelho";
    if (classe === "atencao") corTemp = "txt-amarelo";
    var classeBotao = classe === "falha" ? "vermelho" : "azul";

    html +=
      '<article class="card ' + classe + '">' +
        '<div class="card-topo">' +
          '<span class="codigo">' + limpar(r.id) + '</span>' +
          '<span class="situacao ' + classe + '">' + r.estado.toUpperCase() + '</span>' +
        '</div>' +
        '<h3>' + limpar(r.nome) + '</h3>' +
        '<div class="card-setor">Setor: <b>' + limpar(r.setor) + '</b></div>' +
        '<div class="card-descricao">' + limpar(r.resumo) + '</div>' +
        '<div class="medidas">' +
          '<div><small>TEMP.</small><span class="' + corTemp + '">' + r.temp + '°C</span></div>' +
          '<div><small>OEE</small><span>' + virgula(r.oee) + '%</span></div>' +
          '<div><small>VIBRAÇÃO</small><span>' + virgula(r.vibracao.toFixed(1)) + '</span></div>' +
        '</div>' +
        '<div class="card-botoes">' +
          '<button class="btn cinza" data-detalhe="' + limpar(r.id) + '">' + icone("cpu") + 'Detalhes</button>' +
          '<button class="btn ' + classeBotao + '" data-os="' + limpar(r.id) + '">' + icone("wrench") + 'Abrir OS</button>' +
        '</div>' +
      '</article>';
  }

  pegar("listaCards").innerHTML = html;

  // estado vazio
  pegar("listaCards").hidden = encontrados === 0;
  pegar("semResultado").hidden = encontrados !== 0;

  // botões dos cards (precisam ser ligados depois de criar o HTML)
  var det = document.querySelectorAll("[data-detalhe]");
  for (var a = 0; a < det.length; a++) {
    det[a].addEventListener("click", function () {
      abrirDetalhe(this.dataset.detalhe);
    });
  }
  var os = document.querySelectorAll("[data-os]");
  for (var b = 0; b < os.length; b++) {
    os[b].addEventListener("click", function () {
      abrirOS(this.dataset.os);
    });
  }
}

function resetarFiltros() {
  filtros.texto = "";
  filtros.setor = "todos";
  filtros.estado = "todos";
  pegar("busca").value = "";
  pegar("setor").value = "todos";

  var chips = document.querySelectorAll(".chip");
  for (var i = 0; i < chips.length; i++) {
    chips[i].classList.remove("ativo");
    if (chips[i].dataset.estado === "todos") {
      chips[i].classList.add("ativo");
    }
  }
  mostrarCards();
}

pegar("busca").addEventListener("input", function () {
  filtros.texto = this.value;
  mostrarCards();
});

pegar("setor").addEventListener("change", function () {
  filtros.setor = this.value;
  mostrarCards();
});

var chips = document.querySelectorAll(".chip");
for (var c = 0; c < chips.length; c++) {
  chips[c].addEventListener("click", function () {
    for (var k = 0; k < chips.length; k++) {
      chips[k].classList.remove("ativo");
    }
    this.classList.add("ativo");
    filtros.estado = this.dataset.estado;
    mostrarCards();
  });
}

pegar("btnLimpar").addEventListener("click", resetarFiltros);
pegar("btnResetar").addEventListener("click", resetarFiltros);


// ---------- TELA 2: DETALHE DO ROBÔ ----------

function montarSelectRobos() {
  var html = "";
  for (var i = 0; i < robos.length; i++) {
    html += '<option value="' + limpar(robos[i].id) + '">' + limpar(nomeDoRobo(robos[i])) + "</option>";
  }
  pegar("selectRobo").innerHTML = html;
}

pegar("selectRobo").addEventListener("change", function () {
  roboAtual = this.value;
  mostrarDetalhe();
});

function mostrarDetalhe() {
  var r = buscarRobo(roboAtual);
  var classe = classeDoEstado(r.estado);
  var corTemp = "";
  if (classe === "falha") corTemp = "txt-vermelho";
  if (classe === "atencao") corTemp = "txt-amarelo";

  pegar("selectRobo").value = r.id;

  // linhas da tabela de especificações
  var linhas = "";
  for (var i = 0; i < r.ficha.length; i++) {
    linhas += '<tr><th scope="row">' + limpar(r.ficha[i][0]) + "</th><td>" + limpar(r.ficha[i][1]) + "</td></tr>";
  }

  // histórico de eventos
  var iconesEvento = { falha: "xcircle", atencao: "alert", ok: "check" };
  var nomesEvento = { falha: "FALHA", atencao: "ATENÇÃO", ok: "OK" };
  var eventos = "";
  for (var j = 0; j < r.historico.length; j++) {
    var ev = r.historico[j];
    eventos +=
      '<div class="evento ' + ev[0] + '">' +
        icone(iconesEvento[ev[0]]) +
        '<div class="evento-corpo">' +
          '<div class="evento-topo"><span>' + nomesEvento[ev[0]] + '</span><time>' + limpar(ev[1]) + '</time></div>' +
          '<p>' + limpar(ev[2]) + '</p>' +
        '</div>' +
      '</div>';
  }

  pegar("detalhe").innerHTML =
    '<div class="caixa">' +
      '<div class="detalhe-topo">' +
        '<div class="detalhe-imagem">' + icone("robot") + '</div>' +
        '<div class="detalhe-info">' +
          '<div class="detalhe-tags">' +
            '<span class="codigo">' + limpar(r.id) + '</span>' +
            '<span class="situacao ' + classe + '">' + r.estado.toUpperCase() + '</span>' +
            '<span class="tag-setor">Setor: ' + limpar(r.setor) + '</span>' +
          '</div>' +
          '<h1>' + limpar(r.nome) + '</h1>' +
          '<p>' + limpar(r.descricao) + '</p>' +
        '</div>' +
        '<button class="btn azul" id="btnOSDetalhe">Abrir Ordem de Serviço para este Ativo</button>' +
      '</div>' +
      '<div class="telemetria">' +
        '<div class="leitura"><small><span class="txt-vermelho">' + icone("thermo") + '</span>TEMPERATURA</small><strong class="' + corTemp + '">' + r.temp + ' °C</strong><em>Limite nominal: ' + r.limite + ' °C</em></div>' +
        '<div class="leitura"><small><span class="txt-amarelo">' + icone("zap") + '</span>CORRENTE ELÉTRICA</small><strong>' + limpar(r.corrente) + '</strong><em>' + limpar(r.rede) + '</em></div>' +
        '<div class="leitura"><small><span class="txt-azul">' + icone("refresh") + '</span>CICLOS OPERADOS</small><strong>' + limpar(r.ciclos) + '</strong><em>' + limpar(r.revisao) + '</em></div>' +
        '<div class="leitura"><small><span class="txt-verde">' + icone("activity") + '</span>VIBRAÇÃO EIXO</small><strong>' + virgula(r.vibracao.toFixed(1)) + ' mm/s</strong><em>ISO 10816-3</em></div>' +
      '</div>' +
    '</div>' +
    '<div class="duas-colunas col-detalhe">' +
      '<section class="caixa">' +
        '<div class="caixa-titulo"><h2><span class="txt-azul">' + icone("table") + '</span>Especificações Técnicas do Equipamento</h2></div>' +
        '<table><thead><tr><th scope="col">PARÂMETRO TÉCNICO</th><th scope="col">ESPECIFICAÇÃO</th></tr></thead><tbody>' + linhas + '</tbody></table>' +
      '</section>' +
      '<section class="caixa">' +
        '<div class="caixa-titulo"><h2><span class="txt-amarelo">' + icone("history") + '</span>Histórico de Alertas e Telemetria IoT</h2></div>' +
        '<div class="historico">' + eventos + '</div>' +
      '</section>' +
    '</div>';

  pegar("btnOSDetalhe").addEventListener("click", function () {
    abrirOS(r.id);
  });
}


// ---------- TELA 3: ORDEM DE SERVIÇO ----------

var camposOS = ["osEquip", "osPrioridade", "osNome", "osEmail", "osTel", "osDiag"];

function montarSelectEquipamentos() {
  var html = '<option value="">Selecione o equipamento...</option>';
  for (var i = 0; i < robos.length; i++) {
    html += "<option>" + limpar(nomeDoRobo(robos[i])) + "</option>";
  }
  pegar("osEquip").innerHTML = html;
}

// cada função devolve a mensagem de erro (ou "" se estiver tudo certo)
function checarCampo(id) {
  var valor = pegar(id).value;

  if (id === "osEquip") {
    if (valor === "") return "Selecione o equipamento.";
  }
  if (id === "osPrioridade") {
    if (valor === "") return "Selecione a prioridade.";
  }
  if (id === "osNome") {
    if (valor.trim().length < 3) return "Informe o nome e a matrícula do solicitante.";
  }
  if (id === "osEmail") {
    var modelo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!modelo.test(valor.trim())) return "Digite um e-mail válido (ex: tecnico@empresa.com.br).";
  }
  if (id === "osTel") {
    var digitos = valor.replace(/\D/g, "");
    if (digitos.length < 10) return "O telefone precisa ter pelo menos 10 dígitos (com DDD).";
  }
  if (id === "osDiag") {
    var tamanho = valor.trim().length;
    if (tamanho < 15) return "Descreva o sintoma com pelo menos 15 caracteres (" + tamanho + "/15).";
  }
  return "";
}

// valida um campo e mostra/esconde o erro. Devolve true se estiver ok
function validarCampo(id) {
  var erro = checarCampo(id);
  var campo = pegar(id);

  pegar("erro-" + id).textContent = erro;
  if (erro !== "") {
    campo.classList.add("invalido");
  } else {
    campo.classList.remove("invalido");
  }
  return erro === "";
}

// validação em tempo real (enquanto digita e ao sair do campo)
for (var n = 0; n < camposOS.length; n++) {
  pegar(camposOS[n]).addEventListener("input", function () {
    validarCampo(this.id);
  });
  pegar(camposOS[n]).addEventListener("change", function () {
    validarCampo(this.id);
  });
}

function mostrarMensagemOS(texto, tipo) {
  var msg = pegar("msgOS");
  msg.textContent = texto;
  msg.className = "mensagem " + tipo;
}

function limparFormularioOS() {
  for (var i = 0; i < camposOS.length; i++) {
    pegar(camposOS[i]).value = "";
    pegar(camposOS[i]).classList.remove("invalido");
    pegar("erro-" + camposOS[i]).textContent = "";
  }
}

pegar("btnRascunho").addEventListener("click", function () {
  var rascunho = {};
  for (var i = 0; i < camposOS.length; i++) {
    rascunho[camposOS[i]] = pegar(camposOS[i]).value;
  }
  if (salvarStorage("ihm_rascunho", rascunho)) {
    mostrarMensagemOS("Rascunho salvo neste navegador.", "sucesso");
  } else {
    mostrarMensagemOS("Não foi possível salvar o rascunho.", "problema");
  }
});

pegar("btnLimparOS").addEventListener("click", function () {
  limparFormularioOS();
  localStorage.removeItem("ihm_rascunho");
  mostrarMensagemOS("Formulário limpo.", "sucesso");
});

pegar("formOS").addEventListener("submit", function (evento) {
  evento.preventDefault();

  // valida todos os campos (não para no primeiro erro, assim todos aparecem)
  var tudoCerto = true;
  for (var i = 0; i < camposOS.length; i++) {
    if (!validarCampo(camposOS[i])) {
      tudoCerto = false;
    }
  }

  if (!tudoCerto) {
    mostrarMensagemOS("Corrija os campos em vermelho antes de emitir a OS.", "problema");
    document.querySelector("#formOS .invalido").focus();
    return;
  }

  // número da nova OS = maior número que existe + 1
  var maior = 89;
  for (var j = 0; j < listaOS.length; j++) {
    var partes = listaOS[j].numero.split("-");
    var num = parseInt(partes[2], 10);
    if (num > maior) maior = num;
  }
  var novoNumero = "OS-" + new Date().getFullYear() + "-" + String(maior + 1).padStart(3, "0");

  listaOS.unshift({
    numero: novoNumero,
    equipamento: pegar("osEquip").value,
    prioridade: pegar("osPrioridade").value,
    diagnostico: pegar("osDiag").value.trim(),
    solicitante: pegar("osNome").value.trim(),
    hora: dataHora()
  });
  salvarStorage("ihm_os", listaOS);
  localStorage.removeItem("ihm_rascunho");

  limparFormularioOS();
  mostrarListaOS();
  mostrarMensagemOS("Ordem de Serviço " + novoNumero + " emitida com sucesso.", "sucesso");
});

function mostrarListaOS() {
  pegar("contOS").textContent = listaOS.length;
  pegar("totalOS").textContent = listaOS.length + " ativa(s)";

  if (listaOS.length === 0) {
    pegar("listaOS").innerHTML = '<p class="os-vazia">Nenhuma OS ativa.</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < listaOS.length; i++) {
    var o = listaOS[i];

    // cor do card e da etiqueta de acordo com a prioridade
    var classeCard = "";
    var classeEtiqueta = "vermelho-claro";
    if (o.prioridade === "Alta") { classeCard = "alta"; classeEtiqueta = "amarelo-claro"; }
    if (o.prioridade === "Média") { classeCard = "media"; classeEtiqueta = "azul-claro"; }
    if (o.prioridade === "Baixa") { classeCard = "baixa"; classeEtiqueta = "cinza-claro"; }

    html +=
      '<div class="os ' + classeCard + '">' +
        '<div class="os-topo">' +
          '<span class="codigo">' + limpar(o.numero) + '</span>' +
          '<span class="etiqueta ' + classeEtiqueta + '">' + limpar(o.prioridade) + '</span>' +
        '</div>' +
        '<h4>' + limpar(o.equipamento) + '</h4>' +
        '<p>' + limpar(o.diagnostico) + '</p>' +
        '<div class="os-rodape"><span><b>Solicitante:</b> ' + limpar(o.solicitante) + '</span><span class="hora">' + limpar(o.hora) + '</span></div>' +
      '</div>';
  }
  pegar("listaOS").innerHTML = html;
}

// se tinha um rascunho salvo, preenche o formulário de novo
function recuperarRascunho() {
  var rascunho = lerStorage("ihm_rascunho", null);
  if (rascunho === null) return;

  for (var i = 0; i < camposOS.length; i++) {
    if (rascunho[camposOS[i]] !== undefined) {
      pegar(camposOS[i]).value = rascunho[camposOS[i]];
    }
  }
  mostrarMensagemOS("Rascunho anterior recuperado.", "sucesso");
}


// ---------- TELA 4: COMUNICADOS ----------

function classeDaCategoria(categoria) {
  if (categoria === "Decisão de Engenharia") return "engenharia";
  if (categoria === "Segurança / NR-12") return "seguranca";
  return "turno";
}

function mostrarMural() {
  var html = "";
  for (var i = 0; i < avisos.length; i++) {
    var a = avisos[i];
    html +=
      '<article class="aviso">' +
        '<div class="aviso-topo">' +
          '<span class="categoria ' + classeDaCategoria(a.categoria) + '">' + limpar(a.categoria) + '</span>' +
          '<time>' + limpar(a.hora) + '</time>' +
        '</div>' +
        '<h3>' + limpar(a.titulo) + '</h3>' +
        '<p>' + limpar(a.texto) + '</p>' +
        '<footer>' + icone("user") + 'Publicado por: <strong>' + limpar(a.responsavel) + '</strong></footer>' +
      '</article>';
  }
  pegar("mural").innerHTML = html;
}

pegar("formAviso").addEventListener("submit", function (evento) {
  evento.preventDefault();

  var campos = [
    ["avTitulo", "Informe o título da diretriz."],
    ["avResp", "Informe o responsável."],
    ["avTexto", "Escreva a instrução operacional."]
  ];

  var tudoCerto = true;
  for (var i = 0; i < campos.length; i++) {
    var id = campos[i][0];
    if (pegar(id).value.trim() === "") {
      pegar("erro-" + id).textContent = campos[i][1];
      pegar(id).classList.add("invalido");
      tudoCerto = false;
    } else {
      pegar("erro-" + id).textContent = "";
      pegar(id).classList.remove("invalido");
    }
  }
  if (!tudoCerto) return;

  avisos.unshift({
    titulo: pegar("avTitulo").value.trim(),
    categoria: pegar("avCategoria").value,
    hora: dataHora(),
    responsavel: pegar("avResp").value.trim(),
    texto: pegar("avTexto").value.trim()
  });
  salvarStorage("ihm_avisos", avisos);

  pegar("avTitulo").value = "";
  pegar("avResp").value = "";
  pegar("avTexto").value = "";
  mostrarMural();
});


// ---------- INÍCIO ----------

montarSetores();
montarSelectRobos();
montarSelectEquipamentos();
mostrarIndicadores();
mostrarAlerta();
mostrarCards();
mostrarListaOS();
mostrarMural();
recuperarRascunho();
