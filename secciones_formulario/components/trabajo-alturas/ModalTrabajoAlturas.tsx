"use client";

import { useState, useEffect, useCallback } from "react";
import {
  X,
  ChevronRight,
  ChevronLeft,
  Send,
  HardHat,
  ClipboardCheck,
  Calendar,
  Wrench,
  Shield,
  ShieldCheck,
  Anchor,
  Weight,
  Users,
} from "lucide-react";

import {
  FormData,
  RespuestaCheck,
  PlanIzaje,
  VERIFICACION_INICIAL_PREGUNTAS,
  SEGURIDAD_GENERAL_PREGUNTAS,
  PROTECCION_RESCATE_PREGUNTAS,
} from "./types";
import SeccionInfo from "./SeccionInfo";
import SeccionFechas from "./SeccionFechas";
import SeccionEquipo from "./SeccionEquipo";
import SeccionChecklist from "./SeccionChecklist";
import SectionHeader from "./SectionHeader";
import ProgressBar from "./ProgressBar";
import SeccionPlanIzaje from "./SeccionPlanIzaje";
import SeccionFirmas from "./SeccionFirmas";

interface ModalTrabajoAlturasProps {
  open: boolean;
  onClose: () => void;
}

const INITIAL_PLAN_IZAJE: PlanIzaje = {
  nombreCarga: "",
  frenteOperacion: "",
  eslingaCapacidad: { valor: "", unidad: "Kg" },
  eslingaTipo: "",
  eslingaConexion: "",
  pesoAparejo: { valor: "", unidad: "Kg" },
  pesoCarga: { valor: "", unidad: "Kg" },
  pesoEslingas: { valor: "", unidad: "Kg" },
  pesoGanchos: { valor: "", unidad: "Kg" },
  otrosPesos: { valor: "", unidad: "Kg" },
  cargaBrutaTotal: { valor: 0, unidad: "Kg" },
  capacidadGrua: { valor: "", unidad: "Kg" },
  longitudInicialPluma: { valor: "", unidad: "Mt" },
  longitudFinalPluma: { valor: "", unidad: "Mt" },
  porcentajeCapacidad: 0,
};

// Sample pre-loaded personnel for demo
const PERSONAL_DEMO = [
  {
    id: "1",
    nombre: "Carlos",
    apellido: "Rodriguez Martinez",
    cargo: "Supervisor de Seguridad",
    firmaUrl: "",
  },
  {
    id: "2",
    nombre: "Maria Elena",
    apellido: "Gomez Perez",
    cargo: "Técnico en Alturas",
    firmaUrl: "",
  },
  {
    id: "3",
    nombre: "Juan Pablo",
    apellido: "Hernandez Lopez",
    cargo: "Operador de Grúa",
    firmaUrl: "",
  },
];

const INITIAL_FORM: FormData = {
  modalidad: "",
  placa: "",
  movil: "",
  regional: "",
  ordenTrabajo: "",
  nConsignacion: "",
  direccion: "",
  descripcion: "",
  fechaInicio: "",
  horaInicio: "",
  fechaFin: "",
  horaFin: "",
  equipo: "",
  verificacionInicial: Array(11).fill(null),
  seguridadGeneral: Array(11).fill(null),
  proteccionRescate: Array(6).fill(null),
  planIzaje: INITIAL_PLAN_IZAJE,
  personalAsignado: PERSONAL_DEMO,
};

const STEP_LABELS = [
  "Info",
  "Fechas",
  "Equipo",
  "Verif.",
  "Seg.",
  "Prot.",
  "Izaje",
  "Firmas",
];

