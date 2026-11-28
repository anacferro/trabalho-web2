import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { oSwaggerDocument } from "../docs/swaggerSpec.js";
import { autenticarTokenJwt } from "../middlewares/autenticacaoMiddleware.js";
import { autorizarPerfisRest } from "../middlewares/autorizacaoMiddleware.js";

// Controllers da API REST
import * as autenticacaoApi from "../controllers/api/autenticacaoApiController.js";
import * as perfilApi from "../controllers/api/perfilApiController.js";
import * as usuarioApi from "../controllers/api/usuarioApiController.js";
import * as categoriaApi from "../controllers/api/categoriaApiController.js";
import * as tagApi from "../controllers/api/tagApiController.js";
import * as transacaoApi from "../controllers/api/transacaoApiController.js";
import * as orcamentoApi from "../controllers/api/orcamentoApiController.js";

export const oApiRouter = Router();

// Documentação Swagger Interativa
oApiRouter.use("/docs", swaggerUi.serve, swaggerUi.setup(oSwaggerDocument));

// 1. Autenticação (Pública)
oApiRouter.post("/auth/login", autenticacaoApi.login);

// Rotas protegidas por JWT a partir daqui:
oApiRouter.use(autenticarTokenJwt);

// Perfil do usuário autenticado
oApiRouter.get("/auth/perfil", autenticacaoApi.perfilUsuarioLogado);

// 2. Perfis (Apenas ADMIN pode cadastrar, alterar e excluir; ADMIN e GERENTE podem listar)
oApiRouter.get("/perfis", autorizarPerfisRest(["ADMIN", "GERENTE"]), perfilApi.perfilListar);
oApiRouter.get("/perfis/:id", autorizarPerfisRest(["ADMIN", "GERENTE"]), perfilApi.perfilBuscarPorId);
oApiRouter.post("/perfis", autorizarPerfisRest(["ADMIN"]), perfilApi.perfilCriar);
oApiRouter.put("/perfis/:id", autorizarPerfisRest(["ADMIN"]), perfilApi.perfilAtualizar);
oApiRouter.delete("/perfis/:id", autorizarPerfisRest(["ADMIN"]), perfilApi.perfilExcluir);

// 3. Usuários (ADMIN e GERENTE podem listar; ADMIN gerencia; USUARIO pode alterar seus dados)
oApiRouter.get("/usuarios", autorizarPerfisRest(["ADMIN", "GERENTE"]), usuarioApi.usuarioListar);
oApiRouter.get("/usuarios/:id", autorizarPerfisRest(["ADMIN", "GERENTE", "USUARIO"]), usuarioApi.usuarioBuscarPorId);
oApiRouter.post("/usuarios", autorizarPerfisRest(["ADMIN"]), usuarioApi.usuarioCriar);
oApiRouter.put("/usuarios/:id", autorizarPerfisRest(["ADMIN", "GERENTE", "USUARIO"]), usuarioApi.usuarioAtualizar);
oApiRouter.delete("/usuarios/:id", autorizarPerfisRest(["ADMIN"]), usuarioApi.usuarioExcluir);

// 4. Categorias (Todos autenticados podem ver; ADMIN e GERENTE podem gerenciar)
oApiRouter.get("/categorias", categoriaApi.categoriaListar);
oApiRouter.get("/categorias/:id", categoriaApi.categoriaBuscarPorId);
oApiRouter.post("/categorias", autorizarPerfisRest(["ADMIN", "GERENTE"]), categoriaApi.categoriaCriar);
oApiRouter.put("/categorias/:id", autorizarPerfisRest(["ADMIN", "GERENTE"]), categoriaApi.categoriaAtualizar);
oApiRouter.delete("/categorias/:id", autorizarPerfisRest(["ADMIN", "GERENTE"]), categoriaApi.categoriaExcluir);

// 5. Tags (Relacionamento N:N - Todos autenticados podem listar; ADMIN e GERENTE podem gerenciar)
oApiRouter.get("/tags", tagApi.tagListar);
oApiRouter.get("/tags/:id", tagApi.tagBuscarPorId);
oApiRouter.post("/tags", autorizarPerfisRest(["ADMIN", "GERENTE"]), tagApi.tagCriar);
oApiRouter.put("/tags/:id", autorizarPerfisRest(["ADMIN", "GERENTE"]), tagApi.tagAtualizar);
oApiRouter.delete("/tags/:id", autorizarPerfisRest(["ADMIN", "GERENTE"]), tagApi.tagExcluir);

// 6. Transações (CRUD + N:N com Tags - Validação de perfil no Service)
oApiRouter.get("/transacoes", transacaoApi.transacaoListar);
oApiRouter.get("/transacoes/:id", transacaoApi.transacaoBuscarPorId);
oApiRouter.post("/transacoes", transacaoApi.transacaoCriar);
oApiRouter.put("/transacoes/:id", transacaoApi.transacaoAtualizar);
oApiRouter.delete("/transacoes/:id", transacaoApi.transacaoExcluir);

// Operações da Tabela Associativa N:N (TransacaoTag)
oApiRouter.post("/transacoes/:id/tags/:tagId", transacaoApi.transacaoAdicionarTag);
oApiRouter.delete("/transacoes/:id/tags/:tagId", transacaoApi.transacaoRemoverTag);

// 7. Orçamentos (CRUD)
oApiRouter.get("/orcamentos", orcamentoApi.orcamentoListar);
oApiRouter.get("/orcamentos/:id", orcamentoApi.orcamentoBuscarPorId);
oApiRouter.post("/orcamentos", orcamentoApi.orcamentoCriar);
oApiRouter.put("/orcamentos/:id", orcamentoApi.orcamentoAtualizar);
oApiRouter.delete("/orcamentos/:id", orcamentoApi.orcamentoExcluir);
