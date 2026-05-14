'use client'

import React, { useState } from 'react'
import { Question, QuestionType, ChecklistOption, DEFAULT_CHECKLIST_OPTIONS, UnitOption } from '@/types/form'
import { QUESTION_TYPES } from '@/data/forms'
import { Icon } from './Icons'
import { Modal } from './Modal'

interface QuestionEditorProps {
  isOpen: boolean
  onClose: () => void
  onSave: (question: Question) => void
  question?: Question | null
  order: number
}

export function QuestionEditor({
  isOpen,
  onClose,
  onSave,
  question,
  order
}: QuestionEditorProps) {
  const [label, setLabel] = useState(question?.label || '')
  const [type, setType] = useState<QuestionType>(question?.type || 'text')
  const [placeholder, setPlaceholder] = useState(question?.placeholder || '')
  const [required, setRequired] = useState(question?.required ?? true)
  const [visible, setVisible] = useState(question?.visible ?? true)
  const [helperText, setHelperText] = useState(question?.helperText || '')
  const [checklistOptions, setChecklistOptions] = useState<ChecklistOption[]>(
    (question?.options as ChecklistOption[]) || [...DEFAULT_CHECKLIST_OPTIONS]
  )
  const [units, setUnits] = useState<UnitOption[]>(
    question?.units || [
      { id: 'kg', label: 'Kg', value: 'kg' },
      { id: 'lb', label: 'Lb', value: 'lb' },
      { id: 'ton', label: 'Ton', value: 'ton' }
    ]
  )
  const [defaultUnit, setDefaultUnit] = useState(question?.defaultUnit || 'kg')

  const handleSave = () => {
    const newQuestion: Question = {
      id: question?.id || `q-${Date.now()}`,
      label,
      type,
      placeholder,
      required,
      visible,
      order: question?.order || order,
      helperText: helperText || undefined,
      options: type === 'checklist' ? checklistOptions : undefined,
      units: type === 'unit-input' ? units : undefined,
      defaultUnit: type === 'unit-input' ? defaultUnit : undefined
    }
    onSave(newQuestion)
  }

  const addChecklistOption = () => {
    const newOption: ChecklistOption = {
      id: `opt-${Date.now()}`,
      label: '',
      value: '',
      icon: 'check'
    }
    setChecklistOptions([...checklistOptions, newOption])
  }

  const updateChecklistOption = (index: number, updates: Partial<ChecklistOption>) => {
    const newOptions = [...checklistOptions]
    newOptions[index] = { ...newOptions[index], ...updates }
    setChecklistOptions(newOptions)
  }

  const removeChecklistOption = (index: number) => {
    setChecklistOptions(checklistOptions.filter((_, i) => i !== index))
  }

  const addUnit = () => {
    const newUnit: UnitOption = {
      id: `unit-${Date.now()}`,
      label: '',
      value: ''
    }
    setUnits([...units, newUnit])
  }

  const updateUnit = (index: number, updates: Partial<UnitOption>) => {
    const newUnits = [...units]
    newUnits[index] = { ...newUnits[index], ...updates }
    setUnits(newUnits)
  }

  const removeUnit = (index: number) => {
    setUnits(units.filter((_, i) => i !== index))
  }

  const resetToDefaultChecklist = () => {
    setChecklistOptions([...DEFAULT_CHECKLIST_OPTIONS])
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={question ? 'Editar Pregunta' : 'Nueva Pregunta'}
      subtitle="Configura las propiedades de la pregunta"
      size="lg"
    >
      <div className="space-y-5">
        {/* Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Texto de la pregunta *
          </label>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ej: ¿El equipo se encuentra en buen estado?"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Question Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de respuesta
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {QUESTION_TYPES.map((qt) => (
              <button
                key={qt.value}
                onClick={() => setType(qt.value as QuestionType)}
                className={`p-3 rounded-xl border-2 text-left transition-all ${
                  type === qt.value
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className={`text-sm font-medium ${type === qt.value ? 'text-emerald-700' : 'text-gray-700'}`}>
                  {qt.label}
                </span>
                <p className="text-xs text-gray-500 mt-0.5">{qt.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Placeholder (for text types) */}
        {['text', 'textarea', 'number', 'unit-input'].includes(type) && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Placeholder
            </label>
            <input
              type="text"
              value={placeholder}
              onChange={(e) => setPlaceholder(e.target.value)}
              placeholder="Texto de ayuda dentro del campo"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
        )}

        {/* Helper Text */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Texto de ayuda (opcional)
          </label>
          <input
            type="text"
            value={helperText}
            onChange={(e) => setHelperText(e.target.value)}
            placeholder="Información adicional para el usuario"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Checklist Options */}
        {type === 'checklist' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Opciones del checklist
              </label>
              <button
                onClick={resetToDefaultChecklist}
                className="text-sm text-emerald-600 hover:text-emerald-700"
              >
                Restaurar Sí/No/N/A
              </button>
            </div>
            <div className="space-y-2">
              {checklistOptions.map((option, index) => (
                <div key={option.id} className="flex items-center gap-2">
                  <select
                    value={option.icon || 'check'}
                    onChange={(e) => updateChecklistOption(index, { icon: e.target.value as 'check' | 'x' | 'minus' })}
                    className="px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="check">✓</option>
                    <option value="x">✗</option>
                    <option value="minus">—</option>
                  </select>
                  <input
                    type="text"
                    value={option.label}
                    onChange={(e) => updateChecklistOption(index, { 
                      label: e.target.value, 
                      value: e.target.value.toLowerCase().replace(/\s+/g, '_') 
                    })}
                    placeholder="Etiqueta"
                    className="flex-1 px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    onClick={() => removeChecklistOption(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Icon name="trash" className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={addChecklistOption}
              className="mt-2 flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700"
            >
              <Icon name="plus" className="w-4 h-4" />
              Agregar opción
            </button>
          </div>
        )}

        {/* Unit Input Options */}
        {type === 'unit-input' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Unidades disponibles
            </label>
            <div className="space-y-2">
              {units.map((unit, index) => (
                <div key={unit.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={unit.label}
                    onChange={(e) => updateUnit(index, { 
                      label: e.target.value, 
                      value: e.target.value.toLowerCase() 
                    })}
                    placeholder="Ej: Kg"
                    className="flex-1 px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    onClick={() => setDefaultUnit(unit.value)}
                    className={`px-3 py-2.5 rounded-lg border-2 text-sm font-medium transition-all ${
                      defaultUnit === unit.value
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    Default
                  </button>
                  <button
                    onClick={() => removeUnit(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Icon name="trash" className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={addUnit}
              className="mt-2 flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700"
            >
              <Icon name="plus" className="w-4 h-4" />
              Agregar unidad
            </button>
          </div>
        )}

        {/* Toggles */}
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => setRequired(!required)}
              className={`w-12 h-7 rounded-full relative transition-colors ${
                required ? 'bg-emerald-500' : 'bg-gray-200'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all ${
                  required ? 'left-6' : 'left-1'
                }`}
              />
            </div>
            <span className="text-sm font-medium text-gray-700">Requerido</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => setVisible(!visible)}
              className={`w-12 h-7 rounded-full relative transition-colors ${
                visible ? 'bg-emerald-500' : 'bg-gray-200'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all ${
                  visible ? 'left-6' : 'left-1'
                }`}
              />
            </div>
            <span className="text-sm font-medium text-gray-700">Visible</span>
          </label>
        </div>

        {/* Preview */}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <p className="text-xs font-medium text-gray-500 mb-3">VISTA PREVIA</p>
          <QuestionPreview
            label={label || 'Texto de la pregunta'}
            type={type}
            placeholder={placeholder}
            options={checklistOptions}
            units={units}
            defaultUnit={defaultUnit}
          />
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
            disabled={!label.trim()}
            className="flex-1 px-4 py-3 text-white bg-emerald-500 rounded-xl font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {question ? 'Guardar cambios' : 'Agregar pregunta'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

function QuestionPreview({
  label,
  type,
  placeholder,
  options,
  units,
  defaultUnit
}: {
  label: string
  type: QuestionType
  placeholder?: string
  options?: ChecklistOption[]
  units?: UnitOption[]
  defaultUnit?: string
}) {
  switch (type) {
    case 'checklist':
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <div className="flex gap-2">
            {(options || DEFAULT_CHECKLIST_OPTIONS).map((opt) => (
              <button
                key={opt.id}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white flex items-center gap-1.5"
              >
                {opt.icon === 'check' && <Icon name="check" className="w-3 h-3 text-emerald-500" />}
                {opt.icon === 'x' && <Icon name="x" className="w-3 h-3 text-red-500" />}
                {opt.icon === 'minus' && <Icon name="minus" className="w-3 h-3 text-gray-400" />}
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )
    case 'unit-input':
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder={placeholder || '0'}
              disabled
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400"
            />
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              {(units || []).map((unit) => (
                <button
                  key={unit.id}
                  className={`px-3 py-2 text-sm ${
                    defaultUnit === unit.value
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  {unit.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )
    case 'textarea':
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <textarea
            placeholder={placeholder}
            disabled
            rows={3}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400 resize-none"
          />
        </div>
      )
    default:
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <input
            type={type === 'number' ? 'number' : 'text'}
            placeholder={placeholder}
            disabled
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400"
          />
        </div>
      )
  }
}
