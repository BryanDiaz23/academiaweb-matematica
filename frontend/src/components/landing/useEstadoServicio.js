import { useCallback, useEffect, useState } from 'react';
import { api } from '../../api/client';
import { estadoServicio } from '../../utils/landing';

/** Consulta /api/public/health (midiendo el tiempo de respuesta) y /api/public/version. */
export function useEstadoServicio({ intervaloMs = 0 } = {}) {
  const [datos, setDatos] = useState({ health: undefined, version: null, latencia: null, revisadoEn: null });

  const revisar = useCallback(async () => {
    const inicio = performance.now();
    let health = null;
    try {
      health = await api('/api/public/health', { auth: false });
    } catch {
      health = null;
    }
    const latencia = Math.round(performance.now() - inicio);
    let version = null;
    try {
      version = await api('/api/public/version', { auth: false });
    } catch {
      version = null;
    }
    setDatos({ health, version, latencia: health ? latencia : null, revisadoEn: new Date() });
  }, []);

  useEffect(() => {
    revisar();
    if (!intervaloMs) return undefined;
    const id = setInterval(revisar, intervaloMs);
    return () => clearInterval(id);
  }, [revisar, intervaloMs]);

  return { ...datos, estado: estadoServicio(datos.health, datos.latencia), revisar };
}
