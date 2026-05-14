"use client";

import { EQUIPOS, FormData } from "./types";
import {
  Layers,
  ChevronsUp,
  Grid2X2,
  Box,
  Radio,
  SquareStack,
  MinusCircle,
} from "lucide-react";

interface SeccionEquipoProps {
  value: string;
  onChange: (val: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Pretal: <Layers size={18} />,
  Escalera: <ChevronsUp size={18} />,
  Canasta: <Grid2X2 size={18} />,
  Andamio: <Box size={18} />,
  Torre: <Radio size={18} />,
  Plataforma: <SquareStack size={18} />,
  Ninguno: <MinusCircle size={18} />,
};

export default function SeccionEquipo({
  value,
  onChange,
}: SeccionEquipoProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {EQUIPOS.map((equipo) => {
        const selected = value === equipo;
        return (
          <button
            key={equipo}
            type="button"
            onClick={() => onChange(equipo)}
            className={`flex flex-col items-center gap-2 p-3.5 rounded-2xl border-2 transition-all duration-200 active:scale-95 ${
              selected
                ? "border-green-500 bg-green-500 text-white shadow-md shadow-green-200"
                : "border-green-100 bg-white text-gray-500 hover:border-green-300 hover:bg-green-50"
            } ${equipo === "Ninguno" ? "col-span-2 sm:col-span-4 flex-row justify-center" : ""}`}
          >
            <span className={selected ? "text-white" : "text-green-600"}>
              {iconMap[equipo]}
            </span>
            <span className="text-xs font-semibold">{equipo}</span>
          </button>
        );
      })}
    </div>
  );
}
