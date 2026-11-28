import { oPerfilServico } from "../../services/PerfilServico.js";

export async function listar(oRequisicao, oResposta) {
  try {
    const mPerfis = await oPerfilServico.perfilListar();
    return oResposta.render("perfis/listar", {
      cTitulo: "Gerenciamento de Perfis",
      cRotaAtiva: "perfis",
      mPerfis,
      cSucesso: oRequisicao.query.cSucesso || null,
      cErro: oRequisicao.query.cErro || null,
    });
  } catch (oErro) {
    return oResposta.render("erros/500", { cTitulo: "Erro", cMensagem: oErro.message });
  }
}

export function telaCriar(oRequisicao, oResposta) {
  return oResposta.render("perfis/form", {
    cTitulo: "Novo Perfil",
    cRotaAtiva: "perfis",
    oPerfil: {},
    lEdicao: false,
    cErro: null,
  });
}

export async function criar(oRequisicao, oResposta) {
  try {
    await oPerfilServico.perfilCriar(oRequisicao.body);
    return oResposta.redirect("/perfis?cSucesso=Perfil criado com sucesso!");
  } catch (oErro) {
    return oResposta.render("perfis/form", {
      cTitulo: "Novo Perfil",
      cRotaAtiva: "perfis",
      oPerfil: oRequisicao.body,
      lEdicao: false,
      cErro: oErro.message,
    });
  }
}

export async function telaEditar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oPerfil = await oPerfilServico.perfilBuscarPorId(id);
    return oResposta.render("perfis/form", {
      cTitulo: "Editar Perfil",
      cRotaAtiva: "perfis",
      oPerfil,
      lEdicao: true,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/perfis?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function atualizar(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oPerfilServico.perfilAtualizar(id, oRequisicao.body);
    return oResposta.redirect("/perfis?cSucesso=Perfil atualizado com sucesso!");
  } catch (oErro) {
    return oResposta.render("perfis/form", {
      cTitulo: "Editar Perfil",
      cRotaAtiva: "perfis",
      oPerfil: { ...oRequisicao.body, nId: id },
      lEdicao: true,
      cErro: oErro.message,
    });
  }
}

export async function excluir(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oPerfilServico.perfilExcluir(id);
    return oResposta.redirect("/perfis?cSucesso=Perfil excluído com sucesso!");
  } catch (oErro) {
    return oResposta.redirect("/perfis?cErro=" + encodeURIComponent(oErro.message));
  }
}
