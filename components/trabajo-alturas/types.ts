export type RespuestaCheck = "si" | "no" | "na" | null;
export type UnidadPeso = "Lb" | "Kg" | "Ton";
export type UnidadLongitud = "Mt" | "Ft";
export type FrenteOperacion = "Frente" | "Lado" | "Atras" | "360" | "";
export type TipoEslinga = "Cable" | "Cadena" | "Malla" | "Sintetica" | "";
export type TipoConexion = "Vertical" | "Casada" | "Ahorcada" | "Canasta" | "";

export interface ValorConUnidad {
  valor: number | "";
  unidad: UnidadPeso;
}

export interface ValorConUnidadLongitud {
  valor: number | "";
  unidad: UnidadLongitud;
}

export interface PlanIzaje {
  nombreCarga: string;
  frenteOperacion: FrenteOperacion;
  
  // Selección de Aparejos - Eslingas
  eslingaCapacidad: ValorConUnidad;
  eslingaTipo: TipoEslinga;
  eslingaConexion: TipoConexion;
  pesoAparejo: ValorConUnidad;
  
  // Cálculo de Izaje de Carga
  pesoCarga: ValorConUnidad;
  pesoEslingas: ValorConUnidad;
  pesoGanchos: ValorConUnidad;
  otrosPesos: ValorConUnidad;
  cargaBrutaTotal: ValorConUnidad;
  
  // Capacidad de la Grúa
  capacidadGrua: ValorConUnidad;
  
  // Posiciones
  longitudInicialPluma: ValorConUnidadLongitud;
  longitudFinalPluma: ValorConUnidadLongitud;
  
  // Porcentaje
  porcentajeCapacidad: number;
}

export interface PersonaFirma {
  id: string;
  nombre: string;
  apellido: string;
  cargo: string;
  firmaUrl: string;
}

export interface FormData {
  // Sección inicial
  modalidad: string;
  placa: string;
  movil: string;
  regional: string;
  ordenTrabajo: string;
  nConsignacion: string;
  direccion: string;
  descripcion: string;

  // Fechas y horas
  fechaInicio: string;
  horaInicio: string;
  fechaFin: string;
  horaFin: string;

  // Equipo (radio)
  equipo: string;

  // Verificación inicial (11 preguntas)
  verificacionInicial: RespuestaCheck[];

  // Seguridad general (11 preguntas)
  seguridadGeneral: RespuestaCheck[];

  // Consideraciones protección y rescate (6 preguntas)
  proteccionRescate: RespuestaCheck[];

  // Plan de Izaje de Carga
  planIzaje: PlanIzaje;

  // Personal asignado (precargado)
  personalAsignado: PersonaFirma[];
}

export const EQUIPOS = [
  "Pretal",
  "Escalera",
  "Canasta",
  "Andamio",
  "Torre",
  "Plataforma",
  "Ninguno",
] as const;

export const VERIFICACION_INICIAL_PREGUNTAS = [
  "¿Se verificó el estado de los equipos de protección individual (EPI)?",
  "¿El trabajador cuenta con certificado de trabajo en alturas vigente?",
  "¿Se realizó inspección visual del área de trabajo?",
  "¿Se identificaron y señalizaron los riesgos del área?",
  "¿Se cuenta con permiso de trabajo en alturas autorizado?",
  "¿Se verificaron los puntos de anclaje disponibles?",
  "¿El arnés y los conectores están en buen estado?",
  "¿Se inspeccionó la escalera o equipo de acceso a utilizar?",
  "¿Se realizó la charla de seguridad preoperacional?",
  "¿El área de trabajo está debidamente delimitada?",
  "¿Se cuenta con kit de primeros auxilios en el sitio?",
];

export const SEGURIDAD_GENERAL_PREGUNTAS = [
  "¿Existe riesgo de caída de objetos al personal en el área inferior?",
  "¿Se verificó la capacidad de carga de los puntos de anclaje?",
  "¿Las condiciones climáticas permiten realizar el trabajo de forma segura?",
  "¿Se cuenta con sistema de comunicación operativo entre el equipo?",
  "¿El personal conoce el plan de emergencia y evacuación?",
  "¿Se han descartado riesgos eléctricos en la zona de trabajo?",
  "¿El equipo de trabajo está completamente equipado con EPP?",
  "¿Se verificó que no existan interferencias con otras actividades?",
  "¿Se cuenta con iluminación adecuada en el área de trabajo?",
  "¿Se realizó revisión del entorno para identificar riesgos adicionales?",
  "¿El supervisor de seguridad aprobó el inicio de la actividad?",
];

export const PROTECCION_RESCATE_PREGUNTAS = [
  "¿Se ha definido el plan de rescate específico para esta actividad?",
  "¿El personal conoce los procedimientos de rescate en alturas?",
  "¿Se cuenta con equipos de rescate disponibles y en buen estado?",
  "¿Existe personal entrenado en primeros auxilios en el sitio?",
  "¿Se han establecido las rutas de evacuación y puntos de encuentro?",
  "¿Se realizó simulacro o revisión del procedimiento de rescate?",
];
