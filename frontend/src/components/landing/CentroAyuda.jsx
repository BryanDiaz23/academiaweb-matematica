import React from 'react';
import { Link } from 'react-router-dom';
import { Headphones, Info, KeyRound, LifeBuoy, LogIn, Repeat, ShieldCheck, Timer, UserCog, Users2, Wrench } from 'lucide-react';
import { catalogoPublico, plazoMinimo } from '../../utils/landing';

const ICONO = {
  INFORMACION: Info,
  ACCESO_CUENTA: UserCog,
  RESTABLECER_PASSWORD: KeyRound,
  CAMBIO_HORARIO: Repeat,
  VINCULO_APODERADO: Users2,
  SOPORTE_TECNICO: Wrench,
};

const TONO_PRIORIDAD = {
  ALTA: 'bg-rose-50 text-rose-700 border-rose-200',
  MEDIA: 'bg-amber-50 text-amber-700 border-amber-200',
  BAJA: 'bg-slate-100 text-slate-600 border-slate-200',
};

/** Catálogo público de la mesa de ayuda (GET /api/public/catalogo-servicios) con su prioridad y tiempo de atención. */
export default function CentroAyuda({ catalogo, rutaCuenta, autenticado }) {
  const servicios = catalogoPublico(catalogo);
  const minimo = plazoMinimo(servicios);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
          <LifeBuoy className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-900 leading-tight">Mesa de ayuda</h3>
          <p className="text-sm font-semibold text-slate-500">
            {minimo ? `Cada pedido tiene un plazo de atención garantizado, desde ${minimo} h` : 'Cada pedido tiene un plazo de atención garantizado'}
          </p>
        </div>
      </div>

      {servicios.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-sm font-semibold text-slate-500">
          El catálogo de servicios no está disponible en este momento. Puedes escribirnos por WhatsApp.
        </div>
      ) : (
        <ul className="grid sm:grid-cols-2 gap-3">
          {servicios.map((s) => {
            const Icono = ICONO[s.tipo] || Headphones;
            return (
              <li key={s.tipo} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Icono className="w-5 h-5 text-slate-700" />
                  </div>
                  <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${TONO_PRIORIDAD[s.prioridad] || TONO_PRIORIDAD.BAJA}`}>
                    {s.prioridadTexto}
                  </span>
                </div>
                <p className="mt-3 font-extrabold text-slate-900 leading-snug">{s.nombre}</p>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">{s.descripcion}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-emerald-700 whitespace-nowrap">
                    <Timer className="w-4 h-4" /> Máx. {s.plazo}
                  </span>
                  <span className="font-semibold text-slate-400 whitespace-nowrap">
                    {s.paraAlumno && s.paraApoderado ? 'Alumnos y padres' : s.paraApoderado ? 'Padres' : 'Alumnos'}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <Link to={rutaCuenta} className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-5 py-3 rounded-2xl transition-colors">
          <LogIn className="w-5 h-5" />
          <span>{autenticado ? 'Ir a mi mesa de ayuda' : 'Ingresa para registrar tu solicitud'}</span>
        </Link>
        <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Sigues el estado de tu pedido desde tu cuenta.
        </p>
      </div>
    </div>
  );
}
