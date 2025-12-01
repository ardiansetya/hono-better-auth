import { defineConfig } from "drizzle-kit";

export default defineConfig({
  output: "./src/db/migrations",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    connectionString: process.env.DATABASE_URL!,
  },
  Casing: "snake_case",
});
