# Documentação Técnica da API REST — Sistema Finanças UTFPR

Esta documentação atende aos requisitos da **Entrega 2 — API REST** da disciplina de **Programação para Web 2 (2026)**.

---

## 1. Visão Geral e Princípios RESTful

A API foi projetada seguindo as boas práticas e princípios REST:
- **Stateless:** A API não armazena estado de sessão no servidor. Toda requisição autenticada carrega seu contexto no token JWT.
- **Formato Padronizado (JSON):** Todas as respostas seguem uma estrutura padronizada:
  ```json
  {
    "lSucesso": true,
    "cMensagem": "Descrição da operação",
    "oDados": { ... },   // Quando for um único registro
    "mDados": [ ... ],   // Quando for uma lista
    "nTotal": 10         // Quantidade de registros na lista
  }
  ```
- **Códigos de Status HTTP Semânticos:**
  - `200 OK`: Leitura, atualização ou exclusão executada com sucesso.
  - `201 Created`: Novo registro criado com sucesso.
  - `400 Bad Request`: Parâmetros inválidos, campos obrigatórios ausentes ou violação de unicidade.
  - `401 Unauthorized`: Token JWT ausente, expirado ou credenciais de login incorretas.
  - `403 Forbidden`: Usuário autenticado, porém seu perfil não tem permissão para acessar o recurso.
  - `404 Not Found`: Recurso não localizado pelo ID informado.
  - `500 Internal Server Error`: Erro inesperado do servidor.
- **Interface Swagger Interativa:** Disponível em execução no endpoint `http://localhost:3000/api/docs`.

---

## 2. Mecanismo de Autenticação e Autorização

- **Mecanismo:** JSON Web Token (JWT).
- **Header Obrigatório:** Em todas as rotas protegidas, envie o cabeçalho:
  ```http
  Authorization: Bearer <seu_token_jwt>
  ```
- **Controle de Acesso por Perfis (RBAC):**
  - `ADMIN`: Acesso total (criação, edição e exclusão de perfis, usuários, categorias, tags, transações e orçamentos).
  - `GERENTE`: Gestão operacional (categorias, tags, transações e orçamentos). Não pode gerenciar administradores nem perfis.
  - `USUARIO`: Acesso restrito apenas aos seus próprios lançamentos de transações e orçamentos.

---

## 3. Endpoints da API

### 3.1. Autenticação

#### POST `/api/auth/login`
Autentica o usuário e devolve o token JWT com validade de 8 horas.
- **Acesso:** Público.
- **Corpo da Requisição (Body):**
  ```json
  {
    "cEmail": "admin@utfpr.edu.br",
    "cSenha": "admin123"
  }
  ```
- **Resposta de Sucesso (`200 OK`):**
  ```json
  {
    "lSucesso": true,
    "cMensagem": "Autenticação realizada com sucesso",
    "oDados": {
      "cToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "cTipo": "Bearer",
      "oUsuario": {
        "nId": 1,
        "cNome": "Administrador do Sistema",
        "cEmail": "admin@utfpr.edu.br",
        "nPerfilId": 1,
        "cPerfilNome": "ADMIN"
      }
    }
  }
  ```
- **Respostas de Erro:** `400 Bad Request` (campos faltando), `401 Unauthorized` (senha incorreta ou usuário inativo).

#### GET `/api/auth/perfil`
Retorna os dados do usuário autenticado a partir do token.
- **Acesso:** Qualquer usuário autenticado (`Bearer <token>`).
- **Resposta de Sucesso (`200 OK`):**
  ```json
  {
    "lSucesso": true,
    "cMensagem": "Perfil obtido com sucesso",
    "oDados": {
      "nId": 1,
      "cNome": "Administrador do Sistema",
      "cEmail": "admin@utfpr.edu.br",
      "nPerfilId": 1,
      "lAtivo": true
    }
  }
  ```

---

### 3.2. Perfis de Usuário (CRUD)

| Método | Rota | Descrição | Permissão Mínima |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/perfis` | Lista todos os perfis | `ADMIN`, `GERENTE` |
| `GET` | `/api/perfis/:id` | Busca perfil por ID | `ADMIN`, `GERENTE` |
| `POST` | `/api/perfis` | Cria um novo perfil | `ADMIN` |
| `PUT` | `/api/perfis/:id` | Atualiza perfil | `ADMIN` |
| `DELETE` | `/api/perfis/:id` | Exclui perfil | `ADMIN` |

- **Exemplo de Body para POST/PUT `/api/perfis`:**
  ```json
  {
    "cNome": "AUDITOR",
    "cDescricao": "Perfil com acesso para auditoria contábil",
    "lAtivo": true
  }
  ```

---

### 3.3. Usuários (CRUD & Relacionamento 1:N com Perfil)

| Método | Rota | Descrição | Permissão Mínima |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/usuarios` | Lista usuários do sistema | `ADMIN`, `GERENTE` |
| `GET` | `/api/usuarios/:id` | Detalhes do usuário por ID | `ADMIN`, `GERENTE`, `USUARIO` |
| `POST` | `/api/usuarios` | Cria novo usuário | `ADMIN` |
| `PUT` | `/api/usuarios/:id` | Atualiza usuário | `ADMIN`, `GERENTE`, `USUARIO` |
| `DELETE` | `/api/usuarios/:id` | Exclui usuário | `ADMIN` |

