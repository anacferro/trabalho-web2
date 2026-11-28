import * as transacaoModel from "../models/transacaoModel.js";
import * as categoriaModel from "../models/categoriaModel.js";
import * as usuarioModel from "../models/usuarioModel.js";

class TransacaoServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!TransacaoServico.oInstancia) {
      TransacaoServico.oInstancia = new TransacaoServico();
    }
    return TransacaoServico.oInstancia;
  }

  async transacaoListar(oFiltros = {}, oUsuarioLogado = null) {
    const oFiltrosAplicados = { ...oFiltros };

    // Se usuário for comum (USUARIO), restringe a busca apenas às suas transações
    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      oFiltrosAplicados.nUsuarioId = oUsuarioLogado.nId;
    }

    return transacaoModel.transacaoListar(oFiltrosAplicados);
  }

  async transacaoBuscarPorId(nId, oUsuarioLogado = null) {
    const oTransacao = await transacaoModel.transacaoBuscarPorId(nId);
    if (!oTransacao) {
      throw new Error("Transação não encontrada");
    }

    // Regra de autorização de propriedade
    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      if (oTransacao.nUsuarioId !== oUsuarioLogado.nId) {
        throw new Error("Acesso negado: Você só pode visualizar suas próprias transações");
      }
    }

    return oTransacao;
  }

  async transacaoCriar(oDados, oUsuarioLogado = null) {
    if (!oDados.cDescricao || oDados.nValor === undefined || !oDados.nCategoriaId) {
      throw new Error("Descrição, valor e categoria são obrigatórios");
    }

    // Usuário comum só pode criar para si mesmo
    let nUsuarioId = oDados.nUsuarioId;
    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      nUsuarioId = oUsuarioLogado.nId;
    }

    if (!nUsuarioId) {
      throw new Error("Usuário da transação é obrigatório");
    }

    const oUsuario = await usuarioModel.usuarioBuscarPorId(nUsuarioId);
    if (!oUsuario) {
      throw new Error("Usuário não encontrado");
    }

    const oCategoria = await categoriaModel.categoriaBuscarPorId(oDados.nCategoriaId);
    if (!oCategoria) {
      throw new Error("Categoria não encontrada");
    }

    return transacaoModel.transacaoCriar({
      ...oDados,
      nUsuarioId,
      cTipo: oDados.cTipo || oCategoria.cTipo,
    });
  }

  async transacaoAtualizar(nId, oDados, oUsuarioLogado = null) {
    await this.transacaoBuscarPorId(nId, oUsuarioLogado);

    if (oDados.nCategoriaId) {
      const oCategoria = await categoriaModel.categoriaBuscarPorId(oDados.nCategoriaId);
      if (!oCategoria) {
        throw new Error("Categoria selecionada não existe");
      }
    }

    return transacaoModel.transacaoAtualizar(nId, oDados);
  }

  async transacaoExcluir(nId, oUsuarioLogado = null) {
    await this.transacaoBuscarPorId(nId, oUsuarioLogado);
    return transacaoModel.transacaoExcluir(nId);
  }

  // Gerenciamento do relacionamento N:N (Transação <-> Tag)
  async transacaoAdicionarTag(nTransacaoId, nTagId, oUsuarioLogado = null) {
    await this.transacaoBuscarPorId(nTransacaoId, oUsuarioLogado);
    return transacaoModel.transacaoAssociarTag(nTransacaoId, nTagId);
  }

  async transacaoRemoverTag(nTransacaoId, nTagId, oUsuarioLogado = null) {
    await this.transacaoBuscarPorId(nTransacaoId, oUsuarioLogado);
    return transacaoModel.transacaoDesassociarTag(nTransacaoId, nTagId);
  }
}

export const oTransacaoServico = TransacaoServico.obterInstancia();
