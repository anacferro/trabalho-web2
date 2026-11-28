import express from "express";
import expressLayouts from "express-ejs-layouts";
import session from "express-session";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

import { oWebRouter } from "./routes/webRoutes.js";
import { oApiRouter } from "./routes/apiRoutes.js";

// Carregar variáveis de ambiente
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const nPorta = process.env.PORT || 3000;

// Middlewares Globais
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuração de Sessão para a Entrega 1 (Web MVC)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "utfpr_web2_session_secret_2026",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // true apenas se estiver usando HTTPS
      maxAge: 1000 * 60 * 60 * 8, // 8 horas
    },
  })
);

// Configuração de Views EJS e Layouts (Padrão MVC)
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views", "web"));
app.set("layout", "layouts/main");

// Arquivos Estáticos (se houver)
app.use(express.static(path.join(__dirname, "..", "public")));

// Middleware para disponibilizar dados de sessão nas views EJS
app.use((oReq, oRes, fNext) => {
  oRes.locals.oUsuarioLogado = oReq.session.oUsuario || null;
  fNext();
});

// ==========================================
// ROTAS DO SISTEMA
// ==========================================

// Entrega 2 — API RESTful com JWT e Swagger
app.use("/api", oApiRouter);

// Entrega 1 — Sistema Web MVC
app.use("/", oWebRouter);

// Tratamento de Rota 404
app.use((oReq, oRes) => {
  if (oReq.path.startsWith("/api")) {
    return oRes.status(404).json({
      lSucesso: false,
      cMensagem: "Rota da API REST não encontrada: " + oReq.originalUrl,
    });
  }

  return oRes.status(404).render("erros/403", {
    cTitulo: "Página Não Encontrada - 404",
    cMensagem: "A URL solicitada não existe ou foi removida.",
    mPerfisPermitidos: [],
  });
});

// Inicialização do Servidor HTTP
app.listen(nPorta, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Sistema Web Finanças UTFPR iniciado com sucesso!`);
  console.log(`🌐 Aplicação Web MVC:  http://localhost:${nPorta}`);
  console.log(`📑 Documentação Swagger: http://localhost:${nPorta}/api/docs`);
  console.log(`=======================================================`);
});

export default app;
