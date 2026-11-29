export const oSwaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API REST - Sistema de Gestão Financeira UTFPR",
    version: "1.0.0",
    description:
      "Documentação oficial da API REST desenvolvida para a disciplina de Programação para Web 2 (2026). Atende a todos os requisitos de arquitetura REST, persistência relacional (1:N e N:N), autenticação JWT e controle de acesso baseado em 3 perfis de usuário (ADMIN, GERENTE e USUARIO).",
    contact: {
      name: "Equipe de Desenvolvimento UTFPR",
      email: "professor@email.com",
    },
  },
  servers: [
    {
      url: "http://localhost:3000/api",
      description: "Servidor Local de Desenvolvimento",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Insira o token JWT gerado na rota /api/auth/login",
      },
    },
    schemas: {
      RespostaPadrao: {
        type: "object",
        properties: {
          lSucesso: { type: "boolean", example: true },
          cMensagem: { type: "string", example: "Operação realizada com sucesso" },
        },
      },
      Perfil: {
        type: "object",
        properties: {
          nId: { type: "integer", example: 1 },
          cNome: { type: "string", example: "ADMIN" },
          cDescricao: { type: "string", example: "Administrador do sistema com acesso completo" },
          lAtivo: { type: "boolean", example: true },
        },
      },
      Usuario: {
        type: "object",
        properties: {
          nId: { type: "integer", example: 1 },
          cNome: { type: "string", example: "Lucas Silva" },
          cEmail: { type: "string", example: "lucas@utfpr.edu.br" },
          nPerfilId: { type: "integer", example: 1 },
          lAtivo: { type: "boolean", example: true },
        },
      },
      Categoria: {
        type: "object",
        properties: {
          nId: { type: "integer", example: 1 },
          cNome: { type: "string", example: "Alimentação" },
          cTipo: { type: "string", enum: ["RECEITA", "DESPESA"], example: "DESPESA" },
          cCor: { type: "string", example: "#F59E0B" },
          cIcone: { type: "string", example: "bi-cart4" },
        },
      },
      Tag: {
        type: "object",
        properties: {
          nId: { type: "integer", example: 1 },
          cNome: { type: "string", example: "Essencial" },
          cCor: { type: "string", example: "#EF4444" },
        },
      },
      Transacao: {
        type: "object",
        properties: {
          nId: { type: "integer", example: 1 },
          cDescricao: { type: "string", example: "Supermercado Mensal" },
          nValor: { type: "number", example: 450.5 },
          cTipo: { type: "string", enum: ["RECEITA", "DESPESA"], example: "DESPESA" },
          dData: { type: "string", format: "date-time", example: "2026-11-22T19:00:00.000Z" },
          lPago: { type: "boolean", example: true },
          nUsuarioId: { type: "integer", example: 1 },
          nCategoriaId: { type: "integer", example: 2 },
          mTagsIds: {
            type: "array",
            items: { type: "integer" },
            example: [1, 2],
            description: "IDs das tags para associação N:N",
          },
        },
      },
      Orcamento: {
        type: "object",
        properties: {
          nId: { type: "integer", example: 1 },
          cTitulo: { type: "string", example: "Meta de Alimentação" },
          nValorLimite: { type: "number", example: 800.0 },
          nMes: { type: "integer", example: 11 },
          nAno: { type: "integer", example: 2026 },
          nUsuarioId: { type: "integer", example: 1 },
          nCategoriaId: { type: "integer", nullable: true, example: 2 },
        },
      },
    },
  },
  paths: {
    "/auth/login": {
      post: {
        tags: ["Autenticação"],
        summary: "Autenticar usuário e obter token JWT",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["cEmail", "cSenha"],
                properties: {
                  cEmail: { type: "string", example: "professor@email.com" },
                  cSenha: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Autenticado com sucesso. Retorna token JWT." },
          401: { description: "Credenciais inválidas ou usuário inativo." },
        },
      },
    },
    "/auth/perfil": {
      get: {
        tags: ["Autenticação"],
        summary: "Obter perfil do usuário autenticado no token",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Dados do usuário logado" },
          401: { description: "Não autorizado" },
        },
      },
    },
    "/perfis": {
      get: {
        tags: ["Perfis"],
        summary: "Listar todos os perfis de usuário (Admin / Gerente)",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Lista de perfis" } },
      },
      post: {
        tags: ["Perfis"],
        summary: "Cadastrar novo perfil (Apenas Admin)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Perfil" },
            },
          },
        },
        responses: { 201: { description: "Perfil criado" }, 403: { description: "Acesso negado" } },
      },
    },
    "/perfis/{id}": {
      get: {
        tags: ["Perfis"],
        summary: "Buscar perfil por ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Perfil encontrado" }, 404: { description: "Não encontrado" } },
      },
      put: {
        tags: ["Perfis"],
        summary: "Atualizar perfil (Apenas Admin)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Perfil" },
            },
          },
        },
        responses: { 200: { description: "Perfil atualizado" } },
      },
      delete: {
        tags: ["Perfis"],
        summary: "Excluir perfil (Apenas Admin)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Perfil excluído" } },
      },
    },
    "/usuarios": {
      get: {
        tags: ["Usuários"],
        summary: "Listar usuários (Admin e Gerente)",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Lista de usuários" } },
      },
      post: {
        tags: ["Usuários"],
        summary: "Criar novo usuário (Admin)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["cNome", "cEmail", "cSenha", "nPerfilId"],
                properties: {
                  cNome: { type: "string", example: "Novo Usuário" },
                  cEmail: { type: "string", example: "novo@utfpr.edu.br" },
                  cSenha: { type: "string", example: "senha123" },
                  nPerfilId: { type: "integer", example: 3 },
                  lAtivo: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: { 201: { description: "Usuário criado" } },
      },
    },
    "/usuarios/{id}": {
      get: {
        tags: ["Usuários"],
        summary: "Buscar usuário por ID (ADMIN e GERENTE)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Usuário encontrado" } },
      },
      put: {
        tags: ["Usuários"],
        summary: "Atualizar usuário (Apenas ADMIN)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Usuario" },
            },
          },
        },
        responses: { 200: { description: "Usuário atualizado" } },
      },
      delete: {
        tags: ["Usuários"],
        summary: "Excluir usuário (Apenas Admin)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Usuário excluído" } },
      },
    },
    "/categorias": {
      get: {
        tags: ["Categorias"],
        summary: "Listar todas as categorias (Todos os perfis)",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Lista de categorias" } },
      },
      post: {
        tags: ["Categorias"],
        summary: "Criar categoria (Admin e Gerente)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Categoria" },
            },
          },
        },
        responses: { 201: { description: "Categoria criada" } },
      },
    },
    "/categorias/{id}": {
      get: {
        tags: ["Categorias"],
        summary: "Buscar categoria por ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Categoria encontrada" } },
      },
      put: {
        tags: ["Categorias"],
        summary: "Atualizar categoria (Admin e Gerente)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Categoria" } } },
        },
        responses: { 200: { description: "Categoria atualizada" } },
      },
      delete: {
        tags: ["Categorias"],
        summary: "Excluir categoria (Admin e Gerente)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Categoria excluída" } },
      },
    },
    "/tags": {
      get: {
        tags: ["Tags (N:N)"],
        summary: "Listar todas as tags",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Lista de tags" } },
      },
      post: {
        tags: ["Tags (N:N)"],
        summary: "Criar nova tag",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Tag" } } },
        },
        responses: { 201: { description: "Tag criada" } },
      },
    },
    "/tags/{id}": {
      get: {
        tags: ["Tags (N:N)"],
        summary: "Buscar tag por ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Tag encontrada" } },
      },
      put: {
        tags: ["Tags (N:N)"],
        summary: "Atualizar tag",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Tag" } } },
        },
        responses: { 200: { description: "Tag atualizada" } },
      },
      delete: {
        tags: ["Tags (N:N)"],
        summary: "Excluir tag",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Tag excluída" } },
      },
    },
    "/transacoes": {
      get: {
        tags: ["Transações"],
        summary: "Listar transações (com suporte a filtros e dados N:N de tags)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "cTipo", in: "query", schema: { type: "string", enum: ["RECEITA", "DESPESA"] } },
          { name: "nCategoriaId", in: "query", schema: { type: "integer" } },
          { name: "nTagId", in: "query", schema: { type: "integer" } },
          { name: "nUsuarioId", in: "query", schema: { type: "integer" } },
        ],
        responses: { 200: { description: "Lista de transações" } },
      },
      post: {
        tags: ["Transações"],
        summary: "Criar transação e associar tags (N:N)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Transacao" } } },
        },
        responses: { 201: { description: "Transação criada" } },
      },
    },
    "/transacoes/{id}": {
      get: {
        tags: ["Transações"],
        summary: "Buscar transação por ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Transação encontrada" } },
      },
      put: {
        tags: ["Transações"],
        summary: "Atualizar transação e suas tags (N:N)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Transacao" } } },
        },
        responses: { 200: { description: "Transação atualizada" } },
      },
      delete: {
        tags: ["Transações"],
        summary: "Excluir transação",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Transação excluída" } },
      },
    },
    "/transacoes/{id}/tags/{tagId}": {
      post: {
        tags: ["Transações"],
        summary: "Associar tag à transação (Tabela Associativa N:N)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "integer" } },
          { name: "tagId", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses: { 201: { description: "Associação N:N criada" } },
      },
      delete: {
        tags: ["Transações"],
        summary: "Desassociar tag da transação (Tabela Associativa N:N)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "integer" } },
          { name: "tagId", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses: { 200: { description: "Associação N:N removida" } },
      },
    },
    "/orcamentos": {
      get: {
        tags: ["Orçamentos"],
        summary: "Listar orçamentos / limites de gastos",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "nMes", in: "query", schema: { type: "integer" } },
          { name: "nAno", in: "query", schema: { type: "integer" } },
        ],
        responses: { 200: { description: "Lista de orçamentos" } },
      },
      post: {
        tags: ["Orçamentos"],
        summary: "Criar novo orçamento / meta de gasto",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Orcamento" } } },
        },
        responses: { 201: { description: "Orçamento criado" } },
      },
    },
    "/orcamentos/{id}": {
      get: {
        tags: ["Orçamentos"],
        summary: "Buscar orçamento por ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Orçamento encontrado" } },
      },
      put: {
        tags: ["Orçamentos"],
        summary: "Atualizar orçamento",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Orcamento" } } },
        },
        responses: { 200: { description: "Orçamento atualizado" } },
      },
      delete: {
        tags: ["Orçamentos"],
        summary: "Excluir orçamento",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { 200: { description: "Orçamento excluído" } },
      },
    },
  },
};
