import "dotenv/config";
import { PrismaClient } from "@prisma/client";

// Uma instância compartilhada pelos adapters Prisma.
export const prisma = new PrismaClient();
