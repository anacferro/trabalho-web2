import { Router } from "express";
import { autenticarSessaoWeb } from "../middlewares/autenticacaoMiddleware.js";
import { autorizarPerfisWeb } from "../middlewares/autorizacaoMiddleware.js";

// Controllers Web
import * as authWeb from "../controllers/web/autenticacaoWebController.js";
import * as dashboardWeb from "../controllers/web/dashboardWebController.js";
import * as perfilWeb from "../controllers/web/perfilWebController.js";
import * as usuarioWeb from "../controllers/web/usuarioWebController.js";
import * as categoriaWeb from "../controllers/web/categoriaWebController.js";
import * as tagWeb from "../controllers/web/tagWebController.js";
import * as transacaoWeb from "../controllers/web/transacaoWebController.js";
import * as orcamentoWeb from "../controllers/web/orcamentoWebController.js";

export const oWebRouter = Router();

// Rotas Públicas (Autenticação)
oWebRouter.get("/login", authWeb.telaLogin);
oWebRouter.post("/login", authWeb.login);
oWebRouter.get("/logout", authWeb.logout);

// Redirecionamento da raiz
oWebRouter.get("/", (oReq, oRes) => oRes.redirect("/dashboard"));

// Middleware de Autenticação Web obrigatório para todas as rotas a seguir
oWebRouter.use(autenticarSessaoWeb);

// Dashboard
oWebRouter.get("/dashboard", dashboardWeb.index);

// --- 1. CRUD PERFIS (ADMIN) ---
oWebRouter.get("/perfis", autorizarPerfisWeb(["ADMIN", "GERENTE"]), perfilWeb.listar);
oWebRouter.get("/perfis/novo", autorizarPerfisWeb(["ADMIN"]), perfilWeb.telaCriar);
oWebRouter.post("/perfis", autorizarPerfisWeb(["ADMIN"]), perfilWeb.criar);
oWebRouter.get("/perfis/:id/editar", autorizarPerfisWeb(["ADMIN"]), perfilWeb.telaEditar);
oWebRouter.post("/perfis/:id/editar", autorizarPerfisWeb(["ADMIN"]), perfilWeb.atualizar);
oWebRouter.post("/perfis/:id/excluir", autorizarPerfisWeb(["ADMIN"]), perfilWeb.excluir);

// --- 2. CRUD USUÁRIOS (ADMIN / GERENTE) ---
oWebRouter.get("/usuarios", autorizarPerfisWeb(["ADMIN", "GERENTE"]), usuarioWeb.listar);
oWebRouter.get("/usuarios/novo", autorizarPerfisWeb(["ADMIN"]), usuarioWeb.telaCriar);
oWebRouter.post("/usuarios", autorizarPerfisWeb(["ADMIN"]), usuarioWeb.criar);
oWebRouter.get("/usuarios/:id/editar", autorizarPerfisWeb(["ADMIN", "GERENTE", "USUARIO"]), usuarioWeb.telaEditar);
oWebRouter.post("/usuarios/:id/editar", autorizarPerfisWeb(["ADMIN", "GERENTE", "USUARIO"]), usuarioWeb.atualizar);
oWebRouter.post("/usuarios/:id/excluir", autorizarPerfisWeb(["ADMIN"]), usuarioWeb.excluir);

// --- 3. CRUD CATEGORIAS ---
oWebRouter.get("/categorias", categoriaWeb.listar);
oWebRouter.get("/categorias/novo", autorizarPerfisWeb(["ADMIN", "GERENTE"]), categoriaWeb.telaCriar);
oWebRouter.post("/categorias", autorizarPerfisWeb(["ADMIN", "GERENTE"]), categoriaWeb.criar);
oWebRouter.get("/categorias/:id/editar", autorizarPerfisWeb(["ADMIN", "GERENTE"]), categoriaWeb.telaEditar);
oWebRouter.post("/categorias/:id/editar", autorizarPerfisWeb(["ADMIN", "GERENTE"]), categoriaWeb.atualizar);
oWebRouter.post("/categorias/:id/excluir", autorizarPerfisWeb(["ADMIN", "GERENTE"]), categoriaWeb.excluir);

// --- 4. CRUD TAGS (Relacionamento N:N) ---
oWebRouter.get("/tags", tagWeb.listar);
oWebRouter.get("/tags/novo", autorizarPerfisWeb(["ADMIN", "GERENTE"]), tagWeb.telaCriar);
oWebRouter.post("/tags", autorizarPerfisWeb(["ADMIN", "GERENTE"]), tagWeb.criar);
oWebRouter.get("/tags/:id/editar", autorizarPerfisWeb(["ADMIN", "GERENTE"]), tagWeb.telaEditar);
oWebRouter.post("/tags/:id/editar", autorizarPerfisWeb(["ADMIN", "GERENTE"]), tagWeb.atualizar);
oWebRouter.post("/tags/:id/excluir", autorizarPerfisWeb(["ADMIN", "GERENTE"]), tagWeb.excluir);

// --- 5. CRUD TRANSAÇÕES (com Tags N:N) ---
oWebRouter.get("/transacoes", transacaoWeb.listar);
oWebRouter.get("/transacoes/novo", transacaoWeb.telaCriar);
oWebRouter.post("/transacoes", transacaoWeb.criar);
oWebRouter.get("/transacoes/:id/editar", transacaoWeb.telaEditar);
oWebRouter.post("/transacoes/:id/editar", transacaoWeb.atualizar);
oWebRouter.post("/transacoes/:id/excluir", transacaoWeb.excluir);

// --- 6. CRUD ORÇAMENTOS ---
oWebRouter.get("/orcamentos", orcamentoWeb.listar);
oWebRouter.get("/orcamentos/novo", orcamentoWeb.telaCriar);
oWebRouter.post("/orcamentos", orcamentoWeb.criar);
oWebRouter.get("/orcamentos/:id/editar", orcamentoWeb.telaEditar);
oWebRouter.post("/orcamentos/:id/editar", orcamentoWeb.atualizar);
oWebRouter.post("/orcamentos/:id/excluir", orcamentoWeb.excluir);
