import jwt from "jsonwebtoken";

const cJwtSecret = process.env.JWT_SECRET || "utfpr_web2_super_secret_jwt_key_2026";

// Middleware para a aplicação Web (MVC)
export function autenticarSessaoWeb(oRequisicao, oResposta, fProximo) {
  if (oRequisicao.session && oRequisicao.session.oUsuario) {
    oRequisicao.oUsuario = oRequisicao.session.oUsuario;
    oResposta.locals.oUsuarioLogado = oRequisicao.session.oUsuario;
    return fProximo();
  }

  return oResposta.redirect("/login?cMensagemAviso=Efetue login para continuar");
}

// Middleware para a API REST (Tokens JWT)
export function autenticarTokenJwt(oRequisicao, oResposta, fProximo) {
  const cCabecalhoAuth = oRequisicao.headers["authorization"] || oRequisicao.headers["Authorization"];

  if (!cCabecalhoAuth || !cCabecalhoAuth.startsWith("Bearer ")) {
    return oResposta.status(401).json({
      lSucesso: false,
      cMensagem: "Token de autenticação não fornecido ou formato inválido. Use: Bearer <token>",
    });
  }

  const cToken = cCabecalhoAuth.split(" ")[1];

  try {
    const oPayload = jwt.verify(cToken, cJwtSecret);
    oRequisicao.oUsuario = oPayload;
    return fProximo();
  } catch (oErro) {
    return oResposta.status(401).json({
      lSucesso: false,
      cMensagem: "Token inválido ou expirado",
    });
  }
}
