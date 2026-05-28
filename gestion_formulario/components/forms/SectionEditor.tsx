'use client'

import React, { useState, useEffect } from 'react'
import { Section, Question } from '@/types/form'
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
  const [questions, setQuestions] = useState<Question[]>(section?.questions || [])
  const [showIconPicker, setShowIconPicker] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [showQuestionEditor, setShowQuestionEditor] = useState(false)

  // Reset form when section changes
  useEffect(() => {
    if (isOpen) {
      setTitle(section?.title || '')
      setSubtitle(section?.subtitle || '')
      setIcon(section?.icon || 'clipboard')
      setIdentifier(section?.identifier || '')
      setQuestions(section?.questions || [])
    }
  }, [isOpen, section])

  const handleSave = () => {
    const newSection: Section = {
      id: section?.id || `section-${Date.now()}`,
      title,
      subtitle,
      icon,
      identifier: identifier || title.toLowerCase().replace(/\s+/g, '-').substring(0, 10),
      order: section?.order || order,
      questions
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

  const getQuestionTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'text': 'Texto',
      'textarea': 'Texto largo',
      'number': 'Número',
      'checklist': 'Checklist',
      'select': 'Selección',
      'select-visual': 'Selección visual',
      'unit-input': 'Con unidad',
      'toggle-group': 'Toggles',
      'date': 'Fecha',
      'time': 'Hora'
    }
    return labels[type] || type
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
              <div className="relative">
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
                  <div className="absolute z-20 mt-2 p-3 bg-white border border-gray-200 rounded-xl shadow-lg grid grid-cols-6 gap-2 max-w-sm">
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
          </div>

          {/* Questions List */}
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
              <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200">
                <Icon name="list" className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 mb-2">No hay preguntas aún</p>
                <button
                  onClick={() => {
                    setEditingQuestion(null)
                    setShowQuestionEditor(true)
                  }}
                  className="text-emerald-600 hover:text-emerald-700 font-medium text-sm"
                >
                  Agregar la primera pregunta
                </button>
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {questions.map((q, index) => (
                  <div
                    key={q.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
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
                    
                    <div className="w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-sm font-medium text-gray-500">
                      {index + 1}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{q.label}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                          {getQuestionTypeLabel(q.type)}
                        </span>
                        {q.width === 'half' && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            50%
                          </span>
                        )}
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
