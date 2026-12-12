import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Clock, MapPin, MessageCircle } from 'lucide-react';
import { textoVersion } from '../../utils/landing';
import { useEstadoServicio } from './useEstadoServicio';

const PUNTO = { verde: 'bg-emerald-500', ambar: 'bg-amber-500', rojo: 'bg-rose-500', gris: 'bg-slate-400' };

/** Pie de página con navegación, atención y el estado del servicio en vivo (health check + versión desplegada). */
export default function PiePagina({ enlaceWhatsApp, horarios = [] }) {
  const { estado, version } = useEstadoServicio();
  const anio = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-400 flex items-center justify-center font-black text-xl text-white">M</div>
            <p className="text-lg font-black text-white leading-none">Matemática <span className="text-indigo-400">Sin Estrés</span></p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Refuerzo escolar y preuniversitario en matemática, con clases en vivo, grabaciones y seguimiento para padres.
          </p>
          <p className="mt-3 text-sm flex items-center gap-2 text-slate-400"><MapPin className="w-4 h-4" /> Clases virtuales para todo el Perú</p>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">La academia</p>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><a href="#niveles" className="hover:text-white">Niveles</a></li>
            <li><a href="#horarios-precios" className="hover:text-white">Horarios y precios</a></li>
            <li><a href="#clases-grabadas" className="hover:text-white">Clases grabadas</a></li>
            <li><a href="#diagnostico" className="hover:text-white">Clase de diagnóstico gratis</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Atención</p>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><a href="#ayuda" className="hover:text-white">Mesa de ayuda y preguntas</a></li>
            <li><Link to="/register?tipo=apoderado" className="hover:text-white">Cuenta para padres</Link></li>
            <li>
              <a href={enlaceWhatsApp('Pie de página')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </li>
            {horarios.length > 0 && (
              <li className="flex items-start gap-1.5 text-slate-400 font-medium">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" /> Clases de lunes a viernes, {horarios.length} turnos
              </li>
            )}
          </ul>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Estado del servicio</p>
          <Link to="/estado" className="mt-4 block rounded-2xl border border-slate-800 bg-slate-900 p-4 hover:border-slate-600 transition-colors">
            <span className="flex items-center gap-2 text-sm font-bold text-white">
              <span className="relative flex h-2.5 w-2.5">
                {estado.codigo === 'operativo' && <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />}
                <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${PUNTO[estado.tono]}`} />
              </span>
              {estado.texto}
            </span>
            <span className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
              <Activity className="w-3.5 h-3.5" /> {textoVersion(version) || 'Versión no disponible'} · ver detalle
            </span>
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {anio} Matemática Sin Estrés. Todos los derechos reservados.</p>
          <p>Tus datos se tratan según la Ley N.° 29733 de Protección de Datos Personales.</p>
        </div>
      </div>
    </footer>
  );
}
