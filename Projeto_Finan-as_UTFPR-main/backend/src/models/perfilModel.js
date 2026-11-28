import { oPrisma } from "../config/prisma.js";

export async function perfilListar() {
  return oPrisma.perfil.findMany({
    include: {
      _count: {
        select: { mUsuarios: true },
      },
    },
    orderBy: { nId: "asc" },
  });
}

export async function perfilBuscarPorId(nId) {
  return oPrisma.perfil.findUnique({
    where: { nId: Number(nId) },
    include: {
      mUsuarios: {
        select: {
          nId: true,
          cNome: true,
          cEmail: true,
          lAtivo: true,
        },
      },
    },
  });
}

export async function perfilBuscarPorNome(cNome) {
  return oPrisma.perfil.findUnique({
    where: { cNome },
  });
}

export async function perfilCriar(oDados) {
  return oPrisma.perfil.create({
    data: {
      cNome: oDados.cNome.toUpperCase(),
      cDescricao: oDados.cDescricao,
      lAtivo: oDados.lAtivo !== undefined ? Boolean(oDados.lAtivo) : true,
    },
  });
}

export async function perfilAtualizar(nId, oDados) {
  const oPayload = {};
  if (oDados.cNome) oPayload.cNome = oDados.cNome.toUpperCase();
  if (oDados.cDescricao) oPayload.cDescricao = oDados.cDescricao;
  if (oDados.lAtivo !== undefined) oPayload.lAtivo = Boolean(oDados.lAtivo);

  return oPrisma.perfil.update({
    where: { nId: Number(nId) },
    data: oPayload,
  });
}

export async function perfilExcluir(nId) {
  return oPrisma.perfil.delete({
    where: { nId: Number(nId) },
  });
}
