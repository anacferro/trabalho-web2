// Middleware de Autorização baseado em Perfis para o Sistema Web MVC
export function autorizarPerfisWeb(mPerfisPermitidos = []) {
  return (oRequisicao, oResposta, fProximo) => {
    const oUsuario = oRequisicao.oUsuario || (oRequisicao.session && oRequisicao.session.oUsuario);

    if (!oUsuario) {
      return oResposta.redirect("/login?cMensagemErro=Sessão expirada. Faça login novamente");
    }

    const cPerfilNome = oUsuario.cPerfilNome;

    if (!mPerfisPermitidos.includes(cPerfilNome)) {
      return oResposta.status(403).render("erros/403", {
        cTitulo: "Acesso Negado",
        cMensagem: `Seu perfil atual (${cPerfilNome}) não possui permissão para acessar esta área.`,
        mPerfisPermitidos,
      });
    }

    return fProximo();
  };
}

// Middleware de Autorização baseado em Perfis para a API REST
export function autorizarPerfisRest(mPerfisPermitidos = []) {
  return (oRequisicao, oResposta, fProximo) => {
    const oUsuario = oRequisicao.oUsuario;

    if (!oUsuario) {
      return oResposta.status(401).json({
        lSucesso: false,
        cMensagem: "Usuário não autenticado",
      });
    }

    const cPerfilNome = oUsuario.cPerfilNome;

    if (!mPerfisPermitidos.includes(cPerfilNome)) {
      return oResposta.status(403).json({
        lSucesso: false,
        cMensagem: `Acesso negado: O perfil '${cPerfilNome}' não tem permissão para esta rota`,
        mPerfisPermitidos,
      });
    }

    return fProximo();
  };
}
