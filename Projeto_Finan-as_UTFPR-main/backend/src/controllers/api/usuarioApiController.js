import { oUsuarioServico } from "../../services/UsuarioServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

export async function usuarioListar(oRequisicao, oResposta) {
  try {
    const mUsuarios = await oUsuarioServico.usuarioListar();
    return oResposta.status(200).json(respostaSucesso(mUsuarios, "Usuários listados com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}

export async function usuarioBuscarPorId(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oUsuario = await oUsuarioServico.usuarioBuscarPorId(id);
    return oResposta.status(200).json(respostaSucesso(oUsuario, "Usuário encontrado"));
  } catch (oErro) {
    return oResposta.status(404).json(respostaErro(oErro.message));
  }
}

export async function usuarioCriar(oRequisicao, oResposta) {
  try {
    const oNovoUsuario = await oUsuarioServico.usuarioCriar(oRequisicao.body);
    const { cSenha, ...oUsuarioSemSenha } = oNovoUsuario;
    return oResposta.status(201).json(respostaSucesso(oUsuarioSemSenha, "Usuário criado com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function usuarioAtualizar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oUsuarioAtualizado = await oUsuarioServico.usuarioAtualizar(id, oRequisicao.body, oRequisicao.oUsuario);
    const { cSenha, ...oUsuarioSemSenha } = oUsuarioAtualizado;
    return oResposta.status(200).json(respostaSucesso(oUsuarioSemSenha, "Usuário atualizado com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function usuarioExcluir(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const nUsuarioLogadoId = oRequisicao.oUsuario ? oRequisicao.oUsuario.nId : null;
    await oUsuarioServico.usuarioExcluir(id, nUsuarioLogadoId);
    return oResposta.status(200).json(respostaSucesso(null, "Usuário excluído com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}