- **Exemplo de Body para POST `/api/usuarios`:**
  ```json
  {
    "cNome": "Maria Oliveira",
    "cEmail": "maria@utfpr.edu.br",
    "cSenha": "senhaForte123",
    "nPerfilId": 3,
    "lAtivo": true
  }
  ```

---

### 3.4. Categorias (CRUD & Relacionamento 1:N com Transação)

| Método | Rota | Descrição | Permissão Mínima |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categorias` | Lista todas as categorias | Todos Autenticados |
| `GET` | `/api/categorias/:id` | Busca categoria por ID | Todos Autenticados |
| `POST` | `/api/categorias` | Cria nova categoria | `ADMIN`, `GERENTE` |
| `PUT` | `/api/categorias/:id` | Atualiza categoria | `ADMIN`, `GERENTE` |
| `DELETE` | `/api/categorias/:id` | Exclui categoria | `ADMIN`, `GERENTE` |

- **Exemplo de Body para POST `/api/categorias`:**
  ```json
  {
    "cNome": "Saúde & Farmácia",
    "cTipo": "DESPESA",
    "cCor": "#10B981",
    "cIcone": "bi-hospital"
  }
  ```

---

### 3.5. Tags (CRUD & Relacionamento N:N com Transação)

| Método | Rota | Descrição | Permissão Mínima |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tags` | Lista todas as tags | Todos Autenticados |
| `GET` | `/api/tags/:id` | Busca tag por ID | Todos Autenticados |
| `POST` | `/api/tags` | Cria nova tag | `ADMIN`, `GERENTE` |
| `PUT` | `/api/tags/:id` | Atualiza tag | `ADMIN`, `GERENTE` |
| `DELETE` | `/api/tags/:id` | Exclui tag | `ADMIN`, `GERENTE` |

- **Exemplo de Body para POST `/api/tags`:**
  ```json
  {
    "cNome": "Trabalho Remoto",
    "cCor": "#6366F1"
  }
  ```

---

### 3.6. Transações (CRUD, 1:N com Usuário e Categoria, N:N com Tags)

| Método | Rota | Descrição | Permissão Mínima |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/transacoes` | Lista transações com filtros (`cTipo`, `nCategoriaId`, `nTagId`) | Todos Autenticados |
| `GET` | `/api/transacoes/:id` | Detalhes da transação | Todos Autenticados (própria) |
| `POST` | `/api/transacoes` | Registra nova transação (e associa tags N:N) | Todos Autenticados |
| `PUT` | `/api/transacoes/:id` | Atualiza dados e tags N:N da transação | Todos Autenticados (própria) |
| `DELETE` | `/api/transacoes/:id` | Exclui transação | Todos Autenticados (própria) |
| `POST` | `/api/transacoes/:id/tags/:tagId` | Associa tag diretamente (Tabela Associativa N:N) | Todos Autenticados (própria) |
| `DELETE` | `/api/transacoes/:id/tags/:tagId` | Remove associação da tag (Tabela Associativa N:N) | Todos Autenticados (própria) |

- **Exemplo de Body para POST `/api/transacoes` (com associação N:N):**
  ```json
  {
    "cDescricao": "Compra de Notebook para Estudo",
    "nValor": 3499.90,
    "cTipo": "DESPESA",
    "dData": "2026-11-22T19:00:00.000Z",
    "lPago": true,
    "nCategoriaId": 6,
    "nUsuarioId": 4,
    "mTagsIds": [1, 3]
  }
  ```
- **Exemplo de Retorno com os Dados e Relacionamentos Aninhados:**
  ```json
  {
    "lSucesso": true,
    "cMensagem": "Transação criada com sucesso",
    "oDados": {
      "nId": 6,
      "cDescricao": "Compra de Notebook para Estudo",
      "nValor": 3499.9,
      "cTipo": "DESPESA",
      "lPago": true,
      "oCategoria": {
        "nId": 6,
        "cNome": "Educação & UTFPR",
        "cCor": "#06B6D4"
      },
      "oUsuario": {
        "nId": 4,
        "cNome": "Professor Convidado",
        "cEmail": "professor@email.com"
      },
      "mTags": [
        {
          "oTag": { "nId": 1, "cNome": "Essencial", "cCor": "#EF4444" }
        },
        {
          "oTag": { "nId": 3, "cNome": "UTFPR", "cCor": "#10B981" }
        }
      ]
    }
  }
  ```

---

### 3.7. Orçamentos / Metas (CRUD & 1:N com Usuário)

| Método | Rota | Descrição | Permissão Mínima |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/orcamentos` | Lista orçamentos (filtros `nMes`, `nAno`) | Todos Autenticados |
| `GET` | `/api/orcamentos/:id` | Detalhes do orçamento por ID | Todos Autenticados |
| `POST` | `/api/orcamentos` | Cria nova meta ou orçamento de gastos | Todos Autenticados |
| `PUT` | `/api/orcamentos/:id` | Atualiza orçamento | Todos Autenticados |
| `DELETE` | `/api/orcamentos/:id` | Exclui orçamento | Todos Autenticados |

- **Exemplo de Body para POST `/api/orcamentos`:**
  ```json
  {
    "cTitulo": "Limite para Alimentação em Dezembro",
    "nValorLimite": 950.00,
    "nMes": 12,
    "nAno": 2026,
    "nCategoriaId": 3,
    "nUsuarioId": 4
  }
  ```
