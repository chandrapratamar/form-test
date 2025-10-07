import FormSubmission from "@/components/form-submission"
import Link from "next/link"

export default function Page() {
  return (
    <main className="min-h-dvh w-full flex flex-col items-center">
      <header className="w-full border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-balance">Input Data</h1>
          <nav>
            <Link href="/admin" className="underline hover:no-underline">
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <section className="w-full max-w-5xl mx-auto px-4 py-8">
        <FormSubmission />
      </section>
    </main>
  )
}
