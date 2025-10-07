"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Status = { type: "idle" | "loading" | "success" | "error"; message?: string }

export default function FormSubmission() {
  const [nama, setNama] = useState("")
  const [instansi, setInstansi] = useState("")
  const [noHp, setNoHp] = useState("")
  const [alamat, setAlamat] = useState("")
  const [keterangan, setKeterangan] = useState("")
  const [status, setStatus] = useState<Status>({ type: "idle" })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus({ type: "loading" })
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama,
          instansi,
          no_hp: noHp,
          alamat,
          keterangan,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err?.error || "Gagal mengirim data.")
      }
      // reset form
      setNama("")
      setInstansi("")
      setNoHp("")
      setAlamat("")
      setKeterangan("")
      setStatus({ type: "success", message: "Data berhasil dikirim." })
    } catch (err: any) {
      setStatus({ type: "error", message: err?.message || "Terjadi kesalahan." })
    }
  }

  return (
    <Card className="max-w-xl w-full">
      <CardHeader>
        <CardTitle className="text-balance">Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="nama">Nama</Label>
            <Input id="nama" value={nama} onChange={(e) => setNama(e.target.value)} required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="instansi">Instansi</Label>
            <Input id="instansi" value={instansi} onChange={(e) => setInstansi(e.target.value)} required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="nohp">No HP</Label>
            <Input id="nohp" value={noHp} onChange={(e) => setNoHp(e.target.value)} required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="alamat">Alamat</Label>
            <Textarea id="alamat" value={alamat} onChange={(e) => setAlamat(e.target.value)} required rows={3} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="keterangan">Keterangan</Label>
            <Textarea id="keterangan" value={keterangan} onChange={(e) => setKeterangan(e.target.value)} rows={3} />
          </div>
          <CardFooter className="p-0">
            <Button type="submit" disabled={status.type === "loading"}>
              {status.type === "loading" ? "Mengirim..." : "Kirim"}
            </Button>
          </CardFooter>
        </form>
        {status.type === "success" && <p className="mt-4 text-sm text-green-600">Data berhasil dikirim.</p>}
        {status.type === "error" && <p className="mt-4 text-sm text-red-600">{status.message}</p>}
      </CardContent>
    </Card>
  )
}
