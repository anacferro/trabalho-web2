import jwt from "jsonwebtoken";
import { oUsuarioServico } from "../../services/UsuarioServico.js";
import { respostaSucesso, respostaErro } from "../../views/api/respostaView.js";

const cJwtSecret = process.env.JWT_SECRET || "utfpr_web2_super_secret_jwt_key_2026";

export async function login(oRequisicao, oResposta) {
  try {
    const { cEmail, cSenha } = oRequisicao.body;

    if (!cEmail || !cSenha) {
      return oResposta.status(400).json(respostaErro("E-mail e senha são obrigatórios"));
    }

    const oUsuarioAutenticado = await oUsuarioServico.usuarioAutenticar(cEmail, cSenha);

    const cToken = jwt.sign(
      {
        nId: oUsuarioAutenticado.nId,
        cNome: oUsuarioAutenticado.cNome,
        cEmail: oUsuarioAutenticado.cEmail,
        nPerfilId: oUsuarioAutenticado.nPerfilId,
        cPerfilNome: oUsuarioAutenticado.cPerfilNome,
      },
      cJwtSecret,
      { expiresIn: "8h" }
    );

    return oResposta.status(200).json(
      respostaSucesso(
        {
          cToken,
          cTipo: "Bearer",
          oUsuario: oUsuarioAutenticado,
        },
        "Autenticação realizada com sucesso"
      )
    );
  } catch (oErro) {
    return oResposta.status(401).json(respostaErro(oErro.message));
  }
}

export async function perfilUsuarioLogado(oRequisicao, oResposta) {
  try {
    const oUsuario = await oUsuarioServico.usuarioBuscarPorId(oRequisicao.oUsuario.nId);
    return oResposta.status(200).json(respostaSucesso(oUsuario, "Perfil obtido com sucesso"));
  } catch (oErro) {
    return oResposta.status(500).json(respostaErro(oErro.message));
  }
}
