import { oCategoriaServico } from "../../services/CategoriaServico.js";

export async function listar(oRequisicao, oResposta) {
  try {
    const mCategorias = await oCategoriaServico.categoriaListar();
    return oResposta.render("categorias/listar", {
      cTitulo: "Categorias Financeiras",
      cRotaAtiva: "categorias",
      mCategorias,
      cSucesso: oRequisicao.query.cSucesso || null,
      cErro: oRequisicao.query.cErro || null,
    });
  } catch (oErro) {
    return oResposta.render("erros/500", { cTitulo: "Erro", cMensagem: oErro.message });
  }
}

export function telaCriar(oRequisicao, oResposta) {
  return oResposta.render("categorias/form", {
    cTitulo: "Nova Categoria",
    cRotaAtiva: "categorias",
    oCategoria: {},
    lEdicao: false,
    cErro: null,
  });
}

export async function criar(oRequisicao, oResposta) {
  try {
    await oCategoriaServico.categoriaCriar(oRequisicao.body);
    return oResposta.redirect("/categorias?cSucesso=Categoria criada com sucesso!");
  } catch (oErro) {
    return oResposta.render("categorias/form", {
      cTitulo: "Nova Categoria",
      cRotaAtiva: "categorias",
      oCategoria: oRequisicao.body,
      lEdicao: false,
      cErro: oErro.message,
    });
  }
}

export async function telaEditar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oCategoria = await oCategoriaServico.categoriaBuscarPorId(id);
    return oResposta.render("categorias/form", {
      cTitulo: "Editar Categoria",
      cRotaAtiva: "categorias",
      oCategoria,
      lEdicao: true,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/categorias?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function atualizar(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oCategoriaServico.categoriaAtualizar(id, oRequisicao.body);
    return oResposta.redirect("/categorias?cSucesso=Categoria atualizada com sucesso!");
  } catch (oErro) {
    return oResposta.render("categorias/form", {
      cTitulo: "Editar Categoria",
      cRotaAtiva: "categorias",
      oCategoria: { ...oRequisicao.body, nId: id },
      lEdicao: true,
      cErro: oErro.message,
    });
  }
}

export async function excluir(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oCategoriaServico.categoriaExcluir(id);
    return oResposta.redirect("/categorias?cSucesso=Categoria excluída com sucesso!");
  } catch (oErro) {
    return oResposta.redirect("/categorias?cErro=" + encodeURIComponent(oErro.message));
  }
}
