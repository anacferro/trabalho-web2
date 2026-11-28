import { oRelatorioServico } from "../../services/RelatorioServico.js";

export async function index(oRequisicao, oResposta) {
  try {
    const oTotais = await oRelatorioServico.dashboardObterTotais(oRequisicao.oUsuario);

    return oResposta.render("dashboard/index", {
      cTitulo: "Dashboard - Gestão Financeira",
      cRotaAtiva: "dashboard",
      oTotais,
      oUsuarioLogado: oRequisicao.oUsuario,
    });
  } catch (oErro) {
    return oResposta.render("erros/500", {
      cTitulo: "Erro no Servidor",
      cMensagem: oErro.message,
    });
  }
}
