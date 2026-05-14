"use client";

import { FormData } from "./types";
import {
  Car,
  Smartphone,
  MapPin,
  ClipboardList,
  FileText,
  Hash,
  Navigation,
  AlignLeft,
  Building2,
} from "lucide-react";

interface SeccionInfoProps {
  data: FormData;
  onChange: (field: keyof FormData, value: string) => void;
}

interface InputFieldProps {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}

function InputField({
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = "text",
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-green-800 uppercase tracking-wide flex items-center gap-1.5">
        {icon}
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-xl border border-green-200 bg-white text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all shadow-sm"
      />
    </div>
  );
}

export default function SeccionInfo({ data, onChange }: SeccionInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <InputField
          label="Modalidad"
          icon={<Building2 size={12} />}
          value={data.modalidad}
          onChange={(v) => onChange("modalidad", v)}
          placeholder="Ej: Contratista"
        />
        <InputField
          label="Placa"
          icon={<Car size={12} />}
          value={data.placa}
          onChange={(v) => onChange("placa", v)}
          placeholder="Ej: ABC-123"
        />
        <InputField
          label="Móvil"
          icon={<Smartphone size={12} />}
          value={data.movil}
          onChange={(v) => onChange("movil", v)}
          placeholder="Ej: M001"
        />
        <InputField
          label="Regional"
          icon={<Navigation size={12} />}
          value={data.regional}
          onChange={(v) => onChange("regional", v)}
          placeholder="Ej: Centro"
        />
        <InputField
          label="Orden de Trabajo"
          icon={<ClipboardList size={12} />}
          value={data.ordenTrabajo}
          onChange={(v) => onChange("ordenTrabajo", v)}
          placeholder="N° orden"
        />
        <InputField
          label="N° Consignación"
          icon={<Hash size={12} />}
          value={data.nConsignacion}
          onChange={(v) => onChange("nConsignacion", v)}
          placeholder="N° consig."
        />
      </div>

      <InputField
        label="Dirección"
        icon={<MapPin size={12} />}
        value={data.direccion}
        onChange={(v) => onChange("direccion", v)}
        placeholder="Dirección del sitio de trabajo"
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-green-800 uppercase tracking-wide flex items-center gap-1.5">
          <AlignLeft size={12} />
          Descripción de la Actividad
        </label>
        <textarea
          value={data.descripcion}
          onChange={(e) => onChange("descripcion", e.target.value)}
          placeholder="Describa detalladamente la actividad a realizar..."
          rows={3}
          className="w-full px-3 py-2.5 rounded-xl border border-green-200 bg-white text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all shadow-sm resize-none"
        />
      </div>

      {/* Firma / Responsable hint */}
      <div className="flex items-start gap-2 p-3 bg-green-50 rounded-xl border border-green-100">
        <FileText size={14} className="text-green-600 mt-0.5 shrink-0" />
        <p className="text-xs text-green-700 leading-relaxed">
          Complete todos los campos obligatorios antes de continuar con la
          verificación de seguridad.
        </p>
      </div>
    </div>
  );
}
