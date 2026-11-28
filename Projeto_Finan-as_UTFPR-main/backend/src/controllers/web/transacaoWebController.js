import { oTransacaoServico } from "../../services/TransacaoServico.js";
import { oCategoriaServico } from "../../services/CategoriaServico.js";
import { oTagServico } from "../../services/TagServico.js";
import { oUsuarioServico } from "../../services/UsuarioServico.js";

export async function listar(oRequisicao, oResposta) {
  try {
    const oFiltros = {
      cTipo: oRequisicao.query.cTipo,
      nCategoriaId: oRequisicao.query.nCategoriaId,
      nTagId: oRequisicao.query.nTagId,
    };

    const mTransacoes = await oTransacaoServico.transacaoListar(oFiltros, oRequisicao.oUsuario);
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mTags = await oTagServico.tagListar();

    return oResposta.render("transacoes/listar", {
      cTitulo: "Transações Financeiras",
      cRotaAtiva: "transacoes",
      mTransacoes,
      mCategorias,
      mTags,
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
    const mTags = await oTagServico.tagListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    return oResposta.render("transacoes/form", {
      cTitulo: "Nova Transação",
      cRotaAtiva: "transacoes",
      oTransacao: { dData: new Date().toISOString().split("T")[0] },
      mCategorias,
      mTags,
      mTagsSelecionadas: [],
      mUsuarios,
      lEdicao: false,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/transacoes?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function criar(oRequisicao, oResposta) {
  try {
    const oDados = { ...oRequisicao.body };

    // Trata múltiplas tags vindas do formulário web (pode vir array ou string única)
    if (oDados.mTagsIds) {
      if (Array.isArray(oDados.mTagsIds)) {
        oDados.mTagsIds = oDados.mTagsIds.map(Number);
      } else {
        oDados.mTagsIds = [Number(oDados.mTagsIds)];
      }
    } else {
      oDados.mTagsIds = [];
    }

    oDados.lPago = oDados.lPago === "true" || oDados.lPago === true || oDados.lPago === "on";

    await oTransacaoServico.transacaoCriar(oDados, oRequisicao.oUsuario);
    return oResposta.redirect("/transacoes?cSucesso=Transação registrada com sucesso!");
  } catch (oErro) {
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mTags = await oTagServico.tagListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    return oResposta.render("transacoes/form", {
      cTitulo: "Nova Transação",
      cRotaAtiva: "transacoes",
      oTransacao: oRequisicao.body,
      mCategorias,
      mTags,
      mTagsSelecionadas: oRequisicao.body.mTagsIds ? [].concat(oRequisicao.body.mTagsIds).map(Number) : [],
      mUsuarios,
      lEdicao: false,
      cErro: oErro.message,
    });
  }
}

export async function telaEditar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oTransacao = await oTransacaoServico.transacaoBuscarPorId(id, oRequisicao.oUsuario);
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mTags = await oTagServico.tagListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    const mTagsSelecionadas = oTransacao.mTags ? oTransacao.mTags.map((oItem) => oItem.nTagId) : [];

    return oResposta.render("transacoes/form", {
      cTitulo: "Editar Transação",
      cRotaAtiva: "transacoes",
      oTransacao: {
        ...oTransacao,
        dData: oTransacao.dData ? new Date(oTransacao.dData).toISOString().split("T")[0] : "",
      },
      mCategorias,
      mTags,
      mTagsSelecionadas,
      mUsuarios,
      lEdicao: true,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/transacoes?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function atualizar(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    const oDados = { ...oRequisicao.body };

    if (oDados.mTagsIds) {
      if (Array.isArray(oDados.mTagsIds)) {
        oDados.mTagsIds = oDados.mTagsIds.map(Number);
      } else {
        oDados.mTagsIds = [Number(oDados.mTagsIds)];
      }
    } else {
      oDados.mTagsIds = [];
    }

    oDados.lPago = oDados.lPago === "true" || oDados.lPago === true || oDados.lPago === "on";

    await oTransacaoServico.transacaoAtualizar(id, oDados, oRequisicao.oUsuario);
    return oResposta.redirect("/transacoes?cSucesso=Transação atualizada com sucesso!");
  } catch (oErro) {
    const mCategorias = await oCategoriaServico.categoriaListar();
    const mTags = await oTagServico.tagListar();
    const mUsuarios = oRequisicao.oUsuario.cPerfilNome !== "USUARIO" ? await oUsuarioServico.usuarioListar() : [];

    return oResposta.render("transacoes/form", {
      cTitulo: "Editar Transação",
      cRotaAtiva: "transacoes",
      oTransacao: { ...oRequisicao.body, nId: id },
      mCategorias,
      mTags,
      mTagsSelecionadas: oRequisicao.body.mTagsIds ? [].concat(oRequisicao.body.mTagsIds).map(Number) : [],
      mUsuarios,
      lEdicao: true,
      cErro: oErro.message,
    });
  }
}

export async function excluir(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oTransacaoServico.transacaoExcluir(id, oRequisicao.oUsuario);
    return oResposta.redirect("/transacoes?cSucesso=Transação excluída com sucesso!");
  } catch (oErro) {
    return oResposta.redirect("/transacoes?cErro=" + encodeURIComponent(oErro.message));
  }
}
