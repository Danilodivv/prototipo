import { FileText } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-white border-b border-[var(--border)] px-4 md:px-6 lg:px-8 py-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[var(--primary)] rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-[var(--foreground)]">Análisis De Trabajo Seguro</h1>
          <p className="text-sm text-[var(--muted-foreground)]">ATS / Formularios</p>
        </div>
      </div>
    </header>
  )
}
