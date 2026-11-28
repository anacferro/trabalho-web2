import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const oPrisma = new PrismaClient();

async function popularBanco() {
  console.log("Iniciando seed do banco de dados...");

  // 1. Limpar tabelas existentes
  await oPrisma.transacaoTag.deleteMany();
  await oPrisma.transacao.deleteMany();
  await oPrisma.orcamento.deleteMany();
  await oPrisma.categoria.deleteMany();
  await oPrisma.tag.deleteMany();
  await oPrisma.usuario.deleteMany();
  await oPrisma.perfil.deleteMany();

  // 2. Criar os 3 Perfis de Usuário
  const oPerfilAdmin = await oPrisma.perfil.create({
    data: {
      cNome: "ADMIN",
      cDescricao: "Administrador do sistema com acesso completo a todos os recursos e gerenciamento de usuários",
      lAtivo: true,
    },
  });

  const oPerfilGerente = await oPrisma.perfil.create({
    data: {
      cNome: "GERENTE",
      cDescricao: "Gerente operacional com permissão de gestão de dados, relatórios e categorias",
      lAtivo: true,
    },
  });

  const oPerfilUsuario = await oPrisma.perfil.create({
    data: {
      cNome: "USUARIO",
      cDescricao: "Usuário padrão com acesso e gestão exclusiva das suas próprias finanças",
      lAtivo: true,
    },
  });

  console.log("Perfis criados com sucesso: ADMIN, GERENTE, USUARIO");

  // 3. Criar Usuários com hash bcrypt
  const cSenhaPadrao = await bcrypt.hash("123456", 10);
  const cSenhaAdmin = await bcrypt.hash("admin123", 10);
  const cSenhaGerente = await bcrypt.hash("gerente123", 10);
  const cSenhaAluno = await bcrypt.hash("aluno123", 10);

  const oUsuarioAdmin = await oPrisma.usuario.create({
    data: {
      cNome: "Administrador do Sistema",
      cEmail: "admin@utfpr.edu.br",
      cSenha: cSenhaAdmin,
      nPerfilId: oPerfilAdmin.nId,
      lAtivo: true,
    },
  });

  const oUsuarioGerente = await oPrisma.usuario.create({
    data: {
      cNome: "Gerente Financeiro",
      cEmail: "gerente@utfpr.edu.br",
      cSenha: cSenhaGerente,
      nPerfilId: oPerfilGerente.nId,
      lAtivo: true,
    },
  });

  const oUsuarioAluno = await oPrisma.usuario.create({
    data: {
      cNome: "Aluno UTFPR",
      cEmail: "aluno@utfpr.edu.br",
      cSenha: cSenhaAluno,
      nPerfilId: oPerfilUsuario.nId,
      lAtivo: true,
    },
  });

  const oUsuarioProfessor = await oPrisma.usuario.create({
    data: {
      cNome: "Professor Convidado",
      cEmail: "professor@email.com",
      cSenha: cSenhaPadrao,
      nPerfilId: oPerfilUsuario.nId,
      lAtivo: true,
    },
  });

  console.log("Usuários criados com sucesso.");

  // 4. Criar Categorias
  const oCatSalario = await oPrisma.categoria.create({
    data: { cNome: "Salário & Renda", cTipo: "RECEITA", cCor: "#10B981", cIcone: "bi-cash-coin" },
  });

  const oCatInvestimentos = await oPrisma.categoria.create({
    data: { cNome: "Investimentos", cTipo: "RECEITA", cCor: "#3B82F6", cIcone: "bi-graph-up-arrow" },
  });

  const oCatAlimentacao = await oPrisma.categoria.create({
    data: { cNome: "Alimentação", cTipo: "DESPESA", cCor: "#F59E0B", cIcone: "bi-cart4" },
  });

  const oCatMoradia = await oPrisma.categoria.create({
    data: { cNome: "Moradia & Contas", cTipo: "DESPESA", cCor: "#EF4444", cIcone: "bi-house-door" },
  });

  const oCatTransporte = await oPrisma.categoria.create({
    data: { cNome: "Transporte", cTipo: "DESPESA", cCor: "#8B5CF6", cIcone: "bi-car-front" },
  });

  const oCatEducacao = await oPrisma.categoria.create({
    data: { cNome: "Educação & UTFPR", cTipo: "DESPESA", cCor: "#06B6D4", cIcone: "bi-book" },
  });

  const oCatLazer = await oPrisma.categoria.create({
    data: { cNome: "Lazer & Cultura", cTipo: "DESPESA", cCor: "#EC4899", cIcone: "bi-controller" },
  });

  console.log("Categorias criadas com sucesso.");

  // 5. Criar Tags (para relacionamento N:N)
  const oTagEssencial = await oPrisma.tag.create({
    data: { cNome: "Essencial", cCor: "#EF4444" },
  });

  const oTagRecorrente = await oPrisma.tag.create({
    data: { cNome: "Recorrente", cCor: "#3B82F6" },
  });

  const oTagUTFPR = await oPrisma.tag.create({
    data: { cNome: "UTFPR", cCor: "#10B981" },
  });

  const oTagUrgente = await oPrisma.tag.create({
    data: { cNome: "Urgente", cCor: "#DC2626" },
  });

  const oTagCartao = await oPrisma.tag.create({
    data: { cNome: "Cartão de Crédito", cCor: "#8B5CF6" },
  });

  const oTagLazer = await oPrisma.tag.create({
    data: { cNome: "Lazer", cCor: "#F59E0B" },
  });

  console.log("Tags criadas com sucesso.");

  // 6. Criar Transações e Associar Tags (N:N)
  const oTransacao1 = await oPrisma.transacao.create({
    data: {
      cDescricao: "Bolsa de Estudos / Estágio",
      nValor: 2500.0,
      cTipo: "RECEITA",
      lPago: true,
      nUsuarioId: oUsuarioProfessor.nId,
      nCategoriaId: oCatSalario.nId,
      dData: new Date(),
    },
  });

  const oTransacao2 = await oPrisma.transacao.create({
    data: {
      cDescricao: "Aluguel e Condomínio",
      nValor: 1100.0,
      cTipo: "DESPESA",
      lPago: true,
      nUsuarioId: oUsuarioProfessor.nId,
      nCategoriaId: oCatMoradia.nId,
      dData: new Date(),
    },
  });

  const oTransacao3 = await oPrisma.transacao.create({
    data: {
      cDescricao: "Livros Técnicos Web 2",
      nValor: 180.5,
      cTipo: "DESPESA",
      lPago: true,
      nUsuarioId: oUsuarioProfessor.nId,
      nCategoriaId: oCatEducacao.nId,
      dData: new Date(),
    },
  });

  const oTransacao4 = await oPrisma.transacao.create({
    data: {
      cDescricao: "Supermercado Mensal",
      nValor: 540.3,
      cTipo: "DESPESA",
      lPago: true,
      nUsuarioId: oUsuarioProfessor.nId,
      nCategoriaId: oCatAlimentacao.nId,
      dData: new Date(),
    },
  });

  const oTransacao5 = await oPrisma.transacao.create({
    data: {
      cDescricao: "Cinema e Lanche Fim de Semana",
      nValor: 95.0,
      cTipo: "DESPESA",
      lPago: true,
      nUsuarioId: oUsuarioProfessor.nId,
      nCategoriaId: oCatLazer.nId,
      dData: new Date(),
    },
  });

  // Associação N:N entre Transação e Tag
  await oPrisma.transacaoTag.createMany({
    data: [
      { nTransacaoId: oTransacao1.nId, nTagId: oTagRecorrente.nId },
      { nTransacaoId: oTransacao2.nId, nTagId: oTagEssencial.nId },
      { nTransacaoId: oTransacao2.nId, nTagId: oTagRecorrente.nId },
      { nTransacaoId: oTransacao3.nId, nTagId: oTagUTFPR.nId },
      { nTransacaoId: oTransacao3.nId, nTagId: oTagCartao.nId },
      { nTransacaoId: oTransacao4.nId, nTagId: oTagEssencial.nId },
      { nTransacaoId: oTransacao4.nId, nTagId: oTagCartao.nId },
      { nTransacaoId: oTransacao5.nId, nTagId: oTagLazer.nId },
    ],
  });

  console.log("Transações e associações N:N criadas com sucesso.");

  // 7. Criar Orçamentos
  const nMesAtual = new Date().getMonth() + 1;
  const nAnoAtual = new Date().getFullYear();

  await oPrisma.orcamento.createMany({
    data: [
      {
        cTitulo: "Limite para Alimentação",
        nValorLimite: 800.0,
        nMes: nMesAtual,
        nAno: nAnoAtual,
        nUsuarioId: oUsuarioProfessor.nId,
        nCategoriaId: oCatAlimentacao.nId,
      },
      {
        cTitulo: "Limite para Lazer",
        nValorLimite: 300.0,
        nMes: nMesAtual,
        nAno: nAnoAtual,
        nUsuarioId: oUsuarioProfessor.nId,
        nCategoriaId: oCatLazer.nId,
      },
      {
        cTitulo: "Meta de Educação e Livros",
        nValorLimite: 400.0,
        nMes: nMesAtual,
        nAno: nAnoAtual,
        nUsuarioId: oUsuarioProfessor.nId,
        nCategoriaId: oCatEducacao.nId,
      },
    ],
  });

  console.log("Orçamentos criados com sucesso.");
  console.log("Seed finalizado com êxito!");
}

popularBanco()
  .catch((oErro) => {
    console.error("Erro no seed:", oErro);
    process.exit(1);
  })
  .finally(async () => {
    await oPrisma.$disconnect();
  });
