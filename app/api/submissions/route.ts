import { getSql, ensureSubmissionsTable } from "@/lib/db"

type SubmissionRow = {
  id: number
  nama: string
  instansi: string
  no_hp: string
  alamat: string
  keterangan: string | null
  created_at: string
}

export async function GET() {
  await ensureSubmissionsTable()
  const sql = getSql()
  const rows = await sql<SubmissionRow[]>`
    SELECT id, nama, instansi, no_hp, alamat, keterangan, created_at
    FROM submissions
    ORDER BY created_at DESC
  `
  return Response.json({ data: rows })
}

export async function POST(req: Request) {
  await ensureSubmissionsTable()
  const sql = getSql()
  const body = await req.json().catch(() => ({}) as any)

  const nama = (body?.nama ?? "").toString().trim()
  const instansi = (body?.instansi ?? "").toString().trim()
  const no_hp = (body?.no_hp ?? "").toString().trim()
  const alamat = (body?.alamat ?? "").toString().trim()
  const keterangan = (body?.keterangan ?? "").toString().trim()

  if (!nama || !instansi || !no_hp || !alamat) {
    return new Response(JSON.stringify({ error: "Harap lengkapi semua field wajib." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    })
  }

  const inserted = await sql<SubmissionRow[]>`
    INSERT INTO submissions (nama, instansi, no_hp, alamat, keterangan)
    VALUES (${nama}, ${instansi}, ${no_hp}, ${alamat}, ${keterangan || null})
    RETURNING id, nama, instansi, no_hp, alamat, keterangan, created_at
  `
  return Response.json({ data: inserted[0] }, { status: 201 })
}
