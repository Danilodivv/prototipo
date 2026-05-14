"use client";

import { RespuestaCheck } from "./types";
import { Check, X, Minus } from "lucide-react";

interface SeccionChecklistProps {
  preguntas: string[];
  respuestas: RespuestaCheck[];
  onChange: (index: number, value: RespuestaCheck) => void;
}

type Opcion = { value: RespuestaCheck; label: string; icon: React.ReactNode };

const opciones: Opcion[] = [
  {
    value: "si",
    label: "Sí",
    icon: <Check size={13} strokeWidth={2.5} />,
  },
  {
    value: "no",
    label: "No",
    icon: <X size={13} strokeWidth={2.5} />,
  },
  {
    value: "na",
    label: "N/A",
    icon: <Minus size={13} strokeWidth={2.5} />,
  },
];

const colorMap: Record<string, string> = {
  si: "border-green-500 bg-green-500 text-white shadow-green-200",
  no: "border-red-400 bg-red-500 text-white shadow-red-100",
  na: "border-gray-300 bg-gray-400 text-white shadow-gray-100",
};

const hoverMap: Record<string, string> = {
  si: "hover:border-green-400 hover:bg-green-50 hover:text-green-700",
  no: "hover:border-red-300 hover:bg-red-50 hover:text-red-600",
  na: "hover:border-gray-300 hover:bg-gray-100 hover:text-gray-600",
};

export default function SeccionChecklist({
  preguntas,
  respuestas,
  onChange,
}: SeccionChecklistProps) {
  return (
    <div className="flex flex-col divide-y divide-green-50">
      {preguntas.map((pregunta, idx) => {
        const respuesta = respuestas[idx];
        return (
          <div
            key={idx}
            className={`flex flex-col gap-2.5 py-3 first:pt-0 last:pb-0 transition-colors ${
              respuesta ? "bg-transparent" : ""
            }`}
          >
            {/* Número + pregunta */}
            <div className="flex items-start gap-2.5">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center mt-0.5">
                {idx + 1}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed flex-1">
                {pregunta}
              </p>
            </div>

            {/* Opciones */}
            <div className="flex gap-2 ml-8">
              {opciones.map((op) => {
                const isSelected = respuesta === op.value;
                return (
                  <button
                    key={op.value ?? "null"}
                    type="button"
                    onClick={() =>
                      onChange(idx, isSelected ? null : op.value)
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 text-xs font-semibold transition-all duration-150 active:scale-95 shadow-sm ${
                      isSelected
                        ? `${colorMap[op.value!]} shadow-md`
                        : `border-gray-200 bg-white text-gray-400 ${hoverMap[op.value!]}`
                    }`}
                  >
                    {op.icon}
                    {op.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
