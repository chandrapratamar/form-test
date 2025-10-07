import AdminTable from "@/components/admin-table"
import Link from "next/link"

export default function AdminPage() {
  return (
    <main className="min-h-dvh w-full">
      <header className="w-full border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-balance">Admin Dashboard</h1>
          <nav className="flex items-center gap-4">
            <Link href="/" className="underline hover:no-underline">
              Form
            </Link>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <AdminTable />
      </section>
    </main>
  )
}
