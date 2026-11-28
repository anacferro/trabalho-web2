import { oUsuarioServico } from "../../services/UsuarioServico.js";

export function telaLogin(oRequisicao, oResposta) {
  if (oRequisicao.session && oRequisicao.session.oUsuario) {
    return oResposta.redirect("/dashboard");
  }

  return oResposta.render("autenticacao/login", {
    layout: false,
    cTitulo: "Login - Finanças UTFPR",
    cErro: oRequisicao.query.cMensagemErro || null,
    cAviso: oRequisicao.query.cMensagemAviso || null,
  });
}

export async function login(oRequisicao, oResposta) {
  try {
    const { cEmail, cSenha } = oRequisicao.body;

    const oUsuarioAutenticado = await oUsuarioServico.usuarioAutenticar(cEmail, cSenha);

    // Salva na sessão express
    oRequisicao.session.oUsuario = oUsuarioAutenticado;

    return oResposta.redirect("/dashboard");
  } catch (oErro) {
    return oResposta.render("autenticacao/login", {
      layout: false,
      cTitulo: "Login - Finanças UTFPR",
      cErro: oErro.message,
      cAviso: null,
    });
  }
}

export function logout(oRequisicao, oResposta) {
  oRequisicao.session.destroy(() => {
    oResposta.redirect("/login?cMensagemAviso=Você saiu do sistema");
  });
}
