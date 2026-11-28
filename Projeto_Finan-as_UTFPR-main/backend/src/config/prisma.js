import { PrismaClient } from "@prisma/client";

class PrismaServico {
  static oInstancia = null;

  static obterInstancia() {
    if (!PrismaServico.oInstancia) {
      PrismaServico.oInstancia = new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
      });
    }
    return PrismaServico.oInstancia;
  }
}

export const oPrisma = PrismaServico.obterInstancia();
