import { getSql, ensureSubmissionsTable } from "@/lib/db"
import * as XLSX from "xlsx"

type Row = {
  id: number
  nama: string
  instansi: string
  no_hp: string
  alamat: string
  keterangan: string | null
  created_at: string
}

function toCSV(rows: Row[]) {
  const headers = ["ID", "Nama", "Instansi", "No HP", "Alamat", "Keterangan", "Created At"]
  const escape = (val: unknown) => {
    const s = (val ?? "").toString()
    // escape quotes and wrap in quotes; use CRLF line endings
    const quoted = `"${s.replace(/"/g, '""')}"`
    return quoted
  }
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      [r.id, r.nama, r.instansi, r.no_hp, r.alamat, r.keterangan ?? "", r.created_at].map(escape).join(","),
    ),
  ]
  return lines.join("\r\n")
}

export async function GET(req: Request) {
  await ensureSubmissionsTable()

  const url = new URL(req.url)
  const format = (url.searchParams.get("format") || "csv").toLowerCase()

  const sql = getSql()
  const rows = await sql<Row[]>`
    SELECT id, nama, instansi, no_hp, alamat, keterangan, created_at
    FROM submissions
    ORDER BY created_at DESC
  `

  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, "0")
  const dd = String(now.getDate()).padStart(2, "0")

  if (format === "xlsx" || format === "excel") {
    const data = rows.map((r) => ({
      ID: r.id,
      Nama: r.nama,
      Instansi: r.instansi,
      "No HP": r.no_hp,
      Alamat: r.alamat,
      Keterangan: r.keterangan ?? "",
      "Created At": r.created_at,
    }))
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(data)
    XLSX.utils.book_append_sheet(wb, ws, "Submissions")
    const arrayBuffer = XLSX.write(wb, { type: "array", bookType: "xlsx" })
    return new Response(arrayBuffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="submissions_${yyyy}${mm}${dd}.xlsx"`,
      },
    })
  } else {
    const csv = toCSV(rows)
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="submissions_${yyyy}${mm}${dd}.csv"`,
      },
    })
  }
}
