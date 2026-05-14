export type QuestionType = 
  | 'text' 
  | 'textarea' 
  | 'number' 
  | 'checklist' 
  | 'select' 
  | 'radio' 
  | 'unit-input' 
  | 'icon-select'
  | 'toggle-group'
  | 'date'
  | 'time'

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

export interface Question {
  id: string
  label: string
  type: QuestionType
  placeholder?: string
  required: boolean
  visible: boolean
  order: number
  options?: ChecklistOption[] | SelectOption[]
  units?: UnitOption[]
  defaultUnit?: string
  helperText?: string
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
  sectionType?: 'questions' | 'selection' // 'selection' for sections like equipment selection
  selectionOptions?: SelectOption[]
  selectionMultiple?: boolean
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

// Available icons for sections
export const SECTION_ICONS = [
  'info', 'calendar', 'users', 'check-circle', 'shield', 'settings',
  'clipboard', 'file-text', 'tool', 'truck', 'map-pin', 'alert-triangle',
  'lock', 'unlock', 'eye', 'edit', 'layers', 'grid', 'list', 'package'
]

// Equipment icons for selection type sections
export const EQUIPMENT_ICONS: Record<string, string> = {
  'pretal': 'layers',
  'escalera': 'git-branch',
  'canasta': 'grid',
  'andamio': 'layout',
  'torre': 'radio',
  'plataforma': 'square'
}
