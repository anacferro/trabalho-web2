import * as perfilModel from "../models/perfilModel.js";

class PerfilServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!PerfilServico.oInstancia) {
      PerfilServico.oInstancia = new PerfilServico();
    }
    return PerfilServico.oInstancia;
  }

  async perfilListar() {
    return perfilModel.perfilListar();
  }

  async perfilBuscarPorId(nId) {
    const oPerfil = await perfilModel.perfilBuscarPorId(nId);
    if (!oPerfil) {
      throw new Error("Perfil não encontrado");
    }
    return oPerfil;
  }

  async perfilCriar(oDados) {
    if (!oDados.cNome || !oDados.cDescricao) {
      throw new Error("Nome e descrição do perfil são obrigatórios");
    }

    const oPerfilExistente = await perfilModel.perfilBuscarPorNome(oDados.cNome.toUpperCase());
    if (oPerfilExistente) {
      throw new Error("Já existe um perfil cadastrado com este nome");
    }

    return perfilModel.perfilCriar(oDados);
  }

  async perfilAtualizar(nId, oDados) {
    await this.perfilBuscarPorId(nId);

    if (oDados.cNome) {
      const oPerfilExistente = await perfilModel.perfilBuscarPorNome(oDados.cNome.toUpperCase());
      if (oPerfilExistente && oPerfilExistente.nId !== Number(nId)) {
        throw new Error("Já existe outro perfil com este nome");
      }
    }

    return perfilModel.perfilAtualizar(nId, oDados);
  }

  async perfilExcluir(nId) {
    const oPerfil = await this.perfilBuscarPorId(nId);

    if (["ADMIN", "GERENTE", "USUARIO"].includes(oPerfil.cNome)) {
      throw new Error("Os perfis padrão do sistema (ADMIN, GERENTE, USUARIO) não podem ser excluídos");
    }

    if (oPerfil.mUsuarios && oPerfil.mUsuarios.length > 0) {
      throw new Error("Não é possível excluir perfil associado a usuários ativos");
    }

    return perfilModel.perfilExcluir(nId);
  }
}

export const oPerfilServico = PerfilServico.obterInstancia();
