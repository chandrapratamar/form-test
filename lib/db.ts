import { neon } from "@neondatabase/serverless"

let _sql: ReturnType<typeof neon> | null = null
let _ensurePromise: Promise<void> | null = null

export function getSql() {
  if (!_sql) {
    const url = process.env.DATABASE_URL
    if (!url) {
      throw new Error("DATABASE_URL is not set")
    }
    _sql = neon(url)
  }
  return _sql
}

export async function ensureSubmissionsTable() {
  if (_ensurePromise) return _ensurePromise
  const sql = getSql()
  _ensurePromise = (async () => {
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
  })()
  return _ensurePromise
}
