import * as categoriaModel from "../models/categoriaModel.js";

class CategoriaServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!CategoriaServico.oInstancia) {
      CategoriaServico.oInstancia = new CategoriaServico();
    }
    return CategoriaServico.oInstancia;
  }

  async categoriaListar() {
    return categoriaModel.categoriaListar();
  }

  async categoriaBuscarPorId(nId) {
    const oCategoria = await categoriaModel.categoriaBuscarPorId(nId);
    if (!oCategoria) {
      throw new Error("Categoria não encontrada");
    }
    return oCategoria;
  }

  async categoriaCriar(oDados) {
    if (!oDados.cNome) {
      throw new Error("O nome da categoria é obrigatório");
    }

    const oExistente = await categoriaModel.categoriaBuscarPorNome(oDados.cNome);
    if (oExistente) {
      throw new Error("Já existe uma categoria cadastrada com este nome");
    }

    return categoriaModel.categoriaCriar(oDados);
  }

  async categoriaAtualizar(nId, oDados) {
    await this.categoriaBuscarPorId(nId);

    if (oDados.cNome) {
      const oExistente = await categoriaModel.categoriaBuscarPorNome(oDados.cNome);
      if (oExistente && oExistente.nId !== Number(nId)) {
        throw new Error("Já existe outra categoria com este nome");
      }
    }

    return categoriaModel.categoriaAtualizar(nId, oDados);
  }

  async categoriaExcluir(nId) {
    const oCategoria = await this.categoriaBuscarPorId(nId);

    if (oCategoria.mTransacoes && oCategoria.mTransacoes.length > 0) {
      throw new Error("Não é possível excluir categoria com transações vinculadas");
    }

    return categoriaModel.categoriaExcluir(nId);
  }
}

export const oCategoriaServico = CategoriaServico.obterInstancia();
