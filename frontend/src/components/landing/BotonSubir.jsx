import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Botón para volver al inicio; aparece después de bajar una pantalla. */
export default function BotonSubir() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const alDesplazar = () => setVisible(window.scrollY > window.innerHeight);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver arriba"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-slate-700 hover:text-indigo-600 hover:-translate-y-0.5 transition-all"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
