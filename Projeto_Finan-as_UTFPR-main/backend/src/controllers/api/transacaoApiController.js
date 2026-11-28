import { oTransacaoServico } from "../../services/TransacaoServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

export async function transacaoListar(oRequisicao, oResposta) {
  try {
    const oFiltros = {
      cTipo: oRequisicao.query.cTipo,
      nCategoriaId: oRequisicao.query.nCategoriaId,
      nTagId: oRequisicao.query.nTagId,
      nUsuarioId: oRequisicao.query.nUsuarioId,
    };

    const mTransacoes = await oTransacaoServico.transacaoListar(oFiltros, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(mTransacoes, "Transações listadas com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}

export async function transacaoBuscarPorId(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oTransacao = await oTransacaoServico.transacaoBuscarPorId(id, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(oTransacao, "Transação encontrada"));
  } catch (oErro) {
    return oResposta.status(404).json(respostaErro(oErro.message));
  }
}

export async function transacaoCriar(oRequisicao, oResposta) {
  try {
    const oNovaTransacao = await oTransacaoServico.transacaoCriar(oRequisicao.body, oRequisicao.oUsuario);
    return oResposta.status(201).json(respostaSucesso(oNovaTransacao, "Transação criada com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function transacaoAtualizar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oTransacaoAtualizada = await oTransacaoServico.transacaoAtualizar(id, oRequisicao.body, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(oTransacaoAtualizada, "Transação atualizada com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function transacaoExcluir(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    await oTransacaoServico.transacaoExcluir(id, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(null, "Transação excluída com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

// Relacionamento N:N: Associar Tag à Transação
export async function transacaoAdicionarTag(oRequisicao, oResposta) {
  try {
    const { id, tagId } = oRequisicao.params;
    const oAssociacao = await oTransacaoServico.transacaoAdicionarTag(id, tagId, oRequisicao.oUsuario);
    return oResposta.status(201).json(respostaSucesso(oAssociacao, "Tag associada à transação com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

// Relacionamento N:N: Desassociar Tag da Transação
export async function transacaoRemoverTag(oRequisicao, oResposta) {
  try {
    const { id, tagId } = oRequisicao.params;
    await oTransacaoServico.transacaoRemoverTag(id, tagId, oRequisicao.oUsuario);
    return oResposta.status(200).json(respostaSucesso(null, "Tag desassociada da transação com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}
