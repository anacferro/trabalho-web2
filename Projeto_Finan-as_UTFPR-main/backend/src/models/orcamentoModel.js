import { oPrisma } from "../config/prisma.js";

export async function orcamentoListar(oFiltros = {}) {
  const oWhere = {};

  if (oFiltros.nUsuarioId) {
    oWhere.nUsuarioId = Number(oFiltros.nUsuarioId);
  }
  if (oFiltros.nMes) {
    oWhere.nMes = Number(oFiltros.nMes);
  }
  if (oFiltros.nAno) {
    oWhere.nAno = Number(oFiltros.nAno);
  }

  return oPrisma.orcamento.findMany({
    where: oWhere,
    include: {
      oUsuario: {
        select: { nId: true, cNome: true, cEmail: true },
      },
      oCategoria: true,
    },
    orderBy: [{ nAno: "desc" }, { nMes: "desc" }],
  });
}

export async function orcamentoBuscarPorId(nId) {
  return oPrisma.orcamento.findUnique({
    where: { nId: Number(nId) },
    include: {
      oUsuario: {
        select: { nId: true, cNome: true, cEmail: true },
      },
      oCategoria: true,
    },
  });
}

export async function orcamentoCriar(oDados) {
  return oPrisma.orcamento.create({
    data: {
      cTitulo: oDados.cTitulo,
      nValorLimite: Number(oDados.nValorLimite),
      nMes: Number(oDados.nMes),
      nAno: Number(oDados.nAno),
      nUsuarioId: Number(oDados.nUsuarioId),
      nCategoriaId: oDados.nCategoriaId ? Number(oDados.nCategoriaId) : null,
    },
    include: {
      oUsuario: true,
      oCategoria: true,
    },
  });
}

export async function orcamentoAtualizar(nId, oDados) {
  const oPayload = {};
  if (oDados.cTitulo) oPayload.cTitulo = oDados.cTitulo;
  if (oDados.nValorLimite !== undefined) oPayload.nValorLimite = Number(oDados.nValorLimite);
  if (oDados.nMes !== undefined) oPayload.nMes = Number(oDados.nMes);
  if (oDados.nAno !== undefined) oPayload.nAno = Number(oDados.nAno);
  if (oDados.nCategoriaId !== undefined) {
    oPayload.nCategoriaId = oDados.nCategoriaId ? Number(oDados.nCategoriaId) : null;
  }
  if (oDados.nUsuarioId !== undefined) oPayload.nUsuarioId = Number(oDados.nUsuarioId);

  return oPrisma.orcamento.update({
    where: { nId: Number(nId) },
    data: oPayload,
    include: {
      oUsuario: true,
      oCategoria: true,
    },
  });
}

export async function orcamentoExcluir(nId) {
  return oPrisma.orcamento.delete({
    where: { nId: Number(nId) },
  });
}
