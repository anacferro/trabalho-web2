# Guia Completo para Apresentação Individual — Web 2 (2026)

> **Atenção:** A avaliação da disciplina possui **70% do peso na apresentação individual** e **30% no código-fonte**. Este documento foi elaborado para garantir que todos os integrantes dominem o funcionamento técnico e o fluxo de execução de ponta a ponta.

---

## 1. Mapeamento de Conformidade com o Enunciado

| Requisito do Edital | Onde foi implementado no projeto | Arquivos de Referência |
| :--- | :--- | :--- |
| **Banco de dados: Relacionamento N:N** (Muitos para Muitos) | Associação entre `Transacao` e `Tag` através da tabela `TransacaoTag`. Uma transação possui várias tags e uma tag pode estar em várias transações. | `backend/prisma/schema.prisma`<br>`backend/src/models/transacaoModel.js` |
| **Banco de dados: no mínimo 3 relacionamentos 1:N** | Implementados 4 relacionamentos:<br>1. `Perfil` (1) → `Usuario` (N)<br>2. `Usuario` (1) → `Transacao` (N)<br>3. `Categoria` (1) → `Transacao` (N)<br>4. `Usuario` (1) → `Orcamento` (N) | `backend/prisma/schema.prisma` |
| **3 Perfis de Usuário com diferentes permissões** | 1. `ADMIN` (acesso total e gestão de usuários/perfis)<br>2. `GERENTE` (gestão de categorias, tags, orçamentos e relatórios)<br>3. `USUARIO` (acesso restrito aos seus próprios dados) | `backend/prisma/seed.js`<br>`backend/src/middlewares/autorizacaoMiddleware.js` |
| **Operações CRUD para TODAS as tabelas** | CRUD completo de: `Perfil`, `Usuario`, `Categoria`, `Tag`, `Transacao`, `Orcamento` e `TransacaoTag`. | `backend/src/models/*`<br>`backend/src/controllers/web/*`<br>`backend/src/controllers/api/*` |
| **Middleware de Autorização** | Todas as validações de permissão são feitas via middleware antes do controller (`autorizarPerfisWeb` e `autorizarPerfisRest`). | `backend/src/middlewares/autorizacaoMiddleware.js` |
| **Arquitetura MVC com front-end funcional** | Entrega 1 completa com Models (Prisma), Views (EJS com Bootstrap 5 responsivo) e Controllers. | `backend/src/views/web/*`<br>`backend/src/controllers/web/*` |
| **Linguagem NodeJS** | Node.js v20+ / Express moderno com ES Modules. | `backend/package.json` |
| **API REST: Autenticação baseada em Tokens** | Tokens JSON Web Token (JWT) com verificação em middleware `autenticarTokenJwt`. | `backend/src/middlewares/autenticacaoMiddleware.js`<br>`backend/src/controllers/api/autenticacaoApiController.js` |
| **API REST: CRUDs correspondentes** | Rotas REST sob `/api/*` para todas as tabelas. | `backend/src/routes/apiRoutes.js` |
| **API REST: Documentação Completa** | Swagger / OpenAPI interativo em `/api/docs` e manual detalhado em Markdown. | `backend/src/docs/swaggerSpec.js`<br>`backend/API_DOCUMENTATION.md` |
| **Princípios RESTful** | Recursos no plural, verbos semânticos (GET, POST, PUT, DELETE), JSON padronizado e status codes corretos (200, 201, 400, 401, 403, 404). | `backend/src/views/api/respostaView.js` |

---

## 2. Como Rodar o Projeto para a Apresentação

Abra o terminal na pasta `backend`:

```bash
cd backend
npm install
npx prisma db push
npm run seed
npm run dev
```

