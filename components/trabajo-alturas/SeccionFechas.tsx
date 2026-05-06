"use client";

import { FormData } from "./types";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface SeccionFechasProps {
  data: FormData;
  onChange: (field: keyof FormData, value: string) => void;
}

interface DateTimeGroupProps {
  label: string;
  colorClass: string;
  fechaField: keyof FormData;
  horaField: keyof FormData;
  fechaValue: string;
  horaValue: string;
  onFechaChange: (val: string) => void;
  onHoraChange: (val: string) => void;
}

function DateTimeGroup({
  label,
  colorClass,
  fechaValue,
  horaValue,
  onFechaChange,
  onHoraChange,
}: DateTimeGroupProps) {
  return (
    <div className={`flex flex-col gap-3 p-4 rounded-2xl border ${colorClass}`}>
      <p className="text-xs font-bold uppercase tracking-widest text-green-700">
        {label}
      </p>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-500 flex items-center gap-1">
            <Calendar size={11} />
            Fecha
          </label>
          <input
            type="date"
            value={fechaValue}
            onChange={(e) => onFechaChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-green-200 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all shadow-sm"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-500 flex items-center gap-1">
            <Clock size={11} />
            Hora
          </label>
          <input
            type="time"
            value={horaValue}
            onChange={(e) => onHoraChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-green-200 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default function SeccionFechas({ data, onChange }: SeccionFechasProps) {
  return (
    <div className="flex flex-col gap-3">
      <DateTimeGroup
        label="Inicio"
        colorClass="bg-green-50 border-green-200"
        fechaField="fechaInicio"
        horaField="horaInicio"
        fechaValue={data.fechaInicio}
        horaValue={data.horaInicio}
        onFechaChange={(v) => onChange("fechaInicio", v)}
        onHoraChange={(v) => onChange("horaInicio", v)}
      />

      <div className="flex items-center justify-center">
        <div className="flex items-center gap-2 px-4 py-1.5 bg-green-600 rounded-full">
          <ArrowRight size={14} className="text-white" />
          <span className="text-xs font-semibold text-white">Duración</span>
          <ArrowRight size={14} className="text-white" />
        </div>
      </div>

      <DateTimeGroup
        label="Fin"
        colorClass="bg-white border-green-300"
        fechaField="fechaFin"
        horaField="horaFin"
        fechaValue={data.fechaFin}
        horaValue={data.horaFin}
        onFechaChange={(v) => onChange("fechaFin", v)}
        onHoraChange={(v) => onChange("horaFin", v)}
      />
    </div>
  );
}
