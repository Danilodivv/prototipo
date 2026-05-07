"use client"

import { useState } from "react"
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  EyeOff,
  Copy,
  X,
  Type,
  AlignLeft,
  Calendar,
  CheckCircle,
  ListChecks,
  Info,
  AlertTriangle,
  Shield,
  ClipboardList,
  FileText,
  HelpCircle,
  Asterisk,
  GripVertical
} from "lucide-react"

const TIPOS_PREGUNTA = [
  { value: "input", label: "Texto corto", icon: Type, description: "Para respuestas breves de una línea" },
  { value: "textarea", label: "Texto largo", icon: AlignLeft, description: "Para respuestas extensas" },
  { value: "date", label: "Fecha", icon: Calendar, description: "Selector de fecha" },
  { value: "si-no-na", label: "Sí / No / N/A", icon: CheckCircle, description: "Opciones de verificación" },
  { value: "checkbox", label: "Selección múltiple", icon: ListChecks, description: "Múltiples opciones" },
]

const ICONOS_SECCION = {
  "Información General": Info,
  "Identificación de Peligros": AlertTriangle,
  "Equipos de Protección": Shield,
  "default": ClipboardList
}

export default function FormEditor({ formulario, formularioGeneral, onGuardar, onCancelar }) {
  const [form, setForm] = useState(formulario)
  const [seccionExpandida, setSeccionExpandida] = useState(null)
  const [modalSeccionGeneral, setModalSeccionGeneral] = useState(false)
  const [preguntaEditando, setPreguntaEditando] = useState(null)

  const actualizarNombre = (nombre) => {
    setForm({ ...form, nombre })
  }

  const agregarSeccionNueva = () => {
    const nuevaSeccion = {
      id: `sec-${Date.now()}`,
      nombre: "Nueva Sección",
      habilitada: true,
      preguntas: []
    }
    setForm({ ...form, secciones: [...form.secciones, nuevaSeccion] })
    setSeccionExpandida(nuevaSeccion.id)
  }

  const copiarSeccionGeneral = (seccion) => {
    const seccionCopia = {
      ...seccion,
      id: `sec-${Date.now()}`,
      preguntas: seccion.preguntas.map(p => ({ 
        ...p, 
        id: `p-${Date.now()}-${Math.random()}`,
        obligatorio: p.obligatorio || false,
        placeholder: p.placeholder || ""
      }))
    }
    setForm({ ...form, secciones: [...form.secciones, seccionCopia] })
    setModalSeccionGeneral(false)
    setSeccionExpandida(seccionCopia.id)
  }

  const actualizarSeccion = (seccionId, campo, valor) => {
    setForm({
      ...form,
      secciones: form.secciones.map(s => 
        s.id === seccionId ? { ...s, [campo]: valor } : s
      )
    })
  }

  const eliminarSeccion = (seccionId) => {
    setForm({
      ...form,
      secciones: form.secciones.filter(s => s.id !== seccionId)
    })
  }

  const agregarPregunta = (seccionId) => {
    const nuevaPregunta = {
      id: `p-${Date.now()}`,
      texto: "",
      tipo: "input",
      habilitada: true,
      obligatorio: false,
      placeholder: ""
    }
    setForm({
      ...form,
      secciones: form.secciones.map(s => 
        s.id === seccionId 
          ? { ...s, preguntas: [...s.preguntas, nuevaPregunta] }
          : s
      )
    })
    setPreguntaEditando({ seccionId, preguntaId: nuevaPregunta.id })
  }

  const actualizarPregunta = (seccionId, preguntaId, campo, valor) => {
    setForm({
      ...form,
      secciones: form.secciones.map(s => 
        s.id === seccionId 
          ? { 
              ...s, 
              preguntas: s.preguntas.map(p => 
                p.id === preguntaId ? { ...p, [campo]: valor } : p
              )
            }
          : s
      )
    })
  }

  const eliminarPregunta = (seccionId, preguntaId) => {
    setForm({
      ...form,
      secciones: form.secciones.map(s => 
        s.id === seccionId 
          ? { ...s, preguntas: s.preguntas.filter(p => p.id !== preguntaId) }
          : s
      )
    })
    if (preguntaEditando?.preguntaId === preguntaId) {
      setPreguntaEditando(null)
    }
  }

  const moverSeccion = (index, direccion) => {
    const nuevasSecciones = [...form.secciones]
    const nuevoIndex = index + direccion
    if (nuevoIndex < 0 || nuevoIndex >= nuevasSecciones.length) return
    
    const [seccion] = nuevasSecciones.splice(index, 1)
    nuevasSecciones.splice(nuevoIndex, 0, seccion)
    setForm({ ...form, secciones: nuevasSecciones })
  }

  const getIconoSeccion = (nombre) => {
    return ICONOS_SECCION[nombre] || ICONOS_SECCION.default
  }

  const getTipoPregunta = (tipo) => {
    return TIPOS_PREGUNTA.find(t => t.value === tipo) || TIPOS_PREGUNTA[0]
  }

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-6">
          <button
            onClick={onCancelar}
            className="inline-flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors self-start"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver a la lista</span>
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => actualizarNombre(e.target.value)}
                className="text-xl md:text-2xl font-bold text-[var(--foreground)] bg-transparent border-b-2 border-transparent hover:border-[var(--border)] focus:border-[var(--primary)] outline-none w-full transition-colors"
                placeholder="Nombre del formulario"
              />
            </div>
            <button
              onClick={() => onGuardar(form)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[var(--primary)] text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-sm"
            >
              <Save className="w-5 h-5" />
              <span>Guardar</span>
            </button>
          </div>
        </div>

        {/* Botones de agregar sección */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <button
            onClick={agregarSeccionNueva}
            className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 text-[var(--primary)] rounded-xl hover:border-[var(--primary)] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-[var(--primary)] text-white rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold">Nueva Sección</p>
              <p className="text-sm text-green-600">Crear desde cero</p>
            </div>
          </button>
          <button
            onClick={() => setModalSeccionGeneral(true)}
            className="flex items-center gap-3 p-4 bg-white border-2 border-[var(--border)] text-[var(--foreground)] rounded-xl hover:border-[var(--primary)] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 bg-[var(--accent)] text-[var(--primary)] rounded-lg flex items-center justify-center">
              <Copy className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold">Usar Sección Existente</p>
              <p className="text-sm text-[var(--muted-foreground)]">Copiar del formulario general</p>
            </div>
          </button>
        </div>

        {/* Lista de secciones */}
        <div className="space-y-4">
          {form.secciones.length === 0 && (
            <div className="text-center py-16 border-2 border-dashed border-[var(--border)] rounded-xl bg-gray-50/50">
              <div className="w-16 h-16 bg-[var(--muted)] rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-[var(--muted-foreground)]" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">Sin secciones</h3>
              <p className="text-[var(--muted-foreground)] max-w-sm mx-auto">
                Comienza agregando una nueva sección o copia una del formulario general.
              </p>
            </div>
          )}
          
          {form.secciones.map((seccion, index) => {
            const IconoSeccion = getIconoSeccion(seccion.nombre)
            return (
              <div
                key={seccion.id}
                className={`border-2 rounded-xl transition-all overflow-hidden ${
                  seccion.habilitada 
                    ? "border-[var(--border)] bg-white" 
                    : "border-gray-200 bg-gray-50 opacity-70"
                }`}
              >
                {/* Header de sección */}
                <div className="p-3 md:p-4 flex items-center gap-2 md:gap-3 bg-gradient-to-r from-gray-50 to-white">
                  <div className="flex flex-col">
                    <button
                      onClick={() => moverSeccion(index, -1)}
                      disabled={index === 0}
                      className="p-0.5 md:p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] disabled:opacity-30 transition-colors"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moverSeccion(index, 1)}
                      disabled={index === form.secciones.length - 1}
                      className="p-0.5 md:p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] disabled:opacity-30 transition-colors"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    seccion.habilitada ? "bg-[var(--primary)] text-white" : "bg-gray-300 text-gray-500"
                  }`}>
                    <IconoSeccion className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <input
                      type="text"
                      value={seccion.nombre}
                      onChange={(e) => actualizarSeccion(seccion.id, "nombre", e.target.value)}
                      className="font-semibold text-[var(--foreground)] bg-transparent border-b border-transparent hover:border-[var(--border)] focus:border-[var(--primary)] outline-none w-full text-sm md:text-base"
                      placeholder="Nombre de la sección"
                    />
                    <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                      {seccion.preguntas.length} {seccion.preguntas.length === 1 ? "pregunta" : "preguntas"}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => actualizarSeccion(seccion.id, "habilitada", !seccion.habilitada)}
                      className={`p-2 rounded-lg transition-colors ${
                        seccion.habilitada 
                          ? "text-[var(--primary)] hover:bg-[var(--accent)]" 
                          : "text-gray-400 hover:bg-gray-200"
                      }`}
                      title={seccion.habilitada ? "Ocultar sección" : "Mostrar sección"}
                    >
                      {seccion.habilitada ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                    
                    <button
                      onClick={() => setSeccionExpandida(seccionExpandida === seccion.id ? null : seccion.id)}
                      className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                    >
                      <ChevronDown className={`w-5 h-5 transition-transform ${seccionExpandida === seccion.id ? "rotate-180" : ""}`} />
                    </button>
                    
                    <button
                      onClick={() => eliminarSeccion(seccion.id)}
                      className="p-2 text-[var(--muted-foreground)] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Contenido expandido */}
                {seccionExpandida === seccion.id && (
                  <div className="border-t border-[var(--border)] p-3 md:p-4 bg-gray-50/30">
                    <div className="space-y-3">
                      {seccion.preguntas.length === 0 && (
                        <p className="text-center text-[var(--muted-foreground)] py-6 text-sm">
                          No hay preguntas en esta sección. Agrega una nueva.
                        </p>
                      )}
                      
                      {seccion.preguntas.map((pregunta) => {
                        const tipoPregunta = getTipoPregunta(pregunta.tipo)
                        const TipoIcon = tipoPregunta.icon
                        const estaEditando = preguntaEditando?.seccionId === seccion.id && preguntaEditando?.preguntaId === pregunta.id
                        
                        return (
                          <div
                            key={pregunta.id}
                            className={`rounded-xl border-2 transition-all ${
                              estaEditando 
                                ? "border-[var(--primary)] bg-white shadow-lg" 
                                : "border-[var(--border)] bg-white hover:border-green-200"
                            } ${!pregunta.habilitada && "opacity-50"}`}
                          >
                            {/* Vista compacta de pregunta */}
                            {!estaEditando && (
                              <div 
                                className="p-3 md:p-4 flex items-center gap-3 cursor-pointer"
                                onClick={() => setPreguntaEditando({ seccionId: seccion.id, preguntaId: pregunta.id })}
                              >
                                <div className="w-8 h-8 bg-[var(--accent)] rounded-lg flex items-center justify-center flex-shrink-0">
                                  <TipoIcon className="w-4 h-4 text-[var(--primary)]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-[var(--foreground)] truncate text-sm md:text-base">
                                    {pregunta.texto || <span className="text-[var(--muted-foreground)] italic">Sin título</span>}
                                  </p>
                                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                                    <span className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-0.5 rounded">
                                      {tipoPregunta.label}
                                    </span>
                                    {pregunta.obligatorio && (
                                      <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded flex items-center gap-1">
                                        <Asterisk className="w-3 h-3" />
                                        Obligatorio
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      actualizarPregunta(seccion.id, pregunta.id, "habilitada", !pregunta.habilitada)
                                    }}
                                    className={`p-2 rounded-lg transition-colors ${
                                      pregunta.habilitada 
                                        ? "text-[var(--primary)] hover:bg-[var(--accent)]" 
                                        : "text-gray-400 hover:bg-gray-200"
                                    }`}
                                  >
                                    {pregunta.habilitada ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      eliminarPregunta(seccion.id, pregunta.id)
                                    }}
                                    className="p-2 text-[var(--muted-foreground)] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* Vista expandida de edición */}
                            {estaEditando && (
                              <div className="p-4 md:p-5">
                                <div className="flex items-center justify-between mb-4">
                                  <h4 className="font-semibold text-[var(--foreground)] flex items-center gap-2">
                                    <TipoIcon className="w-5 h-5 text-[var(--primary)]" />
                                    Editar Pregunta
                                  </h4>
                                  <button
                                    onClick={() => setPreguntaEditando(null)}
                                    className="p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
                                  >
                                    <X className="w-5 h-5" />
                                  </button>
                                </div>

                                <div className="space-y-4">
                                  {/* Título de la pregunta */}
                                  <div>
                                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                                      Título de la pregunta
                                    </label>
                                    <input
                                      type="text"
                                      value={pregunta.texto}
                                      onChange={(e) => actualizarPregunta(seccion.id, pregunta.id, "texto", e.target.value)}
                                      className="w-full px-4 py-2.5 bg-[var(--muted)] border-2 border-transparent rounded-xl text-[var(--foreground)] focus:border-[var(--primary)] focus:bg-white outline-none transition-all"
                                      placeholder="Escribe aquí la pregunta..."
                                      autoFocus
                                    />
                                  </div>

                                  {/* Tipo de respuesta */}
                                  <div>
                                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                                      Tipo de respuesta
                                    </label>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                      {TIPOS_PREGUNTA.map((tipo) => {
                                        const Icon = tipo.icon
                                        const seleccionado = pregunta.tipo === tipo.value
                                        return (
                                          <button
                                            key={tipo.value}
                                            onClick={() => actualizarPregunta(seccion.id, pregunta.id, "tipo", tipo.value)}
                                            className={`p-3 rounded-xl border-2 text-left transition-all ${
                                              seleccionado 
                                                ? "border-[var(--primary)] bg-[var(--secondary)]" 
                                                : "border-[var(--border)] hover:border-green-200 hover:bg-gray-50"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2">
                                              <Icon className={`w-4 h-4 ${seleccionado ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"}`} />
                                              <span className={`text-sm font-medium ${seleccionado ? "text-[var(--primary)]" : "text-[var(--foreground)]"}`}>
                                                {tipo.label}
                                              </span>
                                            </div>
                                          </button>
                                        )
                                      })}
                                    </div>
                                  </div>

                                  {/* Placeholder */}
                                  {(pregunta.tipo === "input" || pregunta.tipo === "textarea") && (
                                    <div>
                                      <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                                        Texto de ayuda (placeholder)
                                      </label>
                                      <input
                                        type="text"
                                        value={pregunta.placeholder || ""}
                                        onChange={(e) => actualizarPregunta(seccion.id, pregunta.id, "placeholder", e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[var(--muted)] border-2 border-transparent rounded-xl text-[var(--foreground)] focus:border-[var(--primary)] focus:bg-white outline-none transition-all"
                                        placeholder="Ej: Escribe tu respuesta aquí..."
                                      />
                                    </div>
                                  )}

                                  {/* Opciones de checkbox */}
                                  {pregunta.tipo === "checkbox" && (
                                    <div>
                                      <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                                        Opciones (separadas por coma)
                                      </label>
                                      <input
                                        type="text"
                                        value={(pregunta.opciones || []).join(", ")}
                                        onChange={(e) => actualizarPregunta(seccion.id, pregunta.id, "opciones", e.target.value.split(",").map(o => o.trim()).filter(o => o))}
                                        className="w-full px-4 py-2.5 bg-[var(--muted)] border-2 border-transparent rounded-xl text-[var(--foreground)] focus:border-[var(--primary)] focus:bg-white outline-none transition-all"
                                        placeholder="Opción 1, Opción 2, Opción 3..."
                                      />
                                    </div>
                                  )}

                                  {/* Configuración adicional */}
                                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--border)]">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type="checkbox"
                                        checked={pregunta.obligatorio || false}
                                        onChange={(e) => actualizarPregunta(seccion.id, pregunta.id, "obligatorio", e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                                      />
                                      <span className="text-sm text-[var(--foreground)]">Campo obligatorio</span>
                                    </label>
                                    
                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type="checkbox"
                                        checked={pregunta.habilitada}
                                        onChange={(e) => actualizarPregunta(seccion.id, pregunta.id, "habilitada", e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                                      />
                                      <span className="text-sm text-[var(--foreground)]">Visible en formulario</span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                    
                    <button
                      onClick={() => agregarPregunta(seccion.id)}
                      className="mt-4 w-full py-3 border-2 border-dashed border-[var(--border)] rounded-xl text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] hover:bg-[var(--secondary)] transition-all flex items-center justify-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      <span className="font-medium">Agregar Pregunta</span>
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Modal para seleccionar sección del general */}
        {modalSeccionGeneral && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-hidden shadow-2xl">
              <div className="p-4 md:p-5 border-b border-[var(--border)] bg-gradient-to-r from-green-50 to-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--foreground)]">Secciones Disponibles</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mt-0.5">Selecciona una sección del formulario general</p>
                  </div>
                  <button
                    onClick={() => setModalSeccionGeneral(false)}
                    className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-4 md:p-5 space-y-3 overflow-y-auto max-h-[65vh]">
                {formularioGeneral.secciones.map((seccion) => {
                  const IconoSeccion = getIconoSeccion(seccion.nombre)
                  return (
                    <button
                      key={seccion.id}
                      onClick={() => copiarSeccionGeneral(seccion)}
                      className="w-full p-4 text-left bg-white border-2 border-[var(--border)] rounded-xl hover:border-[var(--primary)] hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[var(--accent)] group-hover:bg-[var(--primary)] rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                          <IconoSeccion className="w-6 h-6 text-[var(--primary)] group-hover:text-white transition-colors" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                            {seccion.nombre}
                          </h4>
                          <p className="text-sm text-[var(--muted-foreground)] mt-1">
                            {seccion.preguntas.length} {seccion.preguntas.length === 1 ? "pregunta" : "preguntas"} incluidas
                          </p>
                          <div className="mt-3 space-y-1.5">
                            {seccion.preguntas.slice(0, 3).map((p) => {
                              const TipIcon = getTipoPregunta(p.tipo).icon
                              return (
                                <div key={p.id} className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                                  <TipIcon className="w-3.5 h-3.5 flex-shrink-0" />
                                  <span className="truncate">{p.texto}</span>
                                </div>
                              )
                            })}
                            {seccion.preguntas.length > 3 && (
                              <p className="text-xs text-[var(--primary)] font-medium">
                                +{seccion.preguntas.length - 3} preguntas más...
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronDown className="w-5 h-5 text-[var(--muted-foreground)] group-hover:text-[var(--primary)] -rotate-90 transition-colors" />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
