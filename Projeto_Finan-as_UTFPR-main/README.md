# Projeto Finanças UTFPR — Programação para Web 2 (2026)

Sistema Web completo desenvolvido na disciplina de **Programação para Web 2** da **UTFPR**, contemplando integralmente os requisitos da **Entrega 1 — Sistema Web MVC** e da **Entrega 2 — API RESTful**.

---

## 📋 Sumário de Atendimento aos Requisitos

### Entrega 1 — Sistema Web MVC
1. **Banco de Dados Relacional:**
   - **Relacionamento Muitos para Muitos (N:N):** Persistência entre `Transacao` e `Tag` através da tabela associativa `TransacaoTag` com chave composta.
   - **4 Relacionamentos Um para Muitos (1:N):**
     1. `Perfil` (1) → `Usuario` (N)
     2. `Usuario` (1) → `Transacao` (N)
     3. `Categoria` (1) → `Transacao` (N)
     4. `Usuario` (1) → `Orcamento` (N)
2. **Controle de Acesso com 3 Perfis de Usuário:**
   - `ADMIN`: Administrador geral com acesso completo a todos os recursos.
   - `GERENTE`: Gestão operacional de categorias, tags, orçamentos e relatórios.
   - `USUARIO`: Usuário padrão com acesso e gestão exclusiva das suas próprias finanças.
3. **Operações CRUD Completas:**
   - Criação (Create), Leitura (Read), Atualização (Update) e Exclusão (Delete) implementadas para **todas** as tabelas do banco de dados.
4. **Middleware de Autorização:**
   - Validações de permissões e controle de acesso executadas estritamente por meio de middlewares dedicados (`autorizarPerfisWeb` e `autorizarPerfisRest`).
5. **Arquitetura MVC:**
   - Model-View-Controller completo com front-end funcional, moderno e responsivo em **EJS**, **Bootstrap 5** e **Bootstrap Icons**.
6. **Linguagem de Programação:**
   - **Node.js** com Express, Prisma ORM e SQLite.

### Entrega 2 — API REST
1. **Autenticação e Autorização:**
   - Mecanismo baseado em tokens **JSON Web Token (JWT)** no padrão `Bearer <token>`.
2. **Operações CRUD RESTful:**
   - Rotas REST sob `/api/*` para todas as tabelas e relacionamentos da Entrega 1.
3. **Documentação Completa da API:**
   - **Swagger / OpenAPI 3.0 Interativo:** Disponível na rota `/api/docs`.
   - **Documentação Markdown:** Guia completo em [`backend/API_DOCUMENTATION.md`](./backend/API_DOCUMENTATION.md).
4. **Princípios REST:**
   - Recursos no plural, verbos HTTP semânticos (GET, POST, PUT, DELETE), status codes semânticos (200, 201, 400, 401, 403, 404, 500) e payload JSON padronizado.

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- **Node.js** v20 ou superior instalado.
- Terminal / PowerShell.

### Passo a Passo

1. **Acesse a pasta do backend:**
   ```bash
   cd backend
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Crie as tabelas no banco de dados SQLite:**
   ```bash
   npx prisma db push
   ```

4. **Popule o banco de dados com dados de teste (Seed):**
   ```bash
   npm run seed
   ```

5. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

O servidor estará rodando em:
- 🌐 **Sistema Web MVC:** [http://localhost:3000](http://localhost:3000)
- 📑 **Documentação Swagger UI:** [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

---

## 🔑 Credenciais Pré-configuradas para Teste

| Perfil | E-mail | Senha | Nível de Acesso |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@utfpr.edu.br` | `admin123` | Acesso total a todas as tabelas e CRUDs |
| **GERENTE** | `gerente@utfpr.edu.br` | `gerente123` | Gestão de dados, relatórios e categorias |
| **USUARIO** | `professor@email.com` | `123456` | Acesso às suas próprias transações e metas |
| **USUARIO** | `aluno@utfpr.edu.br` | `aluno123` | Acesso às suas próprias transações e metas |

*(A tela de login possui botões rápidos que preenchem as credenciais com um clique para facilitar a apresentação).*

---

## 🏛️ Estrutura de Pastas da Aplicação MVC

```text
backend/
├── prisma/
│   ├── schema.prisma       # Definição das tabelas, 1:N e N:N
│   └── seed.js             # Script de carga inicial de dados
├── src/
│   ├── config/
│   │   └── prisma.js       # Instância Singleton do Prisma Client
│   ├── controllers/
│   │   ├── api/            # Controllers da API RESTful (Entrega 2)
│   │   └── web/            # Controllers do Sistema Web MVC (Entrega 1)
│   ├── docs/
│   │   └── swaggerSpec.js  # Especificação OpenAPI 3.0 para o Swagger
│   ├── middlewares/
│   │   ├── autenticacaoMiddleware.js  # Autenticação de Sessão e JWT
│   │   └── autorizacaoMiddleware.js   # Validação de Perfis (RBAC)
│   ├── models/             # Camada de persistência via Prisma
│   ├── routes/
│   │   ├── apiRoutes.js    # Rotas REST sob /api/*
│   │   └── webRoutes.js    # Rotas Web MVC sob /*
│   ├── services/           # Regras de negócio e Singletons
│   ├── views/
│   │   ├── api/            # Formatadores de resposta JSON da API
│   │   └── web/            # Templates EJS (HTML/Bootstrap 5)
│   └── server.js           # Inicialização e middlewares do Express
├── API_DOCUMENTATION.md    # Documentação técnica da API REST
└── package.json
```

---

## 🛠️ Padrões de Código Adotados

- **Hungarian Notation:** Variáveis identificadas pelo tipo (`nId`, `cDescricao`, `lAtivo`, `mTransacoes`, `oUsuario`).
- **Funções de Domínio:** Padrão `[entidade] + [ação]` (`usuarioCriar()`, `transacaoListar()`, `categoriaBuscarPorId()`).
- **Design Pattern Singleton:** Aplicado no Prisma Client e nas classes de Serviço para compartilhamento único de instâncias.

---

## 📚 Documentação do Repositório

- [`GUIA_APRESENTACAO.md`](./GUIA_APRESENTACAO.md) — Roteiro completo para a apresentação individual (70% da nota).
- [`backend/API_DOCUMENTATION.md`](./backend/API_DOCUMENTATION.md) — Manual de todos os endpoints REST, parâmetros e códigos HTTP.
- [`cursor/padroes.md`](./cursor/padroes.md) — Convenções de nomenclatura e arquitetura.
