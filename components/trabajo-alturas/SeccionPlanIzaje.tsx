"use client";

import { useCallback, useEffect } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import {
  PlanIzaje,
  UnidadPeso,
  UnidadLongitud,
  FrenteOperacion,
  TipoEslinga,
  TipoConexion,
  ValorConUnidad,
  ValorConUnidadLongitud,
} from "./types";

interface SeccionPlanIzajeProps {
  data: PlanIzaje;
  onChange: (data: PlanIzaje) => void;
}

const UNIDADES_PESO: UnidadPeso[] = ["Lb", "Kg", "Ton"];
const UNIDADES_LONGITUD: UnidadLongitud[] = ["Mt", "Ft"];
const FRENTES_OPERACION: FrenteOperacion[] = ["Frente", "Lado", "Atras", "360"];
const TIPOS_ESLINGA: TipoEslinga[] = ["Cable", "Cadena", "Malla", "Sintetica"];
const TIPOS_CONEXION: TipoConexion[] = ["Vertical", "Casada", "Ahorcada", "Canasta"];

// Conversion factors to Kg (base unit)
const CONVERSION_TO_KG: Record<UnidadPeso, number> = {
  Lb: 0.453592,
  Kg: 1,
  Ton: 1000,
};

function convertirAKg(valor: number | "", unidad: UnidadPeso): number {
  if (valor === "") return 0;
  return valor * CONVERSION_TO_KG[unidad];
}

// Input with unit selector component
function InputConUnidad({
  label,
  value,
  onChange,
  unidades,
}: {
  label: string;
  value: ValorConUnidad | ValorConUnidadLongitud;
  onChange: (value: ValorConUnidad | ValorConUnidadLongitud) => void;
  unidades: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">{label}</label>
      <div className="flex gap-2">
        <input
          type="number"
          inputMode="decimal"
          value={value.valor}
          onChange={(e) =>
            onChange({
              ...value,
              valor: e.target.value === "" ? "" : parseFloat(e.target.value),
            })
          }
          className="flex-1 min-w-0 h-11 rounded-xl border-2 border-gray-200 bg-white px-3 text-sm font-medium text-gray-900 focus:border-green-400 focus:ring-0 focus:outline-none transition-colors"
          placeholder="0"
        />
        <div className="flex rounded-xl border-2 border-gray-200 overflow-hidden bg-white">
          {unidades.map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => onChange({ ...value, unidad: u as UnidadPeso & UnidadLongitud })}
              className={`px-3 h-11 text-xs font-bold transition-colors ${
                value.unidad === u
                  ? "bg-green-500 text-white"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Select component
function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-xl border-2 border-gray-200 bg-white px-3 text-sm font-medium text-gray-900 focus:border-green-400 focus:ring-0 focus:outline-none transition-colors appearance-none cursor-pointer"
      >
        <option value="">{placeholder || "Seleccionar..."}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

// Radio group for frente operacion
function RadioGroupFrente({
  value,
  onChange,
}: {
  value: FrenteOperacion;
  onChange: (value: FrenteOperacion) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">Frente de Operación</label>
      <div className="grid grid-cols-4 gap-2">
        {FRENTES_OPERACION.map((frente) => (
          <button
            key={frente}
            type="button"
            onClick={() => onChange(frente)}
            className={`h-11 rounded-xl text-xs font-bold transition-all ${
              value === frente
                ? "bg-green-500 text-white shadow-md shadow-green-200"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {frente === "Atras" ? "Atrás" : frente === "360" ? "360°" : frente}
          </button>
        ))}
      </div>
    </div>
  );
}

// Subsection title
function SubsectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 py-2">
      <div className="h-px flex-1 bg-gradient-to-r from-green-200 to-transparent" />
      <span className="text-xs font-bold text-green-700 uppercase tracking-wider">
        {children}
      </span>
      <div className="h-px flex-1 bg-gradient-to-l from-green-200 to-transparent" />
    </div>
  );
}

