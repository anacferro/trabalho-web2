export function respostaSucesso(oDados = null, cMensagem = "Operação realizada com sucesso") {
  const oResposta = {
    lSucesso: true,
    cMensagem,
  };

  if (Array.isArray(oDados)) {
    oResposta.mDados = oDados;
    oResposta.nTotal = oDados.length;
  } else if (oDados !== null && oDados !== undefined) {
    oResposta.oDados = oDados;
  }

  return oResposta;
}

export function respostaErro(cMensagem = "Erro ao processar requisição", mErros = null) {
  const oResposta = {
    lSucesso: false,
    cMensagem,
  };

  if (mErros) {
    oResposta.mErros = mErros;
  }

  return oResposta;
}
