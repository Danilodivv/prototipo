export type QuestionType = 
  | 'text' 
  | 'textarea' 
  | 'number' 
  | 'checklist' 
  | 'select' 
  | 'select-visual'
  | 'unit-input' 
  | 'toggle-group'
  | 'date'
  | 'time'

export type UnitCategory = 'peso' | 'longitud'

export interface ChecklistOption {
  id: string
  label: string
  value: string
  icon?: 'check' | 'x' | 'minus'
}

export interface SelectOption {
  id: string
  label: string
  value: string
  icon?: string
}

export interface UnitOption {
  id: string
  label: string
  value: string
}

export type FieldWidth = 'full' | 'half'

export interface Question {
  id: string
  label: string
  type: QuestionType
  placeholder?: string
  required: boolean
  visible: boolean
  order: number
  icon?: string
  width?: FieldWidth
  rows?: number // for textarea
  options?: ChecklistOption[] | SelectOption[]
  unitCategory?: UnitCategory // for unit-input
  units?: UnitOption[]
  defaultUnit?: string
  maxSelections?: number // for select-visual (replaces selectionMultiple)
  validation?: {
    min?: number
    max?: number
    pattern?: string
  }
}

export interface Section {
  id: string
  title: string
  subtitle: string
  icon: string
  identifier: string
  order: number
  questions: Question[]
  isBaseSection?: boolean
}

export interface Form {
  id: string
  name: string
  description: string
  sections: Section[]
  createdAt: string
  updatedAt: string
  isBase?: boolean
  status: 'draft' | 'published'
}

// Default checklist options
export const DEFAULT_CHECKLIST_OPTIONS: ChecklistOption[] = [
  { id: '1', label: 'Sí', value: 'si', icon: 'check' },
  { id: '2', label: 'No', value: 'no', icon: 'x' },
  { id: '3', label: 'N/A', value: 'na', icon: 'minus' }
]

// Unit presets by category
export const UNIT_PRESETS: Record<UnitCategory, UnitOption[]> = {
  peso: [
    { id: 'kg', label: 'Kg', value: 'kg' },
    { id: 'lb', label: 'Lb', value: 'lb' },
    { id: 'ton', label: 'Ton', value: 'ton' }
  ],
  longitud: [
    { id: 'mt', label: 'Mt', value: 'mt' },
    { id: 'ft', label: 'Ft', value: 'ft' }
  ]
}

// Available icons for sections and questions
export const SECTION_ICONS = [
  'info', 'calendar', 'users', 'check-circle', 'shield', 'settings',
  'clipboard', 'file-text', 'tool', 'truck', 'map-pin', 'alert-triangle',
  'lock', 'unlock', 'eye', 'edit', 'layers', 'grid', 'list', 'package',
  'building', 'phone', 'mail', 'hash', 'tag', 'bookmark', 'flag',
  'star', 'heart', 'clock', 'bell', 'home', 'briefcase', 'folder'
]
