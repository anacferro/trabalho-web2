import bcrypt from "bcryptjs";
import * as usuarioModel from "../models/usuarioModel.js";
import * as perfilModel from "../models/perfilModel.js";

class UsuarioServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!UsuarioServico.oInstancia) {
      UsuarioServico.oInstancia = new UsuarioServico();
    }
    return UsuarioServico.oInstancia;
  }

  async usuarioListar() {
    return usuarioModel.usuarioListar();
  }

  async usuarioBuscarPorId(nId) {
    const oUsuario = await usuarioModel.usuarioBuscarPorId(nId);
    if (!oUsuario) {
      throw new Error("Usuário não encontrado");
    }
    return oUsuario;
  }

  async usuarioAutenticar(cEmail, cSenha) {
    if (!cEmail || !cSenha) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const oUsuario = await usuarioModel.usuarioBuscarPorEmail(cEmail.toLowerCase());
    if (!oUsuario) {
      throw new Error("Credenciais inválidas");
    }

    if (!oUsuario.lAtivo) {
      throw new Error("Usuário inativo. Entre em contato com o administrador");
    }

    const lSenhaCorreta = await bcrypt.compare(cSenha, oUsuario.cSenha);
    if (!lSenhaCorreta) {
      throw new Error("Credenciais inválidas");
    }

    return {
      nId: oUsuario.nId,
      cNome: oUsuario.cNome,
      cEmail: oUsuario.cEmail,
      nPerfilId: oUsuario.nPerfilId,
      cPerfilNome: oUsuario.oPerfil.cNome,
    };
  }

  async usuarioCriar(oDados) {
    if (!oDados.cNome || !oDados.cEmail || !oDados.cSenha || !oDados.nPerfilId) {
      throw new Error("Nome, e-mail, senha e perfil são obrigatórios");
    }

    const oUsuarioExistente = await usuarioModel.usuarioBuscarPorEmail(oDados.cEmail.toLowerCase());
    if (oUsuarioExistente) {
      throw new Error("Já existe um usuário cadastrado com este e-mail");
    }

    const oPerfil = await perfilModel.perfilBuscarPorId(oDados.nPerfilId);
    if (!oPerfil) {
      throw new Error("Perfil selecionado não existe");
    }

    const cSenhaHash = await bcrypt.hash(oDados.cSenha, 10);

    return usuarioModel.usuarioCriar({
      ...oDados,
      cSenha: cSenhaHash,
    });
  }

  async usuarioAtualizar(nId, oDados, oUsuarioSolicitante = null) {
    if (oUsuarioSolicitante && oUsuarioSolicitante.cPerfilNome !== "ADMIN") {
      throw new Error("Acesso negado: Apenas administradores podem atualizar dados de usuários");
    }

    await this.usuarioBuscarPorId(nId);

    if (oDados.cEmail) {
      const oUsuarioExistente = await usuarioModel.usuarioBuscarPorEmail(oDados.cEmail.toLowerCase());
      if (oUsuarioExistente && oUsuarioExistente.nId !== Number(nId)) {
        throw new Error("Já existe outro usuário com este e-mail");
      }
    }

    if (oDados.nPerfilId) {
      const oPerfil = await perfilModel.perfilBuscarPorId(oDados.nPerfilId);
      if (!oPerfil) {
        throw new Error("Perfil selecionado não existe");
      }
    }

    const oPayload = { ...oDados };
    if (oDados.cSenha && oDados.cSenha.trim() !== "") {
      oPayload.cSenha = await bcrypt.hash(oDados.cSenha, 10);
    } else {
      delete oPayload.cSenha;
    }

    return usuarioModel.usuarioAtualizar(nId, oPayload);
  }

  async usuarioExcluir(nId, nUsuarioLogadoId) {
    if (Number(nId) === Number(nUsuarioLogadoId)) {
      throw new Error("Você não pode excluir sua própria conta de usuário");
    }

    await this.usuarioBuscarPorId(nId);
    return usuarioModel.usuarioExcluir(nId);
  }
}

export const oUsuarioServico = UsuarioServico.obterInstancia();
