import { oPrisma } from "../config/prisma.js";

export async function transacaoListar(oFiltros = {}) {
  const oWhere = {};

  if (oFiltros.nUsuarioId) {
    oWhere.nUsuarioId = Number(oFiltros.nUsuarioId);
  }
  if (oFiltros.cTipo) {
    oWhere.cTipo = oFiltros.cTipo;
  }
  if (oFiltros.nCategoriaId) {
    oWhere.nCategoriaId = Number(oFiltros.nCategoriaId);
  }
  if (oFiltros.nTagId) {
    oWhere.mTags = {
      some: {
        nTagId: Number(oFiltros.nTagId),
      },
    };
  }

  return oPrisma.transacao.findMany({
    where: oWhere,
    include: {
      oUsuario: {
        select: { nId: true, cNome: true, cEmail: true },
      },
      oCategoria: true,
      mTags: {
        include: {
          oTag: true,
        },
      },
    },
    orderBy: { dData: "desc" },
  });
}

export async function transacaoBuscarPorId(nId) {
  return oPrisma.transacao.findUnique({
    where: { nId: Number(nId) },
    include: {
      oUsuario: {
        select: { nId: true, cNome: true, cEmail: true },
      },
      oCategoria: true,
      mTags: {
        include: {
          oTag: true,
        },
      },
    },
  });
}

export async function transacaoCriar(oDados) {
  const { mTagsIds, ...oTransacaoDados } = oDados;

  const oNovaTransacao = await oPrisma.transacao.create({
    data: {
      cDescricao: oTransacaoDados.cDescricao,
      nValor: Number(oTransacaoDados.nValor),
      cTipo: oTransacaoDados.cTipo || "DESPESA",
      dData: oTransacaoDados.dData ? new Date(oTransacaoDados.dData) : new Date(),
      lPago: oTransacaoDados.lPago !== undefined ? Boolean(oTransacaoDados.lPago) : true,
      nUsuarioId: Number(oTransacaoDados.nUsuarioId),
      nCategoriaId: Number(oTransacaoDados.nCategoriaId),
    },
  });

  // Associação N:N com Tags
  if (Array.isArray(mTagsIds) && mTagsIds.length > 0) {
    const mAssociacoes = mTagsIds.map((nTagId) => ({
      nTransacaoId: oNovaTransacao.nId,
      nTagId: Number(nTagId),
    }));

    await oPrisma.transacaoTag.createMany({
      data: mAssociacoes,
    });
  }

  return transacaoBuscarPorId(oNovaTransacao.nId);
}

export async function transacaoAtualizar(nId, oDados) {
  const { mTagsIds, ...oTransacaoDados } = oDados;
  const nTransacaoId = Number(nId);

  const oPayload = {};
  if (oTransacaoDados.cDescricao) oPayload.cDescricao = oTransacaoDados.cDescricao;
  if (oTransacaoDados.nValor !== undefined) oPayload.nValor = Number(oTransacaoDados.nValor);
  if (oTransacaoDados.cTipo) oPayload.cTipo = oTransacaoDados.cTipo;
  if (oTransacaoDados.dData) oPayload.dData = new Date(oTransacaoDados.dData);
  if (oTransacaoDados.lPago !== undefined) oPayload.lPago = Boolean(oTransacaoDados.lPago);
  if (oTransacaoDados.nCategoriaId) oPayload.nCategoriaId = Number(oTransacaoDados.nCategoriaId);
  if (oTransacaoDados.nUsuarioId) oPayload.nUsuarioId = Number(oTransacaoDados.nUsuarioId);

  await oPrisma.transacao.update({
    where: { nId: nTransacaoId },
    data: oPayload,
  });

  // Se foram enviadas tags, atualiza o relacionamento N:N
  if (Array.isArray(mTagsIds)) {
    // Remove as tags antigas da transação
    await oPrisma.transacaoTag.deleteMany({
      where: { nTransacaoId },
    });

    // Insere as novas associações
    if (mTagsIds.length > 0) {
      const mAssociacoes = mTagsIds.map((nTagId) => ({
        nTransacaoId,
        nTagId: Number(nTagId),
      }));

      await oPrisma.transacaoTag.createMany({
        data: mAssociacoes,
      });
    }
  }

  return transacaoBuscarPorId(nTransacaoId);
}

export async function transacaoExcluir(nId) {
  return oPrisma.transacao.delete({
    where: { nId: Number(nId) },
  });
}

// Operações diretas na tabela associativa N:N
export async function transacaoAssociarTag(nTransacaoId, nTagId) {
  return oPrisma.transacaoTag.upsert({
    where: {
      nTransacaoId_nTagId: {
        nTransacaoId: Number(nTransacaoId),
        nTagId: Number(nTagId),
      },
    },
    update: {},
    create: {
      nTransacaoId: Number(nTransacaoId),
      nTagId: Number(nTagId),
    },
    include: {
      oTag: true,
      oTransacao: true,
    },
  });
}

export async function transacaoDesassociarTag(nTransacaoId, nTagId) {
  return oPrisma.transacaoTag.delete({
    where: {
      nTransacaoId_nTagId: {
        nTransacaoId: Number(nTransacaoId),
        nTagId: Number(nTagId),
      },
    },
  });
}
