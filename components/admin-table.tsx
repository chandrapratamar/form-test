"use client"

import useSWR from "swr"
import { Button } from "@/components/ui/button"

type Submission = {
  id: number
  nama: string
  instansi: string
  no_hp: string
  alamat: string
  keterangan: string | null
  created_at: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function AdminTable() {
  const { data, error, isLoading, mutate } = useSWR<{ data: Submission[] }>("/api/submissions", fetcher, {
    revalidateOnFocus: true,
  })

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-balance">Data Submissions</h2>
        <div className="flex items-center gap-2">
          <a href="/api/submissions/export?format=csv">
            <Button variant="secondary">Export CSV</Button>
          </a>
          <a href="/api/submissions/export?format=xlsx">
            <Button>Export Excel</Button>
          </a>
          <Button variant="outline" onClick={() => mutate()}>
            Refresh
          </Button>
        </div>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Memuat data...</p>}
      {error && <p className="text-sm text-destructive">Gagal memuat data.</p>}

      {!!data?.data?.length && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-border rounded-md">
            <thead className="bg-secondary">
              <tr>
                <th className="text-left p-3">ID</th>
                <th className="text-left p-3">Nama</th>
                <th className="text-left p-3">Instansi</th>
                <th className="text-left p-3">No HP</th>
                <th className="text-left p-3">Alamat</th>
                <th className="text-left p-3">Keterangan</th>
                <th className="text-left p-3">Created At</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="p-3">{row.id}</td>
                  <td className="p-3">{row.nama}</td>
                  <td className="p-3">{row.instansi}</td>
                  <td className="p-3">{row.no_hp}</td>
                  <td className="p-3 whitespace-pre-wrap">{row.alamat}</td>
                  <td className="p-3 whitespace-pre-wrap">{row.keterangan}</td>
                  <td className="p-3">{new Date(row.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data?.data?.length === 0 && <p className="text-sm text-muted-foreground">Belum ada data.</p>}
    </div>
  )
}
