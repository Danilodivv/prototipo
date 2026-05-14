'use client'

import React, { useState } from 'react'
import { Form, Section } from '@/types/form'
import { BASE_SECTIONS } from '@/data/forms'
import { Icon } from './Icons'
import { Modal } from './Modal'
import { SectionEditor } from './SectionEditor'

interface FormEditorProps {
  isOpen: boolean
  onClose: () => void
  onSave: (form: Form) => void
  form?: Form | null
}

type EditorStep = 'info' | 'sections' | 'select-base' | 'edit-section'

export function FormEditor({ isOpen, onClose, onSave, form }: FormEditorProps) {
  const [step, setStep] = useState<EditorStep>('info')
  const [name, setName] = useState(form?.name || '')
  const [description, setDescription] = useState(form?.description || '')
  const [sections, setSections] = useState<Section[]>(form?.sections || [])
  const [editingSection, setEditingSection] = useState<Section | null>(null)
  const [showSectionEditor, setShowSectionEditor] = useState(false)

  const resetForm = () => {
    setStep('info')
    setName('')
    setDescription('')
    setSections([])
    setEditingSection(null)
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleSave = () => {
    const newForm: Form = {
      id: form?.id || `form-${Date.now()}`,
      name,
      description,
      sections,
      createdAt: form?.createdAt || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'draft'
    }
    onSave(newForm)
    handleClose()
  }

  const addBaseSection = (baseSection: Section) => {
    // Clone the base section with a new ID
    const newSection: Section = {
      ...baseSection,
      id: `${baseSection.id}-${Date.now()}`,
      order: sections.length + 1,
      questions: [...baseSection.questions]
    }
    setSections([...sections, newSection])
    setStep('sections')
  }

  const addCustomSection = (section: Section) => {
    if (editingSection) {
      setSections(sections.map((s) => (s.id === section.id ? section : s)))
    } else {
      setSections([...sections, { ...section, order: sections.length + 1 }])
    }
    setEditingSection(null)
    setShowSectionEditor(false)
  }

  const removeSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id))
  }

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...sections]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= sections.length) return
    ;[newSections[index], newSections[newIndex]] = [
      newSections[newIndex],
      newSections[index]
    ]
    // Update order numbers
    newSections.forEach((s, i) => (s.order = i + 1))
    setSections(newSections)
  }

  const getModalTitle = () => {
    if (step === 'info') return form ? 'Editar Formulario' : 'Nuevo Formulario'
    if (step === 'sections') return 'Configurar Secciones'
    if (step === 'select-base') return 'Seleccionar Sección Base'
    return 'Formulario'
  }

  const getModalSubtitle = () => {
    if (step === 'info') return 'Define el nombre y descripción del formulario'
    if (step === 'sections') return 'Agrega y organiza las secciones del formulario'
    if (step === 'select-base') return 'Elige una sección predefinida para agregar'
    return ''
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title={getModalTitle()}
        subtitle={getModalSubtitle()}
        size="xl"
        showBack={step !== 'info'}
        onBack={() => setStep(step === 'select-base' ? 'sections' : 'info')}
      >
        {/* Step: Basic Info */}
        {step === 'info' && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del formulario *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Formulario de Inspección"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe el propósito de este formulario..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
              />
            </div>

            {/* Info Preview */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <p className="text-xs font-medium text-gray-500 mb-3">VISTA PREVIA</p>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name="clipboard" className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {name || 'Nombre del formulario'}
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {description || 'Descripción del formulario'}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep('sections')}
              disabled={!name.trim()}
              className="w-full px-4 py-3 text-white bg-emerald-500 rounded-xl font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Continuar
              <Icon name="chevron-right" className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Step: Sections */}
        {step === 'sections' && (
          <div className="space-y-5">
            {/* Section Count */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Icon name="layers" className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{sections.length} secciones</p>
                  <p className="text-sm text-gray-500">
                    {sections.reduce((acc, s) => acc + s.questions.length, 0)} preguntas en total
                  </p>
                </div>
              </div>
            </div>

            {/* Add Section Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setStep('select-base')}
                className="p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 hover:bg-emerald-50/50 transition-all group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <Icon name="copy" className="w-5 h-5 text-gray-500 group-hover:text-emerald-600" />
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 group-hover:text-emerald-600">
                      Usar existente
                    </span>
                    <p className="text-xs text-gray-500">Secciones predefinidas</p>
                  </div>
                </div>
              </button>
              <button
                onClick={() => {
                  setEditingSection(null)
                  setShowSectionEditor(true)
                }}
                className="p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 hover:bg-emerald-50/50 transition-all group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <Icon name="plus" className="w-5 h-5 text-gray-500 group-hover:text-emerald-600" />
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 group-hover:text-emerald-600">
                      Crear nueva
                    </span>
                    <p className="text-xs text-gray-500">Sección personalizada</p>
                  </div>
                </div>
              </button>
            </div>

            {/* Sections List */}
            {sections.length === 0 ? (
              <div className="bg-gray-50 rounded-xl p-8 text-center border border-dashed border-gray-300">
                <Icon name="layers" className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 font-medium">No hay secciones aún</p>
                <p className="text-sm text-gray-500 mt-1">
                  Agrega secciones existentes o crea nuevas para tu formulario
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {sections.map((section, index) => (
                  <div
                    key={section.id}
                    className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors group"
                  >
                    {/* Drag Handle & Order Controls */}
                    <div className="flex flex-col gap-0.5">
                      <button
                        onClick={() => moveSection(index, 'up')}
                        disabled={index === 0}
                        className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Icon name="chevron-up" className="w-3 h-3 text-gray-500" />
                      </button>
                      <button
                        onClick={() => moveSection(index, 'down')}
                        disabled={index === sections.length - 1}
                        className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Icon name="chevron-down" className="w-3 h-3 text-gray-500" />
                      </button>
                    </div>

                    {/* Section Icon */}
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={section.icon} className="w-5 h-5 text-emerald-600" />
                    </div>

                    {/* Section Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900 truncate">{section.title}</h4>
                        {section.isBaseSection && (
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full flex-shrink-0">
                            Base
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 truncate">{section.subtitle}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        <span className="uppercase">{section.identifier}</span>
                        <span>•</span>
                        <span>
                          {section.sectionType === 'selection'
                            ? `${section.selectionOptions?.length || 0} opciones`
                            : `${section.questions.length} preguntas`}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          setEditingSection(section)
                          setShowSectionEditor(true)
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Editar sección"
                      >
                        <Icon name="edit" className="w-4 h-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => removeSection(section.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Eliminar sección"
                      >
                        <Icon name="trash" className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-3 border-t border-gray-100">
              <button
                onClick={() => setStep('info')}
                className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <Icon name="chevron-left" className="w-5 h-5" />
                Atrás
              </button>
              <button
                onClick={handleSave}
                disabled={sections.length === 0}
                className="flex-1 px-4 py-3 text-white bg-emerald-500 rounded-xl font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Icon name="save" className="w-5 h-5" />
                Guardar Formulario
              </button>
            </div>
          </div>
        )}

        {/* Step: Select Base Section */}
        {step === 'select-base' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Selecciona una sección del formulario base para agregar a tu formulario.
              Puedes editarla después si lo necesitas.
            </p>

            <div className="grid gap-3 max-h-[400px] overflow-y-auto">
              {BASE_SECTIONS.map((baseSection) => {
                const isAlreadyAdded = sections.some(
                  (s) => s.identifier === baseSection.identifier
                )
                return (
                  <button
                    key={baseSection.id}
                    onClick={() => !isAlreadyAdded && addBaseSection(baseSection)}
                    disabled={isAlreadyAdded}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      isAlreadyAdded
                        ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                        : 'border-gray-200 hover:border-emerald-400 hover:bg-emerald-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isAlreadyAdded ? 'bg-gray-100' : 'bg-emerald-100'
                      }`}>
                        <Icon
                          name={baseSection.icon}
                          className={`w-5 h-5 ${isAlreadyAdded ? 'text-gray-400' : 'text-emerald-600'}`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-gray-900">{baseSection.title}</h4>
                          {isAlreadyAdded && (
                            <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                              Ya agregada
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-0.5">{baseSection.subtitle}</p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                          <span className="uppercase bg-gray-100 px-2 py-0.5 rounded">
                            {baseSection.identifier}
                          </span>
                          <span>
                            {baseSection.sectionType === 'selection'
                              ? `${baseSection.selectionOptions?.length || 0} opciones`
                              : `${baseSection.questions.length} preguntas`}
                          </span>
                        </div>
                      </div>
                      {!isAlreadyAdded && (
                        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon name="plus" className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            <button
              onClick={() => setStep('sections')}
              className="w-full px-4 py-3 text-gray-700 bg-gray-100 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="chevron-left" className="w-5 h-5" />
              Volver a secciones
            </button>
          </div>
        )}
      </Modal>

      {/* Section Editor Modal */}
      <SectionEditor
        isOpen={showSectionEditor}
        onClose={() => {
          setShowSectionEditor(false)
          setEditingSection(null)
        }}
        onSave={addCustomSection}
        section={editingSection}
        order={sections.length + 1}
      />
    </>
  )
}
