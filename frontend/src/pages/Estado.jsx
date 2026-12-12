import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, CalendarClock, CircleCheck, Database, GitCommitHorizontal, Gauge, RefreshCw, Server, Timer } from 'lucide-react';
import Logo from '../components/Logo';
import { api } from '../api/client';
import { useEstadoServicio } from '../components/landing/useEstadoServicio';
import { catalogoPublico, UMBRAL_SLA_MS } from '../utils/landing';
import { formatearFechaHora } from '../utils/format';

const FONDO = {
  verde: 'from-emerald-500 to-emerald-600',
  ambar: 'from-amber-500 to-amber-600',
  rojo: 'from-rose-500 to-rose-600',
  gris: 'from-slate-500 to-slate-600',
};

// eslint-disable-next-line no-undef
const VERSION_WEB = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'desarrollo';

const COMPROMISOS = [
  { icon: Activity, titulo: 'Disponibilidad', valor: '≥ 99 %', detalle: 'Medida cada 30 min por la verificación de producción' },
  { icon: Gauge, titulo: 'Tiempo de respuesta', valor: 'p95 < 2 s', detalle: 'En las rutas principales de la plataforma' },
  { icon: CalendarClock, titulo: 'Mantenimiento', valor: 'Dom. 23:00–01:00', detalle: 'Hora de Lima, avisado con 48 h' },
  { icon: RefreshCw, titulo: 'Recuperación', valor: 'RTO 15 min', detalle: 'Plan de reversión a la versión estable' },
];

/** Página pública de estado del servicio: health check, versión desplegada, compromisos del SLA y tiempos de atención. */
export default function Estado() {
  const { estado, health, version, latencia, revisadoEn, revisar } = useEstadoServicio({ intervaloMs: 60000 });
  const [catalogo, setCatalogo] = useState([]);
  const [revisando, setRevisando] = useState(false);
  // La base de datos se comprueba con una consulta real (niveles), porque el health check no la toca.
  const [bdOk, setBdOk] = useState(null);

  useEffect(() => {
    api('/api/public/catalogo-servicios', { auth: false }).then((d) => setCatalogo(d || [])).catch(() => setCatalogo([]));
  }, []);

  useEffect(() => {
    if (!revisadoEn) return;
    api('/api/public/niveles', { auth: false }).then((d) => setBdOk(Array.isArray(d))).catch(() => setBdOk(false));
  }, [revisadoEn]);

  const volverARevisar = async () => {
    setRevisando(true);
    await revisar();
    setRevisando(false);
  };

  const componentes = [
    { icon: Server, nombre: 'API (back-end)', ok: health?.estado === 'UP', detalle: health ? `${latencia} ms` : 'Sin respuesta' },
    { icon: Database, nombre: 'Base de datos', ok: bdOk === true, detalle: bdOk === null ? 'Verificando…' : bdOk ? 'Responde a las consultas' : 'Sin respuesta' },
    { icon: Activity, nombre: 'Aplicación web', ok: true, detalle: `v${VERSION_WEB}` },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-indigo-600">
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Estado del servicio</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-black text-slate-900">Matemática Sin Estrés</h1>
        </div>

        <section className={`rounded-3xl bg-gradient-to-r ${FONDO[estado.tono]} text-white p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4`} aria-live="polite">
          <div className="flex items-center gap-4">
            <CircleCheck className="w-10 h-10 shrink-0" />
            <div>
              <p className="text-2xl font-black">{estado.texto}</p>
              <p className="text-sm text-white/80 font-semibold">
                {revisadoEn ? `Última verificación: ${revisadoEn.toLocaleTimeString('es-PE')} · se actualiza cada minuto` : 'Consultando…'}
              </p>
            </div>
          </div>
          <button type="button" onClick={volverARevisar} disabled={revisando}
            className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 font-extrabold px-5 py-2.5 rounded-2xl disabled:opacity-60">
            <RefreshCw className={`w-4 h-4 ${revisando ? 'animate-spin' : ''}`} /> Volver a verificar
          </button>
        </section>

        <section className="grid sm:grid-cols-3 gap-4">
          {componentes.map((c) => (
            <div key={c.nombre} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <c.icon className="w-6 h-6 text-slate-600" />
                <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${c.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                  {c.ok ? 'Operativo' : 'Con problemas'}
                </span>
              </div>
              <p className="mt-4 font-extrabold text-slate-900">{c.nombre}</p>
              <p className="text-sm text-slate-500 font-semibold">{c.detalle}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2"><GitCommitHorizontal className="w-5 h-5 text-indigo-600" /> Versión desplegada</h2>
          <dl className="mt-4 grid sm:grid-cols-4 gap-4 text-sm">
            <div><dt className="text-slate-500 font-semibold">API</dt><dd className="font-black text-slate-900">{version?.version ? `v${version.version}` : '—'}</dd></div>
            <div><dt className="text-slate-500 font-semibold">Commit</dt><dd className="font-mono font-bold text-slate-900">{version?.commit || '—'}</dd></div>
            <div><dt className="text-slate-500 font-semibold">Compilada</dt><dd className="font-bold text-slate-900">{version?.construidoEn ? formatearFechaHora(version.construidoEn) : '—'}</dd></div>
            <div><dt className="text-slate-500 font-semibold">Aplicación web</dt><dd className="font-black text-slate-900">v{VERSION_WEB}</dd></div>
          </dl>
          {latencia != null && (
            <div className="mt-5">
              <div className="flex justify-between text-xs font-bold text-slate-500">
                <span>Tiempo de respuesta del health check: {latencia} ms</span><span>Límite del SLA: {UMBRAL_SLA_MS} ms</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.max(2, Math.min(100, (latencia / UMBRAL_SLA_MS) * 100))}%` }} />
              </div>
            </div>
          )}
        </section>

        <section>
          <h2 className="text-lg font-black text-slate-900">Compromisos del servicio (SLA)</h2>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPROMISOS.map((c) => (
              <div key={c.titulo} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                <c.icon className="w-6 h-6 text-indigo-600" />
                <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">{c.titulo}</p>
                <p className="text-xl font-black text-slate-900">{c.valor}</p>
                <p className="mt-1 text-xs text-slate-500 font-semibold">{c.detalle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2"><Timer className="w-5 h-5 text-emerald-600" /> Tiempos de atención de la mesa de ayuda</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th className="py-2 pr-4">Solicitud</th><th className="py-2 pr-4">Prioridad</th><th className="py-2">Plazo máximo</th>
                </tr>
              </thead>
              <tbody>
                {catalogoPublico(catalogo).map((s) => (
                  <tr key={s.tipo} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5 pr-4 font-bold text-slate-800">{s.nombre}</td>
                    <td className="py-2.5 pr-4 text-slate-600 font-semibold">{s.prioridadTexto}</td>
                    <td className="py-2.5 font-extrabold text-emerald-700">{s.plazo}</td>
                  </tr>
                ))}
                {catalogo.length === 0 && (
                  <tr><td colSpan={3} className="py-4 text-slate-500 font-semibold">Catálogo no disponible por el momento.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
