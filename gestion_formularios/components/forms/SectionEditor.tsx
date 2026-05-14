'use client'

import React, { useState } from 'react'
import { Section, Question, SelectOption } from '@/types/form'
import { SECTION_ICONS } from '@/types/form'
import { Icon } from './Icons'
import { Modal } from './Modal'
import { QuestionEditor } from './QuestionEditor'

interface SectionEditorProps {
  isOpen: boolean
  onClose: () => void
  onSave: (section: Section) => void
  section?: Section | null
  order: number
}

export function SectionEditor({
  isOpen,
  onClose,
  onSave,
  section,
  order
}: SectionEditorProps) {
  const [title, setTitle] = useState(section?.title || '')
  const [subtitle, setSubtitle] = useState(section?.subtitle || '')
  const [icon, setIcon] = useState(section?.icon || 'clipboard')
  const [identifier, setIdentifier] = useState(section?.identifier || '')
  const [sectionType, setSectionType] = useState<'questions' | 'selection'>(
    section?.sectionType || 'questions'
  )
  const [questions, setQuestions] = useState<Question[]>(section?.questions || [])
  const [selectionOptions, setSelectionOptions] = useState<SelectOption[]>(
    section?.selectionOptions || []
  )
  const [selectionMultiple, setSelectionMultiple] = useState(
    section?.selectionMultiple ?? false
  )
  const [showIconPicker, setShowIconPicker] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [showQuestionEditor, setShowQuestionEditor] = useState(false)

  const handleSave = () => {
    const newSection: Section = {
      id: section?.id || `section-${Date.now()}`,
      title,
      subtitle,
      icon,
      identifier: identifier || title.toLowerCase().replace(/\s+/g, '-').substring(0, 10),
      order: section?.order || order,
      sectionType,
      questions: sectionType === 'questions' ? questions : [],
      selectionOptions: sectionType === 'selection' ? selectionOptions : undefined,
      selectionMultiple: sectionType === 'selection' ? selectionMultiple : undefined
    }
    onSave(newSection)
  }

  const addQuestion = (question: Question) => {
    if (editingQuestion) {
      setQuestions(questions.map((q) => (q.id === question.id ? question : q)))
    } else {
      setQuestions([...questions, question])
    }
    setEditingQuestion(null)
    setShowQuestionEditor(false)
  }

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id))
  }

  const moveQuestion = (index: number, direction: 'up' | 'down') => {
    const newQuestions = [...questions]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= questions.length) return
    ;[newQuestions[index], newQuestions[newIndex]] = [
      newQuestions[newIndex],
      newQuestions[index]
    ]
    setQuestions(newQuestions)
  }

  const addSelectionOption = () => {
    const newOption: SelectOption = {
      id: `opt-${Date.now()}`,
      label: '',
      value: '',
      icon: 'square'
    }
    setSelectionOptions([...selectionOptions, newOption])
  }

  const updateSelectionOption = (index: number, updates: Partial<SelectOption>) => {
    const newOptions = [...selectionOptions]
    newOptions[index] = { ...newOptions[index], ...updates }
    setSelectionOptions(newOptions)
  }

  const removeSelectionOption = (index: number) => {
    setSelectionOptions(selectionOptions.filter((_, i) => i !== index))
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={section ? 'Editar Sección' : 'Nueva Sección'}
        subtitle="Configura las propiedades de la sección"
        size="xl"
      >
        <div className="space-y-5">
          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título de la sección *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Información General"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subtítulo
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Descripción breve de la sección"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Identificador
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                placeholder="ej: info"
                maxLength={10}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icono
              </label>
              <button
                onClick={() => setShowIconPicker(!showIconPicker)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl flex items-center gap-3 hover:border-emerald-500 transition-colors"
              >
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Icon name={icon} className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-gray-700 capitalize">{icon}</span>
                <Icon name="chevron-down" className="w-4 h-4 text-gray-400 ml-auto" />
              </button>
              {showIconPicker && (
                <div className="absolute z-10 mt-2 p-3 bg-white border border-gray-200 rounded-xl shadow-lg grid grid-cols-5 gap-2 max-w-xs">
                  {SECTION_ICONS.map((iconName) => (
                    <button
                      key={iconName}
                      onClick={() => {
                        setIcon(iconName)
                        setShowIconPicker(false)
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        icon === iconName
                          ? 'bg-emerald-100 text-emerald-600'
                          : 'hover:bg-gray-100 text-gray-600'
                      }`}
                    >
                      <Icon name={iconName} className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de sección
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSectionType('questions')}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  sectionType === 'questions'
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    sectionType === 'questions' ? 'bg-emerald-100' : 'bg-gray-100'
                  }`}>
                    <Icon name="list" className={`w-5 h-5 ${
                      sectionType === 'questions' ? 'text-emerald-600' : 'text-gray-500'
                    }`} />
                  </div>
                  <div>
                    <span className={`font-medium ${sectionType === 'questions' ? 'text-emerald-700' : 'text-gray-700'}`}>
                      Con preguntas
                    </span>
                    <p className="text-xs text-gray-500">Lista de preguntas individuales</p>
                  </div>
                </div>
              </button>
              <button
                onClick={() => setSectionType('selection')}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  sectionType === 'selection'
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    sectionType === 'selection' ? 'bg-emerald-100' : 'bg-gray-100'
                  }`}>
                    <Icon name="grid" className={`w-5 h-5 ${
                      sectionType === 'selection' ? 'text-emerald-600' : 'text-gray-500'
                    }`} />
                  </div>
                  <div>
                    <span className={`font-medium ${sectionType === 'selection' ? 'text-emerald-700' : 'text-gray-700'}`}>
                      Selección de opciones
                    </span>
                    <p className="text-xs text-gray-500">Elegir entre opciones con íconos</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Questions List (for questions type) */}
          {sectionType === 'questions' && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Preguntas ({questions.length})
                </label>
                <button
                  onClick={() => {
                    setEditingQuestion(null)
                    setShowQuestionEditor(true)
                  }}
                  className="flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  <Icon name="plus" className="w-4 h-4" />
                  Agregar pregunta
                </button>
              </div>

              {questions.length === 0 ? (
                <div className="bg-gray-50 rounded-xl p-6 text-center border border-dashed border-gray-300">
                  <Icon name="list" className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">
                    No hay preguntas aún.{' '}
                    <button
                      onClick={() => {
                        setEditingQuestion(null)
                        setShowQuestionEditor(true)
                      }}
                      className="text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      Agregar una
                    </button>
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {questions.map((q, index) => (
                    <div
                      key={q.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200"
                    >
                      <div className="flex flex-col gap-0.5">
                        <button
                          onClick={() => moveQuestion(index, 'up')}
                          disabled={index === 0}
                          className="p-1 hover:bg-gray-200 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Icon name="chevron-up" className="w-3 h-3 text-gray-500" />
                        </button>
                        <button
                          onClick={() => moveQuestion(index, 'down')}
                          disabled={index === questions.length - 1}
                          className="p-1 hover:bg-gray-200 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Icon name="chevron-down" className="w-3 h-3 text-gray-500" />
                        </button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{q.label}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                            {q.type}
                          </span>
                          {q.required && (
                            <span className="text-xs text-gray-500">Requerido</span>
                          )}
                          {!q.visible && (
                            <span className="text-xs text-orange-500">Oculto</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setEditingQuestion(q)
                          setShowQuestionEditor(true)
                        }}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        <Icon name="edit" className="w-4 h-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => removeQuestion(q.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Icon name="trash" className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Selection Options (for selection type) */}
          {sectionType === 'selection' && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Opciones de selección
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectionMultiple}
                    onChange={(e) => setSelectionMultiple(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500"
                  />
                  <span className="text-gray-600">Permitir múltiple</span>
                </label>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {selectionOptions.map((opt, index) => (
                  <div
                    key={opt.id}
                    className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200"
                  >
                    <select
                      value={opt.icon || 'square'}
                      onChange={(e) => updateSelectionOption(index, { icon: e.target.value })}
                      className="px-2 py-2 border border-gray-200 rounded-lg bg-white text-sm"
                    >
                      {SECTION_ICONS.slice(0, 10).map((iconName) => (
                        <option key={iconName} value={iconName}>
                          {iconName}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={opt.label}
                      onChange={(e) =>
                        updateSelectionOption(index, {
                          label: e.target.value,
                          value: e.target.value.toLowerCase().replace(/\s+/g, '_')
                        })
                      }
                      placeholder="Nombre de la opción"
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      onClick={() => removeSelectionOption(index)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Icon name="trash" className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={addSelectionOption}
                className="mt-2 flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                <Icon name="plus" className="w-4 h-4" />
                Agregar opción
              </button>

              {/* Preview for selection type */}
              {selectionOptions.length > 0 && (
                <div className="mt-4 bg-white rounded-xl p-4 border border-gray-200">
                  <p className="text-xs font-medium text-gray-500 mb-3">VISTA PREVIA</p>
                  <div className="flex flex-wrap gap-2">
                    {selectionOptions.map((opt) => (
                      <div
                        key={opt.id}
                        className="flex flex-col items-center justify-center p-3 border-2 border-gray-200 rounded-xl min-w-[80px] hover:border-emerald-500 transition-colors"
                      >
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mb-1">
                          <Icon name={opt.icon || 'square'} className="w-4 h-4 text-gray-600" />
                        </div>
                        <span className="text-xs text-gray-700">{opt.label || 'Opción'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-3 border-t border-gray-100">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="flex-1 px-4 py-3 text-white bg-emerald-500 rounded-xl font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {section ? 'Guardar cambios' : 'Crear sección'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Question Editor Modal */}
      <QuestionEditor
        isOpen={showQuestionEditor}
        onClose={() => {
          setShowQuestionEditor(false)
          setEditingQuestion(null)
        }}
        onSave={addQuestion}
        question={editingQuestion}
        order={questions.length + 1}
      />
    </>
  )
}
