import { oOrcamentoServico } from "../../services/OrcamentoServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

export async function orcamentoListar(oRequisicao, oResposta) {
  try {
    const oFiltros = {
      nMes: oRequisicao.query.nMes,
      nAno: oRequisicao.query.nAno,
      nUsuarioId: oRequisicao.query.nUsuarioId,
    };

    const mOrcamentos = await oOrcamentoServico.orcamentoListar(oFiltros, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(mOrcamentos, "Orçamentos listados com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}

export async function orcamentoBuscarPorId(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oOrcamento = await oOrcamentoServico.orcamentoBuscarPorId(id, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(oOrcamento, "Orçamento encontrado"));
  } catch (oErro) {
    return oResposta.status(404).json(respostaErro(oErro.message));
  }
}

export async function orcamentoCriar(oRequisicao, oResposta) {
  try {
    const oNovoOrcamento = await oOrcamentoServico.orcamentoCriar(oRequisicao.body, oRequisicao.oUsuario);
    return oResposta.status(201).json(respostaSucesso(oNovoOrcamento, "Orçamento criado com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function orcamentoAtualizar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oOrcamentoAtualizado = await oOrcamentoServico.orcamentoAtualizar(id, oRequisicao.body, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(oOrcamentoAtualizado, "Orçamento atualizado com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function orcamentoExcluir(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    await oOrcamentoServico.orcamentoExcluir(id, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(null, "Orçamento excluído com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}
