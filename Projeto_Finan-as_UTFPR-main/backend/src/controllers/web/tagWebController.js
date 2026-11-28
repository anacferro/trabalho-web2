import { oTagServico } from "../../services/TagServico.js";

export async function listar(oRequisicao, oResposta) {
  try {
    const mTags = await oTagServico.tagListar();
    return oResposta.render("tags/listar", {
      cTitulo: "Tags Financeiras (Relacionamento N:N)",
      cRotaAtiva: "tags",
      mTags,
      cSucesso: oRequisicao.query.cSucesso || null,
      cErro: oRequisicao.query.cErro || null,
    });
  } catch (oErro) {
    return oResposta.render("erros/500", { cTitulo: "Erro", cMensagem: oErro.message });
  }
}

export function telaCriar(oRequisicao, oResposta) {
  return oResposta.render("tags/form", {
    cTitulo: "Nova Tag",
    cRotaAtiva: "tags",
    oTag: {},
    lEdicao: false,
    cErro: null,
  });
}

export async function criar(oRequisicao, oResposta) {
  try {
    await oTagServico.tagCriar(oRequisicao.body);
    return oResposta.redirect("/tags?cSucesso=Tag criada com sucesso!");
  } catch (oErro) {
    return oResposta.render("tags/form", {
      cTitulo: "Nova Tag",
      cRotaAtiva: "tags",
      oTag: oRequisicao.body,
      lEdicao: false,
      cErro: oErro.message,
    });
  }
}

export async function telaEditar(oRequisicao, oResposta) {
  try {
    const { id } = oRequisicao.params;
    const oTag = await oTagServico.tagBuscarPorId(id);
    return oResposta.render("tags/form", {
      cTitulo: "Editar Tag",
      cRotaAtiva: "tags",
      oTag,
      lEdicao: true,
      cErro: null,
    });
  } catch (oErro) {
    return oResposta.redirect("/tags?cErro=" + encodeURIComponent(oErro.message));
  }
}

export async function atualizar(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oTagServico.tagAtualizar(id, oRequisicao.body);
    return oResposta.redirect("/tags?cSucesso=Tag atualizada com sucesso!");
  } catch (oErro) {
    return oResposta.render("tags/form", {
      cTitulo: "Editar Tag",
      cRotaAtiva: "tags",
      oTag: { ...oRequisicao.body, nId: id },
      lEdicao: true,
      cErro: oErro.message,
    });
  }
}

export async function excluir(oRequisicao, oResposta) {
  const { id } = oRequisicao.params;
  try {
    await oTagServico.tagExcluir(id);
    return oResposta.redirect("/tags?cSucesso=Tag excluída com sucesso!");
  } catch (oErro) {
    return oResposta.redirect("/tags?cErro=" + encodeURIComponent(oErro.message));
  }
}
