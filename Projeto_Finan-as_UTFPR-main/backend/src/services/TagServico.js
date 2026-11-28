import * as tagModel from "../models/tagModel.js";

class TagServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!TagServico.oInstancia) {
      TagServico.oInstancia = new TagServico();
    }
    return TagServico.oInstancia;
  }

  async tagListar() {
    return tagModel.tagListar();
  }

  async tagBuscarPorId(nId) {
    const oTag = await tagModel.tagBuscarPorId(nId);
    if (!oTag) {
      throw new Error("Tag não encontrada");
    }
    return oTag;
  }

  async tagCriar(oDados) {
    if (!oDados.cNome) {
      throw new Error("O nome da tag é obrigatório");
    }

    const oExistente = await tagModel.tagBuscarPorNome(oDados.cNome);
    if (oExistente) {
      throw new Error("Já existe uma tag cadastrada com este nome");
    }

    return tagModel.tagCriar(oDados);
  }

  async tagAtualizar(nId, oDados) {
    await this.tagBuscarPorId(nId);

    if (oDados.cNome) {
      const oExistente = await tagModel.tagBuscarPorNome(oDados.cNome);
      if (oExistente && oExistente.nId !== Number(nId)) {
        throw new Error("Já existe outra tag com este nome");
      }
    }

    return tagModel.tagAtualizar(nId, oDados);
  }

  async tagExcluir(nId) {
    await this.tagBuscarPorId(nId);
    return tagModel.tagExcluir(nId);
  }
}

export const oTagServico = TagServico.obterInstancia();
