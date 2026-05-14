"use client";

import { useState } from "react";
import {
  HardHat,
  ClipboardList,
  Shield,
  Anchor,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import ModalTrabajoAlturas from "@/components/trabajo-alturas/ModalTrabajoAlturas";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex flex-col items-center justify-center px-4 py-12">
      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-green-100 overflow-hidden">
        {/* Header card */}
        <div className="bg-green-500 px-6 pt-8 pb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-green-400/30 -translate-y-12 translate-x-12" />
          <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-green-600/20 translate-y-8 -translate-x-8" />
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 shadow-lg">
              <Anchor size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white leading-tight mb-1">
              Trabajo Seguro
              <br />
              en Alturas
            </h1>
            <p className="text-green-100 text-sm">
              Sistema de Permisos y Verificación
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="px-6 py-5 flex flex-col gap-3">
          {[
            {
              icon: <ClipboardList size={16} className="text-green-600" />,
              title: "Información general",
              desc: "Datos del trabajo, ubicación y descripción",
            },
            {
              icon: <HardHat size={16} className="text-green-600" />,
              title: "Verificación de equipos",
              desc: "Equipo utilizado y lista de alistamiento",
            },
            {
              icon: <Shield size={16} className="text-green-600" />,
              title: "Checklists de seguridad",
              desc: "Seguridad general y protocolos de rescate",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 bg-green-50 rounded-2xl border border-green-100"
            >
              <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Warning */}
        <div className="mx-6 mb-4 flex items-start gap-2.5 p-3 bg-amber-50 rounded-2xl border border-amber-200">
          <AlertTriangle size={15} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-700 leading-relaxed">
            Este permiso es obligatorio antes de iniciar cualquier trabajo en
            alturas mayor a <strong>1.5 metros</strong>.
          </p>
        </div>

        {/* CTA Button */}
        <div className="px-6 pb-6">
          <button
            onClick={() => setModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-4 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold text-base rounded-2xl shadow-lg shadow-green-200 transition-all duration-200"
          >
            Nuevo Permiso de Trabajo
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-6 text-xs text-gray-400 text-center">
        Sistema de Gestión de Seguridad Industrial
      </p>

      {/* Modal */}
      <ModalTrabajoAlturas
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </main>
  );
}
