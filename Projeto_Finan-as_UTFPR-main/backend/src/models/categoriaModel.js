import { oPrisma } from "../config/prisma.js";

export async function categoriaListar() {
  return oPrisma.categoria.findMany({
    include: {
      _count: {
        select: {
          mTransacoes: true,
          mOrcamentos: true,
        },
      },
    },
    orderBy: { cNome: "asc" },
  });
}

export async function categoriaBuscarPorId(nId) {
  return oPrisma.categoria.findUnique({
    where: { nId: Number(nId) },
    include: {
      mTransacoes: {
        take: 5,
        orderBy: { dData: "desc" },
      },
    },
  });
}

export async function categoriaBuscarPorNome(cNome) {
  return oPrisma.categoria.findUnique({
    where: { cNome },
  });
}

export async function categoriaCriar(oDados) {
  return oPrisma.categoria.create({
    data: {
      cNome: oDados.cNome,
      cTipo: oDados.cTipo || "DESPESA",
      cCor: oDados.cCor || "#4F46E5",
      cIcone: oDados.cIcone || "bi-tag",
    },
  });
}

export async function categoriaAtualizar(nId, oDados) {
  const oPayload = {};
  if (oDados.cNome) oPayload.cNome = oDados.cNome;
  if (oDados.cTipo) oPayload.cTipo = oDados.cTipo;
  if (oDados.cCor) oPayload.cCor = oDados.cCor;
  if (oDados.cIcone) oPayload.cIcone = oDados.cIcone;

  return oPrisma.categoria.update({
    where: { nId: Number(nId) },
    data: oPayload,
  });
}

export async function categoriaExcluir(nId) {
  return oPrisma.categoria.delete({
    where: { nId: Number(nId) },
  });
}
