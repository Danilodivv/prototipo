import { Form, Section, DEFAULT_CHECKLIST_OPTIONS, UNIT_PRESETS } from '@/types/form'

export const BASE_SECTIONS: Section[] = [
  {
    id: 'section-info',
    title: 'Información General',
    subtitle: 'Completa los datos básicos del trabajo a realizar',
    icon: 'info',
    identifier: 'info',
    order: 1,
    isBaseSection: true,
    questions: [
      {
        id: 'q1',
        label: 'Modalidad',
        type: 'text',
        placeholder: 'Ej: Contratista',
        required: true,
        visible: true,
        order: 1,
        icon: 'building',
        width: 'half'
      },
      {
        id: 'q2',
        label: 'Placa',
        type: 'text',
        placeholder: 'Ej: ABC-123',
        required: true,
        visible: true,
        order: 2,
        icon: 'tag',
        width: 'half'
      },
      {
        id: 'q3',
        label: 'Móvil',
        type: 'text',
        placeholder: 'Ej: M001',
        required: false,
        visible: true,
        order: 3,
        icon: 'phone',
        width: 'half'
      },
      {
        id: 'q4',
        label: 'Regional',
        type: 'text',
        placeholder: 'Ej: Centro',
        required: true,
        visible: true,
        order: 4,
        icon: 'map-pin',
        width: 'half'
      },
      {
        id: 'q5',
        label: 'Orden de Trabajo',
        type: 'text',
        placeholder: 'N° orden',
        required: true,
        visible: true,
        order: 5,
        icon: 'clipboard',
        width: 'half'
      },
      {
        id: 'q6',
        label: 'N° Consignación',
        type: 'text',
        placeholder: 'N° consig.',
        required: false,
        visible: true,
        order: 6,
        icon: 'hash',
        width: 'half'
      },
      {
        id: 'q7',
        label: 'Dirección',
        type: 'text',
        placeholder: 'Dirección del sitio de trabajo',
        required: true,
        visible: true,
        order: 7,
        icon: 'home',
        width: 'full'
      },
      {
        id: 'q8',
        label: 'Descripción de la Actividad',
        type: 'textarea',
        placeholder: 'Describa detalladamente la actividad a realizar...',
        required: true,
        visible: true,
        order: 8,
        icon: 'file-text',
        width: 'full',
        rows: 4
      }
    ]
  },
  {
    id: 'section-fechas',
    title: 'Fechas y Horarios',
    subtitle: 'Define el cronograma de la actividad',
    icon: 'calendar',
    identifier: 'fechas',
    order: 2,
    isBaseSection: true,
    questions: [
      {
        id: 'q9',
        label: 'Fecha de Inicio',
        type: 'date',
        required: true,
        visible: true,
        order: 1,
        width: 'half'
      },
      {
        id: 'q10',
        label: 'Hora de Inicio',
        type: 'time',
        required: true,
        visible: true,
        order: 2,
        width: 'half'
      },
      {
        id: 'q11',
        label: 'Fecha de Finalización',
        type: 'date',
        required: false,
        visible: true,
        order: 3,
        width: 'half'
      }
    ]
  },
  {
    id: 'section-equipo',
    title: 'Equipo de Trabajo en Alturas',
    subtitle: 'Selecciona el equipo que se utilizará (solo uno)',
    icon: 'tool',
    identifier: 'equipo',
    order: 3,
    isBaseSection: true,
    questions: [
      {
        id: 'q-equipo-visual',
        label: 'Tipo de Equipo',
        type: 'select-visual',
        required: true,
        visible: true,
        order: 1,
        maxSelections: 1,
        options: [
          { id: 'opt1', label: 'Pretal', value: 'pretal', icon: 'layers' },
          { id: 'opt2', label: 'Escalera', value: 'escalera', icon: 'git-branch' },
          { id: 'opt3', label: 'Canasta', value: 'canasta', icon: 'grid' },
          { id: 'opt4', label: 'Andamio', value: 'andamio', icon: 'layout' },
          { id: 'opt5', label: 'Torre', value: 'torre', icon: 'radio' },
          { id: 'opt6', label: 'Plataforma', value: 'plataforma', icon: 'square' },
          { id: 'opt7', label: 'Ninguno', value: 'ninguno', icon: 'minus-circle' }
        ]
      }
    ]
  },
  {
    id: 'section-verificacion',
    title: 'Verificación de Equipos',
    subtitle: 'Verifica el estado de los equipos de protección',
    icon: 'check-circle',
    identifier: 'verif',
    order: 4,
    isBaseSection: true,
    questions: [
      {
        id: 'q12',
        label: '¿El arnés se encuentra en buen estado?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 1,
        options: DEFAULT_CHECKLIST_OPTIONS
      },
      {
        id: 'q13',
        label: '¿Las líneas de vida están certificadas?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 2,
        options: DEFAULT_CHECKLIST_OPTIONS
      },
      {
        id: 'q14',
        label: '¿Los conectores están en buen estado?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 3,
        options: DEFAULT_CHECKLIST_OPTIONS
      }
    ]
  },
  {
    id: 'section-seguridad',
    title: 'Seguridad General',
    subtitle: 'Verifica las condiciones generales de seguridad del sitio',
    icon: 'shield',
    identifier: 'seg',
    order: 5,
    isBaseSection: true,
    questions: [
      {
        id: 'q15',
        label: '¿Existe riesgo de caída de objetos al personal en el área inferior?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 1,
        options: DEFAULT_CHECKLIST_OPTIONS
      },
      {
        id: 'q16',
        label: '¿Se verificó la capacidad de carga de los puntos de anclaje?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 2,
        options: DEFAULT_CHECKLIST_OPTIONS
      },
      {
        id: 'q17',
        label: '¿Las condiciones climáticas permiten realizar el trabajo de forma segura?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 3,
        options: DEFAULT_CHECKLIST_OPTIONS
      },
      {
        id: 'q18',
        label: '¿Se cuenta con sistema de comunicación operativo entre el equipo?',
        type: 'checklist',
        required: true,
        visible: true,
        order: 4,
        options: DEFAULT_CHECKLIST_OPTIONS
      }
    ]
  },
  {
    id: 'section-proteccion',
    title: 'Equipos de Protección',
    subtitle: 'Selecciona los equipos de protección personal',
    icon: 'shield',
    identifier: 'prot',
    order: 6,
    isBaseSection: true,
    questions: [
      {
        id: 'q-epp-visual',
        label: 'EPP Requeridos',
        type: 'select-visual',
        required: true,
        visible: true,
        order: 1,
        maxSelections: 6,
        options: [
          { id: 'epp1', label: 'Casco', value: 'casco', icon: 'hard-hat' },
          { id: 'epp2', label: 'Guantes', value: 'guantes', icon: 'hand' },
          { id: 'epp3', label: 'Gafas', value: 'gafas', icon: 'eye' },
          { id: 'epp4', label: 'Arnés', value: 'arnes', icon: 'link' },
          { id: 'epp5', label: 'Botas', value: 'botas', icon: 'footprints' },
          { id: 'epp6', label: 'Chaleco', value: 'chaleco', icon: 'shirt' }
        ]
      }
    ]
  },
  {
    id: 'section-izaje',
    title: 'Plan de Izaje de Carga',
    subtitle: 'Configura los parámetros del izaje y verifica la capacidad',
    icon: 'package',
    identifier: 'izaje',
    order: 7,
    isBaseSection: true,
    questions: [
      {
        id: 'q19',
        label: 'Nombre de la Carga',
        type: 'text',
        placeholder: 'Ej: Motor eléctrico 500kg',
        required: true,
        visible: true,
        order: 1,
        width: 'full'
      },
      {
        id: 'q20',
        label: 'Frente de Operación',
        type: 'toggle-group',
        required: true,
        visible: true,
        order: 2,
        options: [
          { id: 'frente', label: 'Frente', value: 'frente' },
          { id: 'lado', label: 'Lado', value: 'lado' },
          { id: 'atras', label: 'Atrás', value: 'atras' },
          { id: '360', label: '360°', value: '360' }
        ]
      },
      {
        id: 'q21',
        label: 'Capacidad de Eslingas',
        type: 'unit-input',
        required: true,
        visible: true,
        order: 3,
        unitCategory: 'peso',
        units: UNIT_PRESETS.peso,
        defaultUnit: 'kg'
      },
      {
        id: 'q22',
        label: 'Longitud de Eslingas',
        type: 'unit-input',
        required: false,
        visible: true,
        order: 4,
        unitCategory: 'longitud',
        units: UNIT_PRESETS.longitud,
        defaultUnit: 'mt'
      }
    ]
  },
  {
    id: 'section-firmas',
    title: 'Firmas y Aprobaciones',
    subtitle: 'Registra las firmas de los responsables',
    icon: 'edit',
    identifier: 'firmas',
    order: 8,
    isBaseSection: true,
    questions: [
      {
        id: 'q23',
        label: 'Nombre del Responsable',
        type: 'text',
        placeholder: 'Nombre completo',
        required: true,
        visible: true,
        order: 1,
        icon: 'users',
        width: 'half'
      },
      {
        id: 'q24',
        label: 'Cargo',
        type: 'text',
        placeholder: 'Cargo del responsable',
        required: true,
        visible: true,
        order: 2,
        icon: 'briefcase',
        width: 'half'
      }
    ]
  }
]

