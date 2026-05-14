"use client";

import { UserCircle2, CheckCircle2, Briefcase } from "lucide-react";
import { PersonaFirma } from "./types";
import Image from "next/image";

interface SeccionFirmasProps {
  personal: PersonaFirma[];
}

export default function SeccionFirmas({ personal }: SeccionFirmasProps) {
  if (personal.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 px-4">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
          <UserCircle2 size={32} className="text-gray-400" />
        </div>
        <p className="text-sm text-gray-500 text-center">
          No hay personal asignado a este documento.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-green-50 rounded-xl p-3 mb-2">
        <p className="text-xs text-green-700 font-medium text-center">
          Personal asignado al documento de trabajo en alturas
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {personal.map((persona, index) => (
          <div
            key={persona.id}
            className="bg-white rounded-2xl border-2 border-green-100 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-green-50 px-4 py-2.5 border-b border-green-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{index + 1}</span>
                </div>
                <span className="text-xs font-bold text-green-700 uppercase tracking-wide">
                  Responsable {index + 1}
                </span>
              </div>
              <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-full">
                <CheckCircle2 size={12} className="text-green-600" />
                <span className="text-[10px] font-bold text-green-700">Firmado</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex gap-4">
                {/* Info */}
                <div className="flex-1 flex flex-col gap-3">
                  {/* Nombre */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                      Nombre Completo
                    </span>
                    <div className="flex items-center gap-2">
                      <UserCircle2 size={16} className="text-green-500" />
                      <span className="text-sm font-semibold text-gray-900">
                        {persona.nombre} {persona.apellido}
                      </span>
                    </div>
                  </div>

                  {/* Cargo */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                      Cargo
                    </span>
                    <div className="flex items-center gap-2">
                      <Briefcase size={16} className="text-green-500" />
                      <span className="text-sm font-medium text-gray-700">
                        {persona.cargo}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Firma */}
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                    Firma
                  </span>
                  <div className="w-24 h-16 rounded-xl border-2 border-dashed border-green-200 bg-green-50 flex items-center justify-center overflow-hidden">
                    {persona.firmaUrl ? (
                      <Image
                        src={persona.firmaUrl}
                        alt={`Firma de ${persona.nombre}`}
                        width={96}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-[10px] text-gray-400">Sin firma</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="flex items-center justify-center gap-2 bg-gray-50 rounded-xl py-3 mt-2">
        <CheckCircle2 size={16} className="text-green-500" />
        <span className="text-xs font-medium text-gray-600">
          {personal.length} persona{personal.length !== 1 ? "s" : ""} asignada{personal.length !== 1 ? "s" : ""} al documento
        </span>
      </div>
    </div>
  );
}
