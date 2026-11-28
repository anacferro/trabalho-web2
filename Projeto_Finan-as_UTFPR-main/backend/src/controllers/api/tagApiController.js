import { oTagServico } from "../../services/TagServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

export async function tagListar(oRequisicao, oResposta) {
  try {
    const mTags = await oTagServico.tagListar();
    return oResposta.status(200).json(respostaSucesso(mTags, "Tags listadas com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}

export async function tagBuscarPorId(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oTag = await oTagServico.tagBuscarPorId(id);
    return oResposta.status(200).json(respostaSucesso(oTag, "Tag encontrada"));
  } catch (oErro) {
    return oResposta.status(404).json(respostaErro(oErro.message));
  }
}

export async function tagCriar(oRequisicao, oResposta) {
  try {
    const oNovaTag = await oTagServico.tagCriar(oRequisicao.body);
    return oResposta.status(201).json(respostaSucesso(oNovaTag, "Tag criada com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function tagAtualizar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oTagAtualizada = await oTagServico.tagAtualizar(id, oRequisicao.body);
    return oResposta.status(200).json(respostaSucesso(oTagAtualizada, "Tag atualizada com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function tagExcluir(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    await oTagServico.tagExcluir(id);
    return oResposta.status(200).json(respostaSucesso(null, "Tag excluída com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}