export const SAMPLE_FORMS: Form[] = [
  {
    id: 'form-1',
    name: 'Formulario General ATS',
    description: 'Formulario estándar para Análisis de Trabajo Seguro',
    sections: BASE_SECTIONS.slice(0, 5),
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    isBase: true,
    status: 'published'
  },
  {
    id: 'form-2',
    name: 'Formulario Izaje de Cargas',
    description: 'Formulario especializado para operaciones de izaje',
    sections: [BASE_SECTIONS[0], BASE_SECTIONS[1], BASE_SECTIONS[6]],
    createdAt: '2024-02-10',
    updatedAt: '2024-02-15',
    status: 'published'
  }
]

export const QUESTION_TYPES = [
  { value: 'text', label: 'Texto', description: 'Campo de texto simple' },
  { value: 'textarea', label: 'Texto largo', description: 'Área de texto multilínea' },
  { value: 'number', label: 'Número', description: 'Solo valores numéricos' },
  { value: 'checklist', label: 'Checklist', description: 'Opciones Sí/No/N/A' },
  { value: 'select', label: 'Selección', description: 'Lista desplegable' },
  { value: 'select-visual', label: 'Selección visual', description: 'Opciones con íconos' },
  { value: 'unit-input', label: 'Con unidad', description: 'Número con unidad de medida' },
  { value: 'toggle-group', label: 'Grupo de toggles', description: 'Botones de selección' },
  { value: 'date', label: 'Fecha', description: 'Selector de fecha' },
  { value: 'time', label: 'Hora', description: 'Selector de hora' }
]