- **Acesse o Sistema Web MVC:** [http://localhost:3000](http://localhost:3000)
- **Acesse a Documentação Swagger:** [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

### Contas de Acesso Pré-configuradas no Seed:
- **Administrador:** `admin@utfpr.edu.br` / Senha: `admin123` (Perfil `ADMIN`)
- **Gerente:** `gerente@utfpr.edu.br` / Senha: `gerente123` (Perfil `GERENTE`)
- **Usuário Padrão:** `professor@email.com` / Senha: `123456` (Perfil `USUARIO`)

---

## 3. Fluxo de Execução Passo a Passo (O que Explicar ao Professor)

### 3.1. Fluxo da Entrega 1 — Sistema Web MVC
1. **Requisição HTTP do Navegador:** O usuário clica em "Nova Transação" (`GET /transacoes/novo`).
2. **Camada de Rotas (`webRoutes.js`):** O Express intercepta a URL e direciona para o pipeline de middlewares.
3. **Middleware de Autenticação (`autenticacaoMiddleware.js`):** Executa `autenticarSessaoWeb`, checando se `req.session.oUsuario` existe. Se não existir, redireciona para `/login`.
4. **Middleware de Autorização (`autorizacaoMiddleware.js`):** Executa `autorizarPerfisWeb`, validando se o perfil do usuário logado tem permissão para a tela. Se não tiver, renderiza a view `erros/403.ejs`.
5. **Controller Web (`transacaoWebController.js`):** O método `telaCriar` é acionado.
6. **Service de Domínio (`TransacaoServico.js` / Singleton):** O controller invoca as regras de negócio no Service, que busca as categorias e tags disponíveis.
7. **Model e Prisma Client (`transacaoModel.js` / `prisma.js`):** O Model utiliza a instância única do Prisma Client para consultar o SQLite.
8. **View (`transacoes/form.ejs`):** O controller recebe os dados do banco e executa `res.render("transacoes/form", { mCategorias, mTags })`, mesclando o layout mestre (`layouts/main.ejs`) e gerando o HTML final entregue ao navegador.

### 3.2. Fluxo da Entrega 2 — API RESTful
1. **Requisição HTTP Client:** Um cliente REST (Insomnia, Postman, Swagger ou Frontend) faz `POST /api/auth/login` enviando JSON com email e senha.
2. **Geração do Token:** O controller `autenticacaoApiController.js` valida a senha via hash `bcrypt` e gera um token JWT assinado com payload contendo `nId`, `cEmail` e `cPerfilNome`.
3. **Requisição a Recurso Protegido:** O cliente envia `GET /api/transacoes` com o header `Authorization: Bearer <token>`.
4. **Middleware de Token JWT (`autenticarTokenJwt`):** Extrai o Bearer token, verifica a assinatura com `jwt.verify` e injeta `req.oUsuario` com os dados do usuário.
5. **Middleware de Autorização REST (`autorizarPerfisRest`):** Se a rota for restrita (ex: `/api/perfis`), o middleware checa se `req.oUsuario.cPerfilNome` é permitido. Se não for, responde imediatamente com status `403 Forbidden` em formato JSON.
6. **Resposta RESTful Padronizada (`respostaView.js`):** O controller devolve o payload JSON formatado com os status HTTP correspondentes (`200 OK`, `201 Created`, etc.).

---

## 4. Como Demonstrar os Pontos-Chave ao Professor

### Demonstração 1: O Relacionamento N:N (Muitos para Muitos)
- **O que mostrar:**
  - Abra o arquivo `backend/prisma/schema.prisma` nas linhas onde constam `Transacao`, `Tag` e `TransacaoTag`. Mostre a chave primária composta `@@id([nTransacaoId, nTagId])`.
  - No navegador Web, vá em **Transações → Nova Transação** (ou editar uma existente) e mostre a seção de **Tags**. Selecione duas ou mais tags (ex: `#Essencial`, `#UTFPR`) e salve.
  - Volte para a listagem e para o Dashboard: mostre as badges das tags renderizadas lado a lado na mesma transação.
  - Abra o Swagger (`/api/docs`), execute `GET /api/transacoes` e aponte para o array `mTags` contendo os objetos das tags vinculadas.

### Demonstração 2: Os Relacionamentos 1:N
- Aponte os 4 relacionamentos no `schema.prisma`:
  1. `Perfil` tem `mUsuarios Usuario[]` (1 perfil tem N usuários).
  2. `Usuario` tem `mTransacoes Transacao[]` (1 usuário tem N transações).
  3. `Categoria` tem `mTransacoes Transacao[]` (1 categoria tem N transações).
  4. `Usuario` tem `mOrcamentos Orcamento[]` (1 usuário tem N orçamentos).
- Na tela de Usuários, mostre o perfil associado. Na tela de Transações, mostre a categoria e o usuário dono da transação.

### Demonstração 3: O Controle de Acesso e Middleware de Autorização
- Faça login com o usuário comum: `professor@email.com` / `123456` ou `aluno@utfpr.edu.br` / `aluno123`.
- Tente acessar no navegador a URL restrita: `http://localhost:3000/perfis` ou forçar a edição do administrador via URL: `http://localhost:3000/usuarios/1/editar`.
- O sistema interceptará via `autorizarPerfisWeb` e exibirá a página **403 - Acesso Negado**, comprovando que o middleware bloqueia a URL mesmo se digitada diretamente.
- Demonstre o perfil `GERENTE` (`gerente@utfpr.edu.br`): na listagem de usuários ele possui acesso restrito como **Apenas leitura**, sem botões nem rotas para editar ou alterar privilégios dos demais.
- Faça logout e entre com o Administrador (`admin@utfpr.edu.br` / `admin123`). O menu "Perfis" e "Usuários" estará disponível com todas as opções completas de criação, edição e exclusão.

### Demonstração 4: Operações CRUD Completas
- Mostre que é possível Criar, Listar, Editar e Excluir em:
  - Perfis
  - Usuários
  - Categorias
  - Tags
  - Transações
  - Orçamentos

### Demonstração 5: Documentação Swagger e Teste da API REST
- Abra `http://localhost:3000/api/docs`.
- Demonstre o endpoint `POST /auth/login`, copie o token gerado.
- Clique no botão **Authorize** no topo do Swagger e cole o token JWT.
- Execute endpoints protegidos (ex: `GET /transacoes`, `POST /tags`, `POST /transacoes/:id/tags/:tagId`) diretamente pela interface interativa.

---

## 5. Perguntas Prováveis do Professor e Respostas Prontas

**P1: Por que vocês usaram Singleton no Prisma e nos Services?**  
*R:* O Prisma Client gerencia um pool interno de conexões com o banco de dados. Criar uma nova instância a cada requisição esgotaria conexões e degradaria a memória. Com o padrão Singleton (`obterInstancia()`), garantimos uma única instância compartilhada em todo o ciclo de vida do processo Node.js.

**P2: Onde fica a separação de responsabilidades do MVC?**  
*R:* 
- O **Model** (`src/models/`) cuida exclusivamente das consultas e persistência com o Prisma.
- O **Service** (`src/services/`) concentra as regras de negócio, validações lógicas e checagem de permissões.
- O **Controller** (`src/controllers/`) apenas recebe a requisição HTTP, delega ao Service e escolhe a View (HTML via EJS no Web MVC ou JSON na API REST).
- A **View** (`src/views/`) cuida da apresentação visual ao usuário.

**P3: Como é feita a persistência do relacionamento N:N no banco relacional?**  
*R:* Em bancos relacionais, o relacionamento N:N não pode ser armazenado diretamente em uma coluna. Por isso, criamos a tabela intermediária `transacoes_tags` (`TransacaoTag`), que possui duas chaves estrangeiras (`nTransacaoId` e `nTagId`), formando uma chave primária composta. Assim, uma transação pode ter várias linhas nessa tabela e uma tag também.

**P4: Qual a diferença entre autenticação e autorização no sistema de vocês?**  
*R:* A **autenticação** identifica *quem* é o usuário (feita via sessão no Web MVC e via Token JWT assinado na API REST). A **autorização** define *o que* aquele usuário pode fazer, validada pelos middlewares `autorizarPerfisWeb` e `autorizarPerfisRest` que checam se o perfil do usuário logado (`ADMIN`, `GERENTE` ou `USUARIO`) possui permissão para aquela rota.
