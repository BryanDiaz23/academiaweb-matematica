// Reglas puras de la página principal (v2.1): preguntas frecuentes, sección activa del menú,
// catálogo público de servicios y estado del servicio. Sin React, para poder probarlas con `npm test`.
import { responder } from './chatbot.js';
import { describirPrioridad, textoSla } from './mesaAyuda.js';

/** Secciones del menú superior, en el orden en que aparecen en la página. */
export const SECCIONES_MENU = [
  { id: 'niveles', texto: 'Niveles' },
  { id: 'horarios-precios', texto: 'Precios' },
  { id: 'clases-grabadas', texto: 'Clases grabadas' },
  { id: 'como-funciona', texto: 'Cómo funciona' },
  { id: 'padres', texto: 'Para padres' },
  { id: 'ayuda', texto: 'Ayuda' },
];

/**
 * Sección que el visitante está viendo, para resaltarla en el menú (scroll spy).
 * @param {{id: string, top: number}[]} posiciones posición superior de cada sección respecto de la ventana
 * @param {number} margen alto del encabezado fijo más un pequeño margen
 * @returns {string|null} id de la última sección cuyo inicio ya pasó por debajo del encabezado
 */
export function seccionActiva(posiciones, margen = 120) {
  let activa = null;
  for (const p of posiciones) {
    if (p && Number.isFinite(p.top) && p.top - margen <= 0) activa = p.id;
  }
  return activa;
}

/** Preguntas frecuentes de la página: las responde el mismo motor del asistente, con precios y horarios reales. */
export const PREGUNTAS_FAQ = [
  '¿Cuánto cuestan los niveles?',
  '¿Qué horarios hay?',
  '¿Cómo me matriculo?',
  '¿Cómo pago?',
  '¿Y si no puedo asistir a la clase?',
  '¿Cómo es la clase de diagnóstico?',
  'Soy padre, ¿puedo ver el avance de mi hijo?',
  'Olvidé mi contraseña',
];

export function preguntasFrecuentes(datos = {}) {
  return PREGUNTAS_FAQ.map((pregunta) => {
    const r = responder(pregunta, datos);
    return { pregunta, respuesta: r.texto, tema: r.id };
  });
}

/** Ordena el catálogo público por prioridad (alta primero) y plazo, y le agrega los textos para la tarjeta. */
export function catalogoPublico(catalogo) {
  if (!Array.isArray(catalogo)) return [];
  return catalogo
    .map((s) => ({
      ...s,
      prioridadTexto: describirPrioridad(s.prioridad).etiqueta,
      orden: describirPrioridad(s.prioridad).orden,
      plazo: textoSla(s.horasSla),
      paraApoderado: Array.isArray(s.roles) && s.roles.includes('APODERADO'),
      paraAlumno: Array.isArray(s.roles) && s.roles.includes('ALUMNO'),
    }))
    .sort((a, b) => a.orden - b.orden || (a.horasSla ?? 0) - (b.horasSla ?? 0));
}

/** Plazo de atención más rápido del catálogo, para el titular de la sección ("respuesta desde 4 h"). */
export function plazoMinimo(catalogo) {
  const horas = (Array.isArray(catalogo) ? catalogo : []).map((s) => s.horasSla).filter((h) => Number.isFinite(h) && h > 0);
  return horas.length ? Math.min(...horas) : null;
}

/** Umbral del SLA del APF1/APF3: el p95 debe ser menor a 2 s; desde 800 ms se considera lento. */
export const UMBRAL_LENTO_MS = 800;
export const UMBRAL_SLA_MS = 2000;

/**
 * Estado del servicio a partir de la respuesta del health check y de su tiempo de respuesta.
 * @returns {{codigo: 'operativo'|'lento'|'degradado'|'caido'|'verificando', texto: string, tono: string}}
 */
export function estadoServicio(health, latenciaMs) {
  if (health === undefined) return { codigo: 'verificando', texto: 'Verificando el servicio…', tono: 'gris' };
  if (!health || health.estado !== 'UP') return { codigo: 'caido', texto: 'Servicio no disponible', tono: 'rojo' };
  if (Number.isFinite(latenciaMs) && latenciaMs >= UMBRAL_SLA_MS) return { codigo: 'degradado', texto: 'Servicio lento (fuera del SLA)', tono: 'rojo' };
  if (Number.isFinite(latenciaMs) && latenciaMs >= UMBRAL_LENTO_MS) return { codigo: 'lento', texto: 'Servicio operativo, con demora', tono: 'ambar' };
  return { codigo: 'operativo', texto: 'Todos los servicios operativos', tono: 'verde' };
}

/** "v2.1.0 · a1b2c3d" para el pie de página y la página de estado. */
export function textoVersion(info) {
  if (!info?.version) return '';
  return `v${info.version}${info.commit ? ` · ${info.commit}` : ''}`;
}
