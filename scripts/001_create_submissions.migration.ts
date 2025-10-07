// Run this from the Scripts panel to set up your database.
import { neon } from "@neondatabase/serverless"

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set")
  }
  const sql = neon(process.env.DATABASE_URL)

  console.log("[v0] Applying migration: create table submissions")

  await sql`
    CREATE TABLE IF NOT EXISTS submissions (
      id BIGSERIAL PRIMARY KEY,
      nama TEXT NOT NULL,
      instansi TEXT NOT NULL,
      no_hp TEXT NOT NULL,
      alamat TEXT NOT NULL,
      keterangan TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `

  console.log("[v0] Migration complete")
}

main().catch((err) => {
  console.error("[v0] Migration failed:", err)
  process.exit(1)
})
