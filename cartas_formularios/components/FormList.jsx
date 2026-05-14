import { Plus, Trash2, Play, Lock, FileText, Settings, ClipboardList, Calendar, Users } from "lucide-react"

export default function FormList({ formularios, onCrear, onEditar, onEliminar, onLlenar }) {
  return (
    <div className="p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[var(--foreground)]">Gestión de Formularios</h2>
            <p className="text-sm md:text-base text-[var(--muted-foreground)] mt-1">Administra y crea formularios personalizados para tu equipo</p>
          </div>
          <button
            onClick={onCrear}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[var(--primary)] text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span>Crear Formulario</span>
          </button>
        </div>

        {/* Grid de formularios */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {formularios.map((formulario) => (
            <div
              key={formulario.id}
              className={`relative rounded-2xl border-2 transition-all hover:shadow-lg group ${
                formulario.editable 
                  ? "border-[var(--border)] hover:border-[var(--primary)] bg-white" 
                  : "border-[var(--primary)] bg-gradient-to-br from-green-50 to-emerald-50"
              }`}
            >
              {/* Badge General */}
              {!formulario.editable && (
                <div className="absolute -top-3 left-4 px-3 py-1 bg-[var(--primary)] text-white text-xs font-semibold rounded-full flex items-center gap-1.5 shadow-sm">
                  <Lock className="w-3 h-3" />
                  <span>General</span>
                </div>
              )}
              
              <div className="p-5">
                {/* Icono y nombre */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${
                    formulario.editable 
                      ? "bg-gradient-to-br from-green-100 to-emerald-100" 
                      : "bg-[var(--primary)]"
                  }`}>
                    <ClipboardList className={`w-7 h-7 ${formulario.editable ? "text-[var(--primary)]" : "text-white"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[var(--foreground)] text-lg leading-tight">{formulario.nombre}</h3>
                    <div className="flex items-center gap-3 mt-2 text-sm text-[var(--muted-foreground)]">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {formulario.secciones.length} secciones
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {formulario.secciones.reduce((acc, s) => acc + s.preguntas.length, 0)} preguntas
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tags de secciones */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {formulario.secciones.slice(0, 3).map((seccion) => (
                    <span
                      key={seccion.id}
                      className={`px-3 py-1.5 text-xs rounded-lg font-medium truncate max-w-[140px] ${
                        formulario.editable 
                          ? "bg-[var(--muted)] text-[var(--muted-foreground)]" 
                          : "bg-white/70 text-[var(--primary)]"
                      }`}
                    >
                      {seccion.nombre}
                    </span>
                  ))}
                  {formulario.secciones.length > 3 && (
                    <span className={`px-3 py-1.5 text-xs rounded-lg font-medium ${
                      formulario.editable 
                        ? "bg-[var(--primary)] text-white" 
                        : "bg-[var(--primary)] text-white"
                    }`}>
                      +{formulario.secciones.length - 3}
                    </span>
                  )}
                </div>

                {/* Botones de acción */}
                <div className="flex gap-2">
                  <button
                    onClick={() => onLlenar(formulario)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--primary)] text-white rounded-xl hover:bg-green-700 transition-all font-medium shadow-sm hover:shadow-md"
                  >
                    <Play className="w-4 h-4" />
                    <span>Llenar</span>
                  </button>
                  
                  {formulario.editable && (
                    <>
                      <button
                        onClick={() => onEditar(formulario)}
                        className="p-2.5 text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--accent)] rounded-xl transition-colors"
                        title="Editar formulario"
                      >
                        <Settings className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => onEliminar(formulario.id)}
                        className="p-2.5 text-[var(--muted-foreground)] hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        title="Eliminar formulario"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Card para crear nuevo */}
          <button
            onClick={onCrear}
            className="min-h-[240px] rounded-2xl border-2 border-dashed border-[var(--border)] hover:border-[var(--primary)] hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 transition-all flex flex-col items-center justify-center gap-4 text-[var(--muted-foreground)] hover:text-[var(--primary)] group"
          >
            <div className="w-16 h-16 rounded-2xl border-2 border-current flex items-center justify-center group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-white transition-all">
              <Plus className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-base">Crear nuevo formulario</p>
              <p className="text-sm mt-1 opacity-70">Personaliza según tus necesidades</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
