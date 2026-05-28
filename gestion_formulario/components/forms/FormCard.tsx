'use client'

import React from 'react'
import { Form } from '@/types/form'
import { Icon } from './Icons'

interface FormCardProps {
  form: Form
  onEdit: (form: Form) => void
  onFill: (form: Form) => void
}

export function FormCard({ form, onEdit, onFill }: FormCardProps) {
  const sectionCount = form.sections.length
  const questionCount = form.sections.reduce(
    (acc, section) => acc + section.questions.length,
    0
  )

  return (
    <div className="bg-white rounded-2xl border-2 border-emerald-500 p-5 flex flex-col">
      {/* Badge */}
      {form.isBase && (
        <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-medium px-3 py-1 rounded-full w-fit mb-3">
          <Icon name="lock" className="w-3 h-3" />
          <span>General</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon name="clipboard" className="w-6 h-6 text-emerald-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{form.name}</h3>
          <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
            <span className="flex items-center gap-1">
              <Icon name="file-text" className="w-4 h-4" />
              {sectionCount} secciones
            </span>
            <span className="flex items-center gap-1">
              <Icon name="users" className="w-4 h-4" />
              {questionCount} preguntas
            </span>
          </div>
        </div>
      </div>

      {/* Section Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {form.sections.slice(0, 3).map((section) => (
          <span
            key={section.id}
            className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg"
          >
            {section.title.length > 18
              ? section.title.substring(0, 18) + '...'
              : section.title}
          </span>
        ))}
        {form.sections.length > 3 && (
          <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
            +{form.sections.length - 3} más
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={() => onEdit(form)}
          className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
        >
          <Icon name="edit" className="w-4 h-4" />
          Editar
        </button>
        <button
          onClick={() => onFill(form)}
          className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
        >
          <Icon name="play" className="w-4 h-4" />
          Llenar
        </button>
      </div>
    </div>
  )
}

export function CreateFormCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl border-2 border-dashed border-gray-300 p-5 flex flex-col items-center justify-center min-h-[200px] hover:border-emerald-400 hover:bg-emerald-50/50 transition-all group"
    >
      <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center mb-4 group-hover:border-emerald-400 transition-colors">
        <Icon name="plus" className="w-6 h-6 text-gray-400 group-hover:text-emerald-500 transition-colors" />
      </div>
      <h3 className="font-semibold text-gray-700 group-hover:text-emerald-600 transition-colors">
        Crear nuevo formulario
      </h3>
      <p className="text-sm text-gray-500 mt-1">
        Personaliza según tus necesidades
      </p>
    </button>
  )
}
