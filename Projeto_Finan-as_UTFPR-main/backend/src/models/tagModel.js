import { oPrisma } from "../config/prisma.js";

export async function tagListar() {
  return oPrisma.tag.findMany({
    include: {
      _count: {
        select: { mTransacoes: true },
      },
    },
    orderBy: { cNome: "asc" },
  });
}

export async function tagBuscarPorId(nId) {
  return oPrisma.tag.findUnique({
    where: { nId: Number(nId) },
    include: {
      mTransacoes: {
        include: {
          oTransacao: true,
        },
      },
    },
  });
}

export async function tagBuscarPorNome(cNome) {
  return oPrisma.tag.findUnique({
    where: { cNome },
  });
}

export async function tagCriar(oDados) {
  return oPrisma.tag.create({
    data: {
      cNome: oDados.cNome,
      cCor: oDados.cCor || "#0EA5E9",
    },
  });
}

export async function tagAtualizar(nId, oDados) {
  const oPayload = {};
  if (oDados.cNome) oPayload.cNome = oDados.cNome;
  if (oDados.cCor) oPayload.cCor = oDados.cCor;

  return oPrisma.tag.update({
    where: { nId: Number(nId) },
    data: oPayload,
  });
}

export async function tagExcluir(nId) {
  return oPrisma.tag.delete({
    where: { nId: Number(nId) },
  });
}
