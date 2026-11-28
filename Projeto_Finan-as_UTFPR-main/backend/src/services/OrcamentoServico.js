import * as orcamentoModel from "../models/orcamentoModel.js";
import * as usuarioModel from "../models/usuarioModel.js";
import * as categoriaModel from "../models/categoriaModel.js";

class OrcamentoServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!OrcamentoServico.oInstancia) {
      OrcamentoServico.oInstancia = new OrcamentoServico();
    }
    return OrcamentoServico.oInstancia;
  }

  async orcamentoListar(oFiltros = {}, oUsuarioLogado = null) {
    const oFiltrosAplicados = { ...oFiltros };

    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      oFiltrosAplicados.nUsuarioId = oUsuarioLogado.nId;
    }

    return orcamentoModel.orcamentoListar(oFiltrosAplicados);
  }

  async orcamentoBuscarPorId(nId, oUsuarioLogado = null) {
    const oOrcamento = await orcamentoModel.orcamentoBuscarPorId(nId);
    if (!oOrcamento) {
      throw new Error("Orçamento não encontrado");
    }

    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      if (oOrcamento.nUsuarioId !== oUsuarioLogado.nId) {
        throw new Error("Acesso negado: Você só pode visualizar seus próprios orçamentos");
      }
    }

    return oOrcamento;
  }

  async orcamentoCriar(oDados, oUsuarioLogado = null) {
    if (!oDados.cTitulo || oDados.nValorLimite === undefined || !oDados.nMes || !oDados.nAno) {
      throw new Error("Título, valor limite, mês e ano são obrigatórios");
    }

    let nUsuarioId = oDados.nUsuarioId;
    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      nUsuarioId = oUsuarioLogado.nId;
    }

    if (!nUsuarioId) {
      throw new Error("Usuário é obrigatório");
    }

    const oUsuario = await usuarioModel.usuarioBuscarPorId(nUsuarioId);
    if (!oUsuario) {
      throw new Error("Usuário não encontrado");
    }

    if (oDados.nCategoriaId) {
      const oCategoria = await categoriaModel.categoriaBuscarPorId(oDados.nCategoriaId);
      if (!oCategoria) {
        throw new Error("Categoria selecionada não existe");
      }
    }

    return orcamentoModel.orcamentoCriar({
      ...oDados,
      nUsuarioId,
    });
  }

  async orcamentoAtualizar(nId, oDados, oUsuarioLogado = null) {
    await this.orcamentoBuscarPorId(nId, oUsuarioLogado);

    if (oDados.nCategoriaId) {
      const oCategoria = await categoriaModel.categoriaBuscarPorId(oDados.nCategoriaId);
      if (!oCategoria) {
        throw new Error("Categoria selecionada não existe");
      }
    }

    return orcamentoModel.orcamentoAtualizar(nId, oDados);
  }

  async orcamentoExcluir(nId, oUsuarioLogado = null) {
    await this.orcamentoBuscarPorId(nId, oUsuarioLogado);
    return orcamentoModel.orcamentoExcluir(nId);
  }
}

export const oOrcamentoServico = OrcamentoServico.obterInstancia();
