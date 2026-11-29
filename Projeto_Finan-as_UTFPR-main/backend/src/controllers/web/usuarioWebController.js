import { oUsuarioServico } from "../../services/UsuarioServico.js";
import { oPerfilServico } from "../../services/PerfilServico.js";

export async function listar(oRequisicao, oResposta) {
  try {
    const mUsuarios = await oUsuarioServico.usuarioListar();
    return oResposta.render("usuarios/listar", {
      cTitulo: "Gerenciamento de Usuários",
      cRotaAtiva: "usuarios",
      mUsuarios,
      cSucesso: oRequisicao.query.cSucesso || null,
      cErro: oRequisicao.query.cErro || null,
    });
  } catch (oErro) {
    return oResposta.render("erros/500", { cTitulo: "Erro", cMensagem: oErro.message });
  }
}

export async function telaCriar(oRequisicao, oResposta) {
  try {
    const mPerfis = await oPerfilServico.perfilListar();
    return oResposta.render("usuarios/form", {
      cTitulo: "Novo Usuário",
      cRotaAtiva: "usuarios",
      oUsuario: {},
      mPerfis,
      lEdicao: false,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/usuarios?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function criar(oRequisicao, oResposta) {
  try {
    await oUsuarioServico.usuarioCriar(oRequisicao.body);
    return oResposta.redirect("/usuarios?cSucesso=Usuário cadastrado com sucesso!");
  } catch (oErro) {
    const mPerfis = await oPerfilServico.perfilListar();
    return oResposta.render("usuarios/form", {
      cTitulo: "Novo Usuário",
      cRotaAtiva: "usuarios",
      oUsuario: oRequisicao.body,
      mPerfis,
      lEdicao: false,
      cErro: oErro.message,
    });
  }
}

export async function telaEditar(oRequisicao, oResposta) {
  try {
    const oUsuarioLogado = oRequisicao.oUsuario || (oRequisicao.session && oRequisicao.session.oUsuario);
    if (!oUsuarioLogado || oUsuarioLogado.cPerfilNome !== "ADMIN") {
      return oResposta.status(403).render("erros/403", {
        cTitulo: "Acesso Negado",
        cMensagem: "Apenas administradores possuem permissão para editar usuários.",
        mPerfisPermitidos: ["ADMIN"],
      });
    }

    const { id } = oRequisicao.params;
    const oUsuario = await oUsuarioServico.usuarioBuscarPorId(id);
    const mPerfis = await oPerfilServico.perfilListar();
    return oResposta.render("usuarios/form", {
      cTitulo: "Editar Usuário",
      cRotaAtiva: "usuarios",
      oUsuario,
      mPerfis,
      lEdicao: true,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/usuarios?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function atualizar(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    const oUsuarioLogado = oRequisicao.oUsuario || (oRequisicao.session && oRequisicao.session.oUsuario);
    if (!oUsuarioLogado || oUsuarioLogado.cPerfilNome !== "ADMIN") {
      return oResposta.status(403).render("erros/403", {
        cTitulo: "Acesso Negado",
        cMensagem: "Apenas administradores possuem permissão para atualizar usuários.",
        mPerfisPermitidos: ["ADMIN"],
      });
    }

    await oUsuarioServico.usuarioAtualizar(id, oRequisicao.body, oUsuarioLogado);
    return oResposta.redirect("/usuarios?cSucesso=Usuário atualizado com sucesso!");
  } catch (oErro) {
    const mPerfis = await oPerfilServico.perfilListar();
    return oResposta.render("usuarios/form", {
      cTitulo: "Editar Usuário",
      cRotaAtiva: "usuarios",
      oUsuario: { ...oRequisicao.body, nId: id },
      mPerfis,
      lEdicao: true,
      cErro: oErro.message,
    });
  }
}

export async function excluir(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    const nUsuarioLogadoId = oRequisicao.oUsuario ? oRequisicao.oUsuario.nId : null;
    await oUsuarioServico.usuarioExcluir(id, nUsuarioLogadoId);
    return oResposta.redirect("/usuarios?cSucesso=Usuário excluído com sucesso!");
  } catch (oErro) {
    return oResposta.redirect("/usuarios?cErro=" + encodeURIComponent(oErro.message));
  }
}
