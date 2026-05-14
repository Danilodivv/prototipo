"use client"

import { useState } from "react"
import Header from "@/components/Header"
import FormList from "@/components/FormList"
import FormEditor from "@/components/FormEditor"
import FormFill from "@/components/FormFill"

// Datos iniciales del formulario general
const formularioGeneral = {
  id: "general",
  nombre: "Formulario General ATS",
  editable: false,
  secciones: [
    {
      id: "sec-1",
      nombre: "Información General",
      habilitada: true,
      preguntas: [
        { id: "p1", texto: "Nombre del trabajador", tipo: "input", habilitada: true },
        { id: "p2", texto: "Área de trabajo", tipo: "input", habilitada: true },
        { id: "p3", texto: "Fecha de la actividad", tipo: "date", habilitada: true },
        { id: "p4", texto: "Supervisor responsable", tipo: "input", habilitada: true },
      ]
    },
    {
      id: "sec-2",
      nombre: "Identificación de Peligros",
      habilitada: true,
      preguntas: [
        { id: "p5", texto: "¿Se identificaron peligros en el área?", tipo: "si-no-na", habilitada: true },
        { id: "p6", texto: "¿El área está señalizada correctamente?", tipo: "si-no-na", habilitada: true },
        { id: "p7", texto: "Descripción de los peligros identificados", tipo: "textarea", habilitada: true },
      ]
    },
    {
      id: "sec-3",
      nombre: "Equipos de Protección",
      habilitada: true,
      preguntas: [
        { id: "p8", texto: "¿Cuenta con EPP adecuado?", tipo: "si-no-na", habilitada: true },
        { id: "p9", texto: "¿El EPP está en buen estado?", tipo: "si-no-na", habilitada: true },
        { id: "p10", texto: "Lista de EPP utilizado", tipo: "checkbox", opciones: ["Casco", "Guantes", "Gafas", "Botas", "Arnés"], habilitada: true },
      ]
    }
  ]
}

export default function Home() {
  const [vista, setVista] = useState("lista") // lista, editor, llenar
  const [formularios, setFormularios] = useState([formularioGeneral])
  const [formularioActual, setFormularioActual] = useState(null)
  const [formularioEdicion, setFormularioEdicion] = useState(null)

  const crearNuevoFormulario = () => {
    const nuevoFormulario = {
      id: `form-${Date.now()}`,
      nombre: "Nuevo Formulario",
      editable: true,
      secciones: []
    }
    setFormularioEdicion(nuevoFormulario)
    setVista("editor")
  }

  const editarFormulario = (formulario) => {
    if (!formulario.editable) return
    setFormularioEdicion({ ...formulario, secciones: formulario.secciones.map(s => ({ ...s, preguntas: [...s.preguntas] })) })
    setVista("editor")
  }

  const guardarFormulario = (formularioEditado) => {
    const existe = formularios.find(f => f.id === formularioEditado.id)
    if (existe) {
      setFormularios(formularios.map(f => f.id === formularioEditado.id ? formularioEditado : f))
    } else {
      setFormularios([...formularios, formularioEditado])
    }
    setVista("lista")
    setFormularioEdicion(null)
  }

  const eliminarFormulario = (id) => {
    if (id === "general") return
    setFormularios(formularios.filter(f => f.id !== id))
  }

  const llenarFormulario = (formulario) => {
    setFormularioActual(formulario)
    setVista("llenar")
  }

  const volverALista = () => {
    setVista("lista")
    setFormularioActual(null)
    setFormularioEdicion(null)
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="bg-white rounded-xl shadow-sm border border-[var(--border)]">
          {vista === "lista" && (
            <FormList
              formularios={formularios}
              onCrear={crearNuevoFormulario}
              onEditar={editarFormulario}
              onEliminar={eliminarFormulario}
              onLlenar={llenarFormulario}
            />
          )}
          {vista === "editor" && (
            <FormEditor
              formulario={formularioEdicion}
              formularioGeneral={formularioGeneral}
              onGuardar={guardarFormulario}
              onCancelar={volverALista}
            />
          )}
          {vista === "llenar" && (
            <FormFill
              formulario={formularioActual}
              onVolver={volverALista}
            />
          )}
        </div>
      </main>
    </div>
  )
}
