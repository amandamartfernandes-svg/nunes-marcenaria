/**
 * Recebe os pedidos de orçamento do site da Nunes Marcenaria e grava cada um
 * como uma linha nova na aba "Pedidos" desta planilha, na hora do envio.
 * A imagem da simulação, quando existe, vai para uma pasta no Google Drive
 * e a planilha guarda o link.
 *
 * Como instalar: ver LEIA-ME.md, na mesma pasta.
 */

const ABA = "Pedidos";
const PASTA_SIMULACOES = "Nunes Marcenaria - simulações do site";
const CABECALHO = [
  "Recebido em", "Nome", "WhatsApp", "Cidade", "Bairro", "Ambientes", "Imóvel",
  "Medidas", "Prazo", "Detalhes", "Simulação", "Imagem da simulação", "Arquivos a enviar", "Status",
];

function doPost(e) {
  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (!p.nome || !p.whatsapp) return resposta({ ok: false, erro: "campos obrigatórios vazios" });

    const aba = pegarAba();
    const link = p.simulacao ? salvarSimulacao(p.simulacao, p.nome) : "";

    aba.appendRow([
      new Date(), limpar(p.nome), limpar(p.whatsapp), limpar(p.cidade), limpar(p.bairro),
      limpar(p.ambientes), limpar(p.imovel), limpar(p.medidas), limpar(p.prazo), limpar(p.detalhes),
      limpar(p.simulacao_desc), link, limpar(p.arquivos), "Novo",
    ]);
    return resposta({ ok: true });
  } finally {
    trava.releaseLock();
  }
}

/* Permite abrir o endereço no navegador para conferir se está no ar. */
function doGet() {
  return resposta({ ok: true, mensagem: "Planilha de pedidos da Nunes Marcenaria no ar." });
}

/* Rode esta função uma vez pelo editor para criar a aba e autorizar o acesso. */
function prepararPlanilha() {
  pegarAba();
  const pastas = DriveApp.getFoldersByName(PASTA_SIMULACOES);
  if (!pastas.hasNext()) DriveApp.createFolder(PASTA_SIMULACOES);
}

function pegarAba() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(ABA);
  if (!aba) {
    aba = planilha.insertSheet(ABA, 0);
    aba.appendRow(CABECALHO);
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight("bold");
    aba.getRange("A:A").setNumberFormat("dd/mm/yyyy hh:mm");
  }
  return aba;
}

function salvarSimulacao(dataUrl, nome) {
  const partes = String(dataUrl).split(",");
  if (partes.length < 2) return "";
  const pastas = DriveApp.getFoldersByName(PASTA_SIMULACOES);
  const pasta = pastas.hasNext() ? pastas.next() : DriveApp.createFolder(PASTA_SIMULACOES);
  const arquivo = Utilities.newBlob(
    Utilities.base64Decode(partes[1]), "image/jpeg",
    "simulacao-" + limpar(nome).replace(/\s+/g, "-").toLowerCase() + "-" + Date.now() + ".jpg"
  );
  return pasta.createFile(arquivo).getUrl();
}

/* Evita que um texto começado por = + - @ vire fórmula na planilha. */
function limpar(v) {
  const s = String(v || "").slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