export default function SeccionPlanIzaje({
  data,
  onChange,
}: SeccionPlanIzajeProps) {
  // Calculate totals
  const calcularCargaBruta = useCallback(() => {
    const pesoCargaKg = convertirAKg(data.pesoCarga.valor, data.pesoCarga.unidad);
    const pesoEslingasKg = convertirAKg(data.pesoEslingas.valor, data.pesoEslingas.unidad);
    const pesoGanchosKg = convertirAKg(data.pesoGanchos.valor, data.pesoGanchos.unidad);
    const otrosPesosKg = convertirAKg(data.otrosPesos.valor, data.otrosPesos.unidad);
    
    return pesoCargaKg + pesoEslingasKg + pesoGanchosKg + otrosPesosKg;
  }, [data.pesoCarga, data.pesoEslingas, data.pesoGanchos, data.otrosPesos]);

  const calcularPorcentaje = useCallback(() => {
    const cargaBrutaKg = calcularCargaBruta();
    const capacidadKg = convertirAKg(data.capacidadGrua.valor, data.capacidadGrua.unidad);
    
    if (capacidadKg === 0) return 0;
    return (cargaBrutaKg / capacidadKg) * 100;
  }, [calcularCargaBruta, data.capacidadGrua]);

  // Update calculated values when inputs change
  useEffect(() => {
    const cargaBrutaKg = calcularCargaBruta();
    const porcentaje = calcularPorcentaje();
    
    // Convert back to selected unit
    const factor = CONVERSION_TO_KG[data.cargaBrutaTotal.unidad];
    const cargaBrutaEnUnidad = cargaBrutaKg / factor;
    
    if (
      data.cargaBrutaTotal.valor !== (Math.round(cargaBrutaEnUnidad * 100) / 100) ||
      data.porcentajeCapacidad !== Math.round(porcentaje * 100) / 100
    ) {
      onChange({
        ...data,
        cargaBrutaTotal: {
          ...data.cargaBrutaTotal,
          valor: Math.round(cargaBrutaEnUnidad * 100) / 100,
        },
        porcentajeCapacidad: Math.round(porcentaje * 100) / 100,
      });
    }
  }, [calcularCargaBruta, calcularPorcentaje, data, onChange]);

  const updateField = <K extends keyof PlanIzaje>(field: K, value: PlanIzaje[K]) => {
    onChange({ ...data, [field]: value });
  };

  const isCritical = data.porcentajeCapacidad >= 80;

  return (
    <div className="flex flex-col gap-5">
      {/* Información básica */}
      <div className="flex flex-col gap-4 bg-white rounded-2xl p-4 border-2 border-green-100">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-600">Nombre de la Carga</label>
          <input
            type="text"
            value={data.nombreCarga}
            onChange={(e) => updateField("nombreCarga", e.target.value)}
            className="h-11 rounded-xl border-2 border-gray-200 bg-white px-3 text-sm font-medium text-gray-900 focus:border-green-400 focus:ring-0 focus:outline-none transition-colors"
            placeholder="Ej: Motor eléctrico 500kg"
          />
        </div>
        
        <RadioGroupFrente
          value={data.frenteOperacion}
          onChange={(v) => updateField("frenteOperacion", v)}
        />
      </div>

      {/* Selección de Aparejos */}
      <div className="flex flex-col gap-4 bg-white rounded-2xl p-4 border-2 border-green-100">
        <SubsectionTitle>Selección de Aparejos</SubsectionTitle>
        
        <div className="bg-green-50 rounded-xl p-3 mb-1">
          <p className="text-xs font-bold text-green-700 mb-3">Eslingas</p>
          <div className="flex flex-col gap-3">
            <InputConUnidad
              label="Capacidad"
              value={data.eslingaCapacidad}
              onChange={(v) => updateField("eslingaCapacidad", v as ValorConUnidad)}
              unidades={UNIDADES_PESO}
            />
            
            <SelectField
              label="Tipo"
              value={data.eslingaTipo}
              options={TIPOS_ESLINGA}
              onChange={(v) => updateField("eslingaTipo", v as TipoEslinga)}
              placeholder="Seleccionar tipo..."
            />
            
            <SelectField
              label="Conexión"
              value={data.eslingaConexion}
              options={TIPOS_CONEXION}
              onChange={(v) => updateField("eslingaConexion", v as TipoConexion)}
              placeholder="Seleccionar conexión..."
            />
            
            <InputConUnidad
              label="Peso Aparejo"
              value={data.pesoAparejo}
              onChange={(v) => updateField("pesoAparejo", v as ValorConUnidad)}
              unidades={UNIDADES_PESO}
            />
          </div>
        </div>
      </div>

      {/* Cálculo de Izaje de Carga */}
      <div className="flex flex-col gap-4 bg-white rounded-2xl p-4 border-2 border-green-100">
        <SubsectionTitle>Cálculo de Izaje de Carga</SubsectionTitle>
        
        {/* Cálculo Carga Bruta */}
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-xs font-bold text-gray-700 mb-3">Cálculo Carga Bruta</p>
          <div className="flex flex-col gap-3">
            <InputConUnidad
              label="Peso de la Carga"
              value={data.pesoCarga}
              onChange={(v) => updateField("pesoCarga", v as ValorConUnidad)}
              unidades={UNIDADES_PESO}
            />
            <InputConUnidad
              label="Peso Eslingas"
              value={data.pesoEslingas}
              onChange={(v) => updateField("pesoEslingas", v as ValorConUnidad)}
              unidades={UNIDADES_PESO}
            />
            <InputConUnidad
              label="Peso Ganchos"
              value={data.pesoGanchos}
              onChange={(v) => updateField("pesoGanchos", v as ValorConUnidad)}
              unidades={UNIDADES_PESO}
            />
            <InputConUnidad
              label="Otros Pesos"
              value={data.otrosPesos}
              onChange={(v) => updateField("otrosPesos", v as ValorConUnidad)}
              unidades={UNIDADES_PESO}
            />
            
            {/* Total */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-gray-200">
              <label className="text-xs font-bold text-green-700">Carga Bruta Total</label>
              <div className="flex gap-2">
                <div className="flex-1 h-11 rounded-xl bg-green-100 border-2 border-green-300 px-3 flex items-center">
                  <span className="text-sm font-bold text-green-800">
                    {data.cargaBrutaTotal.valor || 0}
                  </span>
                </div>
                <div className="flex rounded-xl border-2 border-green-300 overflow-hidden bg-green-50">
                  {UNIDADES_PESO.map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() =>
                        updateField("cargaBrutaTotal", {
                          ...data.cargaBrutaTotal,
                          unidad: u,
                        })
                      }
                      className={`px-3 h-11 text-xs font-bold transition-colors ${
                        data.cargaBrutaTotal.unidad === u
                          ? "bg-green-500 text-white"
                          : "text-green-700 hover:bg-green-100"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Capacidad de la Grúa */}
        <div className="bg-blue-50 rounded-xl p-3">
          <p className="text-xs font-bold text-blue-700 mb-3">Capacidad de la Grúa</p>
          <InputConUnidad
            label="Capacidad Total"
            value={data.capacidadGrua}
            onChange={(v) => updateField("capacidadGrua", v as ValorConUnidad)}
            unidades={UNIDADES_PESO}
          />
        </div>
      </div>

      {/* Posiciones */}
      <div className="flex flex-col gap-4 bg-white rounded-2xl p-4 border-2 border-green-100">
        <SubsectionTitle>Posiciones de la Pluma</SubsectionTitle>
        
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-amber-50 rounded-xl p-3">
            <p className="text-xs font-bold text-amber-700 mb-3">Posición Inicial</p>
            <InputConUnidad
              label="Longitud Inicial de la Pluma"
              value={data.longitudInicialPluma}
              onChange={(v) => updateField("longitudInicialPluma", v as ValorConUnidadLongitud)}
              unidades={UNIDADES_LONGITUD}
            />
          </div>
          
          <div className="bg-orange-50 rounded-xl p-3">
            <p className="text-xs font-bold text-orange-700 mb-3">Posición Final</p>
            <InputConUnidad
              label="Longitud Final de la Pluma"
              value={data.longitudFinalPluma}
              onChange={(v) => updateField("longitudFinalPluma", v as ValorConUnidadLongitud)}
              unidades={UNIDADES_LONGITUD}
            />
          </div>
        </div>
      </div>

      {/* Porcentaje de Capacidad */}
      <div className="flex flex-col gap-4 bg-white rounded-2xl p-4 border-2 border-green-100">
        <SubsectionTitle>Cálculo % Capacidad</SubsectionTitle>
        
        <div
          className={`rounded-xl p-4 ${
            isCritical ? "bg-red-50 border-2 border-red-200" : "bg-green-50 border-2 border-green-200"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-600">Porcentaje de Capacidad</span>
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                isCritical ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
              }`}
            >
              {isCritical ? (
                <AlertTriangle size={14} />
              ) : (
                <CheckCircle2 size={14} />
              )}
              {isCritical ? "CRÍTICO" : "OK"}
            </div>
          </div>
          
          <div
            className={`h-14 rounded-xl flex items-center justify-center ${
              isCritical ? "bg-red-100" : "bg-green-100"
            }`}
          >
            <span
              className={`text-2xl font-black ${
                isCritical ? "text-red-700" : "text-green-700"
              }`}
            >
              {data.porcentajeCapacidad.toFixed(1)}%
            </span>
          </div>
          
          <p className="text-[10px] text-gray-500 text-center mt-2">
            Fórmula: (Carga Bruta / Capacidad Bruta) × 100%
          </p>
        </div>
        
        {isCritical && (
          <div className="flex items-start gap-2 bg-red-100 border border-red-300 rounded-xl p-3">
            <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-700 font-medium leading-relaxed">
              Si el porcentaje de capacidad es mayor o igual al 80%, el izaje ES CRÍTICO
              (no se debe efectuar el izaje).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
