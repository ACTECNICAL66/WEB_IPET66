import { defineConfig } from "drizzle-kit";
import { config } from "dotenv";
config({ path: ".env.local" });
if (!process.env.DATABASE_URL) throw new Error("Definí DATABASE_URL en .env.local antes de ejecutar drizzle-kit");
export default defineConfig({ dialect: "postgresql", schema: "./src/db/schema.ts", dbCredentials: { url: process.env.DATABASE_URL } });
