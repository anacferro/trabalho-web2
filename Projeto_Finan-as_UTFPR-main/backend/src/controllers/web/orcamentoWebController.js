import { oOrcamentoServico } from "../../services/OrcamentoServico.js";
import { oCategoriaServico } from "../../services/CategoriaServico.js";
import { oUsuarioServico } from "../../services/UsuarioServico.js";

export async function listar(oRequisicao, oResposta) {
  try {
    const oFiltros = {
      nMes: oRequisicao.query.nMes,
      nAno: oRequisicao.query.nAno,
    };

    const mOrcamentos = await oOrcamentoServico.orcamentoListar(oFiltros, oRequisicao.oUsuario);
    return oResposta.render("orcamentos/listar", {
      cTitulo: "Planejamento e Orçamentos",
      cRotaAtiva: "orcamentos",
      mOrcamentos,
      oFiltros,
      cSucesso: oRequisicao.query.cSucesso || null,
      cErro: oRequisicao.query.cErro || null,
    });
  } catch (oErro) {
    return oResposta.render("erros/500", { cTitulo: "Erro", cMensagem: oErro.message });
  }
}

export async function telaCriar(oRequisicao, oResposta) {
  try {
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];
    const nMesAtual = new Date().getMonth() + 1;
    const nAnoAtual = new Date().getFullYear();

    return oResposta.render("orcamentos/form", {
      cTitulo: "Novo Orçamento",
      cRotaAtiva: "orcamentos",
      oOrcamento: { nMes: nMesAtual, nAno: nAnoAtual },
      mCategorias,
      mUsuarios,
      lEdicao: false,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/orcamentos?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function criar(oRequisicao, oResposta) {
  try {
    await oOrcamentoServico.orcamentoCriar(oRequisicao.body, oRequisicao.oUsuario);
    return oResposta.redirect("/orcamentos?cSucesso=Orçamento registrado com sucesso!");
  } catch (oErro) {
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    return oResposta.render("orcamentos/form", {
      cTitulo: "Novo Orçamento",
      cRotaAtiva: "orcamentos",
      oOrcamento: oRequisicao.body,
      mCategorias,
      mUsuarios,
      lEdicao: false,
      cErro: oErro.message,
    });
  }
}

export async function telaEditar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oOrcamento = await oOrcamentoServico.orcamentoBuscarPorId(id, oRequisicao.oUsuario);
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    return oResposta.render("orcamentos/form", {
      cTitulo: "Editar Orçamento",
      cRotaAtiva: "orcamentos",
      oOrcamento,
      mCategorias,
      mUsuarios,
      lEdicao: true,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/orcamentos?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function atualizar(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oOrcamentoServico.orcamentoAtualizar(id, oRequisicao.body, oRequisicao.oUsuario);
    return oResposta.redirect("/orcamentos?cSucesso=Orçamento atualizado com sucesso!");
  } catch (oErro) {
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    return oResposta.render("orcamentos/form", {
      cTitulo: "Editar Orçamento",
      cRotaAtiva: "orcamentos",
      oOrcamento: { ...oRequisicao.body, nId: id },
      mCategorias,
      mUsuarios,
      lEdicao: true,
      cErro: oErro.message,
    });
  }
}

export async function excluir(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oOrcamentoServico.orcamentoExcluir(id, oRequisicao.oUsuario);
    return oResposta.redirect("/orcamentos?cSucesso=Orçamento excluído com sucesso!");
  } catch (oErro) {
    return oResposta.redirect("/orcamentos?cErro=" + encodeURIComponent(oErro.message));
  }
}
