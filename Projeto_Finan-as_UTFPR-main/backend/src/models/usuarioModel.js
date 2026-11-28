import { oPrisma } from "../config/prisma.js";

export async function usuarioListar() {
  return oPrisma.usuario.findMany({
    select: {
      nId: true,
      cNome: true,
      cEmail: true,
      nPerfilId: true,
      lAtivo: true,
      dCriadoEm: true,
      dAtualizadoEm: true,
      oPerfil: true,
      _count: {
        select: {
          mTransacoes: true,
          mOrcamentos: true,
        },
      },
    },
    orderBy: { nId: "asc" },
  });
}

export async function usuarioBuscarPorId(nId) {
  return oPrisma.usuario.findUnique({
    where: { nId: Number(nId) },
    select: {
      nId: true,
      cNome: true,
      cEmail: true,
      nPerfilId: true,
      lAtivo: true,
      dCriadoEm: true,
      dAtualizadoEm: true,
      oPerfil: true,
    },
  });
}

export async function usuarioBuscarPorEmail(cEmail) {
  return oPrisma.usuario.findUnique({
    where: { cEmail },
    include: {
      oPerfil: true,
    },
  });
}

export async function usuarioCriar(oDados) {
  return oPrisma.usuario.create({
    data: {
      cNome: oDados.cNome,
      cEmail: oDados.cEmail.toLowerCase(),
      cSenha: oDados.cSenha,
      nPerfilId: Number(oDados.nPerfilId),
      lAtivo: oDados.lAtivo !== undefined ? Boolean(oDados.lAtivo) : true,
    },
    include: {
      oPerfil: true,
    },
  });
}

export async function usuarioAtualizar(nId, oDados) {
  const oPayload = {};
  if (oDados.cNome) oPayload.cNome = oDados.cNome;
  if (oDados.cEmail) oPayload.cEmail = oDados.cEmail.toLowerCase();
  if (oDados.cSenha) oPayload.cSenha = oDados.cSenha;
  if (oDados.nPerfilId !== undefined) oPayload.nPerfilId = Number(oDados.nPerfilId);
  if (oDados.lAtivo !== undefined) oPayload.lAtivo = Boolean(oDados.lAtivo);

  return oPrisma.usuario.update({
    where: { nId: Number(nId) },
    data: oPayload,
    include: {
      oPerfil: true,
    },
  });
}

export async function usuarioExcluir(nId) {
  return oPrisma.usuario.delete({
    where: { nId: Number(nId) },
  });
}
