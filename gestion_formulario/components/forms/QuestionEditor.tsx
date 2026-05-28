'use client'

import React, { useState, useEffect } from 'react'
import { Question, QuestionType, ChecklistOption, SelectOption, DEFAULT_CHECKLIST_OPTIONS, UNIT_PRESETS, UnitCategory, FieldWidth, SECTION_ICONS } from '@/types/form'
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
  const [icon, setIcon] = useState(question?.icon || '')
  const [width, setWidth] = useState<FieldWidth>(question?.width || 'full')
  const [rows, setRows] = useState(question?.rows || 3)
  const [showIconPicker, setShowIconPicker] = useState(false)
  
  const [checklistOptions, setChecklistOptions] = useState<ChecklistOption[]>(
    (question?.options as ChecklistOption[]) || [...DEFAULT_CHECKLIST_OPTIONS]
  )
  
  const [selectOptions, setSelectOptions] = useState<SelectOption[]>(
    (question?.type === 'select' || question?.type === 'select-visual') 
      ? (question?.options as SelectOption[]) || []
      : []
  )
  
  const [unitCategory, setUnitCategory] = useState<UnitCategory>(question?.unitCategory || 'peso')
  const [defaultUnit, setDefaultUnit] = useState(question?.defaultUnit || 'kg')
  const [maxSelections, setMaxSelections] = useState(question?.maxSelections || 1)

  // Reset form when opening/closing or question changes
  useEffect(() => {
    if (isOpen) {
      setLabel(question?.label || '')
      setType(question?.type || 'text')
      setPlaceholder(question?.placeholder || '')
      setRequired(question?.required ?? true)
      setVisible(question?.visible ?? true)
      setIcon(question?.icon || '')
      setWidth(question?.width || 'full')
      setRows(question?.rows || 3)
      setChecklistOptions((question?.options as ChecklistOption[]) || [...DEFAULT_CHECKLIST_OPTIONS])
      setSelectOptions(
        (question?.type === 'select' || question?.type === 'select-visual') 
          ? (question?.options as SelectOption[]) || []
          : []
      )
      setUnitCategory(question?.unitCategory || 'peso')
      setDefaultUnit(question?.defaultUnit || UNIT_PRESETS[question?.unitCategory || 'peso'][0]?.value || 'kg')
      setMaxSelections(question?.maxSelections || 1)
    }
  }, [isOpen, question])

  // Update default unit when category changes
  useEffect(() => {
    setDefaultUnit(UNIT_PRESETS[unitCategory][0]?.value || '')
  }, [unitCategory])

  const handleSave = () => {
    const newQuestion: Question = {
      id: question?.id || `q-${Date.now()}`,
      label,
      type,
      required,
      visible,
      order: question?.order || order,
      icon: ['text', 'textarea'].includes(type) && icon ? icon : undefined,
      width: ['text', 'textarea', 'number', 'date', 'time'].includes(type) ? width : undefined,
      placeholder: ['text', 'textarea', 'number'].includes(type) ? placeholder : undefined,
      rows: type === 'textarea' ? rows : undefined,
      options: type === 'checklist' ? checklistOptions : 
               (type === 'select' || type === 'select-visual') ? selectOptions : undefined,
      unitCategory: type === 'unit-input' ? unitCategory : undefined,
      units: type === 'unit-input' ? UNIT_PRESETS[unitCategory] : undefined,
      defaultUnit: type === 'unit-input' ? defaultUnit : undefined,
      maxSelections: type === 'select-visual' ? maxSelections : undefined
    }
    onSave(newQuestion)
  }

  // Checklist options management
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

  const resetToDefaultChecklist = () => {
    setChecklistOptions([...DEFAULT_CHECKLIST_OPTIONS])
  }

  // Select options management
  const addSelectOption = () => {
    const newOption: SelectOption = {
      id: `opt-${Date.now()}`,
      label: '',
      value: '',
      icon: type === 'select-visual' ? 'square' : undefined
    }
    setSelectOptions([...selectOptions, newOption])
  }

  const updateSelectOption = (index: number, updates: Partial<SelectOption>) => {
    const newOptions = [...selectOptions]
    newOptions[index] = { ...newOptions[index], ...updates }
    setSelectOptions(newOptions)
  }

  const removeSelectOption = (index: number) => {
    setSelectOptions(selectOptions.filter((_, i) => i !== index))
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

        {/* Configuration based on type */}
        {/* TEXT / TEXTAREA Configuration */}
        {['text', 'textarea'].includes(type) && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Configuración del campo</p>
            
            {/* Icon Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icono (opcional)
              </label>
              <div className="relative">
                <button
                  onClick={() => setShowIconPicker(!showIconPicker)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl flex items-center gap-3 hover:border-emerald-500 transition-colors bg-white"
                >
                  {icon ? (
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <Icon name={icon} className="w-5 h-5 text-emerald-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Icon name="square" className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                  <span className="text-gray-700">{icon ? icon : 'Sin icono'}</span>
                  <Icon name="chevron-down" className="w-4 h-4 text-gray-400 ml-auto" />
                </button>
                {showIconPicker && (
                  <div className="absolute z-20 mt-2 p-3 bg-white border border-gray-200 rounded-xl shadow-lg grid grid-cols-6 gap-2 max-w-sm">
                    <button
                      onClick={() => {
                        setIcon('')
                        setShowIconPicker(false)
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        !icon ? 'bg-emerald-100 text-emerald-600' : 'hover:bg-gray-100 text-gray-400'
                      }`}
                    >
                      <Icon name="x" className="w-5 h-5" />
                    </button>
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

            {/* Placeholder */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Placeholder
              </label>
              <input
                type="text"
                value={placeholder}
                onChange={(e) => setPlaceholder(e.target.value)}
                placeholder="Texto de ayuda dentro del campo"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            {/* Width Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ancho del campo
              </label>
              <select
                value={width}
                onChange={(e) => setWidth(e.target.value as FieldWidth)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
              >
                <option value="full">Completo (100%)</option>
                <option value="half">Medio (50%)</option>
              </select>
            </div>

            {/* Rows for textarea */}
            {type === 'textarea' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filas (altura)
                </label>
                <input
                  type="number"
                  value={rows}
                  onChange={(e) => setRows(Math.max(1, parseInt(e.target.value) || 3))}
                  min={1}
                  max={20}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
                />
              </div>
            )}
          </div>
        )}

        {/* NUMBER Configuration */}
        {type === 'number' && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Configuración del campo</p>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Placeholder
              </label>
              <input
                type="text"
                value={placeholder}
                onChange={(e) => setPlaceholder(e.target.value)}
                placeholder="Ej: 0"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ancho del campo
              </label>
              <select
                value={width}
                onChange={(e) => setWidth(e.target.value as FieldWidth)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
              >
                <option value="full">Completo (100%)</option>
                <option value="half">Medio (50%)</option>
              </select>
            </div>
          </div>
        )}

        {/* CHECKLIST Configuration - Improved UI */}
        {type === 'checklist' && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Opciones del Checklist</p>
              <button
                onClick={resetToDefaultChecklist}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium px-2 py-1 rounded-lg hover:bg-emerald-50 transition-colors"
              >
                Restaurar Sí/No/N/A
              </button>
            </div>
            
            <div className="space-y-2">
              {checklistOptions.map((option, index) => (
                <div 
                  key={option.id} 
                  className="bg-white rounded-xl p-3 border border-gray-200 flex items-center gap-3"
                >
                  <div className="flex gap-1">
                    {(['check', 'x', 'minus'] as const).map((iconType) => (
                      <button
                        key={iconType}
                        onClick={() => updateChecklistOption(index, { icon: iconType })}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                          option.icon === iconType
                            ? iconType === 'check' ? 'bg-emerald-100 text-emerald-600' :
                              iconType === 'x' ? 'bg-red-100 text-red-600' :
                              'bg-gray-200 text-gray-600'
                            : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                        }`}
                      >
                        <Icon name={iconType} className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={option.label}
                    onChange={(e) => updateChecklistOption(index, { 
                      label: e.target.value, 
                      value: e.target.value.toLowerCase().replace(/\s+/g, '_') 
                    })}
                    placeholder="Etiqueta de la opción"
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  />
                  <button
                    onClick={() => removeChecklistOption(index)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Icon name="trash" className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            
            <button
              onClick={addChecklistOption}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="plus" className="w-4 h-4" />
              Agregar opción
            </button>
          </div>
        )}

        {/* UNIT INPUT Configuration */}
        {type === 'unit-input' && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Configuración de unidades</p>
            
            {/* Unit Category Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría de unidad
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setUnitCategory('peso')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    unitCategory === 'peso'
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      unitCategory === 'peso' ? 'bg-emerald-100' : 'bg-gray-100'
                    }`}>
                      <Icon name="package" className={`w-5 h-5 ${
                        unitCategory === 'peso' ? 'text-emerald-600' : 'text-gray-500'
                      }`} />
                    </div>
                    <div className="text-left">
                      <span className={`font-medium block ${unitCategory === 'peso' ? 'text-emerald-700' : 'text-gray-700'}`}>
                        Peso
                      </span>
                      <span className="text-xs text-gray-500">Kg, Lb, Ton</span>
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => setUnitCategory('longitud')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    unitCategory === 'longitud'
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      unitCategory === 'longitud' ? 'bg-emerald-100' : 'bg-gray-100'
                    }`}>
                      <Icon name="ruler" className={`w-5 h-5 ${
                        unitCategory === 'longitud' ? 'text-emerald-600' : 'text-gray-500'
                      }`} />
                    </div>
                    <div className="text-left">
                      <span className={`font-medium block ${unitCategory === 'longitud' ? 'text-emerald-700' : 'text-gray-700'}`}>
                        Longitud
                      </span>
                      <span className="text-xs text-gray-500">Mt, Ft</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Default Unit */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unidad por defecto
              </label>
              <div className="flex gap-2">
                {UNIT_PRESETS[unitCategory].map((unit) => (
                  <button
                    key={unit.id}
                    onClick={() => setDefaultUnit(unit.value)}
                    className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                      defaultUnit === unit.value
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {unit.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SELECT Configuration - Improved UI */}
        {type === 'select' && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Opciones de selección</p>
            
            {selectOptions.length > 0 ? (
              <div className="space-y-2">
                {selectOptions.map((option, index) => (
                  <div 
                    key={option.id} 
                    className="bg-white rounded-xl p-3 border border-gray-200 flex items-center gap-3"
                  >
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 text-sm font-medium">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      value={option.label}
                      onChange={(e) =>
                        updateSelectOption(index, {
                          label: e.target.value,
                          value: e.target.value.toLowerCase().replace(/\s+/g, '_')
                        })
                      }
                      placeholder="Nombre de la opción"
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                    />
                    <button
                      onClick={() => removeSelectOption(index)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Icon name="trash" className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl p-6 border-2 border-dashed border-gray-200 text-center">
                <Icon name="list" className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No hay opciones aún</p>
              </div>
            )}
            
            <button
              onClick={addSelectOption}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="plus" className="w-4 h-4" />
              Agregar opción
            </button>
          </div>
        )}

        {/* SELECT-VISUAL Configuration - Improved UI */}
        {type === 'select-visual' && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Opciones visuales</p>
            
            {/* Max Selections */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cantidad máxima de selecciones
              </label>
              <input
                type="number"
                value={maxSelections}
                onChange={(e) => setMaxSelections(Math.max(1, parseInt(e.target.value) || 1))}
                min={1}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
              />
              <p className="text-xs text-gray-500 mt-1">
                {maxSelections === 1 ? 'Solo se puede seleccionar 1 opción' : `Se pueden seleccionar hasta ${maxSelections} opciones`}
              </p>
            </div>

            {/* Options */}
            {selectOptions.length > 0 ? (
              <div className="space-y-2">
                {selectOptions.map((option, index) => (
                  <div 
                    key={option.id} 
                    className="bg-white rounded-xl p-3 border border-gray-200"
                  >
                    <div className="flex items-center gap-3">
                      {/* Icon Selector for this option */}
                      <div className="relative">
                        <button
                          onClick={() => {
                            // Toggle dropdown for this specific option
                            const dropdown = document.getElementById(`icon-dropdown-${option.id}`)
                            if (dropdown) {
                              dropdown.classList.toggle('hidden')
                            }
                          }}
                          className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                          <Icon name={option.icon || 'square'} className="w-6 h-6 text-gray-600" />
                        </button>
                        <div 
                          id={`icon-dropdown-${option.id}`}
                          className="hidden absolute z-20 left-0 top-14 p-2 bg-white border border-gray-200 rounded-xl shadow-lg grid grid-cols-5 gap-1 w-48"
                        >
                          {SECTION_ICONS.slice(0, 20).map((iconName) => (
                            <button
                              key={iconName}
                              onClick={() => {
                                updateSelectOption(index, { icon: iconName })
                                document.getElementById(`icon-dropdown-${option.id}`)?.classList.add('hidden')
                              }}
                              className={`p-2 rounded-lg transition-colors ${
                                option.icon === iconName
                                  ? 'bg-emerald-100 text-emerald-600'
                                  : 'hover:bg-gray-100 text-gray-600'
                              }`}
                            >
                              <Icon name={iconName} className="w-4 h-4" />
                            </button>
                          ))}
                        </div>
                      </div>
                      <input
                        type="text"
                        value={option.label}
                        onChange={(e) =>
                          updateSelectOption(index, {
                            label: e.target.value,
                            value: e.target.value.toLowerCase().replace(/\s+/g, '_')
                          })
                        }
                        placeholder="Nombre de la opción"
                        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                      <button
                        onClick={() => removeSelectOption(index)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Icon name="trash" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl p-6 border-2 border-dashed border-gray-200 text-center">
                <Icon name="grid" className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No hay opciones aún</p>
              </div>
            )}
            
            <button
              onClick={addSelectOption}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="plus" className="w-4 h-4" />
              Agregar opción visual
            </button>

            {/* Preview */}
            {selectOptions.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Vista previa</p>
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {selectOptions.map((opt) => (
                      <div
                        key={opt.id}
                        className="flex flex-col items-center justify-center p-3 border-2 border-gray-200 rounded-xl min-w-[80px] hover:border-emerald-500 transition-colors cursor-pointer"
                      >
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-1">
                          <Icon name={opt.icon || 'square'} className="w-5 h-5 text-gray-600" />
                        </div>
                        <span className="text-xs text-gray-700 text-center">{opt.label || 'Opción'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DATE/TIME Configuration */}
        {['date', 'time'].includes(type) && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Configuración del campo</p>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ancho del campo
              </label>
              <select
                value={width}
                onChange={(e) => setWidth(e.target.value as FieldWidth)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white"
              >
                <option value="full">Completo (100%)</option>
                <option value="half">Medio (50%)</option>
              </select>
            </div>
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
            icon={icon}
            width={width}
            rows={rows}
            options={type === 'checklist' ? checklistOptions : type === 'select' || type === 'select-visual' ? selectOptions : undefined}
            unitCategory={unitCategory}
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
  icon,
  width,
  rows,
  options,
  unitCategory,
  defaultUnit
}: {
  label: string
  type: QuestionType
  placeholder?: string
  icon?: string
  width?: FieldWidth
  rows?: number
  options?: ChecklistOption[] | SelectOption[]
  unitCategory?: UnitCategory
  defaultUnit?: string
}) {
  const widthClass = width === 'half' ? 'max-w-[50%]' : 'w-full'

  switch (type) {
    case 'checklist':
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <div className="flex gap-2">
            {((options as ChecklistOption[]) || DEFAULT_CHECKLIST_OPTIONS).map((opt) => (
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
      const units = unitCategory ? UNIT_PRESETS[unitCategory] : UNIT_PRESETS.peso
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="0"
              disabled
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400"
            />
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              {units.map((unit) => (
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
        <div className={widthClass}>
          <div className="flex items-center gap-2 mb-2">
            {icon && (
              <Icon name={icon} className="w-4 h-4 text-gray-500" />
            )}
            <p className="text-sm text-gray-800">{label}</p>
          </div>
          <textarea
            placeholder={placeholder}
            disabled
            rows={rows || 3}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400 resize-none"
          />
        </div>
      )
    case 'select':
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <select
            disabled
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400"
          >
            <option>Seleccionar...</option>
            {((options as SelectOption[]) || []).map((opt) => (
              <option key={opt.id}>{opt.label}</option>
            ))}
          </select>
        </div>
      )
    case 'select-visual':
      return (
        <div>
          <p className="text-sm text-gray-800 mb-2">{label}</p>
          <div className="flex flex-wrap gap-2">
            {((options as SelectOption[]) || []).map((opt) => (
              <div
                key={opt.id}
                className="flex flex-col items-center justify-center p-3 border-2 border-gray-200 rounded-xl min-w-[70px] hover:border-emerald-500 transition-colors"
              >
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mb-1">
                  <Icon name={opt.icon || 'square'} className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-xs text-gray-700">{opt.label || 'Opción'}</span>
              </div>
            ))}
          </div>
        </div>
      )
    default:
      return (
        <div className={widthClass}>
          <div className="flex items-center gap-2 mb-2">
            {icon && (
              <Icon name={icon} className="w-4 h-4 text-gray-500" />
            )}
            <p className="text-sm text-gray-800">{label}</p>
          </div>
          <input
            type={type === 'number' ? 'number' : type === 'date' ? 'date' : type === 'time' ? 'time' : 'text'}
            placeholder={placeholder}
            disabled
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-white text-gray-400"
          />
        </div>
      )
  }
}
