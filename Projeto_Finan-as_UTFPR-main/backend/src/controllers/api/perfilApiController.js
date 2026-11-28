import { oPerfilServico } from "../../services/PerfilServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

export async function perfilListar(oRequisicao, oResposta) {
  try {
    const mPerfis = await oPerfilServico.perfilListar();
    return oResposta.status(200).json(respostaSucesso(mPerfis, "Perfis listados com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}

export async function perfilBuscarPorId(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oPerfil = await oPerfilServico.perfilBuscarPorId(id);
    return oResposta.status(200).json(respostaSucesso(oPerfil, "Perfil encontrado"));
  } catch (oErro) {
    return oResposta.status(404).json(respostaErro(oErro.message));
  }
}

export async function perfilCriar(oRequisicao, oResposta) {
  try {
    const oNovoPerfil = await oPerfilServico.perfilCriar(oRequisicao.body);
    return oResposta.status(201).json(respostaSucesso(oNovoPerfil, "Perfil criado com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function perfilAtualizar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oPerfilAtualizado = await oPerfilServico.perfilAtualizar(id, oRequisicao.body);
    return oResposta.status(200).json(respostaSucesso(oPerfilAtualizado, "Perfil atualizado com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function perfilExcluir(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    await oPerfilServico.perfilExcluir(id);
    return oResposta.status(200).json(respostaSucesso(null, "Perfil excluído com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}
