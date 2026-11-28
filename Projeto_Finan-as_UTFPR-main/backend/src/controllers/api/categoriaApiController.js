import { oCategoriaServico } from "../../services/CategoriaServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

export async function categoriaListar(oRequisicao, oResposta) {
  try {
    const mCategorias = await oCategoriaServico.categoriaListar();
    return oResposta.status(200).json(respostaSucesso(mCategorias, "Categorias listadas com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}

export async function categoriaBuscarPorId(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oCategoria = await oCategoriaServico.categoriaBuscarPorId(id);
    return oResposta.status(200).json(respostaSucesso(oCategoria, "Categoria encontrada"));
  } catch (oErro) {
    return oResposta.status(404).json(respostaErro(oErro.message));
  }
}

export async function categoriaCriar(oRequisicao, oResposta) {
  try {
    const oNovaCategoria = await oCategoriaServico.categoriaCriar(oRequisicao.body);
    return oResposta.status(201).json(respostaSucesso(oNovaCategoria, "Categoria criada com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function categoriaAtualizar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oCategoriaAtualizada = await oCategoriaServico.categoriaAtualizar(id, oRequisicao.body);
    return oResposta.status(200).json(respostaSucesso(oCategoriaAtualizada, "Categoria atualizada com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}

export async function categoriaExcluir(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    await oCategoriaServico.categoriaExcluir(id);
    return oResposta.status(200).json(respostaSucesso(null, "Categoria excluída com sucesso"));
  } catch (oErro) {
    return oResposta.status(400).json(respostaErro(oErro.message));
  }
}
