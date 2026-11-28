import { oPrisma } from "../config/prisma.js";

class RelatorioServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!RelatorioServico.oInstancia) {
      RelatorioServico.oInstancia = new RelatorioServico();
    }
    return RelatorioServico.oInstancia;
  }

  async dashboardObterTotais(oUsuarioLogado) {
    const oWhere = {};

    if (oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO") {
      oWhere.nUsuarioId = oUsuarioLogado.nId;
    }

    const mTransacoes = await oPrisma.transacao.findMany({
      where: oWhere,
      include: {
        oCategoria: true,
        oUsuario: true,
        mTags: {
          include: {
            oTag: true,
          },
        },
      },
      orderBy: { dData: "desc" },
    });

    let nTotalReceitas = 0;
    let nTotalDespesas = 0;

    for (const oT of mTransacoes) {
      if (oT.cTipo === "RECEITA") {
        nTotalReceitas += oT.nValor;
      } else {
        nTotalDespesas += oT.nValor;
      }
    }

    const nSaldoAtual = nTotalReceitas - nTotalDespesas;

    const nTotalUsuarios = await oPrisma.usuario.count();
    const nTotalCategorias = await oPrisma.categoria.count();
    const nTotalTags = await oPrisma.tag.count();
    const nTotalOrcamentos = await oPrisma.orcamento.count({
      where: oUsuarioLogado && oUsuarioLogado.cPerfilNome === "USUARIO" ? { nUsuarioId: oUsuarioLogado.nId } : {},
    });

    return {
      nTotalReceitas,
      nTotalDespesas,
      nSaldoAtual,
      nTotalTransacoes: mTransacoes.length,
      nTotalUsuarios,
      nTotalCategorias,
      nTotalTags,
      nTotalOrcamentos,
      mUltimasTransacoes: mTransacoes.slice(0, 7),
    };
  }
}

export const oRelatorioServico = RelatorioServico.obterInstancia();
