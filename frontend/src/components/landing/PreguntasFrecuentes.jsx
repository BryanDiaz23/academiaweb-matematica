import React, { useMemo, useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { preguntasFrecuentes } from '../../utils/landing';

/** Acordeón de preguntas frecuentes. Las respuestas salen del mismo motor del asistente (precios y horarios reales). */
export default function PreguntasFrecuentes({ niveles, horarios, enlaceWhatsApp }) {
  const faq = useMemo(() => preguntasFrecuentes({ niveles, horarios }), [niveles, horarios]);
  const [abierta, setAbierta] = useState(0);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/25">
          <HelpCircle className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-900 leading-tight">Preguntas frecuentes</h3>
          <p className="text-sm font-semibold text-slate-500">Respuestas al instante, con los precios y horarios vigentes</p>
        </div>
      </div>

      <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {faq.map((f, i) => {
          const visible = abierta === i;
          const idPanel = `faq-panel-${i}`;
          return (
            <div key={f.pregunta}>
              <h4>
                <button
                  type="button"
                  aria-expanded={visible}
                  aria-controls={idPanel}
                  onClick={() => setAbierta(visible ? -1 : i)}
                  className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold transition-colors ${visible ? 'bg-indigo-50/70 text-indigo-700' : 'text-slate-800 hover:bg-slate-50'}`}
                >
                  <span>{f.pregunta}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${visible ? 'rotate-180 text-indigo-600' : 'text-slate-400'}`} />
                </button>
              </h4>
              <div id={idPanel} role="region" hidden={!visible} className="px-5 pb-5 pt-1 bg-indigo-50/70">
                <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-line">{f.respuesta}</p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-500 flex items-center gap-2">
        ¿No encuentras tu pregunta?
        <a href={enlaceWhatsApp('Pregunta frecuente')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-extrabold">
          <MessageCircle className="w-4 h-4" /> Escríbenos
        </a>
      </p>
    </div>
  );
}
