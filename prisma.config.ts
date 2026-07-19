// prisma.config.ts
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env["DATABASE_URL"]!, // El ! le dice a TS que existe
  },
  migrations: {
    path: "prisma/migrations",
  },
});