type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export default function ModalTrabajoAlturas({
  open,
  onClose,
}: ModalTrabajoAlturasProps) {
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  // Lock scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep(0);
      setForm(INITIAL_FORM);
      setSubmitted(false);
    }, 300);
  }, [onClose]);

  const updateField = useCallback(
    (field: keyof FormData, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const updateChecklist = useCallback(
    (
      section: "verificacionInicial" | "seguridadGeneral" | "proteccionRescate",
      index: number,
      value: RespuestaCheck
    ) => {
      setForm((prev) => {
        const updated = [...prev[section]];
        updated[index] = value;
        return { ...prev, [section]: updated };
      });
    },
    []
  );

  const updatePlanIzaje = useCallback((planIzaje: PlanIzaje) => {
    setForm((prev) => ({ ...prev, planIzaje }));
  }, []);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (!open) return null;

  const stepContent: Record<Step, React.ReactNode> = {
    0: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<ClipboardCheck size={20} />}
          title="Información General"
          subtitle="Completa los datos básicos del trabajo a realizar"
          badge="Paso 1"
        />
        <SeccionInfo data={form} onChange={updateField} />
      </div>
    ),
    1: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<Calendar size={20} />}
          title="Fechas y Horarios"
          subtitle="Define el período de ejecución de la actividad"
          badge="Paso 2"
        />
        <SeccionFechas data={form} onChange={updateField} />
      </div>
    ),
    2: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<Wrench size={20} />}
          title="Equipo de Trabajo en Alturas"
          subtitle="Selecciona el equipo que se utilizará (solo uno)"
          badge="Paso 3"
        />
        <SeccionEquipo
          value={form.equipo}
          onChange={(v) => updateField("equipo", v)}
        />
        {!form.equipo && (
          <p className="text-xs text-amber-600 text-center bg-amber-50 py-2.5 px-3 rounded-xl border border-amber-200">
            Debes seleccionar al menos una opción de equipo.
          </p>
        )}
      </div>
    ),
    3: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<HardHat size={20} />}
          title="Verificación Inicial y Alistamiento en Sitio"
          subtitle="Confirma el estado de cada ítem antes de iniciar"
          badge="Paso 4"
        />
        <SeccionChecklist
          preguntas={VERIFICACION_INICIAL_PREGUNTAS}
          respuestas={form.verificacionInicial}
          onChange={(i, v) =>
            updateChecklist("verificacionInicial", i, v)
          }
        />
      </div>
    ),
    4: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<Shield size={20} />}
          title="Seguridad General"
          subtitle="Verifica las condiciones generales de seguridad del sitio"
          badge="Paso 5"
        />
        <SeccionChecklist
          preguntas={SEGURIDAD_GENERAL_PREGUNTAS}
          respuestas={form.seguridadGeneral}
          onChange={(i, v) => updateChecklist("seguridadGeneral", i, v)}
        />
      </div>
    ),
    5: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<ShieldCheck size={20} />}
          title="Consideraciones sobre Medidas de Protección y Rescate"
          subtitle="Verifica que los protocolos de rescate estén listos"
          badge="Paso 6"
        />
        <SeccionChecklist
          preguntas={PROTECCION_RESCATE_PREGUNTAS}
          respuestas={form.proteccionRescate}
          onChange={(i, v) => updateChecklist("proteccionRescate", i, v)}
        />
      </div>
    ),
    6: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<Weight size={20} />}
          title="Plan de Izaje de Carga"
          subtitle="Configura los parámetros del izaje y verifica la capacidad"
          badge="Paso 7"
        />
        <SeccionPlanIzaje
          data={form.planIzaje}
          onChange={updatePlanIzaje}
        />
      </div>
    ),
    7: (
      <div className="flex flex-col gap-5">
        <SectionHeader
          icon={<Users size={20} />}
          title="Personal Asignado"
          subtitle="Revisa el personal y sus firmas en el documento"
          badge="Paso 8"
        />
        <SeccionFirmas personal={form.personalAsignado} />
      </div>
    ),
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Permiso de trabajo en alturas"
        className="fixed inset-x-0 bottom-0 sm:inset-0 sm:flex sm:items-center sm:justify-center z-50"
      >
        <div className="relative w-full sm:max-w-lg sm:mx-4 bg-white sm:rounded-3xl rounded-t-3xl shadow-2xl flex flex-col max-h-[95dvh] sm:max-h-[90vh] overflow-hidden">

          {/* Header sticky */}
          <div className="flex-shrink-0 bg-white border-b border-green-100">
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-green-500 flex items-center justify-center shadow-md shadow-green-200">
                  <Anchor size={16} className="text-white" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 leading-tight">
                    Trabajo en Alturas
                  </h2>
                  <p className="text-[10px] text-green-600 font-semibold uppercase tracking-wide">
                    Permiso de Trabajo Seguro
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 flex items-center justify-center rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                aria-label="Cerrar modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Progress */}
            <div className="px-5 pb-4">
              <ProgressBar
                step={step}
                totalSteps={8}
                stepLabels={STEP_LABELS}
              />
            </div>
          </div>

          {/* Content scrollable */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-5 p-8 min-h-[300px]">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <ShieldCheck size={40} className="text-green-500" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    ¡Permiso Registrado!
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                    El permiso de trabajo en alturas ha sido enviado
                    correctamente. Procede con precaución.
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="px-6 py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors shadow-md shadow-green-200 active:scale-95"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <div className="p-5">{stepContent[step]}</div>
            )}
          </div>

          {/* Footer sticky */}
          {!submitted && (
            <div className="flex-shrink-0 bg-white border-t border-green-100 px-5 py-4">
              <div className="flex gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as Step)}
                    className="flex items-center gap-1.5 px-4 py-3 rounded-2xl border-2 border-green-200 text-green-700 font-semibold text-sm hover:bg-green-50 transition-all active:scale-95"
                  >
                    <ChevronLeft size={16} />
                    Anterior
                  </button>
                )}

                {step < 7 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s + 1) as Step)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition-all shadow-md shadow-green-200 active:scale-95"
                  >
                    Siguiente
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-green-600 text-white font-bold text-sm hover:bg-green-700 transition-all shadow-md shadow-green-300 active:scale-95"
                  >
                    <Send size={16} />
                    Enviar Permiso
                  </button>
                )}
              </div>

              {/* Step counter */}
              <p className="text-center text-[10px] text-gray-400 mt-2.5 font-medium">
                Sección {step + 1} de 8
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
