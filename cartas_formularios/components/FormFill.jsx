"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Check, ChevronLeft } from "lucide-react"

export default function FormFill({ formulario, onVolver }) {
  const seccionesHabilitadas = formulario.secciones.filter(s => s.habilitada)
  const [pasoActual, setPasoActual] = useState(0)
  const [respuestas, setRespuestas] = useState({})

  const seccionActual = seccionesHabilitadas[pasoActual]
  const preguntasHabilitadas = seccionActual?.preguntas.filter(p => p.habilitada) || []
  const esUltimoPaso = pasoActual === seccionesHabilitadas.length - 1
  const esPrimerPaso = pasoActual === 0

  const actualizarRespuesta = (preguntaId, valor) => {
    setRespuestas({ ...respuestas, [preguntaId]: valor })
  }

  const actualizarCheckbox = (preguntaId, opcion, checked) => {
    const actuales = respuestas[preguntaId] || []
    if (checked) {
      actualizarRespuesta(preguntaId, [...actuales, opcion])
    } else {
      actualizarRespuesta(preguntaId, actuales.filter(o => o !== opcion))
    }
  }

  const siguiente = () => {
    if (!esUltimoPaso) {
      setPasoActual(pasoActual + 1)
    }
  }

  const anterior = () => {
    if (!esPrimerPaso) {
      setPasoActual(pasoActual - 1)
    }
  }

  const enviar = () => {
    console.log("Respuestas enviadas:", respuestas)
    alert("Formulario enviado correctamente!")
    onVolver()
  }

  const renderPregunta = (pregunta) => {
    switch (pregunta.tipo) {
      case "input":
        return (
          <input
            type="text"
            value={respuestas[pregunta.id] || ""}
            onChange={(e) => actualizarRespuesta(pregunta.id, e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[var(--border)] rounded-xl text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] outline-none transition-all"
            placeholder="Escribe tu respuesta..."
          />
        )
      case "textarea":
        return (
          <textarea
            value={respuestas[pregunta.id] || ""}
            onChange={(e) => actualizarRespuesta(pregunta.id, e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-white border-2 border-[var(--border)] rounded-xl text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] outline-none transition-all resize-none"
            placeholder="Escribe tu respuesta..."
          />
        )
      case "date":
        return (
          <input
            type="date"
            value={respuestas[pregunta.id] || ""}
            onChange={(e) => actualizarRespuesta(pregunta.id, e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[var(--border)] rounded-xl text-[var(--foreground)] focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] outline-none transition-all"
          />
        )
      case "si-no-na":
        return (
          <div className="flex flex-wrap gap-3">
            {["Sí", "No", "N/A"].map((opcion) => (
              <button
                key={opcion}
                onClick={() => actualizarRespuesta(pregunta.id, opcion)}
                className={`flex-1 min-w-[80px] px-6 py-3 rounded-xl font-medium transition-all ${
                  respuestas[pregunta.id] === opcion
                    ? "bg-[var(--primary)] text-white shadow-lg"
                    : "bg-white border-2 border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]"
                }`}
              >
                {opcion}
              </button>
            ))}
          </div>
        )
      case "checkbox":
        return (
          <div className="space-y-3">
            {(pregunta.opciones || []).map((opcion) => {
              const seleccionado = (respuestas[pregunta.id] || []).includes(opcion)
              return (
                <label
                  key={opcion}
                  className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${
                    seleccionado
                      ? "bg-[var(--accent)] border-2 border-[var(--primary)]"
                      : "bg-white border-2 border-[var(--border)] hover:border-[var(--primary)]"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                      seleccionado
                        ? "bg-[var(--primary)] border-[var(--primary)]"
                        : "border-[var(--border)]"
                    }`}
                  >
                    {seleccionado && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <input
                    type="checkbox"
                    checked={seleccionado}
                    onChange={(e) => actualizarCheckbox(pregunta.id, opcion, e.target.checked)}
                    className="sr-only"
                  />
                  <span className="text-[var(--foreground)] font-medium">{opcion}</span>
                </label>
              )
            })}
          </div>
        )
      default:
        return null
    }
  }

  if (!seccionActual) {
    return (
      <div className="p-6 text-center">
        <p className="text-[var(--muted-foreground)]">Este formulario no tiene secciones habilitadas.</p>
        <button
          onClick={onVolver}
          className="mt-4 inline-flex items-center gap-2 text-[var(--primary)] hover:underline"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver a la lista
        </button>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onVolver}
          className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] rounded-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h2 className="text-xl md:text-2xl font-bold text-[var(--foreground)]">{formulario.nombre}</h2>
          <p className="text-[var(--muted-foreground)]">Paso {pasoActual + 1} de {seccionesHabilitadas.length}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-2">
          {seccionesHabilitadas.map((seccion, index) => (
            <div key={seccion.id} className="flex items-center">
              <button
                onClick={() => setPasoActual(index)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-all ${
                  index === pasoActual
                    ? "bg-[var(--primary)] text-white"
                    : index < pasoActual
                    ? "bg-[var(--accent)] text-[var(--primary)]"
                    : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                  {index < pasoActual ? <Check className="w-4 h-4" /> : index + 1}
                </span>
                <span className="hidden sm:inline text-sm font-medium">{seccion.nombre}</span>
              </button>
              {index < seccionesHabilitadas.length - 1 && (
                <div className={`w-8 h-0.5 mx-1 ${index < pasoActual ? "bg-[var(--primary)]" : "bg-[var(--border)]"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sección actual */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[var(--primary)] text-white rounded-xl flex items-center justify-center font-bold">
            {pasoActual + 1}
          </div>
          <h3 className="text-xl font-bold text-[var(--foreground)]">{seccionActual.nombre}</h3>
        </div>

        <div className="space-y-6">
          {preguntasHabilitadas.map((pregunta, index) => (
            <div key={pregunta.id} className="bg-[var(--muted)] rounded-xl p-5">
              <label className="block text-[var(--foreground)] font-medium mb-3">
                <span className="text-[var(--primary)] mr-2">{index + 1}.</span>
                {pregunta.texto}
              </label>
              {renderPregunta(pregunta)}
            </div>
          ))}
        </div>
      </div>

      {/* Navegación */}
      <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--border)]">
        <button
          onClick={anterior}
          disabled={esPrimerPaso}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
            esPrimerPaso
              ? "bg-[var(--muted)] text-[var(--muted-foreground)] cursor-not-allowed"
              : "bg-white border-2 border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]"
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <div className="text-sm text-[var(--muted-foreground)]">
          {pasoActual + 1} / {seccionesHabilitadas.length}
        </div>

        {esUltimoPaso ? (
          <button
            onClick={enviar}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium hover:bg-green-700 transition-colors shadow-lg"
          >
            <Check className="w-5 h-5" />
            <span>Enviar</span>
          </button>
        ) : (
          <button
            onClick={siguiente}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium hover:bg-green-700 transition-colors"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  )
}
