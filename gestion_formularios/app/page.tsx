'use client'

import React, { useState } from 'react'
import { Form } from '@/types/form'
import { SAMPLE_FORMS } from '@/data/forms'
import { FormCard, CreateFormCard } from '@/components/forms/FormCard'
import { FormEditor } from '@/components/forms/FormEditor'
import { Icon } from '@/components/forms/Icons'

export default function FormManagementPage() {
  const [forms, setForms] = useState<Form[]>(SAMPLE_FORMS)
  const [showFormEditor, setShowFormEditor] = useState(false)
  const [editingForm, setEditingForm] = useState<Form | null>(null)

  const handleCreateForm = () => {
    setEditingForm(null)
    setShowFormEditor(true)
  }

  const handleEditForm = (form: Form) => {
    setEditingForm(form)
    setShowFormEditor(true)
  }

  const handleSaveForm = (form: Form) => {
    if (editingForm) {
      setForms(forms.map((f) => (f.id === form.id ? form : f)))
    } else {
      setForms([...forms, form])
    }
    setShowFormEditor(false)
    setEditingForm(null)
  }

  const handleFillForm = (form: Form) => {
    // This would navigate to the form filling interface
    console.log('Fill form:', form.id)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                <Icon name="clipboard" className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Gestión de Formularios</h1>
                <p className="text-sm text-gray-500">Administra y crea formularios personalizados</p>
              </div>
            </div>
            <button
              onClick={handleCreateForm}
              className="px-4 py-2.5 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors flex items-center gap-2"
            >
              <Icon name="plus" className="w-5 h-5" />
              <span className="hidden sm:inline">Crear Formulario</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Icon name="file-text" className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{forms.length}</p>
                <p className="text-sm text-gray-500">Formularios</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Icon name="layers" className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {forms.reduce((acc, f) => acc + f.sections.length, 0)}
                </p>
                <p className="text-sm text-gray-500">Secciones</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Icon name="list" className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {forms.reduce(
                    (acc, f) =>
                      acc + f.sections.reduce((a, s) => a + s.questions.length, 0),
                    0
                  )}
                </p>
                <p className="text-sm text-gray-500">Preguntas</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Icon name="check-circle" className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {forms.filter((f) => f.status === 'published').length}
                </p>
                <p className="text-sm text-gray-500">Publicados</p>
              </div>
            </div>
          </div>
        </div>

        {/* Forms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {forms.map((form) => (
            <FormCard
              key={form.id}
              form={form}
              onEdit={handleEditForm}
              onFill={handleFillForm}
            />
          ))}
          <CreateFormCard onClick={handleCreateForm} />
        </div>

        {/* Empty State */}
        {forms.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="file-text" className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay formularios
            </h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              Comienza creando tu primer formulario personalizado para tu equipo
            </p>
            <button
              onClick={handleCreateForm}
              className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors inline-flex items-center gap-2"
            >
              <Icon name="plus" className="w-5 h-5" />
              Crear Formulario
            </button>
          </div>
        )}
      </main>

      {/* Form Editor Modal */}
      <FormEditor
        isOpen={showFormEditor}
        onClose={() => {
          setShowFormEditor(false)
          setEditingForm(null)
        }}
        onSave={handleSaveForm}
        form={editingForm}
      />
    </div>
  )
}
